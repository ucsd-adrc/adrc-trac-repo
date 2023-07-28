"use client";

import { useState, HTMLProps } from "react";
import { useSearchParams } from "next/navigation";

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
  className = "flex flex-wrap bg-gunmetal",
  tabClasses = "p-1 px-2 border border-l-0 border-black bg-white",
  currTabClass = "!bg-pearl border-b-0",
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

  return (
    <section>
      <ul className={className}>
        {allowedTabs.map((tab) => (
          <li
            key={tab}
            className={tabClasses + " " + (tab == currTab ? currTabClass : "")}
          >
            <button
              type="button"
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
