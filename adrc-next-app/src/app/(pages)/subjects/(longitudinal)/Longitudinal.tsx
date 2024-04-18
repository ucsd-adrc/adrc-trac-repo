import React from "react";
import { useState, useMemo, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import {
  CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP,
  CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP,
} from "@/app/constants";
import { SubjectLongitudinal, DefaultSubjectLongitudinal, StaffData, VisitsData, DefaultVisitsData } from "@/lib/types";
import { getDataByID, getRefPhysicianName, getRefPhysicianIdName } from "@/lib/functions";
import { useChangeHandler, useTableData, useComboData } from "@/lib/hooks";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { VisitsColumns } from "@/app/columns";
import { PopupWindow } from "./LongPopupWin";
import { Tooltip } from "react-tooltip";

function LeftSection({
  subjectLongitudinal,
  changeHandler,
  physicianSearchList,
}: {
  subjectLongitudinal: SubjectLongitudinal;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
  physicianSearchList: string[];
}) {
  const ComboTablenames = useMemo(() => [COMBOS.yes_no_maybe], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);
  return (
    <div className="flex w-1/3 min-w-min flex-row flex-wrap space-y-5 rounded-md border border-black p-2 py-5 shadow-md">
      <Dropdown
        labelName="wants_diagnosis"
        labelPrompt="Subject wants to know Dx:"
        labelStyles="w-1/2 text-base pr-2"
        datalist={COMBO_ENUM_MAP.combo_yes_no_maybe}
        defaultValue={subjectLongitudinal["wants_diagnosis"]}
        inputStyles="p-1 w-1/2 h-8"
        onChange={changeHandler}
        className="mb-1 flex w-full flex-row items-center"
      />

      <Dropdown
        labelName="wants_neuropsych"
        labelPrompt="Subject wants to know Psyc:"
        labelStyles="w-1/2 text-base pr-2"
        datalist={COMBO_ENUM_MAP.combo_yes_no_maybe}
        defaultValue={subjectLongitudinal["wants_neuropsych"]}
        inputStyles="p-1 w-1/2 h-8"
        onChange={changeHandler}
        className="mb-1 flex w-full flex-row items-center"
      />

      <FormField
        inputType="text"
        labelName="feedback_to"
        labelPrompt="Subject feedback to:"
        labelStyles="w-1/2 text-base pr-2"
        defaultValue={subjectLongitudinal["feedback_to"]}
        inputStyles="p-1 w-1/2 h-8"
        onBlur={changeHandler}
        onKeyDown={changeHandler}
        className="mb-1 flex w-full flex-row items-center"
      />

      <Dropdown
        labelName="feedback_by_email"
        labelPrompt="Subject feedback by e-mail:"
        labelStyles="w-1/2 text-base pr-2"
        datalist={COMBO_ENUM_MAP.combo_yes_no_maybe}
        defaultValue={subjectLongitudinal["feedback_by_email"]}
        inputStyles="p-1 w-1/2 h-8"
        onChange={changeHandler}
        className="mb-1 flex w-full flex-row items-center"
      />

      <Dropdown
        labelName="release_records_signed"
        labelPrompt="ADRC records/summary report to physician:"
        labelStyles="w-1/2 text-base pr-2"
        datalist={COMBO_ENUM_MAP.combo_yes_no_maybe}
        defaultValue={subjectLongitudinal["release_records_signed"]}
        inputStyles="p-1 w-1/2 h-8"
        onChange={changeHandler}
        className="mb-1 flex w-full flex-row items-center"
      />

      <Dropdown
        labelName="release_records_physician"
        labelPrompt="Physician authorized to receive records/summary report:"
        labelStyles="w-1/2 text-base pr-2"
        datalist={physicianSearchList}
        defaultValue={subjectLongitudinal["release_records_physician"]}
        inputStyles="p-1 w-1/2 h-8"
        onChange={changeHandler}
        className="mb-1 flex w-full flex-row items-center"
      />
    </div>
  );
}

function MiddleSection({
  subjectLongitudinal,
  changeHandler,
}: {
  subjectLongitudinal: SubjectLongitudinal;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
}) {
  const ComboTablenames = useMemo(() => [COMBOS.subject_referred_status, COMBOS.center], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames);
  console.log(typeof subjectLongitudinal["subject_status_adrc_xfer"]);

  return (
    <div className="w-1/3 min-w-min space-y-3 rounded-md border border-black p-2 pt-5 shadow-md">
      {/* Mini Section */}
      <div className="mb-4 flex">
        <div className="w-1/2 pr-2">
          <label>Anniversary:</label>
          <div className=" flex flex-col items-start justify-start space-y-5">
            <FormField
              inputType="text"
              labelName="anniversary_mo"
              labelPrompt="Month:"
              labelStyles="w-[3rem]"
              inputStyles="p-1 w-full"
              defaultValue={subjectLongitudinal["anniversary_mo"]}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="anniversary_day"
              labelPrompt="Day:"
              labelStyles="w-[3rem]"
              inputStyles="p-1 w-full"
              defaultValue={subjectLongitudinal["anniversary_day"]}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="anniversary_yr"
              labelPrompt="Year:"
              labelStyles="w-[3rem]"
              inputStyles="p-1 w-full"
              defaultValue={subjectLongitudinal["anniversary_yr"]}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>

        <div className="w-1/2 pl-2">
          <label>Next Appointment:</label>
          <div className="flex flex-col items-start justify-start space-y-5">
            <FormField
              inputType="text"
              labelName="next_appointment_mo"
              labelPrompt="Month:"
              labelStyles="w-[3rem]"
              inputStyles="p-1 w-full"
              defaultValue={subjectLongitudinal["next_appointment_mo"]}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="text"
              labelName="next_appointment_yr"
              labelPrompt="Year:"
              labelStyles="w-[3rem]"
              inputStyles="p-1 w-full"
              defaultValue={subjectLongitudinal["next_appointment_yr"]}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <button className="mt-2 bg-blue-500 p-1 text-white">Calculate Next Appointment</button>
        </div>
      </div>

      <div className="rounded-md border border-black shadow-md">
        <div className="flex flex-row gap-3 p-4">
          <Dropdown
            labelName="subject_referred_status_combo"
            labelPrompt="Long Status"
            className="grid flex-1 gap-1"
            defaultValue={subjectLongitudinal.subject_referred_status_combo}
            datalist={COMBO_ENUM_MAP.combo_referred_status}
            onChange={changeHandler}
          />

          <FormField
            inputType="text"
            labelName="subject_referred_status_reason"
            labelPrompt="Long Reason"
            className="grid flex-1 gap-1"
            defaultValue={subjectLongitudinal.subject_referred_status_reason}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />

          <FormField
            inputType="date"
            labelName="subject_referred_status_date"
            labelPrompt="Long Date"
            className="grid flex-1 gap-1"
            defaultValue={subjectLongitudinal.subject_referred_status_date}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>

        <div className="mb-4 flex flex-row gap-5 p-4">
          <FormField
            inputType="checkbox"
            labelName="subject_status_adrc_xfer"
            labelPrompt=""
            checkOptionsMap={CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP({
              transfered_to_diff_adrc: subjectLongitudinal["subject_status_adrc_xfer"]["Bool"],
            })}
            className="-mt-3 grid w-max gap-5"
            onChange={changeHandler}
          />

          <Dropdown
            labelName="subject_status_adrc_xfer_name"
            labelPrompt="CENTER:"
            labelStyles="w-[4rem]"
            className="grid flex-1"
            datalist={COMBO_ENUM_MAP.combo_center}
            defaultValue={subjectLongitudinal["subject_status_adrc_xfer_name"]}
            inputStyles="w-full border rounded"
            onChange={changeHandler}
          />
        </div>
      </div>

      <div className="relative h-fit w-fit">
        <FormField
          inputType="textarea"
          labelName="scheduling_impacted_by_coenrollment_in_other_studies"
          labelPrompt="Scheduling impacted by co-enrollment in other studies (only add scheduling relevant notes):"
          labelStyles="w-[26rem]"
          inputStyles="w-full placeholder:italic max-w-[25rem] p-1"
          placeholder="Only add scheduling relevant notes"
          className="grid flex-1"
          defaultValue={""}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
      </div>
    </div>
  );
}

function RightSection({
  subjectLongitudinal,
  changeHandler,
}: {
  subjectLongitudinal: SubjectLongitudinal;
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void;
}) {
  const ComboTablenames = useMemo(() => [COMBOS.yes_no], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);

  return (
    <div className="w-1/3 min-w-min rounded-md border border-black p-4 shadow-md">
      <div className="flex flex-col items-start justify-start space-y-5">
        <FormField
          inputType="text"
          labelName="adrc_year"
          labelPrompt="ADRC Year:"
          labelStyles="w-[7rem]"
          inputStyles="w-full"
          defaultValue={""}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />

        <Dropdown
          labelName="visit_location"
          labelPrompt="Visit Location:"
          labelStyles="w-[7rem]"
          defaultValue={""}
          inputStyles="w-full text-clip overflow-hidden"
          onChange={changeHandler}
        />

        <FormField
          inputType="textarea"
          labelName="visit_notes"
          labelPrompt="Visit Notes:"
          labelStyles="w-[7rem]"
          inputStyles="w-full"
          defaultValue={subjectLongitudinal["visit_notes"]}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />

        <FormField
          inputType="text"
          labelName="informant"
          labelPrompt="Study partner ADRC#:"
          labelStyles="w-[7rem]"
          inputStyles="w-full"
          defaultValue={subjectLongitudinal["informant"]}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />

        <FormField
          inputType="checkbox"
          labelName="dual_language_testing_required"
          labelPrompt=""
          checkOptionsMap={CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP({
            dual_lang_testing_required: subjectLongitudinal["dual_language_testing_required"]["Bool"],
          })}
          onChange={changeHandler}
        />
      </div>

      <div className="rounded-md border border-black shadow-md">
        <div className="flex w-1/3 flex-row gap-12 p-4">
          <Dropdown
            labelName="ftd_forms"
            labelPrompt="FTD Module Needed:"
            labelStyles="w-[4rem]"
            datalist={COMBO_ENUM_MAP.combo_yes_no}
            defaultValue={subjectLongitudinal["ftd_forms"]}
            inputStyles="w-full text-clip overflow-hidden"
            className="grid flex-1"
            onChange={changeHandler}
          />

          <Dropdown
            labelName="dlb_forms"
            labelPrompt="DLB Module Needed:"
            labelStyles="w-[4rem]"
            datalist={COMBO_ENUM_MAP.combo_yes_no}
            defaultValue={subjectLongitudinal["dlb_forms"]}
            inputStyles="w-full text-clip overflow-hidden"
            className="grid flex-1"
            onChange={changeHandler}
          />

          <Dropdown
            labelName="downs_module_need"
            labelPrompt="DOWN's Module Needed:"
            labelStyles="w-[4rem]"
            datalist={COMBO_ENUM_MAP.combo_yes_no}
            defaultValue={""}
            inputStyles="w-full text-clip overflow-hidden"
            className="grid flex-1"
            onChange={changeHandler}
          />
        </div>
      </div>
    </div>
  );
}

export function Longitudinal({ staffList, subjectID }: { staffList: StaffData[]; subjectID: number }) {
  const [subjectLongitudinal, setSubjectLongitudinal, changeHandler] = useChangeHandler<SubjectLongitudinal>(
    DefaultSubjectLongitudinal,
    ENDPOINTS.subject_longitudinal,
  );

  useEffect(() => {
    (async () => {
      const longitudinalInfo = await getDataByID(subjectID, ENDPOINTS.subject_longitudinal, {
        ...DefaultSubjectLongitudinal,
        id: subjectID,
      });

      setSubjectLongitudinal(longitudinalInfo[0]);
    })();
  }, [setSubjectLongitudinal, subjectID]);

  const physicianSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefPhysicianName)
        .sort(),
    [staffList],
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
          { 0: "" },
        ),
    [staffList],
  );

  const visitsTableData = useTableData<VisitsData>(subjectID, ENDPOINTS.visits, DefaultVisitsData);

  const comboTableNames = useMemo(
    () => [
      COMBOS.yes_no_na,
      COMBOS.yes_no_maybe,
      COMBOS.feedback_letter_send,
      COMBOS.compensation_made,
      COMBOS.coordinator_loc,
      COMBOS.md_loc,
      COMBOS.psych_loc,
      COMBOS.visits_comp_made,
    ],
    [],
  );

  const ENUM_COMBOS = useComboData(comboTableNames, true);

  const popupParams: {
    physicianDropdown: { [key: number]: string };
  } = { physicianDropdown: physicianIdSearchList };

  return (
    <div className="p-4">
      <h1 className="mb-4 flex flex-col items-center justify-center font-bold">Longitudinal Tab</h1>

      <div className="flex w-3/5 flex-col gap-5">
        {/* Longitud Consent Version and Signed Date */}
        <div className="flex flex-row items-center justify-start gap-10">
          <Dropdown
            labelName="demographic_consent_version"
            labelPrompt="Longitude Consent Version"
            labelStyles="w-[14rem]"
            datalist={ENUM_COMBOS.combo_yes_no_maybe}
            defaultValue={subjectLongitudinal["demographic_consent_version"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />
          <div className="flex flex-row items-center justify-start">
            <FormField
              inputType="date"
              labelName="demographic_consent_version_date"
              labelPrompt="Signed Date:"
              labelStyles="w-max"
              defaultValue={subjectLongitudinal["demographic_consent_version_date"]}
              onChange={changeHandler}
            />
          </div>
        </div>

        {/* Signed Consent, Autopsy, MRI, LP */}
        <div className="flex flex-row gap-10">
          {/* Signed Consent */}
          <div className="w-full md:w-1/6">
            <label className="mb-2 w-full text-base md:mb-0 md:w-1/3 lg:w-1/3">Signed Consent:</label>
          </div>

          {/* Autopsy */}
          <Dropdown
            labelName="demographic_procedure_agree_consent_autopsy_signed"
            labelPrompt="Autopsy:"
            labelStyles="w-[5rem]"
            datalist={ENUM_COMBOS.combo_yes_no_maybe}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_consent_autopsy_signed"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />

          {/* MRI */}
          <Dropdown
            labelName="demographic_procedure_agree_consent_imaging_signed"
            labelPrompt="MRI:"
            labelStyles="w-[3rem]"
            datalist={ENUM_COMBOS.combo_yes_no_maybe}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_consent_imaging_signed"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />

          {/* LP */}
          <Dropdown
            labelName="demographic_procedure_agree_lumbar_puncture_signed"
            labelPrompt="LP:"
            labelStyles="w-[2rem]"
            datalist={ENUM_COMBOS.combo_yes_no_maybe}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_lumbar_puncture_signed"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />
        </div>
      </div>

      <div className="flex p-1">
        <LeftSection
          subjectLongitudinal={subjectLongitudinal}
          changeHandler={changeHandler}
          physicianSearchList={physicianSearchList}
        />
        <MiddleSection subjectLongitudinal={subjectLongitudinal} changeHandler={changeHandler} />
        <RightSection subjectLongitudinal={subjectLongitudinal} changeHandler={changeHandler} />
      </div>

      <div className="flex">
        <DataTable<VisitsData>
          initialData={visitsTableData}
          columns={VisitsColumns({
            ...ENUM_COMBOS,
            physicianSearchList: physicianIdSearchList,
          })}
          endpoint={ENDPOINTS.visits}
          editable={true}
          defaultData={DefaultVisitsData}
          subjectID={subjectID}
          component={PopupWindow}
          componentParams={popupParams}
        />
      </div>
      <section id="PrintButtons" className="flex justify-start gap-2 p-1">
        <button className="btn btn-padding self-end">Print A1 Addendum</button>
        <button className="btn btn-padding self-end">Print DWS Report</button>
      </section>
    </div>
  );
}
