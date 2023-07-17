"use client";
import { SUBJECT_TABS, ALLOWED_SUBJECT_TABS } from "@/app/constants";
import { useState } from "react";

interface NavbarEventTarget extends EventTarget {
  innerText: ALLOWED_SUBJECT_TABS;
}
interface NavbarMouseEvent extends React.MouseEvent<HTMLButtonElement> {
  target: NavbarEventTarget;
}

export function NavbarMini({
  defaultTab,
}: {
  defaultTab: ALLOWED_SUBJECT_TABS;
}) {
  const [currTab, setCurrTab] = useState<ALLOWED_SUBJECT_TABS>(defaultTab);
  const classes = "p-1 border border-black border-l-0";

  return (
    <ul className="flex">
      {SUBJECT_TABS.map((tab: ALLOWED_SUBJECT_TABS) => {
        return (
          <li
            key={tab}
            className={
              classes + (tab === currTab ? " bg-pearl border-b-0" : " bg-white")
            }
          >
            <button
              className="bg-transparent"
              onClick={(event: NavbarMouseEvent) => {
                setCurrTab(event.target.innerText);
              }}
            >
              {tab}
            </button>
          </li>
        );
      })}
      <li className=" flex-grow bg-charcoal"></li>
    </ul>
  );
}
