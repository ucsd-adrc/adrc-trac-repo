"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthContext } from "@/app/contexts";
import { toast } from "sonner";
import { SHIB_LOGOUT_URL } from "@/app/constants";

import { UserCircleIcon } from "@heroicons/react/24/solid";
import { HTMLProps, useState } from "react";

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
  const { authPages } = useAuthContext();

  const pathname = usePathname();
  const commonClasses = "p-2 rounded text-white text-lg hover:bg-charcoal flex ";
  const activeClasses = "bg-charcoal font-bold";
  return (
    <>
      <nav className="fixed top-0 z-[1000] h-auto min-w-full bg-gunmetal py-3 bg-blend-darken">
        <ol className="flex gap-3 px-5">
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
  const [isFocused, setIsFocused] = useState(false);

  return (
    <li className="relative ml-auto">
      <button
        title="profile"
        type="button"
        className={"flex items-center space-x-2 " + commonClasses + (isFocused ? activeClasses : "")}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <UserCircleIcon className="h-8 w-8 text-gray-300" />
        <span>{adUserName}</span>
      </button>
      {(isHovered || isFocused) && (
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
