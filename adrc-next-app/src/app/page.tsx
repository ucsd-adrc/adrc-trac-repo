import Link from "next/link";
import Titlebar from "./titlebar";
import { MAIN_LINKS } from "./constants";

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
        <div className="flex flex-wrap gap-5 whitespace-nowrap">
          {MAIN_LINKS.map((TABLIST) => {
            return (
              <div className="flex-1 min-w-[12rem] space-y-2">
                {Object.entries(TABLIST).map(([tabName, link]) => {
                  return (
                    <Link
                      href={link}
                      className={
                        "btn btn-padding " +
                        (tabName.length > 21
                          ? "whitespace-break-spaces text-center"
                          : "")
                      }
                    >
                      {tabName}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
