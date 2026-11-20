import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
  /** Show only the icon; the label is still announced. */
  iconOnly?: boolean;
}

/**
 * A pill switch on shadcn's Toggle Group with one sliding highlight. Until the highlight has
 * been measured, the selected option paints its own, so the server render never looks empty.
 */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; width: number } | null>(null);
  // Enable the transition after the first placement so the highlight doesn't sweep in on load.
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const group = root.current;
    if (!group) return;
    const place = () => {
      const pressed = group.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (pressed)
        setThumb({ x: pressed.offsetLeft, width: pressed.offsetWidth });
    };
    place();
    const frame = requestAnimationFrame(() => setAnimate(true));
    const observer = new ResizeObserver(place);
    observer.observe(group);
    document.fonts?.ready.then(place);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value]);

  const pill =
    "bg-background shadow-[inset_0_0_0_1px_var(--border)] dark:bg-card";
  return (
    <ToggleGroup
      ref={root}
      aria-label={label}
      value={[value]}
      onValueChange={(next) => {
        if (next[0]) onChange(next[0] as T);
      }}
      size="sm"
      spacing={0.5}
      className={cn(
        // Inset-shadow outlines take no layout space, so the highlight stays centered at any zoom.
        "relative rounded-full bg-muted p-[3px] shadow-[inset_0_0_0_1px_var(--border)]",
        className,
      )}
    >
      {thumb && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-[3px] bottom-[3px] left-0 rounded-full",
            pill,
            animate &&
              "transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          )}
          style={{ transform: `translateX(${thumb.x}px)`, width: thumb.width }}
        />
      )}
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          aria-label={option.iconOnly ? option.label : undefined}
          title={option.iconOnly ? option.label : undefined}
          className={cn(
            "relative z-10 flex-1 rounded-full px-3 text-muted-foreground transition-colors duration-200 hover:bg-transparent hover:text-foreground aria-pressed:text-foreground",
            thumb
              ? "aria-pressed:bg-transparent"
              : cn(
                  "aria-pressed:bg-background aria-pressed:shadow-[inset_0_0_0_1px_var(--border)]",
                  "dark:aria-pressed:bg-card",
                ),
            option.iconOnly && "px-2",
          )}
        >
          {option.icon}
          {!option.iconOnly && option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
