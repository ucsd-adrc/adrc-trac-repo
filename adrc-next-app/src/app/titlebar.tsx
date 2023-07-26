"use client";

import { MAIN_PAGES, ALLOWED_MAIN_PAGES } from "./constants";
import Link from "next/link";

export default function Titlebar({
  currPage,
}: {
  currPage: ALLOWED_MAIN_PAGES;
}) {
  return (
    <ul className="flex p-3 bg-gunmetal bg-blend-darken gap-3">
      {MAIN_PAGES.map((page: ALLOWED_MAIN_PAGES) => {
        return (
          <Link
            key={page}
            href={`./${page == "Home" ? "" : page.toLowerCase()}`}
            className={
              "p-2 rounded text-white text-lg hover:bg-charcoal " +
              (currPage == page ? "bg-charcoal font-bold" : "")
            }
          >
            {page}
          </Link>
        );
      })}
    </ul>
  );
}
