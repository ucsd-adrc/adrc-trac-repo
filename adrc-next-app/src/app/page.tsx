import Link from "next/link";
import Titlebar from "./titlebar";
import { MAIN_PAGES } from "./constants";

export default function Home() {
  return (
    <main className="space-y-5">
      <Titlebar currPage="Home" />
      <section id="homeTitle" className="px-5">
        <div className="flex h-32 bg-charcoal border-double border-4 pt-4 md:pt-12 items-center">
          <h1 className="text-white pl-8">
            Shiley-Marcos Alzheimer's Disease Research Center
          </h1>
          <hr className="flex-1 mx-8 border-white border-2" />
        </div>
      </section>
      <section id="homeNav" className="px-5">
        <div className="flex flex-wrap justify-between gap-5 whitespace-nowrap">
          {Object.entries(MAIN_PAGES).map(([tabName, link]) => {
            debugger;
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
                    : "flex-initial space-y-2 w-[20rem]"
                }
              >
                <Link href={link} className={commonClasses}>
                  {tabName}
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
