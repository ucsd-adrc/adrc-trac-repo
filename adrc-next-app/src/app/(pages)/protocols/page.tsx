import {
  PROTOCOL_SEARCH_LIST,
} from "@/app/constants";
import Dropdown from "@/app/(components)/dropdown";
import FormField from "@/app/(components)/formfield";
import Navigator from "@/app/(components)/navigator";
import Titlebar from "@/app/(components)/titlebar";
import { ProtocolData } from "./ProtocolData";
import { ProtocolSubjects } from "./ProtocolSubjects";

export default function Protocols() {
  const PROTOCOL_TABS = {
    "Protocol Data": <ProtocolData />,
    "Protocol Subjects": <ProtocolSubjects />,
  } as const;
  type ALLOWED_PROTOCOL_TABS = keyof typeof PROTOCOL_TABS;

  return (
    <main>
      <Titlebar currPage="Protocols" />
      <div className="m-5 space-y-5">
        <section id="protocolHeader" className="space-y-5">
          <div className="flex flex-wrap gap-3">
            <search className="flex gap-3 flex-1">
              <div className="self-end">Find</div>
              <Dropdown
                labelName="protoSearch"
                labelPrompt="Title / Primary PI / Secondary PI / Primary Contact"
                labelStyles="whitespace-nowrap"
                className="flex-1 grid"
                datalistID="protoSearchList"
              />
              <datalist id="protoSearchList">
                {PROTOCOL_SEARCH_LIST.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
              <Dropdown
                labelName="protoId"
                labelPrompt="ID"
                className="grid w-min"
                labelStyles="pr-14"
                inputStyles="w-full"
              />
            </search>
            <div className="flex gap-3 flex-1">
              <Dropdown
                labelName="protoStatus"
                labelPrompt="Status"
                className="flex gap-3 self-end"
              />
              <FormField
                inputType="date"
                labelName="protoStart"
                labelPrompt="Start Date"
                labelStyles="whitespace-nowrap"
                className="grid flex-1"
              />
              <FormField
                inputType="date"
                labelName="protoEnd"
                labelPrompt="End Date"
                labelStyles="whitespace-nowrap"
                className="grid flex-1"
              />
              <FormField
                inputType="number"
                labelName="recId"
                labelPrompt="Record ID"
                className="grid w-min self-end"
                labelStyles="w-max"
              />
            </div>
          </div>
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
            labelPrompt="Working Protocol Title (Nickname)"
            labelStyles="w-[12rem]"
            inputStyles="flex-1"
          />
        </section>
        <Navigator<ALLOWED_PROTOCOL_TABS>
          defaultTab={"Protocol Data"}
          tabMappings={PROTOCOL_TABS}
          className="flex flex-wrap ml-3"
          tabClasses="p-1 px-2 border border-blue-700 rounded rounded-b-none bg-white"
          currTabClass="!bg-pearl border-b-pearl font-bold text-gray-800"
          selectionClass="p-5 -mt-px border border-blue-700"
        />
      </div>
    </main>
  );
}
