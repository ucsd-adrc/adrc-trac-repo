import {
  ChevronDoubleLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDoubleRightIcon,
} from "@heroicons/react/24/solid";

import Link from "next/link";

import Titlebar from "@/app/(components)/titlebar";
import Navigator from "@/app/(components)/navigator";
import { PlaceholderComponent } from "@/app/constants";
import { Contacts } from "./contacts";
import { Recruitments } from "./(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";

function Searchbar({
  labelClasses,
  inputClasses,
}: {
  labelClasses?: string;
  inputClasses?: string;
}) {
  return (
    <search className="flex w-full">
      <label htmlFor="search" className={labelClasses}>
        Find
      </label>
      <input type="text" name="search" id="search" className={inputClasses} />
    </search>
  );
}

function Header() {
  return (
    <section className="px-5 p-2 grid md:grid-cols-5 gap-4 bg-charcoal text-white">
      <div className="md:col-span-3 space-y-3">
        <div id="subjectName" className="flex gap-1">
          <div id="rowLabels" className="grid grid-rows-2 gap-1">
            <p className="row row-start-2 text-right pr-1">Name</p>
          </div>
          <div id="fnameCol" className="flex-grow-3 space-y-1">
            <label htmlFor="fname">First</label>
            <input
              type="text"
              name="fname"
              id="fname"
              className="dashboard-field"
            />
          </div>
          <div id="mnameCol" className="flex-grow-2 space-y-1">
            <label htmlFor="mname">Middle</label>
            <input
              type="text"
              name="mname"
              id="mname"
              className="dashboard-field"
            />
          </div>
          <div id="lnameCol" className="flex-grow-3 space-y-1">
            <label htmlFor="lname">Last</label>
            <input
              type="text"
              name="lname"
              id="lname"
              className="dashboard-field"
            />
          </div>
          <div id="initsCol" className="flex-1 space-y-1">
            <label htmlFor="inits">Initials</label>
            <input
              type="text"
              name="inits"
              id="inits"
              className="dashboard-field"
            />
          </div>
        </div>
        <div id="subjectSearch" className="flex">
          <Searchbar
            labelClasses="text-right pr-5"
            inputClasses="dashboard-field"
          />
        </div>
      </div>
      <div className="md:col-span-2 flex">
        <div id="spacer" className="pr-12 md:flex-grow-0 md:pr-0"></div>
        <div className="flex-1 space-y-3">
          <div id="subjectId" className="grid grid-cols-2 gap-1">
            <div className="flex gap-1 md:block md:space-y-1">
              <label
                htmlFor="subjId"
                className="flex-1 text-right truncate pr-3"
                dir="rtl"
              >
                Subject ID
              </label>
              <input
                type="text"
                name="subjId"
                id="subjId"
                className="flex-1 dashboard-field"
              />
            </div>
            <div className="flex gap-1 md:block md:space-y-1">
              <label
                htmlFor="adrcNum"
                className="flex-1 text-right truncate pr-3"
                dir="rtl"
              >
                # ADRC
              </label>
              <input
                type="text"
                name="adrcNum"
                id="adrcNum"
                className="flex-1 dashboard-field"
              />
            </div>
          </div>
          <div id="subjectNavBtn" className="grid grid-cols-4 gap-1 ">
            <button title="first" type="button" className="col btn btn-gray">
              <ChevronDoubleLeftIcon className="h-6 w-6" />
            </button>
            <button title="prev" type="button" className="col btn btn-gray">
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <button title="next" type="button" className="col btn btn-gray">
              <ChevronRightIcon className="h-6 w-6" />
            </button>
            <button title="last" type="button" className="col btn btn-gray">
              <ChevronDoubleRightIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
        <div className="ml-3 space-y-3">
          <button className="btn btn-padding text-black w-full">
            <Link
              target="_blank"
              href="https://ucsd.co1.qualtrics.com/jfe/form/SV_ewZHJEaRnem9gl7"
            >
              Add Subject
            </Link>
          </button>
          <button className="btn btn-padding text-black w-full">
            Contacts
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Subjects() {
  // TODO: conditionally render Book Icon rather than keeping emoji in tabname
  // -- will need additional data structure determining which tabs need book icon
  const SUBJECT_TABS = {
    Contacts: <Contacts />,
    Demographics: <PlaceholderComponent />,
    "Congitive Hx": <PlaceholderComponent />,
    "Medical Hx": <PlaceholderComponent />,
    "📖 CONSENTS": <PlaceholderComponent />,
    "📖 STATUS": <PlaceholderComponent />,
    "📖 VISITS": <PlaceholderComponent />,
    "📖 SCORES-BBL": <PlaceholderComponent />,
    "📖 LAB/TESTING": <PlaceholderComponent />,
    "Protocols Assigned": <ProtocolsAssigned />,
    Recruitment: <Recruitments />,
  } as const;
  type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS;

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <Titlebar currPage="Subjects" />
      <Header />
      <Navigator<ALLOWED_SUBJECT_TABS>
        defaultTab={"Recruitment"}
        tabMappings={SUBJECT_TABS}
        className={"flex flex-wrap bg-charcoal px-5"}
      />
    </main>
  );
}
