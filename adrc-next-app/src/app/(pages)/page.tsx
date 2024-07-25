"use client";
import Link from "next/link";
import { useAuthContext } from "../contexts";

export default function Home() {
  const { authPages } = useAuthContext();

  return (
    <main className="mt-[80px] min-w-[640px] space-y-5 sm:overflow-auto">
      <section id="homeTitle" className="px-5">
        <div className="flex h-32 items-center border-4 border-double bg-charcoal pt-4 md:pt-12">
          <h1 className="pl-8 text-white">Shiley-Marcos Alzheimer&apos;s Disease Research Center</h1>
          <hr className="mx-8 flex-1 border-2 border-white" />
        </div>
      </section>
      <section id="homeNav" className="px-5">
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
                  <Link href={link} className={commonClasses}>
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
