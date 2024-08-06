"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthContext } from "@/app/contexts";

export default function Titlebar() {
  const { authPages, isReadonlyTab, authLevel } = useAuthContext();

  const pathname = usePathname();
  const commonClasses = "p-2 rounded text-white text-lg hover:bg-charcoal flex ";
  const activeClasses = "bg-charcoal font-bold";
  return (
    <>
      <h1>Current tab is readonly: {isReadonlyTab ? "yes" : "no"}</h1>
      <h1>AuthLevel: {authLevel}</h1>
      {/* <nav className="fixed top-0 z-[1000] h-auto min-w-full bg-gunmetal py-3 bg-blend-darken"> */}
      <nav className="bg-gunmetal py-4 bg-blend-darken">
        <ol className="container flex gap-3 text-center">
          {Object.entries(authPages).map(([page, href]) => {
            const isActive = pathname == href;
            return (
              <li key={page} className="">
                {href === authPages.Administration ? (
                  <a
                    title="admin login"
                    target="_blank"
                    rel="noreferrer noopener"
                    href={href}
                    className={commonClasses}
                  >
                    {page}
                  </a>
                ) : (
                  <Link href={href} className={commonClasses + (isActive && activeClasses)}>
                    {page}
                  </Link>
                )}
              </li>
            );
          })}
          <li>
            <button
              title="sign out"
              type="button"
              className={cn(commonClasses)}
              onClick={() =>
                fetch("/api/logout", { method: "DELETE" })
                  .then((response) => {
                    if (response.status === 200) {
                      toast("Session expired", {
                        description: "Please refresh to complete signout process",
                        duration: Infinity,
                        dismissible: false,
                        action: {
                          label: "Refresh Now",
                          onClick: () => window.location.reload(),
                        },
                        position: "top-center",
                      });
                    }
                  })
                  .catch((err) => toast.error(`Encountered error while logging out: ${err}`))
              }
            >
              Sign Out
            </button>
          </li>
        </ol>
      </nav>
    </>
  );
}
