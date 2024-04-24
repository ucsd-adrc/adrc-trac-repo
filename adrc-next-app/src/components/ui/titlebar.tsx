"use client";

import { usePathname } from "next/navigation";
import { MAIN_PAGES } from "@/app/constants";
import ProtectedLink from "./ProtectedLink";

export default function Titlebar() {
  const pathname = usePathname();
  return (
    <nav className="bg-gunmetal py-4 bg-blend-darken">
      <ol className="container flex gap-3">
        {Object.entries(MAIN_PAGES).map(([page, href]) => {
          const isActive = pathname == href;
          const commonClasses =
            "p-2 rounded text-white text-lg hover:bg-charcoal" + (isActive && "bg-charcoal font-bold");
          return (
            <li key={page} className="">
              {href === MAIN_PAGES.Administration ? (
                <a title="admin login" target="_blank" rel="noreferrer noopener" href={href} className={commonClasses}>
                  {page}
                </a>
              ) : (
                <ProtectedLink href={href} className={commonClasses}>
                  {page}
                </ProtectedLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
