import Dropdown from "@/app/subjects/dropdown";
import FormField from "./formfield";

export function Recruitments() {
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
      <section id="medicalRecords"></section>
      <section id="trackingInfo"></section>
    </div>
  );
}
