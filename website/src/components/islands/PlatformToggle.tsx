import { useEffect, useState } from "react";
import { MonitorIcon, SquareTerminalIcon } from "lucide-react";
import { applyPlatform, initialPlatform, type Platform } from "@/lib/platform";
import { Segmented } from "@/components/islands/Segmented";

/** Switches every preview on the page between the desktop app and the terminal. */
export default function PlatformToggle() {
  const [platform, setPlatform] = useState<Platform>("desktop");
  useEffect(() => {
    const start = initialPlatform();
    setPlatform(start);
    applyPlatform(start);
  }, []);
  return (
    <Segmented
      label="Preview platform"
      value={platform}
      onChange={(value) => {
        setPlatform(value);
        applyPlatform(value, true);
      }}
      options={[
        { value: "desktop", label: "Desktop", icon: <MonitorIcon /> },
        { value: "terminal", label: "Terminal", icon: <SquareTerminalIcon /> },
      ]}
    />
  );
}
