'use client'

import Link from "next/link";

import Navigator from "@/components/ui/navigator";
import FormField from "@/components/ui/formfield";
import { ENDPOINTS, QUALTRICS_URL } from "@/app/constants";
import { Demographics } from "./(demographics)/Demographics";
import { Contacts } from "./(contacts)/contacts";
import { ContactsButton, Recruitments } from "./(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";
import { Medical} from "./(med_record)/med_record";

import { Cognitive } from "./(cognitive)/cognitive";
import { ChangeEvent, ChangeEventHandler, Dispatch, KeyboardEventHandler, SetStateAction, useEffect, useMemo, useState } from "react";
import { getInitials, generateChangeHandler, getSubjectSearchName } from "@/lib/functions";
import { useIndexState } from "@/lib/hooks";
import { StaffData, SubjectData, ProtocolData } from "@/lib/types";
import Registry from "@/app/(pages)/subjects/(registry)/registry";
import { Lab_Testing } from "./(lab-testing)/lab_testing";
import { Longitudinal } from "./(longitudinal)/Longitudinal";
import { DefaultTab } from "@/components/ui/DefaultTab";



function Header({
  currIndex,
  currSubject,
  subjectList,
  setIndex,
  changeHandler,
}: {
  currIndex: number;
  currSubject: SubjectData;
  subjectList: SubjectData[];
  setIndex: Dispatch<SetStateAction<number>>
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
}) {
  const subjectSearchList = useMemo(
    () => subjectList.slice(1),
    [subjectList]
  )

  // <datalist> used by <input> for searching by SubjectName
  const subjectDataList = useMemo(() => (
    <datalist id="subjectSearchList" className="w-full absolute">
      {
        subjectSearchList
        .filter(subject => subject.id)
        .map(subject => {
          const subjectName = getSubjectSearchName(subject)
          return <option key={subjectName} value={subjectName} />
        })
      }
    </datalist>),
    [subjectSearchList]
  )

  console.log(subjectSearchList)
  
  // handle search for SubjectName
  const handleSearch = (event: React.KeyboardEvent | ChangeEvent) => {
    // index of first match using a case-insensitive substring search
    const ind = subjectSearchList
      .filter(subject => subject.id)
      .findIndex(subject =>
        getSubjectSearchName(subject)
          .toLowerCase()
          .includes((event.target as HTMLInputElement).value.toLowerCase())
      )

    // require at least one match
    if (ind == -1) {
      return
    }

    // require "Enter" if KeyboardEvent
    if (event.type === 'keydown' && (event as React.KeyboardEvent).key !== 'Enter') {
      return
    }

    // require exact match if ChangeEvent
    if (event.type === 'change' && (event.target as HTMLInputElement).value !== getSubjectSearchName(subjectSearchList.at(ind)!)) {
      return
    }

    // perform search if passed all requirements
    setIndex(ind)
  }

  // handle lookups by SubjectID and ADRC#
  const handleIdLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      const id = (event.target as HTMLInputElement).valueAsNumber
      const ind = subjectSearchList.findIndex(subject => subject.id === id)
      if (ind != -1) {
        setIndex(ind)
      }
    }
  }
  const handleAdrcLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      const adrcid = (event.target as HTMLInputElement).valueAsNumber
      if (adrcid < 0) {
        return
      }

      const ind = subjectSearchList.findIndex(subject => subject.adrcid === adrcid)
      if (ind != -1) {
        setIndex(ind)
      }
    }
  }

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
              labelName="first_name"
              labelPrompt="First"
              className="grid gap-1"
              defaultValue={currSubject.first_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="mnameCol" className="flex-grow-2 space-y-1">
            <FormField
              inputType="text"
              labelName="middle_name"
              labelPrompt="Middle"
              className="grid gap-1"
              defaultValue={currSubject.middle_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="lnameCol" className="flex-grow-3 space-y-1">
            <FormField
              inputType="text"
              labelName="last_name"
              labelPrompt="Last"
              className="grid gap-1"
              defaultValue={currSubject.last_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="initsCol" className="flex-1 space-y-1">
            <FormField
              key={currSubject.initials}
              inputType="text"
              labelName="initials"
              labelPrompt="Initials"
              className="grid gap-1 bg-"
              defaultValue={currSubject.initials}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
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
            datalistID={subjectDataList.props.id}
            onChange={handleSearch as ChangeEventHandler}
            onKeyDown={handleSearch as KeyboardEventHandler}
          />
          {subjectDataList}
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
              defaultValue={String(currSubject.id)}
              onKeyDown={handleIdLookup}
            />
            <FormField
              inputType="number"
              labelName="adrcNum"
              labelPrompt="Subject ADRCID"
              labelStyles="whitespace-nowrap rtl:truncate"
              className="flex gap-1 lg:grid"
              defaultValue={String(currSubject.adrcid)}
              onKeyDown={handleAdrcLookup}
            />
          </div>
        </div>
        <div className="ml-3 space-y-3">
          <button className="btn btn-padding w-full">
            <Link
              target="_blank"
              href={QUALTRICS_URL}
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

export function Subjects({
  subjectlist,
  stafflist,
  initialIndex,
  protocollist
}: {
  subjectlist: SubjectData[];
  stafflist: StaffData[];
  initialIndex: number;
  protocollist: ProtocolData[];
}) {
  
  const [subjectList, setSubjectList] = useState(subjectlist)
  const [currIndex, setIndexState] = useIndexState(initialIndex, subjectList)
  const [currSubject, setSubject] = useState<SubjectData>(subjectList[currIndex])

  // handle setting data
  const handleChange = generateChangeHandler<SubjectData>(
    currSubject, 
    subjectlist, 
    currIndex, 
    ENDPOINTS.subjects, 
    (data: SubjectData) => {
      data.initials = getInitials(data)
    }, 
    setSubjectList
  )

  useEffect(() => {
    console.log(subjectList[currIndex]);
    setSubject(subjectList[currIndex]);
  }, [currIndex, subjectList])

  const SUBJECT_TABS = {
    "": () => <DefaultTab/>,
    "⚠ Contacts": () => <Contacts subjectID={currSubject.id} />,
    "⚠ Demographics": () => <Demographics subjectID={currSubject.id} key={currSubject.id}/>,
    "Medical Hx": () => <Medical subject_id={currSubject.id} key={currSubject.id}/>,
    "⚠ Cognitive Profile": () => <Cognitive subject_id={currSubject.id}/>,
    "⚠ Registry": () => <Registry subjectID={currSubject.id} key={currSubject.id}/>,
    "⚠ Longitudinal": () => <Longitudinal subjectID={currSubject.id} staffList={stafflist} key={currSubject.id}/>,
    "⚠ Procedure": () => <Lab_Testing subject_id={currSubject.id} protocolList={protocollist} />,
    "Protocols Assigned": () => <ProtocolsAssigned subject_id={currSubject.id} />,
    Recruitment: () => <Recruitments subjectID={currSubject.id} key={currSubject.id} staffList={stafflist}/>,
  } as const;
  type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS;

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <Header
        key={currSubject.first_name + currSubject.last_name}
        currIndex={currIndex}
        currSubject={currSubject}
        subjectList={subjectList}
        setIndex={setIndexState}
        changeHandler={handleChange}
      />
      {/* TODO: make the tabs more intuitive */}
      <Navigator<ALLOWED_SUBJECT_TABS>
        defaultTab={currSubject.id ? "⚠ Registry" : ""}
        tabMappings={SUBJECT_TABS}
        className="px-5"
        selectionClass="p-5"
      />
    </main>
  );
}
