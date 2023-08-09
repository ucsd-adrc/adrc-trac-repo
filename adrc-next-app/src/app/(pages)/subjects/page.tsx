import {
  ChevronDoubleLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDoubleRightIcon,
} from "@heroicons/react/24/solid";

import Link from "next/link";

import Navigator from "@/components/ui/navigator";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { PlaceholderComponent } from "@/app/constants";
import { Contacts } from "./contacts";
import { Recruitments } from "./(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";

function Header() {
  return (
    <section className="px-5 p-2 grid lg:grid-cols-5 gap-4 bg-charcoal [&_label]:text-white">
      <div className="lg:col-span-3 space-y-3">
        <div id="subjectName" className="flex gap-1">
          <div id="rowLabels" className="grid grid-rows-2 gap-1">
            <p className="row row-start-2 text-right w-16 pr-2 text-white">Name</p>
          </div>
          <div id="fnameCol" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="fname"
              labelPrompt="First"
              className="grid gap-1"
            />
          </div>
          <div id="mnameCol" className="flex-grow-2 space-y-1">
            <FormField
              inputType="text"
              labelName="mname"
              labelPrompt="Middle"
              className="grid gap-1"
            />
          </div>
          <div id="lnameCol" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="lname"
              labelPrompt="Last"
              className="grid gap-1"
            />
          </div>
          <div id="initsCol" className="flex-1 space-y-1">
            <FormField
              inputType="text"
              labelName="initls"
              labelPrompt="Initials"
              className="grid gap-1"
            />
          </div>
        </div>
        <div id="subjectSearch">
          <Dropdown
            labelName="search"
            labelPrompt="Search"
            labelStyles="w-16 text-right pr-2"
            className="flex gap-1"
          />
        </div>
      </div>
      <div className="lg:col-span-2 flex">
        <div id="spacer" className="w-16 mr-1 lg:hidden"></div>
        <div className="flex-1 space-y-3">
          <div id="subjectId" className="grid grid-cols-2 gap-1">
            <FormField
              inputType="text"
              labelName="subjId"
              labelPrompt="Subject ID"
              labelStyles="whitespace-nowrap rtl:truncate"
              className="flex gap-1 lg:grid"
            />
            <FormField
              inputType="number"
              labelName="adrcNum"
              labelPrompt="ADRC #"
              labelStyles="whitespace-nowrap rtl:truncate"
              className="flex gap-1 lg:grid" />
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
          {/* TODO: change to use Contacts Log btn component for centralized changes */}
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
      <Header />
      {/* TODO: keep all the tabs on a single line for smaller screens */}
      {/* TODO: make the tabs more intuitive */}
      <Navigator<ALLOWED_SUBJECT_TABS>
        defaultTab={"Recruitment"}
        tabMappings={SUBJECT_TABS}
        className={"flex flex-wrap bg-charcoal px-5"}
      />
    </main>
  );
}
