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
import { PlaceholderComponent, endpoints, qualtrics_url } from "@/app/constants";
import { Contacts } from "./contacts";
import { ContactsButton, Recruitments } from "./(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";
import { ChangeEvent, ChangeEventHandler, FocusEventHandler, KeyboardEventHandler, MouseEventHandler, useEffect, useMemo, useState } from "react";

export type SubjectData = {
  first_name: string;
  middle_name: string;
  last_name: string;
  initials: string;
  id: number;
  regtry_id: number;
  recruitment_exclude_all_protocols: boolean,
  recruitment_exclude_all_date: string | null,
  recruitment_exclude_all_reason: string,
  recruitment_referral_source_id: number,
  recruitment_referral_is_nonprof: boolean,
  recruitment_facilitating_program_id: number,
  recruitment_initial_contact_date: string | null,
  recruitment_referral_comments: string,
  recruitment_comments: string,
  recruitment_packet_mailed_date_1: string | null,
  recruitment_packet_mailed_date_2: string | null,
  recruitment_signed_auth_received: string | null,
  recruitment_perm_provide_enrollment_status_receive_date: string | null,
  recruitment_enrollment_status_send_date: string | null,
};

type JsonResponse = {
  data: SubjectData[]
  total: number
  offset: number
}

function Header({
  datalist,
  subjectSearchList,
  index,
  handleSearch,
  handleLookup,
  handleAdrcLookup,
  handleFirst,
  handlePrev,
  handleNext,
  handleLast
}: {
  datalist: SubjectData[];
  subjectSearchList: JSX.Element;
  index: number;
  handleSearch: FocusEventHandler<HTMLInputElement> | KeyboardEventHandler<HTMLInputElement> | ChangeEventHandler<HTMLInputElement>;
  handleLookup: KeyboardEventHandler<HTMLInputElement>;
  handleAdrcLookup: KeyboardEventHandler<HTMLInputElement>;
  handleFirst: MouseEventHandler<HTMLButtonElement>;
  handlePrev: MouseEventHandler<HTMLButtonElement>;
  handleNext: MouseEventHandler<HTMLButtonElement>;
  handleLast: MouseEventHandler<HTMLButtonElement>;
}) {
  const data = datalist[index]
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
          <FormField
            inputType="text"
            labelName="search"
            labelPrompt="Search"
            labelStyles="w-16 text-right pr-2"
            className="flex gap-1"
            datalistID={subjectSearchList.props.id}
            onChange={handleSearch as ChangeEventHandler}
            onKeyDown={handleSearch as KeyboardEventHandler}
          />
          {subjectSearchList}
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
              onKeyDown={handleLookup}
            />
            <FormField
              inputType="number"
              labelName="adrcNum"
              labelPrompt="ADRC #"
              labelStyles="whitespace-nowrap rtl:truncate"
              className="flex gap-1 lg:grid"
              defaultOption={String(data.regtry_id)}
              onKeyDown={handleAdrcLookup}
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
              href={qualtrics_url}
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
  const [subjectList, setSubjectList] = useState<SubjectData[]>([{
    id: 0,
    first_name: "",
    middle_name: "",
    last_name: "",
    initials: "",
    regtry_id: 0,
    recruitment_exclude_all_protocols: false,
    recruitment_exclude_all_date: null,
    recruitment_exclude_all_reason: "",
    recruitment_referral_source_id: 0,
    recruitment_referral_is_nonprof: false,
    recruitment_facilitating_program_id: 0,
    recruitment_initial_contact_date: null,
    recruitment_referral_comments: "",
    recruitment_comments: "",
    recruitment_packet_mailed_date_1: null,
    recruitment_packet_mailed_date_2: null,
    recruitment_signed_auth_received: null,
    recruitment_perm_provide_enrollment_status_receive_date: null,
    recruitment_enrollment_status_send_date: null,
  }])

  useEffect(() => {
    getSubjectData()
      .then(data => data.total ? setSubjectList(data.data) : {})
  }, [])

  const [currIndex, setIndex] = useState(0)
  const [currSubject, setSubject] = useState<SubjectData>(subjectList[0])

  useEffect(() => {
    console.log(subjectList[currIndex])
    setSubject(subjectList[currIndex])
  }, [currIndex, subjectList])

  const getSubjectName = (subject: SubjectData) => ([subject.first_name, subject.middle_name, subject.last_name] as string[]).filter(a => a).join(' ')

  const handleFirst = () => setIndex(0)
  const handlePrev = () => setIndex(Math.max(0, currIndex - 1))
  const handleNext = () => setIndex(Math.min(subjectList.length - 1, currIndex + 1))
  const handleLast = () => setIndex(subjectList.length - 1)
  const handleSearch = (event: KeyboardEvent | ChangeEvent) => {
    // index of first match using a case-insensitive substring search
    const ind = subjectList.findIndex(subject => getSubjectName(subject).toLowerCase().includes((event.target as HTMLInputElement).value.toLowerCase()))

    // require at least one match
    if (ind == -1) {
      return
    }

    // require "Enter" if KeyboardEvent
    if (event.type === 'keydown' && (event as KeyboardEvent).key !== 'Enter') {
      return
    }

    // require exact match if ChangeEvent
    if (event.type === 'change' && (event.target as HTMLInputElement).value !== getSubjectName(subjectList.at(ind)!)) {
      return
    }

    // perform search if passed all requirements
    setIndex(ind)
  }
  const handleLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      const id = (event.target as HTMLInputElement).valueAsNumber
      const ind = subjectList.findIndex(subject => subject.id === id)
      if (ind != -1) {
        setIndex(ind)
      }
    }
  }
  const handleAdrcLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      const regtry_id = (event.target as HTMLInputElement).valueAsNumber
      if (regtry_id < 0) {
        return
      }

      const ind = subjectList.findIndex(subject => subject.regtry_id === regtry_id)
      if (ind != -1) {
        setIndex(ind)
      }
    }
  }

  const subjectSearchlist = useMemo(() => (
    <datalist id="subjectSearchList" className="w-full absolute">
      {
        subjectList.map(subject => {
          const subjectName = getSubjectName(subject)
          return <option key={subjectName} value={subjectName} />
        })
      }
    </datalist>),
    [subjectList]
  )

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
    Recruitment: (subjectData?: SubjectData) => <Recruitments subjectData={subjectData} />,
  } as const;
  type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS;

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <Header
        key={currSubject.first_name + currSubject.last_name}
        datalist={subjectList}
        subjectSearchList={subjectSearchlist}
        index={currIndex}
        handleSearch={handleSearch}
        handleLookup={handleLookup}
        handleAdrcLookup={handleAdrcLookup}
        handleFirst={handleFirst}
        handlePrev={handlePrev}
        handleNext={handleNext}
        handleLast={handleLast}
      />
      {/* TODO: make the tabs more intuitive */}
      <Navigator<ALLOWED_SUBJECT_TABS, SubjectData>
        defaultTab={"Recruitment"}
        tabMappings={SUBJECT_TABS}
        className="px-5"
        selectionClass="px-5"
        data={currSubject}
      />
    </main>
  );
}