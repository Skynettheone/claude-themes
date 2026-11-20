import { useEffect, useState } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { getChoice, setChoice, type ThemeChoice } from "@/lib/theme";
import { Segmented } from "@/components/islands/Segmented";

/** Light, dark or follow the device. */
export default function ThemeSwitch() {
  const [choice, setLocal] = useState<ThemeChoice>("system");
  useEffect(() => {
    setLocal(getChoice());
    const sync = (event: Event) =>
      setLocal((event as CustomEvent<ThemeChoice>).detail);
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);
  return (
    <Segmented
      label="Site appearance"
      value={choice}
      onChange={setChoice}
      options={[
        { value: "light", label: "Light", icon: <SunIcon />, iconOnly: true },
        { value: "dark", label: "Dark", icon: <MoonIcon />, iconOnly: true },
        {
          value: "system",
          label: "System",
          icon: <MonitorIcon />,
          iconOnly: true,
        },
      ]}
    />
  );
}
