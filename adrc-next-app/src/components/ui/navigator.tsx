"use client";

import { Dispatch, HTMLProps, SetStateAction, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useTabState } from "@/lib/hooks";
import { DefaultTab } from "./DefaultTab";
import { useAuthContext } from "@/app/contexts";
import { ALLOWED_MAIN_PAGES, AUTH_READONLY_TABS } from "@/app/constants";
import { useRouter, usePathname } from "next/navigation";
import LoadingSpinner from "./LoadingSpinner";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

export default function Navigator<ALLOWED_TABS extends string>({
  defaultTab,
  reloadTab,
  tabMappings,
  wipMapping,
  className,
  tabClasses,
  currTabClass,
  selectionClass,
  setReload,
  isContactsTab,
  setContactType,
  id,
  page,
}: {
  defaultTab: ALLOWED_TABS;
  reloadTab?: string;
  tabMappings: { [key in ALLOWED_TABS]: () => React.ReactNode };
  wipMapping?: { [key in ALLOWED_TABS]: boolean };
  className?: HTMLProps<HTMLElement>["className"];
  tabClasses?: HTMLProps<HTMLElement>["className"];
  currTabClass?: HTMLProps<HTMLElement>["className"];
  selectionClass?: HTMLProps<HTMLElement>["className"];
  setReload?: Dispatch<SetStateAction<boolean>>;
  isContactsTab?: boolean;
  setContactType?: Dispatch<SetStateAction<string>>;
  id?: number;
  page?: ALLOWED_MAIN_PAGES;
}) {
  // state management of selected tabs w/ custom hook
  const allowedTabs = Object.keys(tabMappings);
  const router = useRouter();
  const [currTab, setCurrTab] = useTabState(defaultTab, allowedTabs, reloadTab);

  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setLoading(false);
  }, [searchParams]);

  // set readonly auth context based off authLevel, page, and tab
  const { authLevel, setIsReadonlyTab } = useAuthContext();

  useEffect(() => {
    if (page) {
      const readonlyTabs = (AUTH_READONLY_TABS[authLevel][page] ?? []) as string[];
      setIsReadonlyTab(readonlyTabs.includes(currTab));
    }
  }, [authLevel, currTab, page, setIsReadonlyTab]);

  const setTab = (tab: string) => {
    setLoading(true);
    setCurrTab(tab);
    setReload && setReload(false);
  };

  // extend classes w/ passed in params using tailwind merge
  tabClasses = cn(
    "flex-1 p-1 px-2 border border-black hover:bg-light-cyan min-w-0 max-w-min",
    tabClasses,
    isContactsTab ? "bg-gray-300 border-b-0" : "bg-white border-l-0",
  );
  className = cn("flex bg-charcoal z-20", page ? "w-full left-0 right-0" : "", className ? className : " ");
  currTabClass = cn(
    currTabClass,
    "border-b-pearl",
    isContactsTab
      ? "bg-white border border-black border-b-1 border-t-1 border-l-1 border-r-1 border-b-white z-20"
      : "bg-pearl",
  );

  return (
    <section>
      {loading && <LoadingSpinner />}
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
                  setTab(tab);
                  if (isContactsTab) {
                    setContactType!(tab);
                    setReload!(false);
                  }
                }}
              >
                {`${wipMapping && wipMapping[tab as ALLOWED_TABS] ? "⚠️" : ""} ${tab}`}
              </button>
            </li>
          ))}
      </ul>
      <div className="max-h-[calc(90vh-18rem)] !max-w-screen-3xl flex-1 overflow-y-auto !px-0 4xl:container lg:max-h-[calc(90vh-10rem)]">
        <div className="">
          <div className={selectionClass}>{id ? tabMappings[currTab as ALLOWED_TABS]() : <DefaultTab />}</div>
        </div>
      </div>
    </section>
  );
}
