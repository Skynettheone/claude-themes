import { useEffect, useState } from "react";
import { LayoutGridIcon, ListIcon } from "lucide-react";
import { Segmented } from "@/components/islands/Segmented";

type Layout = "gallery" | "list";

function apply(layout: Layout) {
  document
    .querySelector("#rows")
    ?.classList.toggle("compact", layout === "list");
}

/** Gallery cards or a compact list, remembered for the visit. */
export default function LayoutToggle() {
  const [layout, setLayout] = useState<Layout>("gallery");
  useEffect(() => {
    let saved: Layout = "gallery";
    try {
      if (sessionStorage.getItem("layout") === "list") saved = "list";
    } catch {}
    setLayout(saved);
    apply(saved);
  }, []);
  return (
    <Segmented
      label="Layout"
      value={layout}
      onChange={(value) => {
        setLayout(value);
        apply(value);
        try {
          sessionStorage.setItem("layout", value);
        } catch {}
      }}
      options={[
        { value: "gallery", label: "Gallery", icon: <LayoutGridIcon /> },
        { value: "list", label: "List", icon: <ListIcon /> },
      ]}
    />
  );
}
