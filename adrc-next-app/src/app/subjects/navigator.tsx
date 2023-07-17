"use client";
import React, { SetStateAction, useState } from "react";
import { SUBJECT_TABS, ALLOWED_SUBJECT_TABS } from "@/app/constants";
import { Contacts } from "@/app/subjects/contacts";
import { Recruitments } from "./recruitments";

interface NavbarEventTarget extends EventTarget {
  innerText: ALLOWED_SUBJECT_TABS;
}
interface NavbarMouseEvent extends React.MouseEvent<HTMLButtonElement> {
  target: NavbarEventTarget;
}

function NavbarMini({
  currTab,
  setTab,
}: {
  currTab: ALLOWED_SUBJECT_TABS;
  setTab: React.Dispatch<SetStateAction<ALLOWED_SUBJECT_TABS>>;
}) {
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
                setTab(event.target.innerText);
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

export function Navigator({
  defaultTab,
}: {
  defaultTab: ALLOWED_SUBJECT_TABS;
}) {
  const [currTab, setTab] = useState<ALLOWED_SUBJECT_TABS>(defaultTab);
  const tabs: { [key in ALLOWED_SUBJECT_TABS]: React.ReactNode } = {
    Contacts: <Contacts />,
    Demographics: undefined,
    "Congitive Hx": undefined,
    "Medical Hx": undefined,
    "📖 CONSENTS": undefined,
    "📖 STATUS": undefined,
    "📖 VISITS": undefined,
    "📖 SCORES-BBL": undefined,
    "📖 LAB": undefined,
    "Protocols Assigned": undefined,
    Recruitment: <Recruitments />,
    MAP: undefined,
  };

  return (
    <section>
      <NavbarMini currTab={currTab} setTab={setTab} />
      {tabs[currTab]}
    </section>
  );
}
