import Link from "next/link";
import { MAIN_PAGES } from "../constants";
import NIH_Logo from "../../../public/nih-nia-logo.svg";
import UCSD_ADRC_Logo from "../../../public/UCSD-ADRC-logo.jpg";
import lightbulbImage from "../../../public/homepage-lightbulbhead.png";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-w-[640px] min-w-full space-y-5 sm:overflow-auto">
      <section id="homeTitle" className=" flex flex-col bg-[#FFF]">
        <section className="container flex h-[202px] flex-row items-end justify-between overflow-hidden bg-[#FFF] pb-5 pt-5 lg:h-[174px]">
          <Image className="h-16 w-auto" src={NIH_Logo} alt="NIH Logo" />
          <Image className="h-16 w-auto" src={UCSD_ADRC_Logo} alt="UCSD ADRC Logo" />
        </section>
        <div className="relative flex h-96 w-full overflow-hidden">
          <Image className="absolute h-full w-full object-cover" src={lightbulbImage} alt="head with lightbulb" />
          <div className="absolute inset-0 flex items-center justify-center md:w-2/3 lg:w-1/2">
            <div className="container">
              <h1 className="rounded-lg bg-[#1F3845] bg-opacity-25 p-4 text-6xl font-bold text-white">
                Shiley-Marcos Alzheimer&apos;s Disease Research Center
              </h1>
            </div>
          </div>
        </div>
      </section>
      <section id="homeNav" className="m-5 ml-[2rem] mr-[2rem] rounded-md bg-[#FFF] p-4 4xl:container">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4 whitespace-nowrap">
          {Object.entries(MAIN_PAGES).map(([tabName, link]) => {
            const commonClasses =
              "btn btn-padding bg-charcoal hover:bg-gunmetal text-white " +
              (tabName.length > 21 ? "whitespace-break-spaces text-center " : " ");

            return (
              <div key={tabName} className={link.match(/\/$|\#/) ? "hidden" : "flex-initial space-y-2"}>
                {link === MAIN_PAGES.Administration ? (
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
