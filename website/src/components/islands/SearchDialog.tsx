import { useEffect, useMemo, useRef, useState } from "react";
import { Command as CommandPrimitive } from "cmdk";
import {
  ArrowRightIcon,
  BookOpenIcon,
  FileTextIcon,
  GitPullRequestIcon,
  LayersIcon,
  LayoutGridIcon,
  SearchIcon,
  SparklesIcon,
  SquareTerminalIcon,
  UserIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  loadCatalog,
  loadCreators,
  type CreatorIndex,
} from "@/lib/clientCatalog";
import { fold, themeChip, themePath, type Theme } from "@/lib/model";
import { shortcutLabel } from "@/lib/shortcut";

interface SearchIndex {
  search(
    query: string,
  ): Promise<{ results: { data(): Promise<{ url: string }> }[] }>;
}
let index: Promise<SearchIndex> | undefined;

const pages: { label: string; href: string; icon: ReactNode; terms: string }[] =
  [
    {
      label: "Themes by creators",
      href: "/creators/",
      icon: <SparklesIcon />,
      terms: "creators community animated scenes backdrops gallery",
    },
    {
      label: "Color library",
      href: "/#archive",
      icon: <LayoutGridIcon />,
      terms: "all themes library gallery browse",
    },
    {
      label: "Theme families",
      href: "/families/",
      icon: <LayersIcon />,
      terms: "families collections",
    },
    {
      label: "Terminal themes",
      href: "/terminal-themes/",
      icon: <SquareTerminalIcon />,
      terms: "terminal cli theme picker pack",
    },
    {
      label: "Install guide",
      href: "/install/",
      icon: <BookOpenIcon />,
      terms: "install setup uninstall remove switch help",
    },
    {
      label: "Add your theme",
      href: "/contribute/",
      icon: <GitPullRequestIcon />,
      terms: "contribute add request new theme submit pull",
    },
  ];

/** Name and slug matches first, then Pagefind's full-text hits. */
async function findThemes(query: string, themes: Theme[]) {
  const term = fold(query);
  const rank = (t: Theme) =>
    fold(t.name) === term ? 0 : fold(t.name).startsWith(term) ? 1 : 2;
  const exact = themes
    .filter((t) =>
      fold(t.name + " " + t.slug + " " + t.familyName).includes(term),
    )
    .sort((a, b) => rank(a) - rank(b));
  if (import.meta.env.DEV || exact.length >= 8) return exact;
  try {
    const path = "/pagefind/pagefind.js";
    index ??= import(/* @vite-ignore */ path);
    const { results } = await (await index!).search(query);
    const urls = await Promise.all(
      results.slice(0, 8).map((result) => result.data()),
    );
    const hits = urls.flatMap(({ url }) =>
      themes.filter((t) => themePath(t.slug) === url),
    );
    return [...new Set([...exact, ...hits])];
  } catch {
    index = undefined;
    return exact;
  }
}

function Chip({ theme }: { theme: Theme }) {
  return (
    <span
      className="match-chip"
      style={{
        background: themeChip(theme),
      }}
    />
  );
}

function Row({
  value,
  href,
  icon,
  label,
  meta,
}: {
  value: string;
  href: string;
  icon: ReactNode;
  label: string;
  meta?: string;
}) {
  return (
    <CommandItem
      value={value}
      onSelect={() => location.assign(href)}
      className="gap-3 py-2"
    >
      {icon}
      <span className="truncate">{label}</span>
      <span
        data-slot="command-shortcut"
        className="ml-auto flex items-center gap-2 text-xs text-muted-foreground"
      >
        {meta}
        <ArrowRightIcon className="hidden size-3.5 text-foreground group-data-selected/command-item:block" />
      </span>
    </CommandItem>
  );
}

/** Quick search, opened with Ctrl K / ⌘ K or any .quick-trigger element. */
export default function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [themes, setThemes] = useState<Theme[]>([]);
  const [hits, setHits] = useState<Theme[]>([]);
  const [creatorIndex, setCreatorIndex] = useState<CreatorIndex>({
    themes: [],
    creators: [],
  });
  const [failed, setFailed] = useState(false);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    for (const key of document.querySelectorAll("[data-shortcut]"))
      key.textContent = shortcutLabel();
    function show() {
      returnTo.current = document.activeElement as HTMLElement;
      setOpen(true);
    }
    function click(event: MouseEvent) {
      if ((event.target as Element).closest(".quick-trigger")) {
        event.preventDefault();
        show();
      }
    }
    function key(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => {
          if (!current)
            returnTo.current = document.activeElement as HTMLElement;
          return !current;
        });
      }
    }
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, []);

  useEffect(() => {
    if (!open || themes.length) return;
    loadCatalog().then(setThemes, () => setFailed(true));
    // Creators' themes are a bonus here, so search still works without them.
    loadCreators().then(setCreatorIndex, () => {});
  }, [open, themes.length]);

  useEffect(() => {
    if (!query.trim() || !themes.length) {
      setHits([]);
      return;
    }
    let active = true;
    findThemes(query, themes).then((found) => active && setHits(found));
    return () => {
      active = false;
    };
  }, [query, themes]);

  const term = fold(query);
  const families = useMemo(() => {
    const seen = new Map<string, { id: string; name: string; count: number }>();
    for (const t of themes) {
      const entry = seen.get(t.family) ?? {
        id: t.family,
        name: t.familyName,
        count: 0,
      };
      entry.count++;
      seen.set(t.family, entry);
    }
    return [...seen.values()];
  }, [themes]);
  const familyHits = term
    ? families.filter((f) => fold(f.name).includes(term)).slice(0, 4)
    : [];
  const matches = (text: string) =>
    term.split(/\s+/).every((word) => fold(text).includes(word));
  const creatorThemeHits = term
    ? creatorIndex.themes
        .filter((t) => matches(`${t.name} ${t.by} ${t.terms}`))
        .toSorted(
          (a, b) =>
            Number(fold(b.name).startsWith(term)) -
            Number(fold(a.name).startsWith(term)),
        )
        .slice(0, 6)
    : [];
  const creatorHits = term
    ? creatorIndex.creators.filter((c) => matches(c.name)).slice(0, 3)
    : [];
  const pageHits = term
    ? pages.filter((p) => fold(p.label + " " + p.terms).includes(term))
    : pages;
  const themeHits = term ? hits.slice(0, 8) : themes.slice(0, 6);
  // Results arrive asynchronously, so keep the highlight on the first one.
  const first = themeHits[0]
    ? "theme:" + themeHits[0].slug
    : familyHits[0]
      ? "family:" + familyHits[0].id
      : creatorThemeHits[0]
        ? "creator-theme:" + creatorThemeHits[0].path
        : creatorHits[0]
          ? "creator:" + creatorHits[0].path
          : pageHits[0]
            ? "page:" + pageHits[0].href
            : "";
  const [selected, setSelected] = useState("");
  useEffect(() => setSelected(first), [first]);
  const nothing =
    term &&
    !themeHits.length &&
    !familyHits.length &&
    !creatorThemeHits.length &&
    !creatorHits.length &&
    !pageHits.length;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <DialogContent
        showCloseButton={false}
        finalFocus={returnTo}
        className="top-[12dvh] translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 duration-200 ease-out sm:max-w-xl"
      >
        <DialogTitle className="sr-only">Search themes</DialogTitle>
        <DialogDescription className="sr-only">
          Find a theme, creator, family or page. Use the arrow keys to choose
          and Enter to open.
        </DialogDescription>
        <Command
          shouldFilter={false}
          loop
          value={selected}
          onValueChange={setSelected}
          className="rounded-none! p-0"
        >
          <div className="flex items-center gap-2 border-b border-border px-4">
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
            <CommandPrimitive.Input
              value={query}
              onValueChange={setQuery}
              placeholder="Search themes, creators and pages…"
              className="h-12 w-full min-w-0 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className="rounded-sm"
            >
              <Kbd>Esc</Kbd>
            </button>
          </div>
          <CommandList className="max-h-[min(56dvh,420px)] p-1.5">
            {failed && (
              <p className="px-3 py-8 text-center text-muted-foreground">
                Search couldn't load. Check your connection and try again.
              </p>
            )}
            {nothing && (
              <p className="px-3 py-8 text-center text-muted-foreground">
                No results for “{query.trim()}”. Try a family name such as
                Catppuccin or Nord.
              </p>
            )}
            {themeHits.length > 0 && (
              <CommandGroup
                heading={term ? "Color library" : "Recommended themes"}
              >
                {themeHits.map((t) => (
                  <Row
                    key={t.slug}
                    value={"theme:" + t.slug}
                    href={themePath(t.slug)}
                    icon={<Chip theme={t} />}
                    label={t.name}
                    meta={t.familyName}
                  />
                ))}
              </CommandGroup>
            )}
            {familyHits.length > 0 && (
              <CommandGroup heading="Families">
                {familyHits.map((f) => (
                  <Row
                    key={f.id}
                    value={"family:" + f.id}
                    href={"/families/" + f.id + "/"}
                    icon={<LayersIcon />}
                    label={f.name}
                    meta={f.count + (f.count === 1 ? " theme" : " themes")}
                  />
                ))}
              </CommandGroup>
            )}
            {creatorThemeHits.length > 0 && (
              <CommandGroup heading="Themes by creators">
                {creatorThemeHits.map((t) => (
                  <Row
                    key={t.path}
                    value={"creator-theme:" + t.path}
                    href={t.path}
                    icon={<SparklesIcon />}
                    label={t.name}
                    meta={"by " + t.by}
                  />
                ))}
              </CommandGroup>
            )}
            {creatorHits.length > 0 && (
              <CommandGroup heading="Creators">
                {creatorHits.map((c) => (
                  <Row
                    key={c.path}
                    value={"creator:" + c.path}
                    href={c.path}
                    icon={<UserIcon />}
                    label={c.name}
                    meta={c.count + (c.count === 1 ? " theme" : " themes")}
                  />
                ))}
              </CommandGroup>
            )}
            {pageHits.length > 0 && (
              <CommandGroup heading="Pages">
                {pageHits.map((p) => (
                  <Row
                    key={p.href}
                    value={"page:" + p.href}
                    href={p.href}
                    icon={p.icon ?? <FileTextIcon />}
                    label={p.label}
                  />
                ))}
              </CommandGroup>
            )}
          </CommandList>
          <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <KbdGroup>
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
              </KbdGroup>
              Navigate
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              Open
            </span>
            {term && (
              <a
                className="ml-auto hover:text-foreground"
                href={
                  "/?" + new URLSearchParams({ q: query.trim() }) + "#archive"
                }
              >
                Show all matches in the library
              </a>
            )}
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
