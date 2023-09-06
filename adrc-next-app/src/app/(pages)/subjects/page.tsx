'use client'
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
import { PlaceholderComponent, endpoints } from "@/app/constants";
import { Contacts } from "./contacts";
import { ContactsButton, Recruitments } from "./(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";
import { MouseEventHandler, useEffect, useState } from "react";

type HeaderData = {
  first_name: string;
  middle_name: string;
  last_name: string;
  initials: string;
  id: number;
  regtry_id: number;
};

type JsonResponse = {
  subjects: HeaderData[]
}

function Header({
  datalist,
  index,
  handleFirst,
  handlePrev,
  handleNext,
  handleLast
}: {
  datalist: HeaderData[],
  index: number,
  handleFirst: MouseEventHandler<HTMLButtonElement>,
  handlePrev: MouseEventHandler<HTMLButtonElement>,
  handleNext: MouseEventHandler<HTMLButtonElement>,
  handleLast: MouseEventHandler<HTMLButtonElement>,
}) {
  const data = datalist[index]
  const subjectSearchlist = datalist.map(subject => `${subject.first_name} ${subject.last_name}`)
  return (
    <section className="px-5 p-2 grid lg:grid-cols-5 gap-4 bg-charcoal [&_label]:text-white [&_input]:text-black">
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
              defaultOption={data.first_name}
            />
          </div>
          <div id="mnameCol" className="flex-grow-2 space-y-1">
            <FormField
              inputType="text"
              labelName="mname"
              labelPrompt="Middle"
              className="grid gap-1"
              defaultOption={data.middle_name}
            />
          </div>
          <div id="lnameCol" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="lname"
              labelPrompt="Last"
              className="grid gap-1"
              defaultOption={data.last_name}
            />
          </div>
          <div id="initsCol" className="flex-1 space-y-1">
            <FormField
              inputType="text"
              labelName="initls"
              labelPrompt="Initials"
              className="grid gap-1"
              defaultOption={data.initials}
            />
          </div>
        </div>
        <div id="subjectSearch">
          <Dropdown
            labelName="search"
            labelPrompt="Search"
            labelStyles="w-16 text-right pr-2"
            className="flex gap-1"
            datalistID="subjectSearchList"
          />
          <datalist id="subjectSearchList">
            {subjectSearchlist.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </div>
      </div>
      <div className="lg:col-span-2 flex">
        <div id="spacer" className="w-16 mr-1 lg:hidden"></div>
        <div className="flex-1 space-y-3">
          <div id="subjectId" className="grid grid-cols-2 gap-1">
            <FormField
              inputType="number"
              labelName="subjId"
              labelPrompt="Subject ID"
              labelStyles="whitespace-nowrap rtl:truncate"
              className="flex gap-1 lg:grid"
              defaultOption={String(data.id)}
            />
            <FormField
              inputType="number"
              labelName="adrcNum"
              labelPrompt="ADRC #"
              labelStyles="whitespace-nowrap rtl:truncate"
              className="flex gap-1 lg:grid"
              defaultOption={String(data.regtry_id)}
            />
          </div>
          <div id="subjectNavBtn" className="grid grid-cols-4 gap-1 ">
            <button title="first" type="button" className="col btn btn-gray" onClick={handleFirst} disabled={index === 0}>
              <ChevronDoubleLeftIcon className="h-6 w-6" />
            </button>
            <button title="prev" type="button" className="col btn btn-gray" onClick={handlePrev} disabled={index === 0}>
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <button title="next" type="button" className="col btn btn-gray" onClick={handleNext} disabled={index === datalist.length - 1}>
              <ChevronRightIcon className="h-6 w-6" />
            </button>
            <button title="last" type="button" className="col btn btn-gray" onClick={handleLast} disabled={index === datalist.length - 1}>
              <ChevronDoubleRightIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
        <div className="ml-3 space-y-3">
          <button className="btn btn-padding w-full">
            <Link
              target="_blank"
              href="https://ucsd.co1.qualtrics.com/jfe/form/SV_ewZHJEaRnem9gl7"
            >
              Add Subject
            </Link>
          </button>
          <ContactsButton />
        </div>
      </div>
    </section>
  );
}

async function getSubjectData(): Promise<JsonResponse> {
  const res = await fetch(`${endpoints.subjects}`).catch(err => console.log(err))

  if (!res?.ok) {
    throw new Error('Failed to fetch data')
  }

  return res.json()
}

export default function Subjects() {
  const [datalist, setDatalist] = useState<HeaderData[]>([{
    id: 1,
    first_name: "",
    middle_name: "",
    last_name: "",
    initials: "",
    regtry_id: 0,
  }])

  useEffect(() => {
    getSubjectData()
      .then(data => setDatalist(data.subjects))
  }, [])

  const [currIndex, setIndex] = useState(0)
  const [currSubject, setSubject] = useState<HeaderData>(datalist[0])

  useEffect(() => {
    setSubject(datalist[currIndex])
  }, [currIndex, datalist])

  const handleFirst = () => setIndex(0)
  const handlePrev = () => setIndex(Math.max(0, currIndex - 1))
  const handleNext = () => setIndex(Math.min(datalist.length - 1, currIndex + 1))
  const handleLast = () => setIndex(datalist.length - 1)

  // TODO: conditionally render Book Icon rather than keeping emoji in tabname
  // -- will need additional data structure determining which tabs need book icon

  const SUBJECT_TABS = {
    Contacts: () => <Contacts />,
    Demographics: () => <PlaceholderComponent />,
    "Congitive Hx": () => <PlaceholderComponent />,
    "Medical Hx": () => <PlaceholderComponent />,
    "📖 CONSENTS": () => <PlaceholderComponent />,
    "📖 STATUS": () => <PlaceholderComponent />,
    "📖 VISITS": () => <PlaceholderComponent />,
    "📖 SCORES-BBL": () => <PlaceholderComponent />,
    "📖 LAB/TESTING": () => <PlaceholderComponent />,
    "Protocols Assigned": () => <ProtocolsAssigned />,
    Recruitment: (subjectData?: HeaderData) => <Recruitments<HeaderData> subjectData={subjectData} />,
  } as const;
  type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS;

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <Header
        key={currSubject.first_name + currSubject.last_name}
        datalist={datalist}
        index={currIndex}
        handleFirst={handleFirst}
        handlePrev={handlePrev}
        handleNext={handleNext}
        handleLast={handleLast}
      />
      {/* TODO: make the tabs more intuitive */}
      <Navigator<ALLOWED_SUBJECT_TABS, HeaderData>
        defaultTab={"Recruitment"}
        tabMappings={SUBJECT_TABS}
        className="px-5"
        selectionClass="px-5"
        data={currSubject}
      />
    </main>
  );
}