"use client";

import Link from "next/link";

import Navigator from "@/components/ui/navigator";
import FormField from "@/components/ui/formfield";
import { HeaderComponent } from "@/components/ui/Header";
import { ALLOWED_SUBJECT_TABS, ENDPOINTS, SURVEY_LINK, SUBJECT_TABS_WIP_MAP } from "@/app/constants";
import { Demographics } from "./(demographics)/Demographics";
import { Contacts } from "./(contacts)/contacts";
import { Recruitments } from "./(recruitments)/recruitments";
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
import { useAuthContext } from "@/app/contexts";
import { CommunicationsLogButton } from "@/components/ui/CommunicationsLogButton";
import { ImportRedcapButton } from "@/components/ui/ImportRedcapButton";
import { useData } from "@/contexts/DataContext";

function Header({
  currIndex,
  currSubject,
  subjectList,
  setIndex,
  changeHandler,
  bgColor,
}: {
  currIndex: number;
  currSubject: SubjectData;
  subjectList: SubjectData[];
  setIndex: Dispatch<SetStateAction<number>>;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  bgColor?: string;
}) {
  // <datalist> used by <input> for searching by SubjectName
  const subjectDataList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="absolute w-full">
        {subjectList.map((subject) => {
          const subjectName = getSubjectSearchName(subject);
          return (
            <option
              key={subject.id}
              value={subjectName}
              label={
                (subject.adrc_long_id ? `[LONGID: ${subject.adrc_long_id}]   ` : "") +
                (subject.informant_name ? `[Informant: ${subject.informant_name}]` : "")
              }
            />
          );
        })}
      </datalist>
    ),
    [subjectList],
  );
  //console.log(subjectList);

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
      const adrc_long_id = (event.target as HTMLInputElement).valueAsNumber;
      if (adrc_long_id < 0) {
        return;
      }

      const ind = subjectList.findIndex((subject) => subject.adrc_long_id === adrc_long_id);
      if (ind != -1) {
        setIndex(ind);
      }
    }
  };

  const welcomeHeader = (
    <div className="flex flex-col gap-5">
      <div className="text-center text-3xl font-bold text-white">Welcome to Participants</div>
      <div className="mx-80 flex flex-row items-center gap-8">
        <div id="protocolSearch" className="flex flex-1">
          <FormField
            inputType="text"
            labelName="search"
            labelPrompt=""
            labelStyles="text-sm"
            inputStyles="text-sm"
            className="flex flex-1 gap-0"
            placeholder="Search by Participant Name / Informant Name / TRACID / LONGID"
            datalistID={subjectDataList.props.id}
            onChange={handleSearch as ChangeEventHandler}
            onKeyDown={handleSearch as KeyboardEventHandler}
          />
          {subjectDataList}
        </div>
        <div className="">
          <button className="btn btn-padding w-fit text-sm">
            <Link target="_blank" href={SURVEY_LINK}>
              Add New Participant
            </Link>
          </button>
        </div>
        <ImportRedcapButton btnStyle="btn btn-padding w-fit text-sm" />
      </div>
    </div>
  );

  const leftFields = (
    <div className="space-y-3 lg:col-span-3">
      <div id="subjectName" className="flex gap-1">
        <div id="fnameCol" className="flex-grow-3 space-y-1">
          <FormField
            readOnly
            inputType="text"
            labelName="first_name"
            labelPrompt="First"
            labelStyles="text-sm"
            inputStyles="text-sm outline-none"
            className="grid gap-1"
            defaultValue={currSubject.first_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
        <div id="mnameCol" className="flex-grow-2 space-y-1">
          <FormField
            readOnly
            inputType="text"
            labelName="middle_name"
            labelPrompt="Middle"
            labelStyles="text-sm"
            inputStyles="text-sm outline-none"
            className="grid gap-1"
            defaultValue={currSubject.middle_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
        <div id="lnameCol" className="flex-grow-3 space-y-1">
          <FormField
            readOnly
            inputType="text"
            labelName="last_name"
            labelPrompt="Last"
            labelStyles="text-sm"
            inputStyles="text-sm outline-none"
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
            labelStyles="text-sm"
            inputStyles="text-sm outline-none"
            className="bg- grid gap-1"
            defaultValue={currSubject.initials}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            readOnly
          />
        </div>
      </div>
      <div className="w-1/4">
        <CommunicationsLogButton subjectID={currSubject.id} />
      </div>
    </div>
  );

  const rightFields = (
    <div className="flex flex-1 flex-row gap-2">
      <div className="flex flex-1 flex-col gap-3">
        <FormField
          readOnly
          inputType="number"
          labelName="id"
          labelPrompt="Registry Protocol ID"
          labelStyles="text-sm whitespace-nowrap rtl:truncate"
          inputStyles="text-sm outline-none"
          className="grid flex-1 gap-1"
          defaultValue={currSubject.id}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
        <FormField
          readOnly
          inputType="number"
          labelName="long_id"
          labelPrompt="ADRC Long ID"
          labelStyles="text-sm whitespace-nowrap rtl:truncate"
          inputStyles="text-sm outline-none"
          className="grid flex-1 gap-1"
          defaultValue={currSubject.adrc_long_id}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <FormField
          readOnly
          inputType="text"
          labelName="registry_status"
          labelPrompt="Registry Protocol Status"
          labelStyles="text-sm  whitespace-nowrap rtl:truncate"
          inputStyles={`text-sm outline-none ${currSubject.registry_status == "POST-CONSENT-DIED" ? "bg-red-200 border-2 border-red-500" : ""}`}
          defaultValue={currSubject.registry_status}
          className="grid flex-1 gap-1"
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
        <FormField
          readOnly
          inputType="text"
          labelName="long_status"
          labelPrompt="ADRC Long Status"
          labelStyles="text-sm whitespace-nowrap rtl:truncate"
          inputStyles={`text-sm outline-none ${currSubject.long_status == "POST-CONSENT-DIED" ? "bg-red-200 border-2 border-red-500" : ""}`}
          className="grid flex-1 gap-1"
          defaultValue={currSubject.long_status}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <FormField
          readOnly
          inputType="date"
          labelName="registry_date"
          labelPrompt="RP Status Change Date"
          labelStyles="text-sm  whitespace-nowrap rtl:truncate"
          inputStyles="text-sm outline-none"
          defaultValue={currSubject.registry_date}
          className="grid flex-1 gap-1"
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
        <FormField
          readOnly
          inputType="date"
          labelName="long_date"
          labelPrompt="ADRC Status Change Date"
          labelStyles="text-sm whitespace-nowrap rtl:truncate"
          inputStyles="text-sm outline-none"
          className="grid flex-1 gap-1"
          defaultValue={currSubject.long_date}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
      </div>
    </div>
  );

  return (
    <HeaderComponent
      leftFields={leftFields}
      rightFields={rightFields}
      welcomeHeader={welcomeHeader}
      dataID={currSubject.id}
      staffHeader
      bgColor={bgColor}
    />
  );
}

export function Subjects({ subjectlist, initialIndex }: { subjectlist: SubjectData[]; initialIndex: number }) {
  const [subjectList, setSubjectList] = useState(subjectlist);
  const [currIndex, setIndexState] = useIndexState(initialIndex, subjectList);
  const [currSubject, setSubject] = useState<SubjectData>(subjectList[currIndex]);
  const { setIsReadonlyTab } = useAuthContext();

  // handle setting data
  const handleChange = generateChangeHandler<SubjectData>(
    currSubject,
    subjectList,
    currIndex,
    ENDPOINTS.subjects,
    (data: SubjectData) => {
      data.initials = getInitials(data);
    },
    setSubjectList,
  );

  useEffect(() => {
    if (!subjectList[currIndex].id) setIsReadonlyTab(false);
    setSubject(subjectList[currIndex]);
  }, [currIndex, setIsReadonlyTab, subjectList]);

  const SUBJECT_TABS: Record<ALLOWED_SUBJECT_TABS, () => React.ReactNode> = {
    "": () => <DefaultTab />,
    Contacts: () => <Contacts subjectID={currSubject.id} />,
    Demographics: () => <Demographics subjectID={currSubject.id} key={currSubject.id} />,
    "Medical Hx": () => <Medical subject_id={currSubject.id} key={currSubject.id} />,
    "Cognitive Profile": () => <Cognitive subject_id={currSubject.id} />,
    Registry: () => <Registry subjectID={currSubject.id} key={currSubject.id} />,
    Longitudinal: () => <Longitudinal subjectID={currSubject.id} key={currSubject.id} />,
    Procedure: () => <Lab_Testing subject_id={currSubject.id} />,
    "Protocols Assigned": () => (
      <ProtocolsAssigned subject_id={currSubject.id} currSubject={currSubject} key={currSubject.id} />
    ),
    Recruitment: () => <Recruitments subjectID={currSubject.id} key={currSubject.id} />,
  } as const;

  const subjectCompleted =
    currSubject.registry_status == "POST-CONSENT-DIED" || currSubject.long_status == "POST-CONSENT-DIED";
  const headerColor = subjectCompleted ? "bg-gray-500" : "bg-charcoal";

  return (
    <main className="h-screen min-w-[640px]">
      <div className="sticky top-16">
        {/* <div> Testing for sticky behavior</div> */}
        <Header
          key={currSubject.first_name + currSubject.last_name}
          currIndex={currIndex}
          currSubject={currSubject}
          subjectList={subjectList}
          setIndex={setIndexState}
          changeHandler={handleChange}
          bgColor={headerColor}
        />
        {/* TODO: make the tabs more intuitive */}
        {currSubject.id ? (
          <Navigator<ALLOWED_SUBJECT_TABS>
            defaultTab={currSubject.id ? "Registry" : ""}
            tabMappings={SUBJECT_TABS}
            wipMapping={SUBJECT_TABS_WIP_MAP}
            className="px-5"
            selectionClass="p-5"
            id={currSubject.id}
            page="Participants"
            bgColor={headerColor}
          />
        ) : (
          ""
        )}
      </div>
    </main>
  );
}
