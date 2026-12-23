import { useEffect, useMemo, useRef, useState } from "react";
import { Command as CommandPrimitive } from "cmdk";
import {
  ArrowRightIcon,
  BookOpenIcon,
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

/** How well a name matches: whole, from its start, from a word's start, anywhere, not at all. */
function rankOf(name: string, term: string) {
  const text = fold(name);
  if (text === term) return 0;
  if (text.startsWith(term)) return 1;
  if (text.includes(" " + term)) return 2;
  return text.includes(term) ? 3 : 4;
}
/** Name and slug matches first, then Pagefind's full-text hits. */
async function findThemes(query: string, themes: Theme[]) {
  const term = fold(query);
  const exact = themes
    .filter((t) =>
      fold(t.name + " " + t.slug + " " + t.familyName).includes(term),
    )
    .sort((a, b) => rankOf(a.name, term) - rankOf(b.name, term));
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

interface RowProps {
  value: string;
  href: string;
  icon: ReactNode;
  label: string;
  meta?: string;
}
function Row({ value, href, icon, label, meta }: RowProps) {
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
        .toSorted((a, b) => rankOf(a.name, term) - rankOf(b.name, term))
        .slice(0, 6)
    : [];
  const creatorHits = term
    ? creatorIndex.creators.filter((c) => matches(c.name)).slice(0, 3)
    : [];
  const pageHits = term
    ? pages.filter((p) => fold(p.label + " " + p.terms).includes(term))
    : pages;
  const themeHits = term ? hits.slice(0, 8) : themes.slice(0, 6);
  const groups: { heading: string; rows: (RowProps & { rank: number })[] }[] = [
    {
      heading: term ? "Color library" : "Recommended themes",
      rows: themeHits.map((t) => ({
        value: "theme:" + t.slug,
        href: themePath(t.slug),
        icon: <Chip theme={t} />,
        label: t.name,
        meta: t.familyName,
        rank: rankOf(t.name, term),
      })),
    },
    {
      heading: "Families",
      rows: familyHits.map((f) => ({
        value: "family:" + f.id,
        href: "/families/" + f.id + "/",
        icon: <LayersIcon />,
        label: f.name,
        meta: f.count + (f.count === 1 ? " theme" : " themes"),
        rank: rankOf(f.name, term),
      })),
    },
    {
      heading: "Themes by creators",
      rows: creatorThemeHits.map((t) => ({
        value: "creator-theme:" + t.path,
        href: t.path,
        icon: <SparklesIcon />,
        label: t.name,
        meta: "by " + t.by,
        rank: rankOf(t.name, term),
      })),
    },
    {
      heading: "Creators",
      rows: creatorHits.map((c) => ({
        value: "creator:" + c.path,
        href: c.path,
        icon: <UserIcon />,
        label: c.name,
        meta: c.count + (c.count === 1 ? " theme" : " themes"),
        rank: rankOf(c.name, term),
      })),
    },
    {
      heading: "Pages",
      rows: pageHits.map((p) => ({
        value: "page:" + p.href,
        href: p.href,
        icon: p.icon,
        label: p.label,
        rank: 5,
      })),
    },
  ];
  // The group with the best match leads. Otherwise they keep the order above.
  const shown = groups
    .filter((group) => group.rows.length)
    .toSorted((a, b) => a.rows[0].rank - b.rows[0].rank);
  // Results arrive asynchronously, so keep the highlight on the first one.
  const first = shown[0]?.rows[0].value ?? "";
  const [selected, setSelected] = useState("");
  useEffect(() => setSelected(first), [first]);
  const nothing = term && !shown.length;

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
            {shown.map(({ heading, rows }) => (
              <CommandGroup key={heading} heading={heading}>
                {rows.map(({ rank: _, ...row }) => (
                  <Row key={row.value} {...row} />
                ))}
              </CommandGroup>
            ))}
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
