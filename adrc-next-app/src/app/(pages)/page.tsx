"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthContext } from "../contexts";
import NIH_Logo from "../../../public/nih-nia-logo.svg";
import UCSD_ADRC_Logo from "../../../public/UCSD-ADRC-logo.jpg";

import Image from "next/image";

export default function Home() {
  const { authPages } = useAuthContext();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  return (
    <main className="min-w-[640px] min-w-full space-y-5 sm:overflow-auto">
      <section id="homeTitle" className=" flex flex-col bg-[#FFF]">
        <section className="container flex h-[110px] flex-row items-end justify-between overflow-hidden bg-[#FFF] pb-5 pt-5">
          <Image className="h-16 w-auto" src={NIH_Logo} alt="NIH Logo" />
          <Image className="h-16 w-auto" src={UCSD_ADRC_Logo} alt="UCSD ADRC Logo" />
        </section>
        <div className="flex w-full bg-gradient-to-r from-[#29495B] to-[#579BC1] p-[2rem]">          
          <div className="container">
            <h1 className="p-4 text-9xl font-bold text-white drop-shadow-md">TRAC</h1>
            <h1 className="p-4 text-5xl text-white drop-shadow-md">Tracking, Recruitment, and Consents</h1>
          </div>
        </div>
      </section>

    {loading && (
        <div className="fixed top-0 left-0 z-50 flex h-screen w-screen items-center justify-center bg-black bg-opacity-30">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent" />
        </div>
      )}
      
      <section id="homeNav" className="m-5 ml-[2rem] mr-[2rem] rounded-md bg-[#FFF] p-4 4xl:container">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4 whitespace-nowrap">
          {Object.entries(authPages).map(([tabName, link]) => {
            const commonClasses =
              "btn btn-padding bg-charcoal hover:bg-gunmetal text-white " +
              (tabName.length > 21 ? "whitespace-break-spaces text-center " : " ");

            return (
              <div key={tabName} className={link.match(/\/$|\#/) ? "hidden" : "flex-initial space-y-2"}>
                {link === authPages.Administration ? (
                  <a
                    title="admin login"
                    target="_blank"
                    rel="noreferrer noopener"
                    href={link}
                    className={commonClasses}
                  >
                    {tabName}
                  </a>
                ) : (
                  <Link href={link} className={commonClasses} onClick={() => setLoading(true)}>
                  {tabName}
                </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
