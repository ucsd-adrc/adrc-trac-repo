import Dropdown from "@/components/ui/dropdown";
import {
  CHECK_STATUS_REGISTRY_MAP,
  CHECK_STATUS_REGISTRY_NON_ADRC_AUTOPSY_MAP,
  ENDPOINTS,
  COMBOS,
  CHECK_OPTIONS_EXCLUDE_MAP,
} from "@/app/constants";
import FormField from "@/components/ui/formfield";
import { useEffect, useMemo, useState } from "react";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler, useComboData } from "@/lib/hooks";
import React from "react";
import {
  DefaultLPPopupData,
  DefaultMRIPopupData,
  DefaultSubjectRegistry,
  LPPopupData,
  SubjectRegistryData,
  MRIPopupData,
  DefaultPETPopupData,
} from "@/lib/types";
import { AutopsyReportButton } from "./AutopsyReportButton";
import { useAuthContext } from "@/app/contexts";
import { PopUp } from "@/components/ui/PopUp";
import { MRINotePopUp } from "./MRINotePopUp";
import { LPNotePopUp } from "./LPNotePopUp";
import { PETNotePopUp } from "./PETNotePopUp";

export default function Registry({ subjectID }: { subjectID: number }) {
  const [registryData, setRegistryData, changeHandler] = useChangeHandler<SubjectRegistryData>(
    DefaultSubjectRegistry,
    ENDPOINTS.subject_registry,
  );

  const { authLevel } = useAuthContext();

  const [showMRIPopup, setShowMRIPopup] = useState(false);
  const [showPETPopup, setShowPETPopup] = useState(false);
  const [showLPPopup, setShowLPPopup] = useState(false);

  const [isEnrolled, setIsEnrolled] = useState(true);

  useEffect(() => {
    (async () => {
      const regInfo = await getDataByID<SubjectRegistryData>(
        subjectID,
        ENDPOINTS.subject_registry,
        {
          ...DefaultSubjectRegistry,
          id: subjectID,
        },
        undefined,
        setIsEnrolled,
      );
      setRegistryData({
        ...regInfo[0],
        id: (regInfo[0] as unknown as { subject_id: number }).subject_id,
      });
    })();
  }, [setRegistryData, subjectID]);

  const comboTableNames = useMemo(
    () => [COMBOS.subject_referred_status, COMBOS.yes_no_unknown, COMBOS.agree_outside_contact],
    [],
  );

  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  return isEnrolled ? (
    <div className="flex flex-col gap-2 py-5" key={registryData.id}>
      {/* NAACCR */}
      <div className="rounded-md border border-black bg-white p-4">
        <div className="text-base font-bold">Registry Profile</div>
        <div className="flex flex-row flex-wrap gap-3 pb-5 pt-3 lg:gap-10">
          <div className="flex flex-col gap-3">
            <div className="flex flex-row ">
              <FormField
                inputType="checkbox"
                labelName="recruitment_exclude_all_protocols"
                labelPrompt="Exclude from ALL Studies"
                labelStyles="bg-red-300 text-red-700 font-bold w-[fit] text-sm h-fit p-0.5"
                inputStyles="text-sm"
                checkOptionsMap={CHECK_OPTIONS_EXCLUDE_MAP({
                  exclude_all_protocols: registryData.exclude_all_protocols,
                })}
                key={registryData.exclude_all_protocols ? 0 : 1}
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row flex-row"
              />
              <FormField
                inputType="date"
                labelName="exclude_all_date"
                labelPrompt="Date Excluded"
                disabled
                readOnly
                overrideReadonly={authLevel === "admin"}
                labelStyles="w-[fit] text-sm pr-3"
                inputStyles="w-[16rem] text-sm border shadow-sm"
                defaultValue={registryData.exclude_all_date}
                onChange={changeHandler}
                className="flex flex-1 grid-flow-row flex-row"
              />
            </div>
            <div className="mr-5 flex items-center justify-center">
              <FormField
                inputType="checkbox"
                labelName=""
                labelPrompt=""
                inputStyles="text-sm"
                checkOptionsMap={CHECK_STATUS_REGISTRY_MAP({
                  consents_homebound: registryData.consents_homebound,
                  demographic_access_to_transportation: registryData.demographic_access_to_transportation,
                  demographic_agree_to_release_address_to_driver:
                    registryData.demographic_agree_to_release_address_to_driver,
                })}
                className="flex-row"
                onChange={changeHandler}
              />
            </div>
          </div>
          <div className="grid flex-1">
            <FormField
              inputType="textarea"
              labelName="exclude_all_reason"
              labelPrompt="Comments regarding Exclusion from ALL Studies:"
              labelStyles="text-sm pr-3"
              inputStyles="min-h-[3rem] text-sm border shadow-sm"
              defaultValue={registryData.exclude_all_reason}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex flex-1 grid-flow-row"
            />
          </div>
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <FormField
            inputType="text"
            labelName="naccid"
            labelPrompt="NACCID ID"
            labelStyles="w-[fit] text-sm pr-3"
            defaultValue={registryData.naccid}
            inputStyles="w-[8rem] text-sm border shadow-sm"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
          <FormField
            inputType="text"
            labelName="guid"
            labelPrompt="GUID"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={registryData.guid}
            inputStyles="w-[8rem] text-sm border shadow-sm"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
          <FormField
            inputType="text"
            labelName="ucsd_mrn"
            labelPrompt="UCSD MRN"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={registryData.ucsd_mrn}
            inputStyles="w-[8rem] text-sm border shadow-sm"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
          <FormField
            inputType="number"
            labelName="uds_redcapid"
            labelPrompt="UDS REDCap ID"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={registryData.uds_redcapid}
            inputStyles="w-[8rem] text-sm border shadow-sm"
            onKeyDown={changeHandler}
            onBlur={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
        </div>

        <hr />

        {/* Status */}
        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="subject_referred_status_combo"
            labelPrompt="Status of Registry Protocol"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_referred_status}
            defaultValue={registryData.subject_referred_status_combo}
            inputStyles="w-[9rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
          <FormField
            inputType="date"
            labelName="enrollment_date"
            labelPrompt="Enrollment Date"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={registryData.enrollment_date}
            inputStyles="w-[9rem] text-sm border shadow-sm"
            disabled
            overrideReadonly={authLevel === "admin"}
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
            readOnly
          />
          <FormField
            inputType="date"
            labelName="subject_referred_status_date"
            labelPrompt="Status Date"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={registryData.subject_referred_status_date}
            inputStyles="w-[9rem] text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
            disabled
            overrideReadonly={authLevel === "admin"}
          />
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="demographic_study_partner"
            labelPrompt="Study Partner"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_study_partner}
            inputStyles="w-[9rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
          <FormField
            inputType="number"
            labelName="informant"
            labelPrompt="Study Partner ADRC LONG ID"
            labelStyles="w-fit text-sm pr-3"
            defaultValue={registryData.informant}
            inputStyles="w-[9rem] text-sm border shadow-sm"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_consent_caregiver"
            labelPrompt="If caregiver, agreed to contact for caregiver study"
            labelStyles="w-[10rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_consent_caregiver}
            inputStyles="w-[9rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
        </div>

        <hr />

        <div className="flex flex-col gap-3">
          <div className="flex flex-row flex-wrap gap-3 pt-5 lg:gap-10">
            <Dropdown
              labelName="demographic_agree_consent_surrogate_signed"
              labelPrompt="Agree to Surrogate (signed)"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
              defaultValue={registryData.demographic_agree_consent_surrogate_signed}
              inputStyles="w-[9rem] text-sm text-clip overflow-hidden border shadow-sm"
              onChange={changeHandler}
              className="flex flex-1 grid-flow-row flex-row"
            />
            <FormField
              inputType="date"
              labelName="surrogate_date"
              labelPrompt="Surrogate Date"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="w-[9rem] text-sm border shadow-sm"
              defaultValue={registryData.surrogate_date}
              onChange={changeHandler}
              className="flex flex-1 grid-flow-row flex-row"
            />
            <FormField
              inputType="text"
              labelName="surrogate_name"
              labelPrompt="Surrogate Name"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              className="flex flex-1 grid-flow-row flex-row"
              defaultValue={registryData.surrogate_name}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
      </div>

      {/* Agreement */}
      <div className="rounded-md border border-black bg-white p-4">
        <div className="text-base font-bold">Agreements</div>
        <div className="flex flex-row flex-wrap gap-3 pb-5 pt-3 lg:gap-10">
          <FormField
            inputType="date"
            labelName="demographic_last_agreement_update_date"
            labelPrompt="Last Updated"
            disabled
            labelStyles="w-fit text-sm pr-3"
            inputStyles="w-[9rem] text-sm border shadow-sm"
            defaultValue={registryData.demographic_last_agreement_update_date}
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_agree_outside_contact"
            labelPrompt="Agree to Outside Studies"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_agree_outside_contact}
            defaultValue={registryData.demographic_agree_outside_contact}
            inputStyles="w-[10rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_agree_experimental_medication"
            labelPrompt="Agree to Experimental Meds"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_experimental_medication}
            inputStyles="w-[10rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex w-[18rem] grid-flow-row flex-row"
          />
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="demographic_procedure_consent_autopsy"
            labelPrompt="Agree to Brain Donation"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_consent_autopsy}
            inputStyles="w-[10rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_consent_autopsy_skin"
            labelPrompt="Agree to Skin Donation"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_consent_autopsy_skin}
            inputStyles="w-[10rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_consent_autopsy_chord"
            labelPrompt="Agree to Cord Donation"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_consent_autopsy_chord}
            inputStyles="w-[10rem] text-sm text-clip overflow-hidden border shadow-sm"
            onChange={changeHandler}
            className="flex w-[18rem] grid-flow-row flex-row"
          />
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="demographic_procedure_agree_consent_imaging"
            labelPrompt="Agree to MRI Scan"
            labelStyles="w-[9rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_imaging}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_agree_consent_imaging_con"
            labelPrompt="MRI contraindication"
            labelStyles="w-[10rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_imaging_con}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <button type="button" className="btn btn-padding text-sm" onClick={() => setShowMRIPopup(true)}>
            MRI Note
          </button>
          {showMRIPopup && (
            <PopUp
              togglePopup={(show: boolean) => setShowMRIPopup(show)}
              setLocalData={() => {}}
              endpoint={ENDPOINTS.subject_registry}
              defaultData={DefaultMRIPopupData}
              subjectID={subjectID}
              //protocolID={protocolID}
              rowID={0}
              component={MRINotePopUp}
              componentParams={{ subjectID: subjectID, params: { queryBy: "mri" } }}
              //toggleEdit={table.options.meta!.toggleRowEdit}
              //hasRequiredFields={hasRequiredFields ? hasRequiredFields : false}
              //hasDateTimeLocal={hasDateTimeLocal ? hasDateTimeLocal : false}
            />
          )}
          <FormField
            inputType="textarea"
            labelName="demographic_procedure_agree_consent_imaging_note"
            labelPrompt=""
            defaultValue={registryData.demographic_procedure_agree_consent_imaging_note}
            labelStyles=""
            inputStyles="text-sm border shadow-sm"
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
            readOnly
          />
        </div>
        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="demographic_procedure_agree_lumbar_puncture"
            labelPrompt="Agree to LP Scan"
            labelStyles="w-[9rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_lumbar_puncture}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />

          <Dropdown
            labelName="demographic_procedure_agree_lumbar_puncture_con"
            labelPrompt="LP contraindiction"
            labelStyles="w-[10rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_lumbar_puncture_con}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <button type="button" className="btn btn-padding text-sm" onClick={() => setShowLPPopup(true)}>
            LP Note
          </button>
          {showLPPopup && (
            <PopUp
              togglePopup={(show: boolean) => setShowLPPopup(show)}
              setLocalData={() => {}}
              endpoint={ENDPOINTS.subject_registry}
              defaultData={DefaultLPPopupData}
              subjectID={subjectID}
              //protocolID={protocolID}
              rowID={0}
              component={LPNotePopUp}
              componentParams={{ subjectID: subjectID, params: { queryBy: "lp" } }}
              //toggleEdit={table.options.meta!.toggleRowEdit}
              //hasRequiredFields={hasRequiredFields ? hasRequiredFields : false}
              //hasDateTimeLocal={hasDateTimeLocal ? hasDateTimeLocal : false}
            />
          )}
          <FormField
            inputType="textarea"
            labelName="demographic_procedure_agree_consent_lumbar_puncture_note"
            labelPrompt=""
            labelStyles=""
            defaultValue={registryData.demographic_procedure_agree_consent_lumbar_puncture_note}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1 grid-flow-row flex-row"
            readOnly
          />
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="demographic_procedure_agree_consent_pet_imaging"
            labelPrompt="Agree to PET Scan"
            labelStyles="w-[9rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_pet_imaging}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_agree_consent_pet_imaging_con"
            labelPrompt="PET contraindiction"
            labelStyles="w-[10rem] text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_pet_imaging_con}
            inputStyles="w-[9rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <button type="button" className="btn btn-padding text-sm" onClick={() => setShowPETPopup(true)}>
            PET Note
          </button>
          {showPETPopup && (
            <PopUp
              togglePopup={(show: boolean) => setShowPETPopup(show)}
              setLocalData={() => {}}
              endpoint={ENDPOINTS.subject_registry}
              defaultData={DefaultPETPopupData}
              subjectID={subjectID}
              //protocolID={protocolID}
              rowID={0}
              component={PETNotePopUp}
              componentParams={{ subjectID: subjectID, params: { queryBy: "pet" } }}
              //toggleEdit={table.options.meta!.toggleRowEdit}
              //hasRequiredFields={hasRequiredFields ? hasRequiredFields : false}
              //hasDateTimeLocal={hasDateTimeLocal ? hasDateTimeLocal : false}
            />
          )}
          <FormField
            inputType="textarea"
            labelName="demographic_procedure_agree_consent_pet_note"
            labelPrompt=""
            labelStyles=""
            defaultValue={registryData.demographic_procedure_agree_consent_pet_note}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            inputStyles="text-sm border shadow-sm"
            className="flex flex-1 grid-flow-row flex-row"
            readOnly
          />
        </div>

        <hr />

        <div className="flex flex-row flex-wrap gap-3 py-5 lg:gap-10">
          <Dropdown
            labelName="demographic_procedure_agree_consent_saliva"
            labelPrompt="Agree to Saliva"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_saliva}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_agree_consent_saliva_con"
            labelPrompt="Saliva contraindiction"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_saliva_con}
            inputStyles="w-[5rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <FormField
            inputType="textarea"
            labelName="demographic_procedure_agree_consent_saliva_note"
            labelPrompt="Saliva NOTE:"
            labelStyles="w-fit text-sm pr-3"
            inputStyles="text-sm border shadow-sm"
            defaultValue={registryData.demographic_procedure_agree_consent_saliva_note}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row"
          />
        </div>
        <hr />
        <div className="flex flex-row flex-wrap gap-3 pt-5 lg:gap-10">
          <Dropdown
            labelName="demographic_procedure_agree_consent_stool"
            labelPrompt="Agree to Stool"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_stool}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
          <Dropdown
            labelName="demographic_procedure_agree_consent_tcd_pwv"
            labelPrompt="Agree to PWV"
            labelStyles="w-fit text-sm pr-3"
            datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
            defaultValue={registryData.demographic_procedure_agree_consent_tcd_pwv}
            inputStyles="w-[10rem] text-clip overflow-hidden text-sm border shadow-sm"
            onChange={changeHandler}
            className="flex w-[17rem] grid-flow-row flex-row"
          />
        </div>
      </div>

      <div className="rounded-md border border-black bg-white p-4">
        <div className="text-base font-bold">Death</div>
        <div className="flex flex-row flex-wrap gap-3 pt-3 lg:gap-10">
          <div className="flex flex-1 flex-col gap-3">
            <FormField
              inputType="date"
              labelName="dod"
              labelPrompt="Date of Death"
              labelStyles="w-fit text-sm pr-3"
              defaultValue={registryData.dod}
              onChange={changeHandler}
              inputStyles="text-sm w-[8rem] border shadow-sm"
              className="flex grid-flow-row flex-row"
            />
            <Dropdown
              labelName="autopsy"
              labelPrompt="Autopsy Done"
              labelStyles="w-fit text-sm pr-3"
              datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
              defaultValue={registryData.autopsy}
              inputStyles="w-[9.3rem] text-clip overflow-hidden border text-sm shadow-sm"
              onChange={changeHandler}
              className="flex grid-flow-row flex-row"
            />
            <FormField
              inputType="date"
              labelName="sympathy_card_sent"
              labelPrompt="Sympathy Card - Date Sent"
              labelStyles="text-sm pr-3 w-[8rem]"
              defaultValue={registryData.sympathy_card_sent}
              onChange={changeHandler}
              inputStyles="text-sm border shadow-sm"
              className="flex grid-flow-row flex-row"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <FormField
              inputType="time"
              labelName="time_died"
              labelPrompt="Time of Death"
              labelStyles="w-fit text-sm pr-5"
              inputStyles="text-sm w-[10rem] border shadow-sm"
              defaultValue={registryData.time_died}
              onChange={changeHandler}
              className="flex grid-flow-row flex-row"
            />
            <FormField
              inputType="date"
              labelName="autopsy_letter_date_sent"
              labelPrompt="Autopsy Letter - Date Sent"
              labelStyles="w-[8rem] text-sm pr-3"
              defaultValue={registryData.autopsy_letter_date_sent}
              inputStyles="text-sm border shadow-sm"
              onChange={changeHandler}
              className="flex grid-flow-row flex-row"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <FormField
              inputType="text"
              labelName="cause_of_death"
              labelPrompt="Cause of Death"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              defaultValue={registryData.cause_of_death}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex grid-flow-row flex-row"
            />
            <Dropdown
              labelName="demographic_procedure_agree_body_donation"
              labelPrompt="Body Donation Interest"
              labelStyles="w-[8rem] text-sm"
              datalist={COMBO_ENUM_MAP.combo_yes_no_unknown}
              defaultValue={registryData.demographic_procedure_agree_body_donation}
              inputStyles="w-[9.3rem] text-clip overflow-hidden text-sm border shadow-sm"
              onChange={changeHandler}
            />
          </div>
          <div className="flex flex-1 flex-col gap-3">
            <FormField
              inputType="text"
              labelName="where_died"
              labelPrompt="Death Location"
              labelStyles="w-fit text-sm pr-3"
              inputStyles="text-sm border shadow-sm"
              defaultValue={registryData.where_died}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
              className="flex grid-flow-row flex-row"
            />
            <div className="flow-row flex">
              <FormField
                inputType="text"
                labelName="path_key"
                labelPrompt="PATH ID"
                labelStyles="w-fit text-sm pr-3"
                inputStyles="w-[9.3rem] text-sm border shadow-sm"
                defaultValue={registryData.path_key}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
                className="flex flex-1 grid-flow-row flex-row"
              />
              <FormField
                inputType="checkbox"
                labelName="non_adc_autopsy"
                labelPrompt=""
                inputStyles="text-sm"
                checkOptionsMap={CHECK_STATUS_REGISTRY_NON_ADRC_AUTOPSY_MAP({
                  non_adc_autopsy: registryData.non_adc_autopsy,
                })}
                onChange={changeHandler}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-row flex-wrap gap-3 pt-5 lg:gap-8">
          <FormField
            inputType="textarea"
            labelName="death_autopsy_notes"
            labelPrompt="Death/Autopsy Notes:"
            labelStyles="text-sm pr-3"
            inputStyles="min-h-[5rem] text-sm border shadow-sm"
            defaultValue={registryData.death_autopsy_notes}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="flex flex-1 grid-flow-row flex-row items-center justify-center"
          />
          <div className="flex items-center justify-center">
            <AutopsyReportButton subject_id={subjectID} />
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div> Participant has not consented to enroll in the Registry protocol.</div>
  );
}
