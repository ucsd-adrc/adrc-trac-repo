"use client";

import { usePathname } from "next/navigation";
import { MAIN_PAGES } from "@/app/constants";
import Link from "next/link";

export default function Titlebar() {
  const pathname = usePathname();
  return (
    <nav className="py-4 bg-gunmetal bg-blend-darken">
      <ol className="container flex gap-3">
        {Object.entries(MAIN_PAGES).map(([page, href]) => {
          const isActive = pathname == href;
          const commonClasses = "p-2 rounded text-white text-lg hover:bg-charcoal" + (isActive && "bg-charcoal font-bold")
          return <li key={page} className="">
            {
              href === MAIN_PAGES.Administration ? (
                <a 
                  title="admin login" 
                  target="_blank" 
                  rel="noreferrer noopener" 
                  href={href} 
                  className={commonClasses}>
                  {page}
                </a>
              ) : (
                <Link
                  href={href}
                  className={commonClasses}
                >
                  {page}
                </Link>
              )
            }
          </li>
        })}
      </ol>
    </nav>
  );
}
