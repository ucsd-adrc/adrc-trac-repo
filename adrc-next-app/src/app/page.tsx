import Link from "next/link";
import Titlebar from "./titlebar";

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
        <div className="flex flex-wrap gap-5">
          <button type="button" className="flex-1 shrink-0 btn btn-padding">
            <Link href="./staff">Staff</Link>
          </button>
          <button type="button" className="flex-1 shrink-0 btn btn-padding">
            <Link href="./protocols">Protocols</Link>
          </button>
          <button type="button" className="flex-1 shrink-0 btn btn-padding">
            <Link href="./subjects">Subjects</Link>
          </button>
          <button
            disabled={true}
            type="button"
            className="flex-1 shrink-0 btn btn-padding"
          >
            <Link href="./map">MAP Subjects</Link>
          </button>
        </div>
      </section>
    </main>
  );
}
