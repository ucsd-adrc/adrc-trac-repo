"use client";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import Navigator from "@/components/ui/navigator";
import {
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
import { COMBOS, ENDPOINTS } from "@/app/constants";
import { generateChangeHandler, generateSearchHandler, getProtocolSearchName } from "@/lib/functions";
import { useIndexState, useComboData } from "@/lib/hooks";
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
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  className?: HTMLProps<HTMLElement>["className"];
}) {
  // <datalist> used by <input> for searching by protocol title
  const protocolDataList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="absolute w-full">
        {protocolList.map((protocol) => (
          <option key={protocol.id} value={getProtocolSearchName(protocol)} />
        ))}
      </datalist>
    ),
    [protocolList],
  );

  // handle search for protocol title
  const handleSearch = generateSearchHandler({
    searchList: protocolList,
    searchNameResolver: getProtocolSearchName,
    setIndex: setIndex,
  });

  const ComboTablenames = useMemo(() => [COMBOS.protocol_status], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  return (
    <section className={cn(className, "space-y-5 bg-charcoal p-5 [&_input]:text-black [&_label]:text-white")}>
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
          <MagnifyingGlassIcon className="h-6 rounded-r-md bg-white pr-1" />
        </div>
      </div>
      <div className="flex gap-3">
        <div className="grid flex-1 gap-3">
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
          className="grid w-min gap-3 self-end"
          defaultValue={currProtocol.id}
        />
      </div>
      <div className="grid gap-3 lg:grid-flow-col">
        <Dropdown
          labelName="status_combo"
          labelPrompt="Status"
          labelStyles="w-[12rem]"
          className="flex gap-3"
          inputStyles="w-0"
          datalist={COMBO_ENUM_MAP.combo_protocol_status}
          defaultValue={currProtocol.status_combo}
          onChange={changeHandler}
        />
        <div className="flex gap-3">
          <FormField
            inputType="date"
            labelName="start_date"
            labelPrompt="Start Date"
            labelStyles="whitespace-nowrap w-[12rem] lg:w-auto"
            className="flex flex-1 gap-3"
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
            className="flex flex-1 gap-3"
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
  const [currIndex, setIndexState] = useIndexState(initialIndex, protocolList);
  const [currProtocol, setProtocol] = useState<ProtocolData>(protocolList[currIndex]);

  // handle setting data
  const handleChange = generateChangeHandler<ProtocolData>(
    currProtocol,
    protocolList,
    currIndex,
    ENDPOINTS.protocols,
    () => {},
    setProtocolList,
  );

  useEffect(() => {
    console.log(protocolList[currIndex]);
    setProtocol(protocolList[currIndex]);
  }, [currIndex, protocolList]);

  const PROTOCOL_TABS = {
    "": () => <DefaultTab />,
    "Protocol Info": () => <ProtocolInfo staffList={staffList} key={currProtocol.id} protocolId={currProtocol.id} />,
    "Protocol Subjects": () => <ProtocolSubjects protocol_id={currProtocol.id} />,
  } as const;
  type ALLOWED_PROTOCOL_TABS = keyof typeof PROTOCOL_TABS;

  return (
    <main className="min-w-[640px] sm:overflow-auto">
      <Header
        key={currProtocol.id}
        currIndex={currIndex}
        currProtocol={currProtocol}
        protocolList={protocolList}
        setIndex={setIndexState}
        changeHandler={handleChange}
      />
      {currProtocol.id !== 0 ? (
        <Navigator<ALLOWED_PROTOCOL_TABS>
          id={currProtocol.id}
          defaultTab={currProtocol.id ? "Protocol Info" : ""}
          tabMappings={PROTOCOL_TABS}
          className="px-5"
          selectionClass="mt-5 p-5"
        />
      ) : (
        <div className="p-5">
          <DefaultTab />
        </div>
      )}
    </main>
  );
}
