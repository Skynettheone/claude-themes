import { useEffect, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { loadCatalog } from "../lib/clientCatalog";
import { fold, themePath, type Theme } from "../lib/model";

interface SearchIndex {
  search(
    query: string,
  ): Promise<{ results: { data(): Promise<{ url: string }> }[] }>;
}
let index: Promise<SearchIndex> | undefined;
async function find(query: string) {
  const themes = await loadCatalog();
  const term = fold(query);
  const exact = themes.filter((t) =>
    fold(t.name + " " + t.slug + " " + t.familyName).includes(term),
  );
  if (!term) return exact.slice(0, 10);
  const rank = (t: Theme) =>
    fold(t.name) === term ? 0 : fold(t.name).startsWith(term) ? 1 : 2;
  exact.sort((a, b) => rank(a) - rank(b));
  if (import.meta.env.DEV || exact.length >= 10) return exact.slice(0, 10);
  try {
    const path = "/pagefind/pagefind.js";
    index ??= import(/* @vite-ignore */ path);
    const { results } = await (await index!).search(query);
    const urls = await Promise.all(
      results.slice(0, 10).map((result) => result.data()),
    );
    const hits = urls.flatMap(({ url }) =>
      themes.filter((t) => themePath(t.slug) === url),
    );
    return [...new Set([...exact, ...hits])].slice(0, 10);
  } catch {
    index = undefined;
    return exact;
  }
}
export default function Finder() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Theme[]>([]);
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement>(null);
  useEffect(() => {
    function show() {
      trigger.current = document.activeElement as HTMLElement;
      setQuery(document.querySelector<HTMLInputElement>("#query")?.value || "");
      setOpen(true);
    }
    function click(event: MouseEvent) {
      if ((event.target as Element).closest(".quick-trigger")) show();
    }
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!open) show();
      }
    }
    document.querySelectorAll("[data-shortcut]").forEach((key) => {
      key.textContent = /Macintosh|iPhone|iPad/.test(navigator.userAgent)
        ? "⌘ K"
        : "Ctrl K";
    });
    document.addEventListener("click", click);
    document.addEventListener("keydown", shortcut);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", shortcut);
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    let active = true;
    setHits([]);
    setStatus("Searching…");
    setSelected(0);
    find(query).then(
      (matches) => {
        if (active) {
          setHits(matches);
          setStatus(matches.length ? "" : "No matching themes.");
        }
      },
      () => {
        if (active) setStatus("Search could not load. Close and try again.");
      },
    );
    return () => {
      active = false;
    };
  }, [query, open]);
  useEffect(() => {
    document
      .getElementById("match-" + selected)
      ?.scrollIntoView({ block: "nearest" });
  }, [selected]);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="finder-backdrop" />
        <Dialog.Popup id="finder" initialFocus={input} finalFocus={trigger}>
          <div className="finder-head">
            <Dialog.Title id="finder-label">Search themes</Dialog.Title>
            <Dialog.Close id="close-finder" aria-label="Close search">
              Esc
            </Dialog.Close>
          </div>
          <input
            id="quick-query"
            ref={input}
            type="search"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="true"
            aria-controls="matches"
            aria-labelledby="finder-label"
            aria-activedescendant={
              hits.length ? "match-" + selected : undefined
            }
            autoComplete="off"
            placeholder="Search all themes by name or family…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (!hits.length || e.nativeEvent.isComposing) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setSelected(
                  (selected + hits.length + (e.key === "ArrowDown" ? 1 : -1)) %
                    hits.length,
                );
              } else if (e.key === "Enter") {
                e.preventDefault();
                location.assign(themePath(hits[selected].slug));
              }
            }}
          />
          <p id="match-count" role="status">
            {status || hits.length + " suggestions"}
          </p>
          <div id="matches" role="listbox" aria-label="Matching themes">
            {hits.map((theme, i) => (
              <a
                role="option"
                aria-selected={selected === i}
                tabIndex={-1}
                className="match"
                id={"match-" + i}
                key={theme.slug}
                href={themePath(theme.slug)}
                onPointerMove={() => setSelected(i)}
              >
                <span
                  className="match-chip"
                  style={{
                    background:
                      "linear-gradient(135deg," +
                      theme.colors[0] +
                      " 50%," +
                      theme.colors[2] +
                      " 50%)",
                  }}
                />
                <strong>{theme.name}</strong>
                <small>{theme.familyName}</small>
              </a>
            ))}
          </div>
          <a href={"/?" + new URLSearchParams({ q: query }) + "#archive"}>
            Browse the library →
          </a>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
