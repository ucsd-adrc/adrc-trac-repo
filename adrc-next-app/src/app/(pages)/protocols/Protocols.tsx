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
import { ALLOWED_PROTOCOL_TABS, COMBOS, ENDPOINTS } from "@/app/constants";
import { generateChangeHandler, generateSearchHandler, getProtocolSearchName } from "@/lib/functions";
import { useIndexState, useComboData } from "@/lib/hooks";
import { ProtocolData, StaffData, SubjectData } from "@/lib/types";
import { DefaultTab } from "@/components/ui/DefaultTab";
import { HeaderComponent } from "@/components/ui/Header";
import { useAuthContext } from "@/app/contexts";
import { useRouter, useSearchParams } from "next/navigation";
import { useData } from "@/contexts/DataContext";

function Header({
  currProtocol,
  setIndex,
  changeHandler,
  className,
}: {
  currProtocol: ProtocolData;
  setIndex: Dispatch<SetStateAction<number>>;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  className?: HTMLProps<HTMLElement>["className"];
}) {
  const { authLevel, authorized_protocol_ids } = useAuthContext();
  const { protocolList } = useData();

  const protocolDataList = useMemo(
    () => (
      <datalist id="protocolSearchList">
        {(authLevel === "affiliate"
          ? protocolList.filter(({ id }) => authorized_protocol_ids.includes(id))
          : protocolList
        ).map((protocol) => (
          <option
            key={protocol.id}
            value={getProtocolSearchName(protocol)}
            label={
              ((protocol as any).primary_investigator
                ? `[PPI: ${(protocol as any).primary_investigator}]  `
                : protocol.primary_investigator_id
                  ? `[PPI: ${protocol.primary_investigator_id}]  `
                  : "") +
              ((protocol as any).secondary_investigator
                ? `[SPI: ${(protocol as any).secondary_investigator}]  `
                : protocol.secondary_investigator_id
                  ? `[SPI: ${protocol.secondary_investigator_id}]  `
                  : "") +
              ((protocol as any).primary_contact_staff
                ? `[PC: ${(protocol as any).primary_contact_staff}]`
                : protocol.primary_contact_staff_id
                  ? `[PC: ${protocol.primary_contact_staff_id}]`
                  : "")
            }
          />
        ))}
      </datalist>
    ),
    [authLevel, protocolList, authorized_protocol_ids],
  );

  const handleSearch = generateSearchHandler({
    searchList: protocolList,
    searchNameResolver: getProtocolSearchName,
    setIndex: setIndex,
  });

  const ComboTablenames = useMemo(() => [COMBOS.protocol_status], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  const [searchInput, setSearchInput] = useState("");
  const handleInputChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const value = event.target.value;
    setSearchInput(value);
    handleSearch(event);
  };

  const router = useRouter();
  const addProtocolHandler = () => {
    router.push("/protocols?page=add-protocol");
  };

  const welcomeHeader = (
    <div className="flex flex-col gap-5">
      <div className="text-center text-3xl font-bold text-white">Welcome to Protocols</div>
      <div className="mx-80 flex flex-row items-center gap-8">
        <div id="protocolSearch" className="flex flex-1">
          <FormField
            inputType="text"
            labelName="search"
            labelPrompt=""
            labelStyles="text-sm"
            inputStyles="text-sm"
            className="flex flex-1 gap-0"
            placeholder="Search by Title / Primary PI / Secondary PI / Primary Contact / ID"
            datalistID={protocolDataList.props.id}
            onChange={handleInputChange}
            onKeyDown={handleSearch as KeyboardEventHandler}
          />
          {protocolDataList}
        </div>

        <div className="group relative">
          <button className="btn btn-padding w-fit text-sm" onClick={addProtocolHandler} disabled={!searchInput.trim()}>
            Add New Protocol
          </button>
          {!searchInput.trim() && (
            <div className="h-30 absolute left-full top-1/2 ml-4 flex w-32 -translate-y-1/2 items-center justify-center rounded-lg bg-gray-800 px-2 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              Please use searchbar to check if protocol already exists first!
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const leftFields = (
    <section className={cn(className, "space-y-5 bg-charcoal [&_input]:text-black [&_label]:text-white")}>
      <div className="flex flex-col flex-wrap gap-3">
        <div className="flex flex-1 flex-row gap-3">
          <FormField
            inputType="text"
            labelName="title"
            labelPrompt="Formal Protocol Title"
            labelStyles="text-sm"
            inputStyles="text-sm"
            className="grid flex-1 gap-1"
            defaultValue={currProtocol.title}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="abbreviation"
            labelPrompt="Working Protocol Title"
            labelStyles="text-sm"
            inputStyles="text-sm"
            className="grid flex-1 gap-1"
            defaultValue={currProtocol.abbreviation}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
      </div>
    </section>
  );

  const rightFields = (
    <div className="flex flex-1 flex-col gap-3">
      <div className="flex w-1/2 flex-1 flex-row gap-2">
        <FormField
          readOnly
          inputType="number"
          labelName="id"
          labelPrompt="Protocol ID"
          labelStyles="text-sm"
          inputStyles="text-sm"
          className="grid flex-1 gap-1 pr-1"
          defaultValue={currProtocol.id}
        />
      </div>
      <div className="flex flex-1 flex-row gap-2">
        <Dropdown
          labelName="protocol_status_combo"
          labelPrompt="Protocol Status"
          className="grid flex-1 gap-1"
          labelStyles="text-sm"
          inputStyles="text-sm"
          datalist={COMBO_ENUM_MAP.combo_protocol_status}
          onChange={changeHandler}
        />
        <FormField
          readOnly
          inputType="date"
          labelName="protocol_status_date"
          labelPrompt="Protocol Status Change Date"
          className="grid flex-1 gap-1"
          labelStyles="text-sm"
          inputStyles="text-sm"
          onChange={changeHandler}
          overrideReadonly={authLevel === "admin"}
        />
      </div>
    </div>
  );

  return (
    <HeaderComponent
      leftFields={leftFields}
      rightFields={rightFields}
      welcomeHeader={welcomeHeader}
      dataID={currProtocol.id}
      staffHeader
    />
  );
}

import { convertToCSV } from "@/lib/functions";

export default function Protocols({
  initialIndex,
  staffList,
  subjectList,
}: {
  initialIndex: number;
  staffList: StaffData[];
  subjectList: SubjectData[];
}) {
  const { protocolList, setProtocolList } = useData();
  const [currIndex, setIndexState] = useIndexState(initialIndex, protocolList);
  const [currProtocol, setProtocol] = useState<ProtocolData>(protocolList[currIndex]);
  const { setIsReadonlyTab } = useAuthContext();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const handleChange = generateChangeHandler<ProtocolData>(
    currProtocol,
    protocolList,
    currIndex,
    ENDPOINTS.protocols,
    () => {},
    setProtocolList,
  );

  useEffect(() => {
    if (!protocolList[currIndex]) {
      return;
    }
    const protocol = protocolList[currIndex];
    setProtocol(protocol);
    if (!protocol.id) {
      setIsReadonlyTab(false);
    }
  }, [currIndex, protocolList, setIsReadonlyTab]);
  
  if (protocolList.length === 0) {
    return <div>Loading...</div>;
  }

  if (protocolList.length === 0) {
    return <div>Loading...</div>;
  }

  const PROTOCOL_TABS: Record<ALLOWED_PROTOCOL_TABS, () => React.ReactNode> = {
    "": () => <DefaultTab />,
    "Protocol Info": () => <ProtocolInfo staffList={staffList} key={currProtocol.id} protocolId={currProtocol.id} />,
    "Protocol Participants": () => (
      <ProtocolSubjects
        protocol_id={currProtocol.id}
        currProtocol={currProtocol}
        subjectList={subjectList}
        staffList={staffList}
        key={currProtocol.id}
      />
    ),
  } as const;

  return (
    <main className="relative min-w-[640px] sm:overflow-auto">
      <Header currProtocol={currProtocol} changeHandler={handleChange} setIndex={setIndexState} />
      {currProtocol?.id ? (
        <Navigator<ALLOWED_PROTOCOL_TABS>
          id={currProtocol.id}
          defaultTab={currProtocol.id ? "Protocol Info" : ""}
          tabMappings={PROTOCOL_TABS}
          className="px-5"
          selectionClass="mt-5 p-5"
          page="Protocols"
        />
      ) : (
        ""
      )}
    </main>
  );
}
