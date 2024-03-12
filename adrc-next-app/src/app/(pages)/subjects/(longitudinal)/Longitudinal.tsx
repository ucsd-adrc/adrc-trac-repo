import React from 'react';
import { useState, useMemo, useEffect } from "react";
import DataTable from "@/components/ui/DataTable";
import Dropdown from '@/components/ui/dropdown';
import FormField from '@/components/ui/formfield';
import { ENUM_YES_NO, CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP, 
  CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP 
} from '@/app/constants';
import { 
  ENUM_CONSENT_VERS, ENUM_COMBO_YES_NO_MAYBE
} from "@/app/constants";
import { SubjectLongitudinal, DefaultSubjectLongitudinal, StaffData, VisitsData, DefaultVisitsData } from "@/lib/types";
import { getDataByID, getRefPhysicianName, getRefPhysicianIdName } from "@/lib/functions";
import { useChangeHandler, useTableData, useComboData } from "@/lib/hooks";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { VisitsColumns } from "@/app/columns"
import { PopupWindow } from "./LongPopupWin"


function LeftSection({subjectLongitudinal, changeHandler, physicianSearchList} : {
  subjectLongitudinal: SubjectLongitudinal
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
  physicianSearchList: string[]
}) {
  return (
<div className="min-w-min w-1/3 p-2 py-5 flex flex-row flex-wrap border border-black rounded-md shadow-md space-y-5">

  <Dropdown
    labelName='wants_diagnosis'
    labelPrompt='Subject wants to know Dx:'
    labelStyles="w-1/2 text-base pr-2"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={subjectLongitudinal["wants_diagnosis"]}
    inputStyles="p-1 w-1/2 h-8"
    onChange={changeHandler}
    className="mb-1 flex flex-row items-center w-full"
  />

  <Dropdown
    labelName='wants_neuropsych'
    labelPrompt='Subject wants to know Psyc:'
    labelStyles="w-1/2 text-base pr-2"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={subjectLongitudinal["wants_neuropsych"]}
    inputStyles="p-1 w-1/2 h-8"
    onChange={changeHandler}
    className="mb-1 flex flex-row items-center w-full"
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
    className="mb-1 flex flex-row items-center w-full"
  />

  <Dropdown
    labelName='feedback_by_email'
    labelPrompt='Subject feedback by e-mail:'
    labelStyles="w-1/2 text-base pr-2"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={subjectLongitudinal["feedback_by_email"]}
    inputStyles="p-1 w-1/2 h-8"
    onChange={changeHandler}
    className="mb-1 flex flex-row items-center w-full"
  />

  <Dropdown
    labelName='release_records_signed'
    labelPrompt='ADRC records/summary report to physician:'
    labelStyles="w-1/2 text-base pr-2"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={subjectLongitudinal["release_records_signed"]}
    inputStyles="p-1 w-1/2 h-8"
    onChange={changeHandler}
    className="mb-1 flex flex-row items-center w-full"
  />

  <Dropdown
    labelName='release_records_physician'
    labelPrompt='Physician authorized to receive records/summary report:'
    labelStyles="w-1/2 text-base pr-2"
    datalist={physicianSearchList}
    defaultValue={subjectLongitudinal["release_records_physician"]}
    inputStyles="p-1 w-1/2 h-8"
    onChange={changeHandler}
    className="mb-1 flex flex-row items-center w-full"
  />
</div>

  );
};

function MiddleSection({subjectLongitudinal, changeHandler} : {
  subjectLongitudinal: SubjectLongitudinal
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
}) {
<<<<<<< HEAD:adrc-next-app/src/app/(pages)/subjects/Longitudinal.tsx
  const ComboTablenames = useMemo(() => [
    COMBOS.subject_referred_status
  ], [])

  const COMBO_ENUM_MAP = useComboData(ComboTablenames)
  console.log(typeof(subjectLongitudinal["subject_status_adrc_xfer"]))
=======
>>>>>>> 5367061deaf2c310f88ef32177ca0b0d218bed06:adrc-next-app/src/app/(pages)/subjects/(longitudinal)/Longitudinal.tsx
  return (
    <div className="min-w-min w-1/3 p-2 pt-5 border border-black rounded-md shadow-md">
      {/* Mini Section */}
      <div className="flex mb-4">
        <div className="w-1/2 pr-2">
          <label>Anniversary:</label>
          <div className=" flex flex-col justify-start items-start space-y-5">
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
          <div className="flex flex-col justify-start items-start space-y-5">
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
          <button className="bg-blue-500 text-white p-1 mt-2">Calculate Next Appointment</button>
        </div>
      </div>

      <div className="border border-black rounded-md shadow-md">
        <div className="p-4 flex flex-row gap-3">
          <Dropdown
            labelName="subject_referred_status_combo"
            labelPrompt="Long Status"
            className="flex-1 grid gap-1"
            defaultValue={subjectLongitudinal.subject_referred_status_combo}
            datalist={COMBO_ENUM_MAP.combo_referred_status}
            onChange={changeHandler}
          />

          <FormField
            inputType="text"
<<<<<<< HEAD:adrc-next-app/src/app/(pages)/subjects/Longitudinal.tsx
            labelName="subject_referred_status_reason"
            labelPrompt="Long Reason"
            className="flex-1 grid gap-1"
            defaultValue={subjectLongitudinal.subject_referred_status_reason}
=======
            labelName="subject_referred_status_combo"
            labelPrompt="NIA STATUS:"
            labelStyles="w-[8rem]"
            inputStyles="w-full"
            className="flex-1 grid"
            defaultValue={subjectLongitudinal["subject_referred_status_combo"]}
>>>>>>> 5367061deaf2c310f88ef32177ca0b0d218bed06:adrc-next-app/src/app/(pages)/subjects/(longitudinal)/Longitudinal.tsx
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />

          <FormField
<<<<<<< HEAD:adrc-next-app/src/app/(pages)/subjects/Longitudinal.tsx
            inputType="date"
            labelName="subject_referred_status_date"
            labelPrompt="Long Date"
            className="flex-1 grid gap-1"
            defaultValue={subjectLongitudinal.subject_referred_status_date}
=======
            inputType="text"
            labelName="subject_referred_status_reason"
            labelPrompt="NIA REASON:"
            labelStyles="w-[8rem]"
            inputStyles="w-full"
            className="flex-1 grid"
            defaultValue={subjectLongitudinal["subject_referred_status_reason"]}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />

          <FormField
            inputType="date"
            labelName="subject_referred_status_date"
            labelPrompt="NIA DATE:"
            labelStyles="w-[8rem]"
            inputStyles="w-full"
            className="flex-1 grid"
            defaultValue={subjectLongitudinal["subject_referred_status_date"]}
>>>>>>> 5367061deaf2c310f88ef32177ca0b0d218bed06:adrc-next-app/src/app/(pages)/subjects/(longitudinal)/Longitudinal.tsx
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>

        <div className="mb-4 p-4 flex flex-row gap-5">
          <FormField
            inputType="checkbox"
            labelName="subject_status_adrc_xfer"
            labelPrompt=""
            checkOptionsMap={CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP({
              transfered_to_diff_adrc: subjectLongitudinal["subject_status_adrc_xfer"]["Bool"],
            })}
            className="grid gap-5 w-max -mt-3"
            onChange={changeHandler}
          />

          <FormField
            inputType="text"
            labelName="subject_status_adrc_xfer_name"
            labelPrompt="CENTER:"
            labelStyles="w-[4rem]"
            inputStyles="w-full max-w-[7rem] border rounded"
            className="flex-1 grid"
            defaultValue={subjectLongitudinal["subject_status_adrc_xfer_name"]}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>

      </div>
      
      <FormField
        inputType="textarea"
        labelName="scheduling_impacted_by_coenrollment_in_other_studies"
        labelPrompt="Scheduling impacted by co-enrollment in other studies:"
        labelStyles="w-[26rem]"
        inputStyles="w-full max-w-[25rem] p-1"
        className="flex-1 grid"
        defaultValue={""}
        onBlur={changeHandler}
        onKeyDown={changeHandler}
      />
    </div>
  );
};


function RightSection({subjectLongitudinal, changeHandler} : {
  subjectLongitudinal: SubjectLongitudinal
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
}) {
  return (
    <div className="min-w-min w-1/3 p-4 border border-black rounded-md shadow-md">
      
      <div className="flex flex-col justify-start items-start space-y-5">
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
          labelName='visit_location'
          labelPrompt='Visit Location:'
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

      <div className="border border-black rounded-md shadow-md">
        <div className="w-1/3 p-4 flex flex-row gap-12">
          <Dropdown
            labelName='ftd_forms'
            labelPrompt='FTD Module Needed:'
            labelStyles="w-[4rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={subjectLongitudinal["ftd_forms"]}
            inputStyles="w-full text-clip overflow-hidden"
            className="flex-1 grid"
            onChange={changeHandler}
          />

          <Dropdown
            labelName='dlb_forms'
            labelPrompt='DLB Module Needed:'
            labelStyles="w-[4rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={subjectLongitudinal["dlb_forms"]}
            inputStyles="w-full text-clip overflow-hidden"
            className="flex-1 grid"
            onChange={changeHandler}
          />

          <Dropdown
            labelName='downs_module_need'
            labelPrompt='DOWN&apos;s Module Needed:'
            labelStyles="w-[4rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-full text-clip overflow-hidden"
            className="flex-1 grid"
            onChange={changeHandler}
          />

        </div>

      </div>

    </div>
  );
};

export function Longitudinal({
  staffList,
  subjectID,
}: {
  staffList: StaffData[],
  subjectID: number,
}) {
  const [subjectLongitudinal, setSubjectLongitudinal, changeHandler] = useChangeHandler<SubjectLongitudinal>(
    DefaultSubjectLongitudinal,
<<<<<<< HEAD:adrc-next-app/src/app/(pages)/subjects/Longitudinal.tsx
    ENDPOINTS.subject_longitudinal,
=======
    ENDPOINTS.subject_longitudinal
>>>>>>> 5367061deaf2c310f88ef32177ca0b0d218bed06:adrc-next-app/src/app/(pages)/subjects/(longitudinal)/Longitudinal.tsx
  )

  useEffect(() => {
    (async () => {
        const longitudinalInfo = await getDataByID(
        subjectID, 
        ENDPOINTS.subject_longitudinal, 
        {
            ...DefaultSubjectLongitudinal,
            id: subjectID
        })

        setSubjectLongitudinal(longitudinalInfo[0])
    })();
  }, [setSubjectLongitudinal, subjectID]);


  const physicianSearchList = useMemo(() => 
  staffList.filter(staff => staff.is_active).map(getRefPhysicianName).sort(),
  [staffList]
  )

  const physicianIdSearchList = useMemo(() => 
  staffList.filter(staff => staff.is_active)
    .map(getRefPhysicianIdName)
    .sort((a, b) => a.name >= b.name ? 1 : -1)
    .reduce((acc: { [key: number]: string }, physician) => {
      acc[physician.id] = physician.name
      return acc
    }, {0: ""}),
  [staffList]
  )

  const visitsTableData = useTableData<VisitsData>(
    subjectID,
    ENDPOINTS.visits,
    DefaultVisitsData
  )

  const comboTableNames = useMemo(() => ([
    COMBOS.yes_no_na,
    COMBOS.yes_no_maybe,
    COMBOS.feedback_letter_send,
    COMBOS.compensation_made,
    COMBOS.coordinator_loc,
    COMBOS.md_loc,
    COMBOS.psych_loc,
  ]), [])

  const ENUM_COMBOS = useComboData(
    comboTableNames,
  )

  const popupParams: { 
    togglePopup?: (show: boolean) => void,
    setLocalData?: (newRow: VisitsData) => void,
    physicianDropdown: {[key: number] : string},
    subjectID: number
    } = {physicianDropdown: physicianIdSearchList, subjectID: subjectID}

  return (
    
    <div className="p-4">
      <h1 className="font-bold mb-4 flex flex-col items-center justify-center">Longitudinal Tab</h1>

      <div className="flex flex-col gap-5 w-3/5">
        {/* Longitud Consent Version and Signed Date */}
        <div className='flex flex-row items-center justify-start gap-10'>
          <Dropdown
            labelName='demographic_consent_version'
            labelPrompt='Longitude Consent Version'
            labelStyles="w-[14rem]"
            datalist={Object.values(ENUM_CONSENT_VERS)}
            defaultValue={subjectLongitudinal["demographic_consent_version"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />
          <div className="flex flex-row justify-start items-center">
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
            <label className="w-full md:w-1/3 lg:w-1/3 text-base mb-2 md:mb-0">Signed Consent:</label>
          </div>
            
          

          {/* Autopsy */}
          <Dropdown
            labelName='demographic_procedure_agree_consent_autopsy_signed'
            labelPrompt='Autopsy:'
            labelStyles="w-[5rem]"
            datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_consent_autopsy_signed"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />

          {/* MRI */}
          <Dropdown
            labelName='demographic_procedure_agree_consent_imaging_signed'
            labelPrompt='MRI:'
            labelStyles="w-[3rem]"
            datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_consent_imaging_signed"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />

          {/* LP */}
          <Dropdown
            labelName='demographic_procedure_agree_lumbar_puncture_signed'
            labelPrompt='LP:'
            labelStyles="w-[2rem]"
            datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
            defaultValue={subjectLongitudinal["demographic_procedure_agree_lumbar_puncture_signed"]}
            inputStyles="w-[9rem] text-clip overflow-hidden"
            onChange={changeHandler}
          />
        </div>
      </div>


      
       
      
      <div className='flex p-1'>
        <LeftSection subjectLongitudinal={subjectLongitudinal} changeHandler={changeHandler} physicianSearchList={physicianSearchList}/>
        <MiddleSection subjectLongitudinal={subjectLongitudinal} changeHandler={changeHandler}/>
        <RightSection subjectLongitudinal={subjectLongitudinal} changeHandler={changeHandler}/>
      </div>
     
      <div className='flex'>
        <DataTable<VisitsData>
          initialData={visitsTableData}
          columns={VisitsColumns({
            ...ENUM_COMBOS,
            physicianSearchList: physicianIdSearchList
          })}
          editable={true}
          component={PopupWindow}
          componentParams={popupParams}
        />
      </div>
    </div>
  );
}
