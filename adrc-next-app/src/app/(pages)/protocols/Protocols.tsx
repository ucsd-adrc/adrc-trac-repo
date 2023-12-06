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
import { cn, createQueryString } from "@/lib/utils";
import { ProtocolInfo } from "./ProtocolInfo";
import { ProtocolSubjects } from "./ProtocolSubjects";
import { ProtocolData, StaffData } from "./page";
import { ENUM_PROTOCOL_STATUS, ENDPOINTS } from "@/app/constants";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function getProtocolName(data: { id: number; title: string }) {
  return ([data.id, data.title] as string[]).filter((a) => a).join(") ");
}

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
  // <datalist> used by <input> for searching by protocol title
  const protocolSearchList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="w-full absolute">
        {protocolList.map((protocol) => (
          <option key={protocol.id} value={getProtocolName(protocol)} />
        ))}
      </datalist>
    ),
    [protocolList],
  );
  // handle search for protocol title
  const handleSearch = (event: React.KeyboardEvent | ChangeEvent) => {
    // index of first match using a case-insensitive substring search
    const ind = protocolList.findIndex((protocol) =>
      getProtocolName(protocol)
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
        getProtocolName(protocolList.at(ind) ?? { id: -1, title: "" })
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
            datalistID={protocolSearchList.props.id}
            onChange={handleSearch as ChangeEventHandler}
            onKeyDown={handleSearch as KeyboardEventHandler}
          />
          {protocolSearchList}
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
          labelName="status_id"
          labelPrompt="Status"
          labelStyles="w-[12rem]"
          className="flex gap-3"
          inputStyles="w-0"
          datalist={Object.values(ENUM_PROTOCOL_STATUS)}
          defaultValue={currProtocol.status_id}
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
  const [currIndex, setIndex] = useState(initialIndex);
  const [currProtocol, setProtocol] = useState<ProtocolData>(
    protocolList[currIndex],
  );

  const router = useRouter();
  const pathname = usePathname();
  const currParams = useSearchParams()!;

  // updates index state as well as query param
  const handleSetIndex: Dispatch<SetStateAction<number>> = (
    value: SetStateAction<number>,
  ) => {
    setIndex(value);

    const id = protocolList[value.valueOf() as number].id;
    const newRoute = `${pathname}?${createQueryString(
      "id",
      `${id}`,
      currParams,
    )}`;
    router.replace(newRoute);
  };

  // handle setting data
  const handleChange = (
    event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent,
  ) => {
    // require "Enter" if Keyboard event
    if (
      event.type === "keydown" &&
      (event as React.KeyboardEvent).key !== "Enter"
    ) {
      return;
    }

    // require "ctrl+Enter" for textarea elements
    if (
      event.type === "keydown" &&
      (event.target as HTMLInputElement).type === "textarea" &&
      !(event as React.KeyboardEvent).ctrlKey
    ) {
      return;
    }

    // otherwise, trigger on any Focus (blur) event
    const { name, value, checked, type } = event.target as HTMLInputElement;
    const fieldname = name as keyof ProtocolData;
    const newVal = (() => {
      switch (type) {
        case "checkbox":
          return checked;
        case "select-one":
        case "number":
        case "radio":
          return Number(value);
        default:
          return value;
      }
    })();

    // require change to target to trigger update
    if (currProtocol[fieldname] === newVal) {
      return;
    }

    setProtocolList(
      protocolList.map((protocol, ind) => {
        // modifications only apply to current subject
        if (ind !== currIndex) {
          return protocol;
        }

        // use spread operator to deep copy, modifying the changed field
        const newProtocol = {
          ...protocol,
          [fieldname]: newVal,
        };

        // push changes to db using subject endpoint's PATCH handler
        fetch(`${ENDPOINTS.protocols}/${currProtocol.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ [fieldname]: newVal }),
        })
          .catch((err) => console.log(err))
          .then((res) =>
            res?.ok
              ? console.log(
                  `${res?.status} ${res?.statusText} - patched [${fieldname}]: ${newVal}`,
                )
              : {},
          );
        // map to subject w/ changes to field + generated initials
        return newProtocol;
      }),
    );
  };

  useEffect(() => {
    console.log(protocolList[currIndex]);
    setProtocol(protocolList[currIndex]);
  }, [currIndex, protocolList]);

  const PROTOCOL_TABS = {
    "Protocol Info": () => (
      <ProtocolInfo
        staffList={staffList}
        key={currProtocol.id}
        protocolData={currProtocol}
        changeHandler={handleChange}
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
        setIndex={handleSetIndex}
        changeHandler={handleChange}
      />
      <Navigator<ALLOWED_PROTOCOL_TABS, any>
        defaultTab="Protocol Info"
        tabMappings={PROTOCOL_TABS}
        className="px-5"
        selectionClass="mt-5 p-5"
      />
    </main>
  );
}

