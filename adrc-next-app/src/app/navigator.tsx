"use client";

import { SetStateAction, useState, HTMLProps, Key } from "react";

interface NavbarEventTarget<ALLOWED_TABS> extends EventTarget {
  innerText: ALLOWED_TABS;
}

interface NavbarMouseEvent<ALLOWED_TABS>
  extends React.MouseEvent<HTMLButtonElement> {
  target: NavbarEventTarget<ALLOWED_TABS>;
}

function NavbarMini<ALLOWED_TABS extends string>({
  tabs,
  currTab,
  setTab,
  className = "flex flex-wrap bg-gunmetal",
  tabClasses = "p-1 px-2 border border-l-0 border-black bg-white",
  currTabClass = "!bg-pearl border-b-0",
}: {
  tabs: ALLOWED_TABS[];
  currTab: ALLOWED_TABS;
  setTab: React.Dispatch<SetStateAction<ALLOWED_TABS>>;
  className?: HTMLProps<HTMLElement>["className"];
  tabClasses?: HTMLProps<HTMLElement>["className"];
  currTabClass?: HTMLProps<HTMLElement>["className"];
}) {
  return (
    <ul className={className}>
      {tabs.map((tab) => (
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
  );
}

export default function Navigator<ALLOWED_TABS extends string>({
  defaultTab,
  tabMappings,
}: {
  defaultTab: ALLOWED_TABS;
  tabMappings: { [key in ALLOWED_TABS]: React.ReactNode };
}) {
  const [currTab, setTab] = useState<ALLOWED_TABS>(defaultTab);
  const allowedTabs = Object.keys(tabMappings);

  return (
    <section>
      <NavbarMini<ALLOWED_TABS>
        currTab={currTab}
        setTab={setTab}
        tabs={allowedTabs}
      />
      {tabMappings[currTab]}
    </section>
  );
}
