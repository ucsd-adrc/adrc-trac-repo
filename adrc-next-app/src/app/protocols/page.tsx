import Dropdown from "../subjects/dropdown";
import FormField from "../subjects/formfield";
import Titlebar from "../titlebar";

export default function Protocols() {
  return (
    <main className="bg-pearl">
      <Titlebar currPage="Protocols" />
      <div className="m-5 space-y-5">
        <section id="protocolHeader" className="space-y-5">
          <div className="space-y-5 lg:flex lg:space-y-0 lg:gap-14">
            <div className="flex gap-3 lg:flex-1">
              <FormField
                inputType="number"
                labelName="recId"
                labelPrompt="Record ID"
                className="grid w-min self-end pr-10"
                labelStyles="w-max"
                inputStyles="w-full"
              />
              <div className="self-end">Find</div>
              <Dropdown
                labelName="protoTitle"
                labelPrompt="Title"
                className="flex-1 grid"
              />
              <Dropdown
                labelName="protoId"
                labelPrompt="ID"
                className="grid w-min"
                labelStyles="pr-14"
                inputStyles="w-full"
              />
            </div>
            <div className="flex gap-3 lg:flex-1">
              <Dropdown
                labelName="protoStatus"
                labelPrompt="Status"
                className="w-40 flex gap-3 self-end"
              />
              <FormField
                inputType="date"
                labelName="protoStart"
                labelPrompt="Start Date"
                className="grid flex-1"
              />
              <FormField
                inputType="date"
                labelName="protoEnd"
                labelPrompt="End Date"
                className="grid flex-1"
              />
            </div>
          </div>
          <FormField
            inputType="text"
            labelName="protoFormal"
            labelPrompt="Formal Protocol Title"
            labelStyles="w-72"
            inputStyles="flex-1"
          />
          <FormField
            inputType="text"
            labelName="protoNickname"
            labelPrompt="Working Protocol Title (Nickname)"
            labelStyles="w-72"
            inputStyles="flex-1"
          />
        </section>
        <section id="protocolOverview"></section>
        <section id="subjectInfo"></section>
        <section id="protocolProcedures"></section>
      </div>
    </main>
  );
}
