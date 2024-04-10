import React from "react";
import { useState, useMemo, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import {
  ENUM_YES_NO,
  CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP,
  CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP,
} from "@/app/constants";
import { ENUM_CONSENT_VERS, ENUM_COMBO_YES_NO_MAYBE } from "@/app/constants";
import {
  SubjectLongitudinal,
  DefaultSubjectLongitudinal,
  StaffData,
  VisitsData,
  DefaultVisitsData,
} from "@/lib/types";
import {
  getDataByID,
  getRefPhysicianName,
  getRefPhysicianIdName,
} from "@/lib/functions";
import { useChangeHandler, useTableData, useComboData } from "@/lib/hooks";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { VisitsColumns } from "@/app/columns";
import { PopupWindow } from "./LongPopupWin";

export function Longitudinal({
  staffList,
  subjectID,
}: {
  staffList: StaffData[];
  subjectID: number;
}) {
  const [subjectLongitudinal, setSubjectLongitudinal, changeHandler] =
    useChangeHandler<SubjectLongitudinal>(
      DefaultSubjectLongitudinal,
      ENDPOINTS.subject_longitudinal
    );

  useEffect(() => {
    (async () => {
      const longitudinalInfo = await getDataByID(
        subjectID,
        ENDPOINTS.subject_longitudinal,
        {
          ...DefaultSubjectLongitudinal,
          id: subjectID,
        }
      );

      setSubjectLongitudinal(longitudinalInfo[0]);
    })();
  }, [setSubjectLongitudinal, subjectID]);

  const physicianSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefPhysicianName)
        .sort(),
    [staffList]
  );

  const physicianIdSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefPhysicianIdName)
        .sort((a, b) => (a.name >= b.name ? 1 : -1))
        .reduce(
          (acc: { [key: number]: string }, physician) => {
            acc[physician.id] = physician.name;
            return acc;
          },
          { 0: "" }
        ),
    [staffList]
  );

  const visitsTableData = useTableData<VisitsData>(
    subjectID,
    ENDPOINTS.visits,
    DefaultVisitsData
  );

  const comboTableNames = useMemo(
    () => [
      COMBOS.yes_no_na,
      COMBOS.yes_no_maybe,
      COMBOS.feedback_letter_send,
      COMBOS.compensation_made,
      COMBOS.coordinator_loc,
      COMBOS.md_loc,
      COMBOS.psych_loc,
    ],
    []
  );
  const ComboTablenames = useMemo(
    () => [COMBOS.subject_referred_status, COMBOS.center],
    []
  );

  const ENUM_COMBOS = useComboData(comboTableNames);
  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  const popupParams: {
    togglePopup?: (show: boolean) => void;
    setLocalData?: (newRow: VisitsData) => void;
    physicianDropdown: { [key: number]: string };
    subjectID: number;
  } = { physicianDropdown: physicianIdSearchList, subjectID: subjectID };

  return (
    <div className="py-5 w-full">
      <div className="w-full bg-white p-4 flex-1 rounded border border-black mb-2">
        <div className="font-bold mb-3 flex flex-col">Longitudinal Tab</div>
        {/* Longitud Consent Version and Signed Date */}
        <div className="mb-4 flex flex-row gap-5 flex-wrap">
          <Dropdown
            labelName="demographic_consent_version"
            labelPrompt="Longitude Consent Version"
            labelStyles="w-fit text-sm pr-3"
            datalist={Object.values(ENUM_CONSENT_VERS)}
            defaultValue={subjectLongitudinal["demographic_consent_version"]}
            inputStyles="w-[9rem] text-clip overflow-hidden border shadow-sm text-sm"
            onChange={changeHandler}
            className=" flex flex-1 grid-flow-row"
          />
          <FormField
            inputType="date"
            labelName="demographic_consent_version_date"
            labelPrompt="Signed Date:"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={
              subjectLongitudinal["demographic_consent_version_date"]
            }
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row"
          />
        </div>

        {/* Signed Consent, Autopsy, MRI, LP */}
        <div className="mb-4 flex flex-col gap-3 flex-wrap">
          {/* Signed Consent */}
          <div className="text-sm font-bold">Signed Consent:</div>
          {/* Autopsy */}
          <div className="flex flex-row gap-5">
            <Dropdown
              labelName="demographic_procedure_agree_consent_autopsy_signed"
              labelPrompt="Autopsy:"
              labelStyles="w-fit text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={
                subjectLongitudinal[
                  "demographic_procedure_agree_consent_autopsy_signed"
                ]
              }
              inputStyles=" text-clip overflow-hidden text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex-1 flex "
            />

            {/* MRI */}
            <Dropdown
              labelName="demographic_procedure_agree_consent_imaging_signed"
              labelPrompt="MRI:"
              labelStyles="w-fit text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={
                subjectLongitudinal[
                  "demographic_procedure_agree_consent_imaging_signed"
                ]
              }
              inputStyles="text-clip overflow-hidden text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex-1 flex"
            />

            {/* LP */}
            <Dropdown
              labelName="demographic_procedure_agree_lumbar_puncture_signed"
              labelPrompt="LP:"
              labelStyles="w-fit text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={
                subjectLongitudinal[
                  "demographic_procedure_agree_lumbar_puncture_signed"
                ]
              }
              inputStyles="text-clip overflow-hidden text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex-1 flex"
            />
          </div>
        </div>

        <hr />

        <div className="flex flex-col gap-5">
          <div className="mt-4 flex flex-row gap-5 flex-wrap">
            <Dropdown
              labelName="wants_diagnosis"
              labelPrompt="Subject wants to know Dx:"
              labelStyles="w-[13rem] text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={subjectLongitudinal["wants_diagnosis"]}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1"
            />
            <Dropdown
              labelName="wants_neuropsych"
              labelPrompt="Subject wants to know Psyc:"
              labelStyles="w-[13rem] text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={subjectLongitudinal["wants_neuropsych"]}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1"
            />

            <FormField
              inputType="text"
              labelName="feedback_to"
              labelPrompt="Subject feedback to:"
              labelStyles="w-[10rem] text-sm pr-3"
              defaultValue={subjectLongitudinal["feedback_to"]}
              inputStyles="text-sm border shadow-sm"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1"
            />
          </div>
          <div className="flex flex-row flex-wrap gap-5">
            <Dropdown
              labelName="feedback_by_email"
              labelPrompt="Subject feedback by e-mail:"
              labelStyles="w-[13rem] text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={subjectLongitudinal["feedback_by_email"]}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1"
            />
            <Dropdown
              labelName="release_records_signed"
              labelPrompt="ADRC records/summary report to physician:"
              labelStyles="w-[13rem] text-sm pr-3"
              datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
              defaultValue={subjectLongitudinal["release_records_signed"]}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1"
            />
            <Dropdown
              labelName="release_records_physician"
              labelPrompt="Physician authorized to receive records/summary report:"
              labelStyles="w-[10rem] text-sm pr-3"
              datalist={physicianSearchList}
              defaultValue={subjectLongitudinal["release_records_physician"]}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 flex-1 rounded border border-black mb-2">
        {/* Mini Section */}
        <div className="flex flex-row flex-wrap gap-5">
          <div className="flex flex-1 flex-col gap-3">
            <div className="text-sm font-bold">Anniversary:</div>
            <div className="flex flex-row gap-5">
              <FormField
                inputType="text"
                labelName="anniversary_mo"
                labelPrompt="Month:"
                labelStyles="w-fit text-sm pr-3"
                inputStyles="w-[4rem] text-sm border shadow-sm"
                defaultValue={subjectLongitudinal["anniversary_mo"]}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1"
              />
              <FormField
                inputType="text"
                labelName="anniversary_day"
                labelPrompt="Day:"
                labelStyles="w-fit text-sm pr-3"
                inputStyles="w-[4rem] text-sm border shadow-sm"
                defaultValue={subjectLongitudinal["anniversary_day"]}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1"
              />
              <FormField
                inputType="text"
                labelName="anniversary_yr"
                labelPrompt="Year:"
                labelStyles="w-fit text-sm pr-3"
                inputStyles="w-[4rem] text-sm border shadow-sm"
                defaultValue={subjectLongitudinal["anniversary_yr"]}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1"
              />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <div className="text-sm font-bold">Next Appointment:</div>
            <div className="flex flex-row gap-5">
              <FormField
                inputType="text"
                labelName="next_appointment_mo"
                labelPrompt="Month:"
                labelStyles="w-fit text-sm pr-3"
                inputStyles="w-[4rem] text-sm border shadow-sm"
                defaultValue={subjectLongitudinal["next_appointment_mo"]}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1"
              />
              <FormField
                inputType="text"
                labelName="next_appointment_yr"
                labelPrompt="Year:"
                labelStyles="w-fit text-sm pr-3"
                inputStyles="w-[4rem] text-sm border shadow-sm"
                defaultValue={subjectLongitudinal["next_appointment_yr"]}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center mb-4 mt-3">
          <button className="bg-blue-500 text-white p-1 mt-2 ">
            Calculate Next Appointment
          </button>
        </div>

        <hr />

        <div className="py-4 flex flex-row gap-5 flex-wrap">
          <Dropdown
            labelName="subject_referred_status_combo"
            labelPrompt="Long Status"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={subjectLongitudinal.subject_referred_status_combo}
            datalist={COMBO_ENUM_MAP.combo_referred_status}
            onChange={changeHandler}
            className="flex flex-1 w-1/3"
          />

          <FormField
            inputType="text"
            labelName="subject_referred_status_reason"
            labelPrompt="Long Reason"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={subjectLongitudinal.subject_referred_status_reason}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 w-1/3"
          />

          <FormField
            inputType="date"
            labelName="subject_referred_status_date"
            labelPrompt="Long Date"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={subjectLongitudinal.subject_referred_status_date}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 w-1/3"
          />
        </div>

        <div className="flex flex-row gap-5 flex-wrap">
          <div className="flex flex-row gap-5 w-1/3">
            <FormField
              inputType="checkbox"
              labelName="subject_status_adrc_xfer"
              labelPrompt=""
              labelStyles="w-fit text-sm"
              inputStyles="w-[8rem] text-sm "
              checkOptionsMap={CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP({
                transfered_to_diff_adrc:
                  subjectLongitudinal["subject_status_adrc_xfer"]["Bool"],
              })}
              onChange={changeHandler}
              className="flex -gap-5"
            />
            <Dropdown
              labelName="subject_status_adrc_xfer_name"
              labelPrompt="CENTER:"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="w-[13rem] text-sm border shadow-sm"
              datalist={COMBO_ENUM_MAP.combo_center}
              defaultValue={
                subjectLongitudinal["subject_status_adrc_xfer_name"]
              }
              onChange={changeHandler}
              className="flex flex-1 mr-3"
            />
          </div>

          <div className="flex w-2/5">
            <FormField
              inputType="textarea"
              labelName="scheduling_impacted_by_coenrollment_in_other_studies"
              labelPrompt="Scheduling impacted by co-enrollment in other studies:"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              defaultValue={""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 flex-1 rounded border border-black mb-2">
        <div className="flex flex-row flex-wrap gap-5 mb-4">
          <FormField
            inputType="text"
            labelName="adrc_year"
            labelPrompt="ADRC Year:"
            labelStyles="w-fit text-sm pr-3"
            inputStyles=" w-[8rem] text-sm border shadow-sm"
            defaultValue={""}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex grid-flow-row"
          />

          <Dropdown
            labelName="visit_location"
            labelPrompt="Visit Location:"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={""}
            inputStyles="w-[8rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex grid-flow-row"
          />

          <FormField
            inputType="textarea"
            labelName="visit_notes"
            labelPrompt="Visit Notes:"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={subjectLongitudinal["visit_notes"]}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row"
          />
        </div>

        <div className="flex flex-row flex-wrap gap-5 mb-4">
          <FormField
            inputType="text"
            labelName="informant"
            labelPrompt="Study partner ADRC#:"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={subjectLongitudinal["informant"]}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row"
          />

          <FormField
            inputType="checkbox"
            labelName="dual_language_testing_required"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm"
            labelPrompt=""
            checkOptionsMap={CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP({
              dual_lang_testing_required:
                subjectLongitudinal["dual_language_testing_required"]["Bool"],
            })}
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row"
          />
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-5 py-5">
          <Dropdown
            labelName="ftd_forms"
            labelPrompt="FTD Module Needed:"
            labelStyles="w-fit text-sm pr-3"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={subjectLongitudinal["ftd_forms"]}
            inputStyles="text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row"
          />

          <Dropdown
            labelName="dlb_forms"
            labelPrompt="DLB Module Needed:"
            labelStyles="w-fit text-sm pr-3"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={subjectLongitudinal["dlb_forms"]}
            inputStyles="text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row"
          />

          <Dropdown
            labelName="downs_module_need"
            labelPrompt="DOWN's Module Needed:"
            labelStyles="w-fit text-sm pr-3"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row"
          />
        </div>
      </div>

      <div>
        <div className="flex">
          <DataTable<VisitsData>
            initialData={visitsTableData}
            columns={VisitsColumns({
              ...ENUM_COMBOS,
              physicianSearchList: physicianIdSearchList,
            })}
            editable={true}
            component={PopupWindow}
            componentParams={popupParams}
            className={
              "bg-white p-4 flex-1 rounded border w-full border-black mb-2"
            }
          />
        </div>
      </div>
    </div>
  );
}
