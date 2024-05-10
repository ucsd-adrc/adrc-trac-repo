import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import {
  COMBOS,
  CHECK_OPTIONS_DIAGNOSIS_MAP,
  CHECK_OPTIONS_PROCEDURES_MAP,
  ENDPOINTS,
  RADIO_ADRC_ENROLL_IS_NECESSARY_MAP,
  CHECK_OPTIONS_PROCEDURES_MAP_PET_TAU,
  CHECK_OPTIONS_PROCEDURES_MAP_PET_AMYLOID,
  ENUM_TAU_PET_TRACERS,
  ENUM_AMPLOID_PET_TRACERS,
  CHECK_OPTIONS_PROCEDURES_MAP_BRAIN,
  CHECK_OPTIONS_PROCEDURES_MAP_PWV,
  CHECK_OPTIONS_PROCEDURES_MAP_OTHER,
  CHECK_OPTIONS_PROCEDURES_MAP_MRI,
} from "@/app/constants";
import { useEffect, useMemo } from "react";
import { getDataByID, getClinicianName } from "@/lib/functions";
import { useChangeHandler, useComboData } from "@/lib/hooks";
import { DefaultProtocolInfoData, ProtocolInfoData, StaffData } from "@/lib/types";

export function ProtocolInfo({ protocolId, staffList }: { protocolId: number; staffList: StaffData[] }) {
  const [protocolInfoData, setProtocolInfoData, changeHandler] = useChangeHandler<ProtocolInfoData>(
    DefaultProtocolInfoData,
    ENDPOINTS.protocol_info,
  );

  const comboTables = useMemo(() => [COMBOS.subject_language], []);

  const ENUM_COMBOS = useComboData(comboTables);

  useEffect(() => {
    (async () => {
      const protoInfo = await getDataByID<ProtocolInfoData>(protocolId, ENDPOINTS.protocol_info, {
        ...DefaultProtocolInfoData,
        id: protocolId,
      });
      setProtocolInfoData(protoInfo[0]);
    })();
  }, [protocolId, setProtocolInfoData]);

  const staffSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.last_name)
        .sort((a, b) => (getClinicianName(a) < getClinicianName(b) ? -1 : 1))
        .reduce(
          (acc: { [key: number]: string }, staff) => {
            acc[staff.id] = getClinicianName(staff);
            return acc;
          },
          { 0: "" },
        ),
    [staffList],
  );

  const ComboTablenames = useMemo(() => [COMBOS.funding_src, COMBOS.scanner_type, COMBOS.scanner_location], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  return (
    <section className="space-y-10">
      <div id="protocolOverview" className="space-y-3">
        <FormField
          inputType="textarea"
          labelName="description"
          labelPrompt="Description"
          labelStyles="w-[8rem]"
          defaultValue={protocolInfoData.description}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
        <Dropdown
          labelName="primary_contact_staff_id"
          labelPrompt="Primary Contact"
          labelStyles="w-[8rem]"
          datalist={staffSearchList}
          byID
          defaultValue={protocolInfoData.primary_contact_staff_id}
          onChange={changeHandler}
        />
        <div id="piInfo" className="flex flex-wrap gap-5">
          <Dropdown
            labelName="primary_investigator_id"
            labelPrompt="Primary PI"
            labelStyles="w-[8rem]"
            className="flex flex-1 gap-3"
            datalist={staffSearchList}
            byID
            defaultValue={protocolInfoData.primary_investigator_id}
            onChange={changeHandler}
          />
          <Dropdown
            labelName="secondary_investigator_id"
            labelPrompt="Secondary PI"
            labelStyles="w-[8rem]"
            className="flex flex-1 gap-3"
            datalist={staffSearchList}
            byID
            defaultValue={protocolInfoData.secondary_investigator_id}
            onChange={changeHandler}
          />
        </div>
        <div id="fundingInfo" className="flex flex-wrap gap-5">
          <Dropdown
            labelName="funding_source_combo"
            labelPrompt="Funding Source"
            labelStyles="w-[8rem]"
            className="flex flex-1 gap-3 self-end"
            datalist={COMBO_ENUM_MAP.combo_funding_src}
            defaultValue={protocolInfoData.funding_source_combo}
            onChange={changeHandler}
          />
          <div className="flex flex-1 gap-5">
            <FormField
              inputType="date"
              labelName="funding_start_date"
              labelPrompt="Funding Start Date"
              labelStyles="w-max"
              className="grid flex-1"
              defaultValue={protocolInfoData.funding_start_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="funding_end_date"
              labelPrompt="End Date"
              labelStyles="w-max"
              className="grid flex-1"
              defaultValue={protocolInfoData.funding_end_date}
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
                defaultValue={protocolInfoData.grant_key}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
          </div>
        </div>
        <div id="irbInfo" className="flex flex-wrap gap-5 pt-5">
          <div id="approvalInfo" className="flex-1 space-y-5 border border-blue-700 p-5">
            <FormField
              inputType="text"
              labelName="ucsd_IRB_key"
              labelPrompt="IRB Approval #"
              labelStyles="w-[14rem]"
              defaultValue={protocolInfoData.ucsd_IRB_key}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_submit_date"
              labelPrompt="Initial IRB Approval Date"
              labelStyles="w-[14rem]"
              defaultValue={protocolInfoData.ucsd_IRB_initial_approval_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_approval_date"
              labelPrompt="Current IRB Approval Date"
              labelStyles="w-[14rem]"
              defaultValue={protocolInfoData.ucsd_IRB_current_approval_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="generalInfo" className="flex-1 space-y-5 border border-blue-700 p-5">
            <FormField
              inputType="date"
              labelName="ucsd_IRB_expire_date"
              labelPrompt="IRB Expires on"
              labelStyles="w-[10rem]"
              defaultValue={protocolInfoData.ucsd_IRB_expire_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <div className="flex gap-3">
              <p className="w-[10rem] self-end whitespace-nowrap">Enrollment Period</p>
              <div className="flex flex-1 gap-5">
                <FormField
                  inputType="date"
                  labelName="enrollment_start_date"
                  labelPrompt="From"
                  className="grid flex-1"
                  defaultValue={protocolInfoData.enrollment_start_date}
                  onBlur={changeHandler}
                  onChange={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="date"
                  labelName="enrollment_end_date"
                  labelPrompt="To"
                  className="grid flex-1"
                  defaultValue={protocolInfoData.enrollment_end_date}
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
              defaultValue={protocolInfoData.assigned_subjects_count}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
      </div>
      <div id="subjectInfo" className="space-y-3">
        <h2>Type of Subjects being recruited:</h2>
        <div className="space-y-5 border border-blue-700 p-5">
          <FormField
            inputType="radio"
            labelName="longEnrollmentReq"
            labelPrompt="ADRC Longitudinal Enrollment Necessary (well-characterized)?"
            radioOptionsMap={RADIO_ADRC_ENROLL_IS_NECESSARY_MAP({
              adrc_enroll_is_necessary: protocolInfoData.adrc_enroll_is_necessary,
            })}
            onChange={changeHandler}
          />
          <FormField
            inputType="checkbox"
            labelName="diagnosis"
            labelPrompt="Diagnosis (check all that apply)"
            className="flex-wrap"
            checkOptionsMap={CHECK_OPTIONS_DIAGNOSIS_MAP({
              subject_dx_normal: protocolInfoData.subject_dx_normal,
              subject_dx_mci: protocolInfoData.subject_dx_mci,
              subject_dx_ad: protocolInfoData.subject_dx_ad,
              subject_dx_dlb: protocolInfoData.subject_dx_dlb,
              subject_dx_pdd: protocolInfoData.subject_dx_pdd,
              subject_dx_ftd: protocolInfoData.subject_dx_ftd,
              subject_dx_pdmci: protocolInfoData.subject_dx_pdmci,
              subject_dx_psp: protocolInfoData.subject_dx_psp,
              subject_dx_cbd: protocolInfoData.subject_dx_cbd,
            })}
            onChange={changeHandler}
          />
          <div id="rangeInfo" className="flex flex-wrap gap-5">
            <div className="flex max-w-sm flex-1 gap-3">
              <p className="w-[8rem] self-end"> Age Range </p>
              <FormField
                inputType="number"
                labelName="subject_age_min"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolInfoData.subject_age_min}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="subject_age_max"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolInfoData.subject_age_max}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
            <div className="flex max-w-sm flex-1 gap-3">
              <p className="w-[8rem] self-end"> MoCA Range </p>
              <FormField
                inputType="number"
                labelName="subject_moca_min"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolInfoData.subject_moca_min}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="subject_moca_max"
                labelPrompt="To"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolInfoData.subject_moca_max}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
            <div className="flex max-w-sm flex-1 gap-3">
              <p className="w-[8rem] self-end"> MMSE Range </p>
              <FormField
                inputType="number"
                labelName="subject_mmse_min"
                labelPrompt="From"
                className="grid flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolInfoData.subject_mmse_min}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="subject_mmse_max"
                labelPrompt="To"
                className="grid max-w-3xl flex-1"
                inputStyles="min-w-[8rem]"
                defaultValue={protocolInfoData.subject_mmse_max}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
          </div>
          <Dropdown
            labelName="combo_subject_language"
            labelPrompt="Language"
            labelStyles="w-[6rem]"
            inputStyles="w-fit overflow-ellipsis"
            className="flex w-fit gap-3"
            datalist={ENUM_COMBOS.combo_subject_language}
            defaultValue={protocolInfoData.combo_subject_language}
            onChange={changeHandler}
          />
        </div>
      </div>
      <div id="protocolProcedures" className="space-y-3">
        <h2>Study Procedures to be performed (check all that apply)</h2>
        <div className="space-y-5 border border-blue-700 p-5">
          <div className="flex flex-row gap-5">
            <FormField
              inputType="checkbox"
              labelName="require_mri"
              labelPrompt=""
              labelStyles="hidden"
              className="flex gap-1"
              inputStyles="md:col-span-1"
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_MRI({
                require_mri: protocolInfoData.require_mri,
              })}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="scanner_type_combo"
              labelPrompt="Scanner Type"
              labelStyles="w-[8rem]"
              className="flex gap-1"
              datalist={COMBO_ENUM_MAP.combo_scanner_type}
              defaultValue={protocolInfoData.scanner_type_combo}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="scanner_location"
              labelPrompt="Scanner Location"
              labelStyles="w-[10rem]"
              datalist={COMBO_ENUM_MAP.combo_scanner_location}
              defaultValue={protocolInfoData.scanner_location}
              onChange={changeHandler}
            />
          </div>

          <div className="flex flex-row gap-10">
            <FormField
              inputType="checkbox"
              labelName="reqRow2"
              labelPrompt=""
              labelStyles="hidden"
              className=""
              inputStyles=""
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_PET_TAU({
                require_pet_tau: protocolInfoData.require_pet_tau,
              })}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="tau_pet_tracers"
              labelPrompt="Tau PET Tracers"
              labelStyles="w-[8rem]"
              inputStyles="w-[7rem] text-clip overflow-hidden border shadow-sm"
              datalist={ENUM_TAU_PET_TRACERS}
              defaultValue={protocolInfoData.tau_pet_tracers}
              onChange={changeHandler}
            />
            <FormField
              inputType="checkbox"
              labelName="reqRow2"
              labelPrompt=""
              labelStyles="hidden"
              className=""
              inputStyles=""
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_PET_AMYLOID({
                require_pet_amyloid: protocolInfoData.require_pet_amyloid,
              })}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="amyloid_pet_tracers"
              labelPrompt="Amyloid PET Tracers"
              labelStyles="w-[10rem]"
              inputStyles="w-[7rem] text-clip overflow-hidden border shadow-sm"
              datalist={ENUM_AMPLOID_PET_TRACERS}
              defaultValue={protocolInfoData.amyloid_pet_tracers}
              onChange={changeHandler}
            />
          </div>

          <FormField
            inputType="checkbox"
            labelName="reqRow3"
            labelPrompt=""
            labelStyles="hidden"
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            inputStyles="md:col-span-1"
            checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP({
              require_blood_work: protocolInfoData.require_blood_work,
              require_lumbar_puncture: protocolInfoData.require_lumbar_puncture,
              require_neuropsych_testing: protocolInfoData.require_neuropsych_testing,
              require_skin_biopsy: protocolInfoData.require_skin_biopsy,
            })}
            onChange={changeHandler}
          />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            <FormField
              inputType="checkbox"
              labelName="require_brain_autopsy"
              labelPrompt=""
              labelStyles="hidden"
              inputStyles="md:col-span-1"
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_BRAIN({
                require_brain_autopsy: protocolInfoData.require_brain_autopsy,
              })}
              onChange={changeHandler}
            />
            <FormField
              inputType="checkbox"
              labelName="require_pwv"
              labelPrompt=""
              labelStyles="hidden"
              inputStyles="md:col-span-1"
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_PWV({
                require_pwv: protocolInfoData.require_pwv,
              })}
              onChange={changeHandler}
            />
            <FormField
              inputType="checkbox"
              labelName="require_other"
              labelPrompt=""
              labelStyles="hidden"
              inputStyles="md:col-span-1"
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_OTHER({
                require_other: protocolInfoData.require_other,
              })}
              onChange={changeHandler}
            />
            <input
              title="otherProcedureInput"
              type="text"
              name="require_other_note"
              id="otherInput"
              className={protocolInfoData.require_other ? "flex-1" : "hidden flex-1"}
              defaultValue={protocolInfoData.require_other_note}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
