"use client";

import Link from "next/link";

import Navigator from "@/components/ui/navigator";
import FormField from "@/components/ui/formfield";
import { HeaderComponent } from "@/components/ui/Header";
import { ENDPOINTS, QUALTRICS_URL } from "@/app/constants";
import { Demographics } from "./(demographics)/Demographics";
import { Contacts } from "./(contacts)/contacts";
import { ContactsButton, Recruitments } from "./(recruitments)/recruitments";
import { ProtocolsAssigned } from "./(protocols-assigned)/protocols-assigned";
import { Medical } from "./(med_record)/med_record";

import { Cognitive } from "./(cognitive)/cognitive";
import {
  ChangeEventHandler,
  Dispatch,
  KeyboardEventHandler,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getInitials, generateChangeHandler, getSubjectSearchName, generateSearchHandler } from "@/lib/functions";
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
  setIndex: Dispatch<SetStateAction<number>>;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
}) {
  // <datalist> used by <input> for searching by SubjectName
  const subjectDataList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="absolute w-full">
        {subjectList.map((subject) => {
          const subjectName = getSubjectSearchName(subject);
          return <option key={subjectName} value={subjectName} />;
        })}
      </datalist>
    ),
    [subjectList],
  );

  console.log(subjectList);

  // handle search for subject name
  const handleSearch = generateSearchHandler({
    searchList: subjectList,
    searchNameResolver: getSubjectSearchName,
    setIndex: setIndex,
  });

  // handle lookups by SubjectID and ADRC#
  const handleIdLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") {
      const id = (event.target as HTMLInputElement).valueAsNumber;
      const ind = subjectList.findIndex((subject) => subject.id === id);
      if (ind != -1) {
        setIndex(ind);
      }
    }
  };
  const handleAdrcLookup: KeyboardEventHandler = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") {
      const adrcid = (event.target as HTMLInputElement).valueAsNumber;
      if (adrcid < 0) {
        return;
      }

      const ind = subjectList.findIndex((subject) => subject.adrcid === adrcid);
      if (ind != -1) {
        setIndex(ind);
      }
    }
  };

  const headerParams: {
    subjectDataList: any;
    handleSearch: any;
  } = {
    subjectDataList: subjectDataList,
    handleSearch: handleSearch,
  };

  const rightFields = [
    {
      labelPrompt: "Subject ID",
      labelName: "id",
      inputType: "number",
      datalist: [],
      onkeydown: handleIdLookup,
    },
    {
      labelPrompt: "Subject ADRCID",
      labelName: "adrcid",
      inputType: "number",
      datalist: [],
      onkeydown: handleAdrcLookup,
    },
  ];

  return (
    <HeaderComponent data={currSubject} changeHandler={changeHandler} params={headerParams} rightFields={rightFields} />
  );
}

export function Subjects({
  subjectlist,
  stafflist,
  initialIndex,
  protocollist,
}: {
  subjectlist: SubjectData[];
  stafflist: StaffData[];
  initialIndex: number;
  protocollist: ProtocolData[];
}) {
  const [subjectList, setSubjectList] = useState(subjectlist);
  const [currIndex, setIndexState] = useIndexState(initialIndex, subjectList);
  const [currSubject, setSubject] = useState<SubjectData>(subjectList[currIndex]);

  // handle setting data
  const handleChange = generateChangeHandler<SubjectData>(
    currSubject,
    subjectlist,
    currIndex,
    ENDPOINTS.subjects,
    (data: SubjectData) => {
      data.initials = getInitials(data);
    },
    setSubjectList,
  );

  useEffect(() => {
    console.log(subjectList[currIndex]);
    setSubject(subjectList[currIndex]);
  }, [currIndex, subjectList]);

  const SUBJECT_TABS = {
    "": () => <DefaultTab />,
    "⚠ Contacts": () => <Contacts subjectID={currSubject.id} />,
    "⚠ Demographics": () => <Demographics subjectID={currSubject.id} key={currSubject.id} />,
    "Medical Hx": () => <Medical subject_id={currSubject.id} key={currSubject.id} />,
    "⚠ Cognitive Profile": () => <Cognitive subject_id={currSubject.id} />,
    "⚠ Registry": () => <Registry subjectID={currSubject.id} key={currSubject.id} />,
    "⚠ Longitudinal": () => <Longitudinal subjectID={currSubject.id} staffList={stafflist} key={currSubject.id} />,
    "⚠ Procedure": () => <Lab_Testing subject_id={currSubject.id} protocolList={protocollist} staffList={stafflist} />,
    "Protocols Assigned": () => (
      <ProtocolsAssigned
        subject_id={currSubject.id}
        currSubject={currSubject}
        protocolList={protocollist}
        key={currSubject.id}
      />
    ),
    Recruitment: () => <Recruitments subjectID={currSubject.id} key={currSubject.id} staffList={stafflist} />,
  } as const;
  type ALLOWED_SUBJECT_TABS = keyof typeof SUBJECT_TABS;

  return (
    <main className="min-w-[640px] sm:overflow-auto">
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
        id={currSubject.id}
      />
    </main>
  );
}
