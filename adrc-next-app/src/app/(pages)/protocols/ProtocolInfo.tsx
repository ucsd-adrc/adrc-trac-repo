import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { CHECK_OPTIONS_DIAGNOSIS_MAP, CHECK_OPTIONS_LANGUAGE_MAP, CHECK_OPTIONS_PROCEDURES_MAP, ENUM_FUNDING_SRC, ENUM_SCANNER_TYPE, RADIO_ADRC_ENROLL_IS_NECESSARY_MAP, ENUM_STAFF } from "@/app/constants";
import Wrapper, { ProtocolData, StaffData } from "./page";
import { useMemo } from "react";

export function ProtocolInfo({
  protocolData,
  staffs,
  changeHandler
}: {
  protocolData: ProtocolData,
  changeHandler?: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void,
  staffs: StaffData[]
}) {

  const staffSearchList = useMemo(() => (
    <datalist id="staffSearchList" className="w-full absolute">
      {
        staffs.map(staff => (
          <option key={staff.id} value={`${staff.last_name}, ${staff.first_name}`} />
        ))
      }
    </datalist>),
    [staffs]
  )
  
  console.log(staffSearchList);
  return (
    <section className="space-y-10">
      <div id="protocolOverview" className="space-y-3">
        <FormField
          inputType="textarea"
          labelName="description"
          labelPrompt="Description"
          labelStyles="w-[8rem]"
          defaultValue={protocolData.description}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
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
            memDatalist={staffSearchList.props.children}
            defaultValue={protocolData.primary_investigator_id}
            onChange={changeHandler}
          />
          <Dropdown
            labelName="secondaryPI"
            labelPrompt="Secondary PI"
            labelStyles="w-[8rem]"
            className="flex-1 flex gap-3"
            memDatalist={staffSearchList.props.children}
            defaultValue={protocolData.secondary_investigator_id}
            onChange={changeHandler}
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
            onChange={changeHandler}
          />
          <div className="flex-1 flex gap-5">
            <FormField
              inputType="date"
              labelName="funding_start_date"
              labelPrompt="Funding Start Date"
              labelStyles="w-max"
              className="flex-1 grid"
              defaultValue={protocolData.funding_start_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="funding_end_date"
              labelPrompt="End Date"
              labelStyles="w-max"
              className="flex-1 grid"
              defaultValue={protocolData.funding_end_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <div className="w-min">
              <FormField
                inputType="text"
                labelName="grant_key"
                labelPrompt="Grant No."
                labelStyles="w-max"
                className="grid"
                defaultValue={protocolData.grant_key}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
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
              inputType="text"
              labelName="ucsd_IRB_key"
              labelPrompt="IRB Approval #"
              labelStyles="w-[14rem]"
              defaultValue={protocolData.ucsd_IRB_key}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_submit_date"
              labelPrompt="Initial IRB Approval Date"
              labelStyles="w-[14rem]"
              defaultValue={protocolData.ucsd_IRB_initial_approval_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_approval_date"
              labelPrompt="Current IRB Approval Date"
              labelStyles="w-[14rem]"
              defaultValue={protocolData.ucsd_IRB_current_approval_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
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
              defaultValue={protocolData.ucsd_IRB_expire_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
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
                  defaultValue={protocolData.enrollment_start_date}
                  onBlur={changeHandler}
                  onChange={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="date"
                  labelName="enrollment_end_date"
                  labelPrompt="To"
                  className="flex-1 grid"
                  defaultValue={protocolData.enrollment_end_date}
                  onBlur={changeHandler}
                  onChange={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
            <FormField
              inputType="number"
              labelName="assigned_subjects_count"
              labelPrompt="Target number of Subjects"
              labelStyles="w-[10rem]"
              defaultValue={protocolData.assigned_subjects_count}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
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
            radioOptionsMap={RADIO_ADRC_ENROLL_IS_NECESSARY_MAP({
              adrc_enroll_is_necessary: protocolData.adrc_enroll_is_necessary
            })}
            onChange={changeHandler}
          />
          <FormField
            inputType="checkbox"
            labelName="diagnosis"
            labelPrompt="Diagnosis (check all that apply)"
            className="flex-wrap"
            checkOptionsMap={CHECK_OPTIONS_DIAGNOSIS_MAP({
              subject_dx_normal: protocolData.subject_dx_normal,
              subject_dx_mci: protocolData.subject_dx_mci,
              subject_dx_ad: protocolData.subject_dx_ad,
              subject_dx_dlb: protocolData.subject_dx_dlb,
              subject_dx_pdd: protocolData.subject_dx_pdd,
              subject_dx_ftd: protocolData.subject_dx_ftd,
              subject_dx_pdmci: protocolData.subject_dx_pdmci,
              subject_dx_psp: protocolData.subject_dx_psp,
              subject_dx_cbd: protocolData.subject_dx_cbd,
            })}
            onChange={changeHandler}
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
                defaultValue={protocolData.subject_age_min}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="subject_age_max"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolData.subject_age_max}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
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
                defaultValue={protocolData.subject_moca_min}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="subject_moca_max"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolData.subject_moca_max}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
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
                defaultValue={protocolData.subject_mmse_min}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="subject_mmse_max"
                labelPrompt="To"
                className="grid flex-1 max-w-3xl"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolData.subject_mmse_max}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
          </div>
          <FormField
            inputType="checkbox"
            labelName="language"
            labelPrompt="Language"
            labelStyles="w-[6rem]"
            checkOptionsMap={CHECK_OPTIONS_LANGUAGE_MAP({
              subject_lang_english: protocolData.subject_lang_english,
              subject_lang_spanish: protocolData.subject_lang_spanish,
              subject_lang_bilingual: protocolData.subject_lang_bilingual,
            })}
            onChange={changeHandler}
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
              onChange={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="scanner_location"
              labelPrompt="Scanner Location"
              labelStyles="w-[10rem]"
              defaultValue={protocolData.scanner_location}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <FormField
            inputType="checkbox"
            labelName="reqProcedures"
            labelPrompt=""
            labelStyles="hidden"
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            inputStyles="md:col-span-1"
            checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP({
              require_blood_work: protocolData.require_blood_work,
              require_mri: protocolData.require_mri,
              require_neuropsych_testing: protocolData.require_neuropsych_testing,
              require_lumbar_puncture: protocolData.require_lumbar_puncture,
              require_pet_tau: protocolData.require_pet_tau,
              require_pet_amyloid: protocolData.require_pet_amyloid,
              require_skin_biopsy: protocolData.require_skin_biopsy,
              require_brain_autopsy: protocolData.require_brain_autopsy,
            })}
            onChange={changeHandler}
          />
          <div className="flex gap-5">
            <div className="flex gap-1">
              <input
                type="checkbox"
                name="require_other"
                id="otherProcedure"
                defaultChecked={protocolData.require_other}
                onChange={changeHandler}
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
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
