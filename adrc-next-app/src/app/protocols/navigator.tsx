"use client";

import { SetStateAction, useState } from "react";
import { ALLOWED_PROTOCOL_TABS, PROTOCOL_TABS } from "../constants";

interface NavbarEventTarget extends EventTarget {
  innerText: ALLOWED_PROTOCOL_TABS;
}
interface NavbarMouseEvent extends React.MouseEvent<HTMLButtonElement> {
  target: NavbarEventTarget;
}

function NavbarMini({
  currTab,
  setTab,
}: {
  currTab: ALLOWED_PROTOCOL_TABS;
  setTab: React.Dispatch<SetStateAction<ALLOWED_PROTOCOL_TABS>>;
}) {
  const classes =
    "p-1 px-2 border border-blue-700 rounded rounded-b-none border-b-pearl";

  return (
    <ul className="flex flex-wrap">
      {PROTOCOL_TABS.map((tab: ALLOWED_PROTOCOL_TABS) => {
        return (
          <li
            key={tab}
            className={classes + (tab === currTab ? " bg-pearl" : " bg-white")}
          >
            <button
              type="button"
              className="bg-transparent"
              onClick={(event: NavbarMouseEvent) => {
                setTab(event.target.innerText);
              }}
            >
              {tab}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function Navigator({
  defaultTab,
  tabs,
}: {
  defaultTab: ALLOWED_PROTOCOL_TABS;
  tabs: { [key in ALLOWED_PROTOCOL_TABS]: React.ReactNode };
}) {
  const [currTab, setTab] = useState<ALLOWED_PROTOCOL_TABS>(defaultTab);

  return (
    <section>
      <NavbarMini currTab={currTab} setTab={setTab} />
      <div className="p-5 -mt-px border border-blue-700">{tabs[currTab]}</div>
    </section>
  );
}
