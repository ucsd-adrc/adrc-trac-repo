import Link from "next/link";
import { MAIN_PAGES } from "../constants";

export default function Home() {
  return (
    <main className="space-y-5 sm:overflow-auto min-w-[640px]">
      <section id="homeTitle" className="px-5">
        <div className="flex h-32 bg-charcoal border-double border-4 pt-4 md:pt-12 items-center">
          <h1 className="text-white pl-8">
            Shiley-Marcos Alzheimer&apos;s Disease Research Center
          </h1>
          <hr className="flex-1 mx-8 border-white border-2" />
        </div>
      </section>
      <section id="homeNav" className="px-5">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4 whitespace-nowrap">
          {Object.entries(MAIN_PAGES).map(([tabName, link]) => {
            const commonClasses =
              "btn btn-padding bg-charcoal hover:bg-gunmetal text-white " +
              (tabName.length > 21
                ? "whitespace-break-spaces text-center "
                : " ");

            return (
              <div
                key={tabName}
                className={
                  link.match(/\/$|\#/)
                    ? "hidden"
                    : "flex-initial space-y-2"
                }
              >
                {
                  link === MAIN_PAGES.Administration ?  (
                    <a title="admin login" target="_blank" rel="noreferrer noopener" href={link} className={commonClasses}>
                      {tabName}
                    </a> ) : (
                    <Link href={link} className={commonClasses}>
                      {tabName}
                    </Link>
                  )
                }
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
