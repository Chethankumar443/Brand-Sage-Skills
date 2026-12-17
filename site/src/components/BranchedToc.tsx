import { useEffect, useState } from "react";
import BranchedMenu from "@/components/reactbits/BranchedMenu";

export interface TocBranchItem {
  label: string;
  value?: string;
  children?: Array<{ value: string; label: string }>;
}

interface BranchedTocProps {
  items: TocBranchItem[];
  defaultOpen?: number[];
  defaultActive?: string;
}

export default function BranchedToc({
  items,
  defaultOpen = [0],
  defaultActive = "",
}: BranchedTocProps) {
  const [active, setActive] = useState(defaultActive);

  useEffect(() => {
    const ids: string[] = [];
    for (const item of items) {
      if (item.value) ids.push(item.value);
      if (item.children) {
        for (const child of item.children) ids.push(child.value);
      }
    }

    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActive(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0.01 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const handleSelect = (value: string) => {
    setActive(value);
    const el = document.getElementById(value);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${value}`);
    }
  };

  return (
    <BranchedMenu
      items={items}
      defaultOpen={defaultOpen}
      activeValue={active}
      onSelect={handleSelect}
      color="var(--ink)"
      accentColor="var(--green)"
      lineColor="var(--line-strong)"
      width={260}
      rowHeight={34}
      indent={32}
      trunk={10}
      radius={8}
    />
  );
}
