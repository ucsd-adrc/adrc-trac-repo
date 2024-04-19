"use client";

import { HTMLProps } from "react";
import { cn } from "@/lib/utils";
import { useTabState } from "@/lib/hooks";

export default function Navigator<ALLOWED_TABS extends string>({
  defaultTab,
  tabMappings,
  className,
  tabClasses,
  currTabClass,
  selectionClass,
}: {
  defaultTab: ALLOWED_TABS;
  tabMappings: { [key in ALLOWED_TABS]: () => React.ReactNode };
  className?: HTMLProps<HTMLElement>["className"];
  tabClasses?: HTMLProps<HTMLElement>["className"];
  currTabClass?: HTMLProps<HTMLElement>["className"];
  selectionClass?: HTMLProps<HTMLElement>["className"];
}) {
  // state management of selected tabs w/ custom hook
  const allowedTabs = Object.keys(tabMappings);
  const [currTab, setCurrTab] = useTabState(defaultTab, allowedTabs);

  // extend classes w/ passed in params using tailwind merge
  tabClasses = cn(
    "flex-1 p-1 px-2 border border-l-0 border-black bg-white hover:bg-light-cyan min-w-0 max-w-min",
    tabClasses,
  );
  className = cn("flex bg-charcoal", className);
  currTabClass = cn(currTabClass, "bg-pearl border-b-pearl");

  return (
    <section>
      <ul className={className}>
        {Object.keys(tabMappings)
          .filter((tab) => tab)
          .map((tab) => (
            <li key={tab} className={cn(tabClasses, tab == currTab && currTabClass)}>
              <button
                title={tab}
                type="button"
                className="w-full truncate"
                onClick={() => {
                  setCurrTab(tab);
                }}
              >
                {tab}
              </button>
            </li>
          ))}
      </ul>
      <div className={selectionClass}>{tabMappings[currTab as ALLOWED_TABS]()}</div>
    </section>
  );
}
