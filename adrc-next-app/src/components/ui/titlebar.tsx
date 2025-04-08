"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthContext } from "@/app/contexts";
import { toast } from "sonner";
import { SHIB_LOGOUT_URL } from "@/app/constants";

import { UserCircleIcon } from "@heroicons/react/24/solid";
import { HTMLProps, useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LoadingSpinner from "./LoadingSpinner";

function handleSignOutClick() {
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
    .catch((err) => toast.error(`Encountered error while logging out: ${err}`));
}

export default function Titlebar() {
  const pathname = usePathname();
  const { authPages } = useAuthContext();

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  const pathsToStripParams = ["/protocols", "/subjects", "/staff"];
  const commonClasses = "p-2 rounded text-white text-lg hover:bg-charcoal flex";
  const activeClasses = "bg-charcoal font-bold";
  return (
    <>
      {loading && <LoadingSpinner />}
      <nav className="sticky top-0 z-[1000] h-auto min-w-full bg-gunmetal py-3 bg-blend-darken">
        <ol className="flex gap-3 px-5">
          {Object.entries(authPages).map(([page, href]) => {
            const isActive = pathname === href;
            const shouldStripParams = pathsToStripParams.includes(href);
            if (href === authPages.Administration) {
              return (
                <li key={page}>
                  <a
                    title="admin login"
                    target="_blank"
                    rel="noreferrer noopener"
                    href={href}
                    className={commonClasses + (isActive ? ` ${activeClasses}` : "")}
                    onClick={() => setLoading(true)}
                  >
                    {page}
                  </a>
                </li>
              );
            }

            if (shouldStripParams) {
              return (
                <li key={page}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = href;
                      pathname == authPages.Home || pathname == authPages["Participant Reports"]
                        ? pathname == href
                          ? setLoading(false)
                          : setLoading(true)
                        : setLoading(true);
                    }}
                    className={commonClasses + (isActive ? ` ${activeClasses}` : "")}
                  >
                    {page}
                  </a>
                </li>
              );
            }
            return (
              <li key={page}>
                <Link
                  href={href}
                  className={commonClasses + (isActive ? ` ${activeClasses}` : "")}
                  onClick={() => {
                    pathname == authPages.Home || pathname == authPages["Participant Reports"]
                      ? pathname == href
                        ? setLoading(false)
                        : setLoading(true)
                      : setLoading(true);
                  }}
                >
                  {page}
                </Link>
              </li>
            );
          })}
          <ProfileMenu commonClasses={commonClasses} activeClasses={activeClasses} />
        </ol>
      </nav>
    </>
  );
}

export function ProfileMenu({
  commonClasses,
  activeClasses,
}: {
  commonClasses: HTMLProps<HTMLElement>["className"];
  activeClasses: HTMLProps<HTMLElement>["className"];
}) {
  const { adUserName } = useAuthContext();
  const [isHovered, setIsHover] = useState(false);

  return (
    <li className="relative ml-auto">
      <button
        title="profile"
        type="button"
        className={"flex items-center space-x-2 " + commonClasses}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        <UserCircleIcon className="h-8 w-8 text-gray-300" />
        <span>{adUserName}</span>
      </button>
      {isHovered && (
        <div
          className="absolute right-0 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5"
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          <div className="py-1">
            <a href={SHIB_LOGOUT_URL} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
              Sign Out
            </a>
          </div>
        </div>
      )}
    </li>
  );
}
