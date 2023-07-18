import Dropdown from "@/app/subjects/dropdown";
import FormField from "./formfield";

function Table({ headers }: { headers: string[] }) {
  return (
    <div className="bg-white">
      <div className="flex">
        <table className="text-left table-fixed w-full">
          <thead>
            <tr>
              {headers.map((header) => {
                return (
                  <th key={header} scope="col" className="px-2 border-l-2 w-1/">
                    {header}
                  </th>
                );
              })}
            </tr>
          </thead>
        </table>
      </div>
    </div>
  );
}

export function Recruitments() {
  const physicianTableHeaders: string[] = [
    "Physician Name",
    "Organization",
    "Department",
    "Telephone",
    "Fax",
    "Sent",
    "Request Date",
    "Response Date",
    "Note",
  ];

  return (
    <div className="m-2 p-5 border border-black bg-gray-300">
      <section id="recruitInfo" className="space-y-5">
        <div id="excludeInfo" className="flex items-center gap-5">
          <FormField
            inputType="checkbox"
            labelName="excludeCheck"
            labelPrompt="Exclude from ALL Studies"
            labelStyles="bg-red-300 text-red-700 font-bold"
          />
          <FormField
            inputType="date"
            labelName="excludeDate"
            labelPrompt="Date Excluded"
          />
          <FormField
            inputType="textarea"
            labelName="excludeComments"
            labelPrompt="Comments regarding Exclusion from ALL Studies"
            className="flex-1 grid gap-1"
          />
        </div>
        <hr />
        <div id="initInfo" className="flex gap-5">
          <div className="flex-1 space-y-3">
            <Dropdown
              labelName={"initSource"}
              labelPrompt={"How did Caller hear about ADRC?"}
            />
            <Dropdown
              labelName="initPeer"
              labelPrompt="Did Caller hear about this from a non-professional (family, friend, coworker)?"
            />
            <Dropdown
              labelName="initResearch"
              labelPrompt="INITIATION of Caller's research inquiry/involvement was facilitated by?"
            />
          </div>
          <div className="space-y-3">
            <FormField
              inputType="date"
              labelName="initDate"
              labelPrompt="Date Initial Contact"
            />
            <Dropdown labelName="initName" labelPrompt="Physician Name" />
            <p>(or Recruiter's Name, if not a Physician Referral)</p>
          </div>
        </div>
        <div id="reportInfo" className="flex gap-5">
          <div id="commentsInfo" className="flex-1 space-y-3">
            <FormField
              inputType="textarea"
              labelName="sourceComments"
              labelPrompt="Comments about Referral Source or Research Inquiry"
              className="grid gap-1"
            />
            <FormField
              inputType="textarea"
              labelName="sourceComments"
              labelPrompt="Comments regarding Contact Availability"
              className="grid gap-1"
            />
          </div>
          <div id="previewInfo" className="grid">
            <button className="btn btn-padding self-end">Preview Report</button>
            <button className="btn btn-padding self-end">Fax Sheet</button>
          </div>
        </div>
      </section>
      <section id="medicalRecords" className="space-y-5">
        <div className="bg-charcoal text-white font-semibold text-center">
          Medical Records
        </div>
        <div className="block lg:flex space-y-5 lg:space-y-0 gap-3">
          <div className="flex-[2_2_40%] flex gap-3">
            <div className="shrink-0 self-end">Authorization / Packet</div>
            <FormField
              inputType="date"
              labelName="subDate1"
              labelPrompt="Submit 1"
              className="flex-1 grid items-end"
            />
            <FormField
              inputType="date"
              labelName="subDate2"
              labelPrompt="Submit 2"
              className="flex-1 grid items-end"
            />
            <FormField
              inputType="date"
              labelName="recDate"
              labelPrompt="Received"
              className="flex-1 grid items-end"
            />
          </div>
          <div className="flex-[2_3_60%] flex gap-3">
            <FormField
              inputType="date"
              labelName="permDate"
              labelPrompt="Date written permission to provide Referring Physician with Enrollment Status form received"
              className="flex-1 grid items-end"
            />
            <FormField
              inputType="date"
              labelName="sendDate"
              labelPrompt="Date letter with Enrollment Status sent to Referring Physician"
              className="flex-1 grid"
              inputStyles="self-end"
            />
          </div>
        </div>
        <Table headers={physicianTableHeaders} />
      </section>
      <section id="trackingInfo" className="my-10 space-y-5">
        <div className="bg-charcoal text-white font-semibold text-center">
          Recruitment Tracking
        </div>
        <div className="block lg:flex">
          <div className="grid grid-cols-3 gap-5">
            <div id="trackingIDs" className="grid gap-3">
              <FormField
                inputType="number"
                labelName="adrc"
                labelPrompt="ADRC"
                className="flex justify-between gap-3"
                labelStyles="shrink-0"
                inputStyles="w-2/3"
              />
              <FormField
                inputType="number"
                labelName="pid"
                labelPrompt="Protocol ID"
                className="flex justify-between gap-3"
                labelStyles="shrink-0"
                inputStyles="w-2/3"
              />
              <FormField
                inputType="date"
                labelName="sdate"
                labelPrompt="Status Date"
                className="flex justify-between gap-3"
                labelStyles="shrink-0"
                inputStyles="w-2/3"
              />
            </div>
            <div id="trackingSelections" className="col-span-2 grid gap-3">
              <Dropdown
                labelName="referral"
                labelPrompt="Referral Source"
                className="flex justify-between gap-3"
                labelStyles="shrink-0"
                inputStyles="h-6 w-3/4"
              />
              <Dropdown
                labelName="protocol"
                labelPrompt="Protocol"
                className="flex justify-between gap-3"
                labelStyles="shrink-0"
                inputStyles="h-6 w-3/4"
              />
              <Dropdown
                labelName="sreason"
                labelPrompt="Status Reason"
                className="flex justify-between gap-3"
                labelStyles="shrink-0"
                inputStyles="h-6 w-3/4"
              />
            </div>
          </div>
          <div className="flex">
            <div id="trackingStatus"></div>
            <div id="trackingComments"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
