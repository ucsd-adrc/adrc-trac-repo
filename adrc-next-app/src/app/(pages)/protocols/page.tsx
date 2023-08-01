import {
  PROTOCOL_SEARCH_LIST,
  RADIO_OPTIONS_DIAGNOSIS,
  CHECK_OPTIONS_LANGUAGE,
  CHECK_OPTIONS_PROCEDURES,
} from "@/app/constants";
import Dropdown from "@/app/(components)/dropdown";
import FormField from "@/app/(components)/formfield";
import Navigator from "@/app/(components)/navigator";
import Titlebar from "@/app/(components)/titlebar";

function ProtocolData() {
  return (
    <section className="space-y-10">
      <div id="protocolOverview" className="space-y-3">
        <FormField
          inputType="textarea"
          labelName="protoDesc"
          labelPrompt="Description"
          labelStyles="w-[8rem]"
        />
        <Dropdown
          labelName="primaryContact"
          labelPrompt="Primary Contact"
          labelStyles="w-[8rem]"
        />
        <div id="piInfo" className="flex flex-wrap gap-5">
          <Dropdown
            labelName="primaryPI"
            labelPrompt="Primary PI"
            labelStyles="w-[8rem]"
            className="flex-1 flex gap-3"
          />
          <Dropdown
            labelName="secondaryPI"
            labelPrompt="Secondary PI"
            labelStyles="w-[8rem]"
            className="flex-1 flex gap-3"
          />
        </div>
        <div id="fundingInfo" className="flex flex-wrap gap-5">
          <Dropdown
            labelName="fundSrc"
            labelPrompt="Funding Source"
            labelStyles="w-[8rem]"
            className="flex-1 flex gap-3 self-end"
          />
          <div className="flex-1 flex gap-5">
            <FormField
              inputType="date"
              labelName="fundStart"
              labelPrompt="Funding Start Date"
              labelStyles="w-max"
              className="flex-1 grid"
            />
            <FormField
              inputType="date"
              labelName="fundEnd"
              labelPrompt="End Date"
              labelStyles="w-max"
              className="flex-1 grid"
            />
            <div className="w-min">
              <FormField
                inputType="number"
                labelName="grantNum"
                labelPrompt="Grant No."
                labelStyles="w-max"
                className="grid"
              />
            </div>
          </div>
        </div>
        <div id="irbInfo" className="flex flex-wrap gap-5 pt-5">
          <div
            id="approvalInfo"
            className="flex-1 border border-blue-700 p-5 space-y-5"
          >
            <FormField
              inputType="number"
              labelName="irbApprovNum"
              labelPrompt="IRB Approval #"
              labelStyles="w-[14rem]"
            />
            <FormField
              inputType="date"
              labelName="irbInitApprovDate"
              labelPrompt="Initial IRB Approval Date"
              labelStyles="w-[14rem]"
            />
            <FormField
              inputType="date"
              labelName="irbCurrApprovDate"
              labelPrompt="Current IRB Approval Date"
              labelStyles="w-[14rem]"
            />
          </div>
          <div
            id="generalInfo"
            className="flex-1 border border-blue-700 p-5 space-y-5"
          >
            <FormField
              inputType="date"
              labelName="irbExpirationDate"
              labelPrompt="IRB Expires on"
              labelStyles="w-[10rem]"
            />
            <div className="flex gap-3">
              <p className="whitespace-nowrap w-[10rem] self-end">
                Enrollment Period
              </p>
              <div className="flex-1 flex gap-5">
                <FormField
                  inputType="date"
                  labelName="enrollmentStart"
                  labelPrompt="From"
                  className="flex-1 grid"
                />
                <FormField
                  inputType="date"
                  labelName="enrollmentEnd"
                  labelPrompt="To"
                  className="flex-1 grid"
                />
              </div>
            </div>
            <FormField
              inputType="number"
              labelName="irbNumSubjects"
              labelPrompt="Number of Subjects"
              labelStyles="w-[10rem]"
            />
          </div>
        </div>
      </div>
      <div id="subjectInfo" className="space-y-3">
        <h2>Type of Subjects being recruited:</h2>
        <div className="border border-blue-700 p-5 space-y-5">
          <FormField
            inputType="radio"
            labelName="longEnrollmentReq"
            labelPrompt="ADRC Longitudinal Enrollment Necessary (well-characterized)?"
            radioOptions={["YES", "NO"]}
          />
          <FormField
            inputType="checkbox"
            labelName="diagnosis"
            labelPrompt="Diagnosis (check all that apply)"
            className="flex-wrap"
            radioOptions={RADIO_OPTIONS_DIAGNOSIS}
          />
          <div id="rangeInfo" className="flex flex-wrap gap-5">
            <div className="flex-1 flex gap-3 max-w-sm">
              <p className="self-end w-[8rem]"> Age Range </p>
              <FormField
                inputType="number"
                labelName="ageStart"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
              />
              <FormField
                inputType="number"
                labelName="ageEnd"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
              />
            </div>
            <div className="flex-1 flex gap-3 max-w-sm">
              <p className="self-end w-[8rem]"> MoCA Range </p>
              <FormField
                inputType="number"
                labelName="mocaStart"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
              />
              <FormField
                inputType="number"
                labelName="mocaEnd"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
              />
            </div>
            <div className="flex-1 flex gap-3 max-w-sm">
              <p className="self-end w-[8rem]"> MMSE Range </p>
              <FormField
                inputType="number"
                labelName="mmseStart"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
              />
              <FormField
                inputType="number"
                labelName="mmseEnd"
                labelPrompt="To"
                className="grid flex-1 max-w-3xl"
                inputStyles="min-w-[8rem]"
              />
            </div>
          </div>
          <FormField
            inputType="checkbox"
            labelName="language"
            labelPrompt="Language"
            labelStyles="w-[6rem]"
            radioOptions={CHECK_OPTIONS_LANGUAGE}
          />
        </div>
      </div>
      <div id="protocolProcedures" className="space-y-3">
        <h2>Study Procedures to be performed (check all that apply)</h2>
        <div className="border border-blue-700 p-5 space-y-5">
          <div className="flex flex-wrap gap-5">
            <Dropdown
              labelName="scannerType"
              labelPrompt="Scanner Type"
              labelStyles="w-[10rem]"
            />
            <FormField
              inputType="text"
              labelName="scannerLocal"
              labelPrompt="Scanner Location"
              labelStyles="w-[10rem]"
            />
          </div>
          <FormField
            inputType="checkbox"
            labelName="reqProcedures"
            labelPrompt=""
            labelStyles="hidden"
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            inputStyles="md:col-span-1"
            radioOptions={CHECK_OPTIONS_PROCEDURES}
          />
          <div className="flex gap-5">
            <div className="flex gap-1">
              <input type="checkbox" name="reqProcedures" id="otherProcedure" />
              <label htmlFor="otherProcedure">Other</label>
            </div>
            <input
              title="otherProcedureInput"
              type="text"
              name="reqProcedures"
              id="otherInput"
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProtocolSubjects() {
  return (
    <section>
      <div></div>
    </section>
  );
}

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
