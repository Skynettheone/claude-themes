import { useEffect, useId, useState } from "react";
import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { filtersFromUrl, noFilters, type Filters } from "@/lib/filters";
import { shortcutLabel } from "@/lib/shortcut";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

function Choice({
  label,
  value,
  items,
  onChange,
  width = "min-w-32",
}: {
  label: string;
  value: string;
  items: Option[];
  onChange: (value: string) => void;
  /** Minimum trigger width; the menu opens at this width. */
  width?: string;
}) {
  const id = useId();
  return (
    <div className="control">
      <span id={id}>{label}</span>
      <Select
        items={items}
        value={value}
        onValueChange={(next) => onChange(String(next))}
      >
        <SelectTrigger aria-labelledby={id} className={cn("w-full", width)}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          alignItemWithTrigger={false}
          align="start"
          className="max-h-72"
        >
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** Search and filters. Sends "gallery:filters" to scripts/gallery.ts and listens for "gallery:reset". */
export default function GalleryFilters({
  families,
  placeholder,
}: {
  families?: Option[];
  placeholder: string;
}) {
  const [filters, setFilters] = useState<Filters>(noFilters);
  const [shortcut, setShortcut] = useState("Ctrl K");
  useEffect(() => {
    setFilters(filtersFromUrl());
    setShortcut(shortcutLabel());
    const reset = () => setFilters(noFilters);
    window.addEventListener("gallery:reset", reset);
    return () => window.removeEventListener("gallery:reset", reset);
  }, []);
  function update(change: Partial<Filters>) {
    const next = { ...filters, ...change };
    setFilters(next);
    window.dispatchEvent(new CustomEvent("gallery:filters", { detail: next }));
  }
  return (
    <div className="toolbar">
      <InputGroup className="search">
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          id="query"
          type="search"
          aria-label="Search themes"
          placeholder={placeholder}
          value={filters.q}
          onChange={(event) => update({ q: event.target.value })}
        />
        <InputGroupAddon align="inline-end">
          <button
            type="button"
            className="quick-trigger rounded-sm"
            aria-label="Open quick search"
          >
            <Kbd>{shortcut}</Kbd>
          </button>
        </InputGroupAddon>
      </InputGroup>
      {families && (
        <Choice
          label="Family"
          width="min-w-44"
          value={filters.family}
          items={[{ value: "all", label: "All" }, ...families]}
          onChange={(family) => update({ family })}
        />
      )}
      <Choice
        label="Appearance"
        value={filters.mode}
        items={[
          { value: "all", label: "All" },
          { value: "Dark", label: "Dark" },
          { value: "Light", label: "Light" },
          { value: "System", label: "System" },
        ]}
        onChange={(mode) => update({ mode })}
      />
      <Choice
        label="Sort"
        value={filters.sort}
        items={[
          { value: "popular", label: "Recommended" },
          { value: "name", label: "Name" },
        ]}
        onChange={(sort) => update({ sort })}
      />
    </div>
  );
}
