'use client'
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import Navigator from "@/components/ui/navigator";
import { ChangeEvent, Dispatch, HTMLProps, SetStateAction, useMemo, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import { PROTOCOL_SEARCH_LIST } from "@/app/constants";
import { ProtocolDataTab } from "./ProtocolData";
import { ProtocolSubjectsTab } from "./ProtocolSubjects";
import { ProtocolData } from "./page";

const Header = ({ className, ...props }: {
  className: HTMLProps<HTMLElement>['className'],
} | & ComponentProps<'section'>) => (
  <section className={cn(className, "p-5 space-y-5 bg-charcoal [&_label]:text-white")}>
    <div className="flex flex-wrap gap-3">
      <search className="flex w-full">
        <Dropdown
          labelName="protoSearch"
          labelPrompt=""
          labelStyles="hidden"
          inputStyles="rounded-l-md w-full"
          className="w-full"
          placeholder="Search by Title / Primary PI / Secondary PI / Primary Contact / ID"
          datalistID="protoSearchList"
        />
        <MagnifyingGlassIcon className="bg-white h-6 rounded-r-md pr-1" />
        <datalist id="protoSearchList">
          {PROTOCOL_SEARCH_LIST.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
      </search>
    </div>
    <div className="flex gap-3">
      <div className="flex-1 grid gap-3">
        <FormField
          inputType="text"
          labelName="protoFormal"
          labelPrompt="Formal Protocol Title"
          labelStyles="w-[12rem]"
          inputStyles="flex-1"
        />
        <FormField
          inputType="text"
          labelName="protoNickname"
          labelPrompt="Working Protocol Title"
          labelStyles="w-[12rem]"
          inputStyles="flex-1"
        />
      </div>
      <FormField
        inputType="number"
        labelName="recId"
        labelPrompt="Protocol ID"
        labelStyles="w-max"
        className="grid gap-3 w-min self-end"
      />
    </div>
    <div className="grid lg:grid-flow-col gap-3">
      <Dropdown
        labelName="protoStatus"
        labelPrompt="Status"
        labelStyles="w-[12rem]"
        className="flex gap-3"
        inputStyles="w-0"
      />
      <div className="flex gap-3">
        <FormField
          inputType="date"
          labelName="protoStart"
          labelPrompt="Start Date"
          labelStyles="whitespace-nowrap w-[12rem] lg:w-auto"
          className="flex gap-3 flex-1"
          inputStyles="w-0"
        />
        <FormField
          inputType="date"
          labelName="protoEnd"
          labelPrompt="End Date"
          labelStyles="whitespace-nowrap w-[12rem] text-end lg:w-auto"
          className="flex gap-3 flex-1"
          inputStyles="w-0"
        />
      </div>
    </div>
  </section>
)

export default function Protocols({
  protocollist,
}: {
  protocollist: ProtocolData[];
}
) {

  const [protocolList, setProtocolList] = useState(protocollist)
  const [currIndex, setIndex] = useState(0)
  const [currProtocol, setProtocol] = useState<ProtocolData>(protocolList[currIndex])

  const PROTOCOL_TABS = {
    "Protocol Data": () => <ProtocolDataTab />,
    "Protocol Subjects": () => < ProtocolSubjectsTab />,
  } as const;
  type ALLOWED_PROTOCOL_TABS = keyof typeof PROTOCOL_TABS;

  return (
    <main className="sm:overflow-auto min-w-[640px]">
      <Header />
      <Navigator<ALLOWED_PROTOCOL_TABS, any>
        defaultTab="Protocol Data"
        tabMappings={PROTOCOL_TABS}
        className="px-5"
        selectionClass="mt-5 p-5"
      />
    </main>
  );
}