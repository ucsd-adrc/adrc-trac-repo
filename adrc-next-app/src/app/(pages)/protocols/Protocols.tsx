"use client";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import Navigator from "@/components/ui/navigator";
import {
  ChangeEvent,
  ChangeEventHandler,
  Dispatch,
  HTMLProps,
  KeyboardEventHandler,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import { ProtocolInfo } from "./ProtocolInfo";
import { ProtocolSubjects } from "./ProtocolSubjects";
import { ENUM_PROTOCOL_STATUS, ENDPOINTS } from "@/app/constants";
import { generateChangeHandler, getProtocolSearchName } from "@/lib/functions";
import { useIndexState } from "@/lib/hooks";
import { ProtocolData, StaffData } from "@/lib/types";
import { DefaultTab } from "@/components/ui/DefaultTab";

function Header({
  currIndex,
  currProtocol,
  protocolList,
  setIndex,
  changeHandler,
  className,
}: {
  currIndex: number;
  currProtocol: ProtocolData;
  protocolList: ProtocolData[];
  setIndex: Dispatch<SetStateAction<number>>;
  changeHandler: (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent,
  ) => void;
  className?: HTMLProps<HTMLElement>["className"];
}) {
  const protocolSearchList = useMemo(
    () => protocolList.slice(1),
    [protocolList]
  )

  // <datalist> used by <input> for searching by protocol title
  const protocolDataList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="w-full absolute">
        {
          protocolSearchList
          .filter(protocol => protocol.id)
          .map((protocol) => (
            <option key={protocol.id} value={getProtocolSearchName(protocol)} />
          ))
        }
      </datalist>
    ),
    [protocolSearchList],
  );
  // handle search for protocol title
  const handleSearch = (event: React.KeyboardEvent | ChangeEvent) => {
    // index of first match using a case-insensitive substring search
    const ind = protocolSearchList
      .filter(protocol => protocol.id)
      .findIndex((protocol) =>
        getProtocolSearchName(protocol)
          .toLowerCase()
          .includes((event.target as HTMLInputElement).value.toLowerCase()),
      );

    // require at least one match
    if (ind == -1) {
      return;
    }

    // require "Enter" if KeyboardEvent
    if (
      event.type === "keydown" &&
      (event as React.KeyboardEvent).key !== "Enter"
    ) {
      return;
    }

    // require exact match if ChangeEvent
    if (
      event.type === "change" &&
      (event.target as HTMLInputElement).value !==
        getProtocolSearchName(protocolSearchList.at(ind) ?? { id: -1, title: "" })
    ) {
      return;
    }

    // perform search if passed all requirements
    setIndex(ind);

    (event.target as HTMLInputElement).value = "";
  };

  return (
    <section
      className={cn(
        className,
        "p-5 space-y-5 bg-charcoal [&_label]:text-white [&_input]:text-black",
      )}
    >
      <div className="flex flex-wrap gap-3">
        <div id="protocolSearch" className="flex w-full">
          <FormField
            inputType="text"
            labelName="search"
            labelPrompt=""
            labelStyles="hidden"
            inputStyles="rounded-l-md w-full"
            className="w-full"
            placeholder="Search by Title / Primary PI / Secondary PI / Primary Contact / ID"
            datalistID={protocolDataList.props.id}
            onChange={handleSearch as ChangeEventHandler}
            onKeyDown={handleSearch as KeyboardEventHandler}
          />
          {protocolDataList}
          <MagnifyingGlassIcon className="bg-white h-6 rounded-r-md pr-1" />
        </div>
      </div>
      <div className="flex gap-3">
        <div className="flex-1 grid gap-3">
          <FormField
            inputType="text"
            labelName="title"
            labelPrompt="Formal Protocol Title"
            labelStyles="w-[12rem]"
            inputStyles="flex-1"
            defaultValue={currProtocol.title}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="abbreviation"
            labelPrompt="Working Protocol Title"
            labelStyles="w-[12rem]"
            inputStyles="flex-1"
            defaultValue={currProtocol.abbreviation}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
        <FormField
          readOnly
          inputType="number"
          labelName="id"
          labelPrompt="Protocol ID"
          labelStyles="w-max"
          className="grid gap-3 w-min self-end"
          defaultValue={currProtocol.id}
        />
      </div>
      <div className="grid lg:grid-flow-col gap-3">
        <Dropdown
          labelName="status_combo"
          labelPrompt="Status"
          labelStyles="w-[12rem]"
          className="flex gap-3"
          inputStyles="w-0"
          datalist={Object.values(ENUM_PROTOCOL_STATUS)}
          defaultValue={currProtocol.status_combo}
          onChange={changeHandler}
        />
        <div className="flex gap-3">
          <FormField
            inputType="date"
            labelName="start_date"
            labelPrompt="Start Date"
            labelStyles="whitespace-nowrap w-[12rem] lg:w-auto"
            className="flex gap-3 flex-1"
            inputStyles="w-0"
            defaultValue={currProtocol.start_date}
            onBlur={changeHandler}
            onChange={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            inputType="date"
            labelName="end_date"
            labelPrompt="End Date"
            labelStyles="whitespace-nowrap w-[12rem] text-end lg:w-auto"
            className="flex gap-3 flex-1"
            inputStyles="w-0"
            defaultValue={currProtocol.end_date}
            onBlur={changeHandler}
            onChange={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
      </div>
    </section>
  );
}

export default function Protocols({
  protocollist,
  initialIndex,
  staffList,
}: {
  protocollist: ProtocolData[];
  initialIndex: number;
  staffList: StaffData[];
}) {
  const [protocolList, setProtocolList] = useState(protocollist);
  const [currIndex, setIndexState] = useIndexState(initialIndex, protocolList)
  const [currProtocol, setProtocol] = useState<ProtocolData>(
    protocolList[currIndex],
  );

  // handle setting data
  const handleChange = generateChangeHandler<ProtocolData>(
    currProtocol,
    protocolList,
    currIndex,
    ENDPOINTS.protocols,
    () => {},
    setProtocolList
  )

  useEffect(() => {
    console.log(protocolList[currIndex]);
    setProtocol(protocolList[currIndex]);
  }, [currIndex, protocolList]);

  const PROTOCOL_TABS = {
    "": () => <DefaultTab/>,
    "Protocol Info": () => (
      <ProtocolInfo
        staffList={staffList}
        key={currProtocol.id}
        protocolId={currProtocol.id}
      />
    ),
    "Protocol Subjects": () => (
      <ProtocolSubjects protocol_id={currProtocol.id} />
    ),
  } as const;
  type ALLOWED_PROTOCOL_TABS = keyof typeof PROTOCOL_TABS;

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <Header
        key={currProtocol.id}
        currIndex={currIndex}
        currProtocol={currProtocol}
        protocolList={protocolList}
        setIndex={setIndexState}
        changeHandler={handleChange}
      />
      <Navigator<ALLOWED_PROTOCOL_TABS>
        defaultTab={currProtocol.id ? "Protocol Info" : ""}
        tabMappings={PROTOCOL_TABS}
        className="px-5"
        selectionClass="mt-5 p-5"
      />
    </main>
  );
}

