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
  CHECK_OPTIONS_PROCEDURES_MAP_BRAIN,
  CHECK_OPTIONS_PROCEDURES_MAP_PWV,
  CHECK_OPTIONS_PROCEDURES_MAP_OTHER,
  CHECK_OPTIONS_PROCEDURES_MAP_MRI,
} from "@/app/constants";
import { useEffect, useMemo } from "react";
import { getDataByID, getClinicianName } from "@/lib/functions";
import { useChangeHandler, useComboData } from "@/lib/hooks";
import { DefaultProtocolInfoData, ProtocolInfoData, StaffData } from "@/lib/types";
import { useData } from "@/contexts/DataContext";
import { useRouter, useSearchParams } from "next/navigation";

export function ProtocolInfo({ protocolId, staffList }: { protocolId: number; staffList: StaffData[] }) {
  const [protocolInfoData, setProtocolInfoData, changeHandler] = useChangeHandler<ProtocolInfoData>(
    DefaultProtocolInfoData,
    ENDPOINTS.protocol_info,
  );

  const { protocolList, addProtocol } = useData();
  console.table(protocolList);

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const protocol = protocolList.find((p) => p.id === Number(id));

console.log("protocol id:" + protocolId);

  const comboTables = useMemo(() => [COMBOS.subject_language], []);

  const ENUM_COMBOS = useComboData(comboTables);

  useEffect(() => {
    (async () => {
      const protoInfo = await getDataByID<ProtocolInfoData>(protocolId, ENDPOINTS.protocol_info, {
        ...DefaultProtocolInfoData,
        id: protocolId,
      });
      console.log('Fetched Protocol Info:', protoInfo[0]);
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
    <section className="mt-[270px] w-full space-y-2">
      <div className="w-full rounded-md border border-black bg-white p-4">
        <div className="text-base font-bold">Protocol Info</div>
        <div className="flex flex-col flex-wrap gap-5 pb-5 pt-3">
          <FormField
            inputType="textarea"
            labelName="description"
            labelPrompt="Description"
            labelStyles="w-[8rem] text-sm"
            inputStyles="text-sm border shadow-sm"
            defaultValue={protocolInfoData.description}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1"
          />
          <div className="flex flex-1 flex-row flex-wrap gap-7">
            <Dropdown
              labelName="primary_contact_staff_id"
              labelPrompt="Primary Contact"
              labelStyles="w-[8rem] text-sm"
              datalist={staffSearchList}
              inputStyles="text-sm border shadow-sm w-52"
              byID
              defaultValue={protocolInfoData.primary_contact_staff_id}
              onChange={changeHandler}
              className="flex-2 flex"
            />
            <Dropdown
              labelName="primary_investigator_id"
              labelPrompt="Primary PI"
              labelStyles="w-[8rem] mr-1 text-sm"
              inputStyles="text-sm border shadow-sm"
              datalist={staffSearchList}
              byID
              defaultValue={protocolInfoData.primary_investigator_id}
              onChange={changeHandler}
              className="flex flex-1"
            />
            <Dropdown
              labelName="secondary_investigator_id"
              labelPrompt="Secondary PI"
              labelStyles="w-[7rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              datalist={staffSearchList}
              byID
              defaultValue={protocolInfoData.secondary_investigator_id}
              onChange={changeHandler}
              className="flex flex-1"
            />
          </div>
          <div className="flex flex-1 flex-row flex-wrap gap-7">
            <Dropdown
              labelName="funding_source_combo"
              labelPrompt="Funding Source"
              labelStyles="w-[8rem] text-sm"
              inputStyles="text-sm border shadow-sm w-52"
              datalist={COMBO_ENUM_MAP.combo_funding_src}
              defaultValue={protocolInfoData.funding_source_combo}
              onChange={changeHandler}
              className="flex-2 flex"
            />
            <div className="flex flex-1 flex-row gap-2">
              <FormField
                inputType="date"
                labelName="funding_start_date"
                labelPrompt="Funding Start Date"
                labelStyles="w-fit pr-2 text-sm"
                className="flex flex-1"
                inputStyles="text-sm border shadow-sm w-28"
                defaultValue={protocolInfoData.funding_start_date}
                onBlur={changeHandler}
                onChange={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="date"
                labelName="funding_end_date"
                labelPrompt="Funding End Date"
                labelStyles="w-fit pr-2 text-sm"
                className="flex flex-1"
                inputStyles="text-sm border shadow-sm w-28"
                defaultValue={protocolInfoData.funding_end_date}
                onBlur={changeHandler}
                onChange={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
            <FormField
              inputType="text"
              labelName="grant_key"
              labelPrompt="Grant No."
              labelStyles="w-[7rem] text-sm"
              className="flex flex-1"
              inputStyles="text-sm border shadow-sm"
              defaultValue={protocolInfoData.grant_key}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div className="flex flex-1 flex-row flex-wrap gap-7">
            <FormField
              inputType="date"
              labelName="start_date"
              labelPrompt="Protocol Start Date"
              className="flex-2 flex"
              labelStyles="w-[8rem] text-sm"
              inputStyles="text-sm border shadow-sm w-52"
              defaultValue={protocolInfoData.start_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="end_date"
              labelPrompt="Protocol End Date"
              labelStyles="w-[8rem] mr-1 text-sm"
              inputStyles="text-sm border shadow-sm w-52"
              className="flex-2 flex"
              defaultValue={protocolInfoData.end_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
      </div>

      <div className="flex w-full flex-row flex-wrap">
        <div className="flex w-full flex-col gap-5 rounded border border-black bg-white p-4">
          <div className="flex flex-row flex-wrap gap-5">
            <FormField
              inputType="text"
              labelName="ucsd_IRB_key"
              labelPrompt="IRB Approval #"
              labelStyles="w-[12rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              defaultValue={protocolInfoData.ucsd_IRB_key}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1"
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_expire_date"
              labelPrompt="IRB Expires On:"
              labelStyles="w-[12rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              defaultValue={protocolInfoData.ucsd_IRB_expire_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1"
            />
          </div>
          <div className="flex flex-row flex-wrap gap-5">
            <FormField
              inputType="date"
              labelName="ucsd_IRB_submit_date"
              labelPrompt="Initial IRB Approval Date"
              labelStyles="w-[12rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              defaultValue={protocolInfoData.ucsd_IRB_initial_approval_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1"
            />
            <FormField
              inputType="date"
              labelName="ucsd_IRB_approval_date"
              labelPrompt="Current IRB Approval Date"
              labelStyles="w-[12rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              defaultValue={protocolInfoData.ucsd_IRB_current_approval_date}
              onBlur={changeHandler}
              onChange={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1"
            />
          </div>

          <div className="flex flex-row">
            <div className="w-[9rem] whitespace-nowrap text-sm">Enrollment Period</div>
            <div className="flex flex-1 gap-7">
              <FormField
                inputType="date"
                labelName="enrollment_start_date"
                labelPrompt="From"
                labelStyles="text-sm w-[fit] pr-3"
                className="flex flex-1"
                inputStyles="w-14 text-sm border shadow-sm"
                defaultValue={protocolInfoData.enrollment_start_date}
                onBlur={changeHandler}
                onChange={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="date"
                labelName="enrollment_end_date"
                labelPrompt="To"
                labelStyles="text-sm w-fit pr-3"
                className="flex flex-1"
                inputStyles="w-14 text-sm border shadow-sm"
                defaultValue={protocolInfoData.enrollment_end_date}
                onBlur={changeHandler}
                onChange={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="assigned_subjects_count"
                labelPrompt="Target number of Participants"
                labelStyles="w-[8rem] text-sm"
                inputStyles="w-14 text-sm border shadow-sm"
                defaultValue={protocolInfoData.assigned_subjects_count}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-row flex-wrap">
        <div className="flex w-full flex-col rounded border border-black bg-white p-4 lg:mr-1 lg:w-1/2">
          <div className="text-base font-bold">Types of Participants Being Recruited:</div>
          <div className="flex flex-col gap-5  pt-3">
            <FormField
              inputType="radio"
              labelName="longEnrollmentReq"
              labelPrompt="ADRC Longitudinal Enrollment Necessary (well-characterized)?"
              labelStyles="w-[28rem] text-sm"
              inputStyles="text-sm"
              radioOptionsMap={RADIO_ADRC_ENROLL_IS_NECESSARY_MAP({
                adrc_enroll_is_necessary: protocolInfoData.adrc_enroll_is_necessary,
              })}
              onChange={changeHandler}
            />
            <FormField
              inputType="checkbox"
              labelName="diagnosis"
              labelPrompt="Diagnosis (check all that apply):"
              labelStyles="w-[22rem] whitespace-no-wrap pr-3 text-sm"
              inputStyles="text-sm justify-between gap-2"
              className="gap-7"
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
            <div className="flex flex-1 flex-row gap-3">
              <div className="w-[7rem] text-sm"> Age Range </div>
              <div className="flex flex-1 flex-row gap-5">
                <FormField
                  inputType="number"
                  labelName="subject_age_min"
                  labelPrompt="From"
                  labelStyles="w-fit text-sm pr-3"
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={protocolInfoData.subject_age_min}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="number"
                  labelName="subject_age_max"
                  labelPrompt="To"
                  labelStyles="w-fit text-sm pr-3"
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={protocolInfoData.subject_age_max}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
            <div className="flex flex-1 flex-row gap-3">
              <div className="w-[7rem] text-sm"> MoCA Range </div>
              <div className="flex flex-1 flex-row gap-5">
                <FormField
                  inputType="number"
                  labelName="subject_moca_min"
                  labelPrompt="From"
                  labelStyles="w-fit text-sm pr-3"
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={protocolInfoData.subject_moca_min}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="number"
                  labelName="subject_moca_max"
                  labelPrompt="To"
                  labelStyles="text-sm w-fit pr-3"
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={protocolInfoData.subject_moca_max}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
            <div className="flex flex-1 flex-row gap-3">
              <div className="w-[7rem] text-sm"> MMSE Range </div>
              <div className="flex flex-1 flex-row gap-5">
                <FormField
                  inputType="number"
                  labelName="subject_mmse_min"
                  labelPrompt="From"
                  labelStyles="w-fit text-sm pr-3"
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={protocolInfoData.subject_mmse_min}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="number"
                  labelName="subject_mmse_max"
                  labelPrompt="To"
                  labelStyles="w-fit text-sm pr-3"
                  className="flex flex-1"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={protocolInfoData.subject_mmse_max}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
            <Dropdown
              labelName="combo_subject_language"
              labelPrompt="Language"
              labelStyles="text-sm w-[7rem] pr-3"
              inputStyles="w-fit overflow-ellipsis text-sm border shadow-sm"
              className="flex flex-1"
              datalist={ENUM_COMBOS.combo_subject_language}
              defaultValue={protocolInfoData.combo_subject_language}
              onChange={changeHandler}
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col rounded border border-black bg-white p-4 lg:ml-1 lg:w-1/2 -lg:mt-2">
          <div className="text-base font-bold">Study Procedures to be performed (check all that apply):</div>
          <div className="flex flex-col gap-5 pt-3">
            <div className="flex flex-1 flex-row gap-5">
              <FormField
                inputType="checkbox"
                labelName="require_mri"
                labelPrompt=""
                labelStyles="hidden text-sm"
                className="flex-2 flex"
                inputStyles="text-sm"
                checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_MRI({
                  require_mri: protocolInfoData.require_mri,
                })}
                onChange={changeHandler}
              />
              <Dropdown
                labelName="scanner_type_combo"
                labelPrompt="Scanner Type"
                labelStyles="w-[7rem] text-sm"
                className="flex-2 flex"
                inputStyles="text-sm border shadow-sm"
                datalist={COMBO_ENUM_MAP.combo_scanner_type}
                defaultValue={protocolInfoData.scanner_type_combo}
                onChange={changeHandler}
              />
              <Dropdown
                labelName="scanner_location"
                labelPrompt="Scanner Location"
                labelStyles="w-[8rem] text-sm"
                inputStyles="text-sm border shadow-sm"
                datalist={COMBO_ENUM_MAP.combo_scanner_location}
                defaultValue={protocolInfoData.scanner_location}
                onChange={changeHandler}
                className="flex w-20 flex-1"
              />
            </div>
            <div className="flex flex-1 flex-col gap-5">
              <div className="flex flex-1 flex-row flex-wrap gap-5">
                <Dropdown
                  labelName="tau_pet_tracers"
                  labelPrompt="Tau PET Tracers"
                  labelStyles="w-[9rem] text-sm pr-3"
                  inputStyles="w-[7rem] text-sm text-clip overflow-hidden border shadow-sm"
                  datalist={COMBO_ENUM_MAP.combo_tau_pet_tracers}
                  defaultValue={protocolInfoData.tau_pet_tracers}
                  onChange={changeHandler}
                  className="flex flex-1"
                />
                <FormField
                  inputType="checkbox"
                  labelName="reqRow2"
                  labelPrompt=""
                  labelStyles="hidden"
                  inputStyles="text-sm gap-3"
                  checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_PET_TAU({
                    require_pet_tau: protocolInfoData.require_pet_tau,
                  })}
                  flipped
                  onChange={changeHandler}
                  className="flex flex-1"
                />
              </div>
              <div className="flex flex-1 flex-row flex-wrap gap-5">
                <Dropdown
                  labelName="amyloid_pet_tracers"
                  labelPrompt="Amyloid PET Tracers"
                  labelStyles="w-[9rem] text-sm pr-3"
                  inputStyles="w-[7rem] text-clip overflow-hidden border shadow-sm"
                  datalist={COMBO_ENUM_MAP.combo_amyloid_pet_tracers}
                  defaultValue={protocolInfoData.amyloid_pet_tracers}
                  onChange={changeHandler}
                  className="flex flex-1"
                />
                <FormField
                  inputType="checkbox"
                  labelName="reqRow2"
                  labelPrompt=""
                  labelStyles="hidden"
                  inputStyles="text-sm gap-3"
                  checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_PET_AMYLOID({
                    require_pet_amyloid: protocolInfoData.require_pet_amyloid,
                  })}
                  onChange={changeHandler}
                  flipped
                  className="flex flex-1"
                />
              </div>
            </div>
            <FormField
              inputType="checkbox"
              labelName="reqRow3"
              labelPrompt=""
              labelStyles="hidden"
              className="flex text-sm"
              inputStyles="text-sm"
              checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP({
                require_blood_work: protocolInfoData.require_blood_work,
                require_lumbar_puncture: protocolInfoData.require_lumbar_puncture,
                require_neuropsych_testing: protocolInfoData.require_neuropsych_testing,
                require_skin_biopsy: protocolInfoData.require_skin_biopsy,
              })}
              onChange={changeHandler}
            />
            <div className="flex flex-row gap-5">
              <FormField
                inputType="checkbox"
                labelName="require_brain_autopsy"
                labelPrompt=""
                labelStyles="hidden"
                inputStyles="md:col-span-1 text-sm"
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
                inputStyles="md:col-span-1 text-sm"
                checkOptionsMap={CHECK_OPTIONS_PROCEDURES_MAP_PWV({
                  require_pwv: protocolInfoData.require_pwv,
                })}
                onChange={changeHandler}
              />
              <div className="flex flex-row gap-5">
                <FormField
                  inputType="checkbox"
                  labelName="require_other"
                  labelPrompt=""
                  labelStyles="hidden"
                  inputStyles="md:col-span-1 text-sm"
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
                  className={protocolInfoData.require_other ? "flex-1 border text-sm shadow-sm" : "hidden flex-1"}
                  defaultValue={protocolInfoData.require_other_note}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
