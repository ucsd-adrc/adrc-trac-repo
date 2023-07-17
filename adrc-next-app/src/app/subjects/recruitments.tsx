import Dropdown from "@/app/subjects/dropdown";
import FormField from "./formfield";

export function Recruitments() {
  return (
    <div className="m-2 p-5 border border-black bg-gray-300">
      <section id="recruitInfo" className="space-y-5">
        <div id="excludeInfo" className="flex items-center gap-5">
          <label
            htmlFor="excludeCheck"
            className="bg-red-300 text-red-700 font-bold"
          >
            Exclude from ALL Studies
          </label>
          <input type="checkbox" name="excludeCheck" id="excludeCheck" />
          <label htmlFor="excludeDate">Date Excluded</label>
          <input
            type="date"
            name="excludeDate"
            id="excludeDate"
            className="pl-2"
          />
          <div className="flex-1 grid">
            <label htmlFor="excludeComments">
              Comments Regarding Exclusion From All Studies
            </label>
            <textarea name="excludeComments" id="excludeComments" rows={2} />
          </div>
        </div>
        <hr />
        <div></div>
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
      </section>
      <section id="medicalRecords"></section>
      <section id="trackingInfo"></section>
    </div>
  );
}
