import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isDark, setChoice } from "@/lib/theme";

const swap =
  "absolute transition-[opacity,rotate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/** Light/dark switch. Both icons render and the .dark class picks one, so server and client match. */
export default function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      onClick={() => setChoice(isDark() ? "light" : "dark")}
    >
      <SunIcon
        aria-hidden="true"
        className={`${swap} scale-50 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}
      />
      <MoonIcon
        aria-hidden="true"
        className={`${swap} scale-100 rotate-0 opacity-100 dark:scale-50 dark:rotate-90 dark:opacity-0`}
      />
    </Button>
  );
}
