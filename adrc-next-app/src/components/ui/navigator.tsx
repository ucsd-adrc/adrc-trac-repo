"use client";

import { useState, HTMLProps, useEffect, useCallback } from "react";
import { ReadonlyURLSearchParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navigator<ALLOWED_TABS extends string, T>({
  defaultTab,
  tabMappings,
  className,
  tabClasses,
  currTabClass,
  selectionClass,
  data,
}: {
  defaultTab: ALLOWED_TABS;
  tabMappings: { [key in ALLOWED_TABS]: (data?: T) => React.ReactNode };
  className?: HTMLProps<HTMLElement>["className"];
  tabClasses?: HTMLProps<HTMLElement>["className"];
  currTabClass?: HTMLProps<HTMLElement>["className"];
  selectionClass?: HTMLProps<HTMLElement>["className"];
  data?: T
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const allowedTabs = Object.keys(tabMappings);

  // extend classes w/ passed in params using tailwind merge
  tabClasses = cn("flex-1 p-1 px-2 border border-l-0 border-black bg-white hover:bg-light-cyan min-w-0 max-w-min", tabClasses)
  className = cn("flex bg-charcoal", className)
  currTabClass = cn(currTabClass, "bg-pearl border-b-pearl")

  // type check "tab" queryParam before setting currTab (defaultTab if not valid)
  const getQueriedTab = useCallback((searchParams: ReadonlyURLSearchParams): ALLOWED_TABS => {
    let queriedTab = searchParams.get("tab") as ALLOWED_TABS
    return allowedTabs.includes(queriedTab) ? queriedTab : defaultTab
  }, [allowedTabs, defaultTab])

  // initialize currTab on initialize load
  const [currTab, setCurrTab] = useState<ALLOWED_TABS>(getQueriedTab(searchParams))

  // set currTab on queryParam change
  useEffect(() => {
    setCurrTab(getQueriedTab(searchParams))
  }, [searchParams, getQueriedTab])

  return (
    <section>
      <ul className={className}>
        {allowedTabs.map((tab) => (
          <li
            key={tab}
            className={cn(tabClasses, (tab == currTab && currTabClass))}
          >
            <button
              title={tab}
              type="button"
              className="w-full truncate"
              onClick={() => {
                router.push(`${pathname}?tab=${tab}`)
              }}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
      <div className={selectionClass}>
        {tabMappings[currTab](data)}
      </div>
    </section>
  );
}
