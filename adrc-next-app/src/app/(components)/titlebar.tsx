"use client";

import { usePathname } from "next/navigation";
import { MAIN_PAGES, ALLOWED_MAIN_PAGES } from "../constants";
import Link from "next/link";

export default function Titlebar({
  currPage,
}: {
  currPage: ALLOWED_MAIN_PAGES;
}) {
  const pathname = usePathname();
  return (
    <ul className="flex p-3 bg-gunmetal bg-blend-darken gap-3">
      {Object.entries(MAIN_PAGES).map(([page, href]) => {
        const isActive = pathname == href;
        return href == "#" ? undefined : (
          <Link
            key={page}
            href={href}
            className={
              "p-2 rounded text-white text-lg hover:bg-charcoal " +
              (isActive ? "bg-charcoal font-bold" : "")
            }
          >
            {page}
          </Link>
        );
      })}
    </ul>
  );
}
