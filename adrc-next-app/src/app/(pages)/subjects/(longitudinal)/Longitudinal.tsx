import React from "react";
import { useMemo, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import {
  ENUM_YES_NO,
  CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP,
  CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP,
  ENUM_COMBO_YES_NO_MAYBE,
  ENUM_COMBO_TRANSFER,
} from "@/app/constants";
import { SubjectLongitudinal, DefaultSubjectLongitudinal, StaffData, VisitsData, DefaultVisitsData } from "@/lib/types";
import { getDataByID, getRefPhysicianName, getRefPhysicianIdName } from "@/lib/functions";
import { useChangeHandler, useTableData, useComboData } from "@/lib/hooks";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { VisitsColumns } from "@/app/columns";
import { PopupWindow } from "./LongPopupWin";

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
      COMBOS.consent_version,
    ],
    [],
  );
  const ComboTablenames = useMemo(
    () => [COMBOS.subject_referred_status, COMBOS.center],
    [],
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
    <div className="flex w-full flex-col py-5">
      <div className="mb-2 rounded border border-black bg-white p-4">
        <div className="mb-3 flex flex-col font-bold">Longitudinal Consents</div>
        {/* Longitude Consent Version and Signed Date */}
        <div className="flex flex-row flex-wrap gap-5">
          <Dropdown
            labelName="demographic_consent_version"
            labelPrompt="Longitude Consent Version:"
            labelStyles="w-fit text-sm pr-2"
            datalist={ENUM_COMBOS.combo_subject_consent_version}
            defaultValue={subjectLongitudinal["demographic_consent_version"]}
            inputStyles="w-[18rem] text-clip overflow-hidden border shadow-sm text-sm"
            onChange={changeHandler}
            className="flex flex-1 "
          />
          <FormField
            inputType="date"
            labelName="demographic_consent_version_date"
            labelPrompt="Signed Date:"
            labelStyles="w-fit text-sm pr-2"
            inputStyles="w-[5rem] text-sm border shadow-sm"
            defaultValue={subjectLongitudinal["demographic_consent_version_date"]}
            onChange={changeHandler}
            className="flex flex-1"
          />
          <Dropdown
            labelName="demographic_procedure_agree_consent_autopsy_signed"
            labelPrompt="Autopsy Consent Signed:"
            labelStyles="w-fit text-sm pr-2"
            datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_consent_autopsy_signed"]}
            inputStyles=" text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
          />

          {/* MRI */}
          <Dropdown
            labelName="demographic_procedure_agree_consent_imaging_signed"
            labelPrompt="MRI Consent Signed:"
            labelStyles="w-fit text-sm pr-2"
            datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_consent_imaging_signed"]}
            inputStyles="text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
          />

          {/* LP */}
          <Dropdown
            labelName="demographic_procedure_agree_lumbar_puncture_signed"
            labelPrompt="LP Consent Signed:"
            labelStyles="w-fit text-sm pr-2"
            datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_lumbar_puncture_signed"]}
            inputStyles="text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
          />
        </div>
      </div>

      <div className="flex-1 flex-row lg:flex lg:flex-wrap">
        <div className="mb-2 flex w-full flex-col rounded border border-black bg-white p-4 lg:mr-2 lg:w-1/3">
          <div className="mb-3 text-base font-bold">Feedback Preferences</div>

          <div className="flex flex-col lg:gap-6 -lg:gap-5">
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
              labelPrompt="Subject wants to know Neuropsych:"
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
              labelStyles="w-[13rem] text-sm pr-3"
              defaultValue={subjectLongitudinal["feedback_to"]}
              inputStyles="text-sm border shadow-sm"
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1"
            />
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
              labelStyles="w-[13rem] text-sm pr-3"
              datalist={physicianSearchList}
              defaultValue={subjectLongitudinal["release_records_physician"]}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1"
            />
          </div>
        </div>

        <div className="mb-2 flex w-full flex-1 flex-col rounded border border-black bg-white p-4 lg:w-2/3">
          <div className="mb-3 text-base font-bold">Scheduling Details</div>
          <div className="flex lg:flex-row -lg:flex-col -lg:flex-wrap">
            <div className="flex flex-1 flex-col">
              {/* Mini Section */}
              <div className="flex flex-row gap-3">
                <div className="w-[8rem] text-sm">UDS Entry Date:</div>
                <div className="flex flex-1 flex-row flex-wrap gap-4">
                  <FormField
                    inputType="date"
                    labelName="uds_enrollment_date"
                    labelPrompt=""
                    labelStyles="w-fit text-sm"
                    inputStyles="w-[5rem] text-sm border shadow-sm"
                    defaultValue={subjectLongitudinal["uds_enrollment_date"]}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
              </div>
              <div className="my-5 flex flex-row gap-3">
                <div className="w-[9rem] text-sm">Last Visit Date:</div>
                <div className="flex flex-1 flex-row flex-wrap gap-4">
                  <FormField
                    inputType="date"
                    labelName="uds_last_visit_date"
                    labelPrompt=""
                    labelStyles="w-fit text-sm"
                    inputStyles="w-[5rem] text-sm border shadow-sm"
                    defaultValue={subjectLongitudinal["uds_last_visit_date"]}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
              </div>
              <div className="mb-5 flex flex-row gap-3">
                <div className="w-[9rem] text-sm">Next Appointment:</div>
                <div className="flex flex-1 flex-row flex-wrap gap-5">
                  <FormField
                    inputType="date"
                    labelName="uds_next_date"
                    labelPrompt=""
                    labelStyles="w-fit text-sm"
                    inputStyles="w-[5rem] text-sm border shadow-sm"
                    defaultValue={subjectLongitudinal["uds_next_date"]}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
              </div>
              <div className="mb-5 flex">
                <FormField
                  inputType="text"
                  labelName="adrc_year"
                  labelPrompt="Next ADRC Year #:"
                  labelStyles="w-[9rem] text-sm"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={""}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="flex flex-1 gap-3"
                />
              </div>

              <hr />

              <div className=" mt-5 flex flex-col flex-wrap gap-5">
                <Dropdown
                  labelName="visit_location"
                  labelPrompt="Preferred Visit Location:"
                  labelStyles="w-[7rem] text-sm pr-3"
                  defaultValue={""}
                  inputStyles="w-[8rem] text-clip overflow-hidden text-sm border shadow-sm"
                  onChange={changeHandler}
                  className="flex flex-1"
                />

                <FormField
                  inputType="textarea"
                  labelName="visit_notes"
                  labelPrompt="Visit Scheduling Notes/ Considerations:"
                  labelStyles="w-[7rem] text-sm pr-3"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={subjectLongitudinal["visit_notes"]}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="flex flex-1"
                />
              </div>
            </div>

            <div className="lg:mx-5 lg:border-l lg:border-black"></div>

            <div className="flex flex-1 flex-col">
              <div className="mb-4 flex -lg:mt-5 ">
                <FormField
                  inputType="text"
                  labelName="informant"
                  labelPrompt="Study partner ADRC#:"
                  labelStyles="w-[7rem] text-sm pr-3"
                  inputStyles="text-sm border shadow-sm"
                  defaultValue={subjectLongitudinal["informant"]}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                  className="flex flex-1"
                />
              </div>

              <hr />

              <div className="flex flex-col flex-wrap gap-5 py-5">
                <FormField
                  inputType="checkbox"
                  labelName="dual_language_testing_required"
                  labelStyles=""
                  inputStyles="text-sm"
                  labelPrompt=""
                  checkOptionsMap={CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP({
                    dual_lang_testing_required: subjectLongitudinal["dual_language_testing_required"],
                  })}
                  onChange={changeHandler}
                  className="gap-0"
                />
                <Dropdown
                  labelName="ftd_forms"
                  labelPrompt="FTD Module Needed:"
                  labelStyles="w-[12rem] text-sm pr-3"
                  datalist={Object.values(ENUM_YES_NO)}
                  defaultValue={subjectLongitudinal["ftd_forms"]}
                  inputStyles="text-sm border shadow-sm"
                  onChange={changeHandler}
                  className="flex flex-1 grid-flow-row"
                />
                <Dropdown
                  labelName="dlb_forms"
                  labelPrompt="DLB Module Needed:"
                  labelStyles="w-[12rem] text-sm pr-3"
                  datalist={Object.values(ENUM_YES_NO)}
                  defaultValue={subjectLongitudinal["dlb_forms"]}
                  inputStyles="text-sm border shadow-sm"
                  onChange={changeHandler}
                  className="flex flex-1 grid-flow-row"
                />
                <Dropdown
                  labelName="downs_module_need"
                  labelPrompt="DOWN's Module Needed:"
                  labelStyles="w-[12rem] text-sm pr-3"
                  datalist={Object.values(ENUM_YES_NO)}
                  defaultValue={""}
                  inputStyles="text-sm border shadow-sm"
                  onChange={changeHandler}
                  className="flex flex-1 grid-flow-row"
                />
              </div>

              <hr />

              <div className="flex flex-col">
                <div className="my-5 flex flex-1 flex-col gap-5">
                  <FormField
                    inputType="checkbox"
                    labelName="subject_status_adrc_xfer"
                    labelPrompt=""
                    labelStyles="text-sm"
                    inputStyles="text-sm "
                    checkOptionsMap={CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP({
                      transfered_to_diff_adrc: subjectLongitudinal["subject_status_adrc_xfer"],
                    })}
                    onChange={changeHandler}
                    className="-gap-5 -mb-2 flex"
                  />
                  <Dropdown
                    labelName="subject_status_adrc_xfer_name"
                    labelPrompt="Affiliated Center Name:"
                    labelStyles="w-[12rem] text-sm"
                    inputStyles="text-sm border shadow-sm"
                    datalist={COMBO_ENUM_MAP.combo_center}
                    defaultValue={subjectLongitudinal["subject_status_adrc_xfer_name"]}
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                  <Dropdown
                    labelName="another_affiliated_center"
                    labelPrompt="Affiliated with another center?"
                    labelStyles="w-[12rem] text-sm pr-3"
                    datalist={Object.values(ENUM_YES_NO)}
                    defaultValue={subjectLongitudinal["another_affiliated_center"]}
                    inputStyles="text-sm border shadow-sm"
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                  <Dropdown
                    labelName="transferred_to_and_from"
                    labelPrompt="Affiliation Type:"
                    labelStyles="w-[12rem] text-sm pr-3"
                    datalist={ENUM_COMBO_TRANSFER}
                    defaultValue={subjectLongitudinal["transferred_to_and_from"]}
                    inputStyles="text-sm border shadow-sm"
                    onChange={changeHandler}
                    className="flex flex-1"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex ">
          <DataTable<VisitsData>
            initialData={visitsTableData}
            columns={VisitsColumns({
              ...ENUM_COMBOS,
              physicianSearchList: physicianIdSearchList,
            })}
            editable={true}
            component={PopupWindow}
            componentParams={popupParams}
            endpoint={ENDPOINTS.visits}
            subjectID={subjectID}
            defaultData={DefaultVisitsData}
            className={"mb-2 w-full flex-1 rounded border border-black bg-white p-4"}
          />
        </div>
      </div>
      <section id="PrintButtons" className="flex justify-start gap-2 p-1">
        <button className="btn btn-padding self-end">Print A1 Addendum</button>
        <button className="btn btn-padding self-end">Print DWS Report</button>
      </section>
    </div>
  );
}
