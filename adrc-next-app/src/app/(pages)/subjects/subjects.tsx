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
import { PlaceholderComponent, ENDPOINTS, QUALTRICS_URL } from "@/app/constants";
import { Contacts } from "./contacts";
import { Demographics } from "./Demographics";
import { ContactsButton, Recruitments } from "@/app/(pages)/subjects/(cognitive)/(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";
import { Medical} from "./(med_record)/med_record";
import { Cognitive } from "./(cognitive)/cognitive";
import { SubjectData, getFullName, getInitials } from "./page";
import { ChangeEvent, ChangeEventHandler, Dispatch, KeyboardEventHandler, SetStateAction, useEffect, useMemo, useState } from "react";
import { createQueryString } from "@/lib/utils";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Registry from "@/app/(pages)/subjects/(registry)/registry";
import { Lab_Testing } from "./(lab-testing)/lab_testing";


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
  // <datalist> used by <input> for searching by SubjectName
  const subjectSearchList = useMemo(() => (
          <datalist id="subjectSearchList" className="w-full absolute">
            {
              subjectList.map(subject => {
                const subjectName = getFullName(subject)
                return <option key={subjectName} value={subjectName} />
              })
            }
          </datalist>),
      [subjectList]
  )

  // handle search for SubjectName
  const handleSearch = (event: React.KeyboardEvent | ChangeEvent) => {
    // index of first match using a case-insensitive substring search
    const ind = subjectList.findIndex(subject => getFullName(subject).toLowerCase().includes((event.target as HTMLInputElement).value.toLowerCase()))

    // require at least one match
    if (ind == -1) {
      return
    }

    // require "Enter" if KeyboardEvent
    if (event.type === 'keydown' && (event as React.KeyboardEvent).key !== 'Enter') {
      return
    }

    // require exact match if ChangeEvent
    if (event.type === 'change' && (event.target as HTMLInputElement).value !== getFullName(subjectList.at(ind)!)) {
      return
    }

    // perform search if passed all requirements
    setIndex(ind)
  }

  // handle navigational arrow buttons
  const handleFirst = () => setIndex(0)
  const handlePrev = () => setIndex(Math.max(0, currIndex - 1))
  const handleNext = () => setIndex(Math.min(subjectList.length - 1, currIndex + 1))
  const handleLast = () => setIndex(subjectList.length - 1)

  // handle lookups by SubjectID and ADRC#
  const handleIdLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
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
                  defaultValue={currSubject && currSubject.first_name}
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
                  defaultValue={currSubject && currSubject.middle_name}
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
                  defaultValue={currSubject && currSubject.last_name}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
              />
            </div>
            <div id="initsCol" className="flex-1 space-y-1">
              <FormField
                  key={currSubject && currSubject.initials}
                  inputType="text"
                  labelName="initials"
                  labelPrompt="Initials"
                  className="grid gap-1 bg-"
                  defaultValue={currSubject && currSubject.initials}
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
                  defaultValue={currSubject && String(currSubject.id)}
                  onKeyDown={handleIdLookup}
              />
              <FormField
                  inputType="number"
                  labelName="adrcNum"
                  labelPrompt="ADRC #"
                  labelStyles="whitespace-nowrap rtl:truncate"
                  className="flex gap-1 lg:grid"
                  defaultValue={currSubject && String(currSubject.regtry_id)}
                  onKeyDown={handleAdrcLookup}
              />
            </div>
            <div id="subjectNavBtn" className="grid grid-cols-4 gap-1 ">
              <button title="first" type="button" className="col btn btn-gray" onClick={handleFirst} disabled={currIndex === 0}>
                <ChevronDoubleLeftIcon className="h-6 w-6" />
              </button>
              <button title="prev" type="button" className="col btn btn-gray" onClick={handlePrev} disabled={currIndex === 0}>
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <button title="next" type="button" className="col btn btn-gray" onClick={handleNext} disabled={currIndex === subjectList.length - 1}>
                <ChevronRightIcon className="h-6 w-6" />
              </button>
              <button title="last" type="button" className="col btn btn-gray" onClick={handleLast} disabled={currIndex === subjectList.length - 1}>
                <ChevronDoubleRightIcon className="h-6 w-6" />
              </button>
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
                           initialIndex
                         }: {
  subjectlist: SubjectData[];
  initialIndex: number;
}) {

  const [subjectList, setSubjectList] = useState(subjectlist)
  const [currIndex, setIndex] = useState(initialIndex)
  const [currSubject, setSubject] = useState<SubjectData>(subjectList[currIndex])

  const router = useRouter()
  const pathname = usePathname()
  const currParams = useSearchParams()!

  // updates index state as well as query param
  const handleSetIndex : Dispatch<SetStateAction<number>> = (value: SetStateAction<number>) => {
    setIndex(value)

    const id = subjectList[value.valueOf() as number].id;
    const newRoute = `${pathname}?${createQueryString('id', `${id}`, currParams)}`
    router.replace(newRoute);
  }

  // handle setting data
  const handleChange = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    // require "Enter" if Keyboard event
    if (event.type === 'keydown' && (event as React.KeyboardEvent).key !== 'Enter') {
      return
    }

    // require "ctrl+Enter" for textarea elements
    if (event.type === 'keydown' && (event.target as HTMLInputElement).type === 'textarea' && !(event as React.KeyboardEvent).ctrlKey) {
      return
    }

    // otherwise, trigger on any Focus (blur) event
    const { name, value, checked, type } = (event.target as HTMLInputElement)
    const fieldname = (name as keyof SubjectData)
    const newVal = (() => {
      switch (type) {
        case 'checkbox':
          return checked
        case 'select-one':
        case 'number':
        case 'radio':
          return Number(value)
        default:
          return value
      }
    })()

    // require change to target to trigger update
    if (currSubject && currSubject[fieldname] === newVal) {
      return
    }

    setSubjectList(subjectList.map((subject, ind) => {
      // modifications only apply to current subject
      if (ind !== currIndex) {
        return subject;
      }

      // use spread operator to deep copy, modifying the changed field
      const newSubject = {
        ...subject,
        [fieldname]: newVal,
      }

      // handle initial generation
      newSubject.initials = getInitials(newSubject)

      // push changes to db using subject endpoint's PATCH handler
      fetch(`${ENDPOINTS.subjects}/${currSubject.id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ [fieldname]: newVal })
          }
      )
          .catch(err => console.log(err))
          .then(res => res?.ok ? console.log(`${res?.status} ${res?.statusText} - patched [${fieldname}]: ${newVal}`) : {})

      // map to subject w/ changes to field + generated initials
      return newSubject
    }))
  }


  useEffect(() => {
    console.log(subjectList[currIndex])
    setSubject(subjectList[currIndex])
  }, [currIndex, subjectList])

  // TODO: conditionally render Book Icon rather than keeping emoji in tabname
  // -- will need additional data structure determining which tabs need book icon

  const SUBJECT_TABS = {
    Contacts: () => <Contacts />,
    Demographics: () => <Demographics />,
    "Medical Hx": () => <Medical />,
    "Congitive Hx": () => <Cognitive />,
    "📖 REGISTRY": () => <Registry />,
    "📖 STATUS": () => <PlaceholderComponent />,
    "📖 VISITS": () => <PlaceholderComponent />,
    "📖 SCORES-BBL": () => <PlaceholderComponent />,
    "📖 LAB/TESTING": () => <Lab_Testing />,
    "Protocols Assigned": () => <ProtocolsAssigned subject_id={currSubject && currSubject.id} />,
    Recruitment: (subjectData?: SubjectData) => <Recruitments subjectData={subjectData} changeHandler={handleChange} />,
  } as const;
  type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS;

  return (
      <main className="sm:overflow-auto min-w-[640px]">
        <Header
            key={currSubject && currSubject.first_name + currSubject.last_name}
            currIndex={currIndex}
            currSubject={currSubject}
            subjectList={subjectList}
            setIndex={handleSetIndex}
            changeHandler={handleChange}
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