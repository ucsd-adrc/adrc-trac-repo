import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CHECK_OPTIONS_DIAGNOSIS_MAP, CHECK_OPTIONS_LANGUAGE_MAP, CHECK_OPTIONS_PROCEDURES_MAP, ENUM_FUNDING_SRC, ENUM_SCANNER_TYPE } from "@/app/constants";
import { ProtocolData } from "./page";

export function ProtocolDataTab({
  protocolData,
  changeHandler
}: {
  protocolData: ProtocolData,
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
}) {


  return (
    <section className="space-y-10">
      <div id="protocolOverview" className="space-y-3">
        <FormField
          inputType="textarea"
          labelName="description"
          labelPrompt="Description"
          labelStyles="w-[8rem]"
          defaultOption={protocolData.description}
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
            labelName="funding_src_id"
            labelPrompt="Funding Source"
            labelStyles="w-[8rem]"
            className="flex-1 flex gap-3 self-end"
            datalist={Object.values(ENUM_FUNDING_SRC)}
            defaultValue={protocolData.funding_src_id}
          />
          <div className="flex-1 flex gap-5">
            <FormField
              inputType="date"
              labelName="funding_start_date"
              labelPrompt="Funding Start Date"
              labelStyles="w-max"
              className="flex-1 grid"
              defaultOption={protocolData.funding_start_date}
            />
            <FormField
              inputType="date"
              labelName="funding_end_date"
              labelPrompt="End Date"
              labelStyles="w-max"
              className="flex-1 grid"
              defaultOption={protocolData.funding_end_date}
            />
            <div className="w-min">
              <FormField
                inputType="number"
                labelName="grant_key"
                labelPrompt="Grant No."
                labelStyles="w-max"
                className="grid"
                defaultOption={protocolData.grant_key}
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
              labelName="ucsd_IRB_key"
              labelPrompt="IRB Approval #"
              labelStyles="w-[14rem]"
              defaultOption={protocolData.ucsd_IRB_key}
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_submit_date"
              labelPrompt="Initial IRB Approval Date"
              labelStyles="w-[14rem]"
              defaultOption={protocolData.ucsd_IRB_submit_date}
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_approval_date"
              labelPrompt="Current IRB Approval Date"
              labelStyles="w-[14rem]"
              defaultOption={protocolData.ucsd_IRB_approval_date}
            />
          </div>
          <div
            id="generalInfo"
            className="flex-1 border border-blue-700 p-5 space-y-5"
          >
            <FormField
              inputType="date"
              labelName="ucsd_IRB_expire_date"
              labelPrompt="IRB Expires on"
              labelStyles="w-[10rem]"
              defaultOption={protocolData.ucsd_IRB_expire_date}
            />
            <div className="flex gap-3">
              <p className="whitespace-nowrap w-[10rem] self-end">
                Enrollment Period
              </p>
              <div className="flex-1 flex gap-5">
                <FormField
                  inputType="date"
                  labelName="enrollment_start_date"
                  labelPrompt="From"
                  className="flex-1 grid"
                  defaultOption={protocolData.enrollment_start_date}
                />
                <FormField
                  inputType="date"
                  labelName="enrollment_end_date"
                  labelPrompt="To"
                  className="flex-1 grid"
                  defaultOption={protocolData.enrollment_end_date}
                />
              </div>
            </div>
            <FormField
              inputType="number"
              labelName="assigned_subjects_count"
              labelPrompt="Number of Subjects"
              labelStyles="w-[10rem]"
              defaultOption={protocolData.assigned_subjects_count}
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
            radioOptionsMap={{
              "YES": false,
              "NO": true
            }}
          />
          <FormField
            inputType="checkbox"
            labelName="diagnosis"
            labelPrompt="Diagnosis (check all that apply)"
            className="flex-wrap"
            radioOptionsMap={CHECK_OPTIONS_DIAGNOSIS_MAP}
          />
          <div id="rangeInfo" className="flex flex-wrap gap-5">
            <div className="flex-1 flex gap-3 max-w-sm">
              <p className="self-end w-[8rem]"> Age Range </p>
              <FormField
                inputType="number"
                labelName="subject_age_min"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultOption={protocolData.subject_age_min}
              />
              <FormField
                inputType="number"
                labelName="subject_age_max"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultOption={protocolData.subject_age_max}
              />
            </div>
            <div className="flex-1 flex gap-3 max-w-sm">
              <p className="self-end w-[8rem]"> MoCA Range </p>
              <FormField
                inputType="number"
                labelName="subject_moca_min"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultOption={protocolData.subject_moca_min}
              />
              <FormField
                inputType="number"
                labelName="subject_moca_max"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultOption={protocolData.subject_moca_max}
              />
            </div>
            <div className="flex-1 flex gap-3 max-w-sm">
              <p className="self-end w-[8rem]"> MMSE Range </p>
              <FormField
                inputType="number"
                labelName="subject_mmse_min"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultOption={protocolData.subject_mmse_min}
              />
              <FormField
                inputType="number"
                labelName="subject_mmse_max"
                labelPrompt="To"
                className="grid flex-1 max-w-3xl"
                inputStyles="min-w-[8rem]"
                defaultOption={protocolData.subject_mmse_max}
              />
            </div>
          </div>
          <FormField
            inputType="checkbox"
            labelName="language"
            labelPrompt="Language"
            labelStyles="w-[6rem]"
            radioOptionsMap={CHECK_OPTIONS_LANGUAGE_MAP}
          />
        </div>
      </div>
      <div id="protocolProcedures" className="space-y-3">
        <h2>Study Procedures to be performed (check all that apply)</h2>
        <div className="border border-blue-700 p-5 space-y-5">
          <div className="flex flex-wrap gap-5">
            <Dropdown
              labelName="scanner_type_id"
              labelPrompt="Scanner Type"
              labelStyles="w-[10rem]"
              datalist={Object.values(ENUM_SCANNER_TYPE)}
              defaultValue={protocolData.scanner_type_id}
            />
            <FormField
              inputType="text"
              labelName="scanner_location"
              labelPrompt="Scanner Location"
              labelStyles="w-[10rem]"
              defaultOption={protocolData.scanner_location}
            />
          </div>
          <FormField
            inputType="checkbox"
            labelName="reqProcedures"
            labelPrompt=""
            labelStyles="hidden"
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            inputStyles="md:col-span-1"
            radioOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP}
          />
          <div className="flex gap-5">
            <div className="flex gap-1">
              <input
                type="checkbox"
                name="require_other"
                id="otherProcedure"
                defaultChecked={protocolData.require_other}
              />
              <label htmlFor="otherProcedure">Other</label>
            </div>
            <input
              title="otherProcedureInput"
              type="text"
              name="require_other_note"
              id="otherInput"
              className="flex-1"
              defaultValue={protocolData.require_other_note}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
