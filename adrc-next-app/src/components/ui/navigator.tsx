"use client";

import { useState, HTMLProps } from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavbarEventTarget<ALLOWED_TABS> extends EventTarget {
  innerText: ALLOWED_TABS;
}

interface NavbarMouseEvent<ALLOWED_TABS>
  extends React.MouseEvent<HTMLButtonElement> {
  target: NavbarEventTarget<ALLOWED_TABS>;
}

export default function Navigator<ALLOWED_TABS extends string>({
  defaultTab,
  tabMappings,
  className,
  tabClasses,
  currTabClass,
  selectionClass,
}: {
  defaultTab: ALLOWED_TABS;
  tabMappings: { [key in ALLOWED_TABS]: React.ReactNode };
  className?: HTMLProps<HTMLElement>["className"];
  tabClasses?: HTMLProps<HTMLElement>["className"];
  currTabClass?: HTMLProps<HTMLElement>["className"];
  selectionClass?: HTMLProps<HTMLElement>["className"];
}) {
  // Typecheck "tab" queryParam to set currTab to valid queried tab
  const queriedTab = useSearchParams().get("tab");
  const allowedTabs = Object.keys(tabMappings);
  allowedTabs.includes(queriedTab!) &&
    (defaultTab = queriedTab as ALLOWED_TABS);
  const [currTab, setTab] = useState<ALLOWED_TABS>(defaultTab);

  // extend classes w/ passed in params using tailwind merge
  tabClasses = cn("flex-1 p-1 px-2 border border-l-0 border-black bg-white min-w-0 max-w-min", tabClasses)
  className = cn("flex bg-charcoal", className)
  currTabClass = cn(currTabClass, "bg-pearl border-b-pearl")

  return (
    <section>
      <ul className={className}>
        {allowedTabs.map((tab) => (
          <li
            key={tab}
            className={tabClasses + " " + (tab == currTab ? currTabClass : "")}
          >
            <button
              title={tab}
              type="button"
              className="w-full truncate"
              onClick={(event: NavbarMouseEvent<ALLOWED_TABS>) => {
                setTab(event.target.innerText);
              }}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
      <div className={selectionClass}>{tabMappings[currTab]}</div>
    </section>
  );
}
