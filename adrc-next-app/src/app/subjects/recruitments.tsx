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
            labelPrompt="Comments regardign exclusion from ALL Studies"
            className="flex-1 grid"
          />
        </div>
        <hr />
        <div id="initInfo" className="flex gap-5">
          <div className="flex-1 space-y-3">
            <Dropdown
              labelName={"initSource"}
              labelPrompt={"How did caller hear about ADRC?"}
            />
            <Dropdown
              labelName="initPeer"
              labelPrompt="Did caller hear about this from a non-professional (family, friend, coworker)?"
            />
            <Dropdown
              labelName="initResearch"
              labelPrompt="INITIATION of caller's research inquiry/involvement was facilitated by?"
            />
          </div>
          <div className="space-y-3">
            <FormField
              inputType="date"
              labelName="initDate"
              labelPrompt="Date Initial Contact"
            />
            <Dropdown labelName="initName" labelPrompt="Physician Name" />
            <p>(or Recruiter's name, if not a physician referral)</p>
          </div>
        </div>
        <div id="reportInfo" className="flex gap-5">
          <div id="commentsInfo" className="flex-1">
            <FormField
              inputType="textarea"
              labelName="sourceComments"
              labelPrompt="Comments about Referral source or Research inquiry"
              className="grid"
            />
            <FormField
              inputType="textarea"
              labelName="sourceComments"
              labelPrompt="Comments regarding Contact Availability"
              className="grid"
            />
          </div>
          <div id="previewInfo" className="grid items-center align-bottom">
            <button className="btn btn-padding">Preview Report</button>
            <button className="btn btn-padding">Fax Sheet</button>
          </div>
        </div>
      </section>
      <section id="medicalRecords"></section>
      <section id="trackingInfo"></section>
    </div>
  );
}
