import React from 'react';
import { useState, useEffect } from "react";
import { columns } from "./long-col/columns"
import DataTable from "@/components/ui/DataTable";
import Dropdown from '@/components/ui/dropdown';
import FormField from '@/components/ui/formfield';
import { ENUM_YES_NO, CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP, CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP } from '@/app/constants';
import { 
  ENUM_CONSENT_VERS, ENUM_COMBO_YES_NO_MAYBE
} from "@/app/constants";
import { SubjectLongitudinal, DefaultSubjectLongitudinal } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler } from "@/lib/hooks";
import { ENDPOINTS } from "@/app/constants";


type VisitData = {
  adrcYear: string,
  udsYear: string,
  nurseExamDate: string,
  nurse: string,
  neuroDate: string,
  mdName: string,
  psychometryDate: string,
  psychometrist: string,
  biometricsDate: string,
  biometrist: string,
  ncradCollected: string,
  mcradSent: string,
  localLabSent: string,
  note: string,
  diagnosisCallMade: string,
  diagnosisCallNote: string,
  diagnosisLetterSent: string,
  feedbackLetterSent: string,
  appointmentLetterSent: string,
  transportationProvided: string,
  voucherOffered: string,
  voucherNote: string,
};


const LeftSection: React.FC = () => {
  return (
<div className="w-1/3 p-2 py-5 flex flex-row flex-wrap border border-black rounded-md shadow-md space-y-5">

  <Dropdown
    labelName='subject_want_to_know_dx'
    labelPrompt='Subject wants to know Dx:'
    labelStyles="w-[14rem]"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={""}
    inputStyles="w-[10rem] text-clip overflow-hidden"
  />

  <Dropdown
    labelName='subject_want_to_know_psyc'
    labelPrompt='Subject wants to know Psyc:'
    labelStyles="w-[14rem]"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={""}
    inputStyles="w-[10rem] text-clip overflow-hidden"
  />

  <FormField
    inputType="text"
    labelName="subject_feedback_to"
    labelPrompt="Subject feedback to:"
    labelStyles="w-[14rem]"
    defaultValue={""}
    inputStyles="w-full"
  />

  <Dropdown
    labelName='subject_feedback_by_email'
    labelPrompt='Subject feedback by e-mail:'
    labelStyles="w-[14rem]"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={""}
    inputStyles="w-[10rem] text-clip overflow-hidden"
  />

  <Dropdown
    labelName='adrc_records_to_physician'
    labelPrompt='ADRC records/summary report to physician:'
    labelStyles="w-[14rem]"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={""}
    inputStyles="w-[10rem] text-clip overflow-hidden"
  />

  <Dropdown
    labelName='physician_authorized_to_receive_report'
    labelPrompt='Physician authorized to receive records/summary report:'
    labelStyles="w-[14rem]"
    datalist={Object.values(ENUM_COMBO_YES_NO_MAYBE)}
    defaultValue={""}
    inputStyles="w-[10rem] text-clip overflow-hidden"
  />
</div>

  );
};

const MiddleSection: React.FC = () => {
  return (
    <div className="w-1/3 p-2 pt-5 border border-black rounded-md shadow-md">
      {/* Mini Section */}
      <div className="flex mb-4">
        <div className="w-1/2 pr-2">
          <label>Anniversary:</label>
          <div className=" flex flex-col justify-start items-start space-y-5">
            <FormField
              inputType="text"
              labelName="month"
              labelPrompt="Month:"
              labelStyles="w-[3rem]"
              inputStyles="w-full"
              defaultValue={""}
            />
            <FormField
              inputType="text"
              labelName="day"
              labelPrompt="Day:"
              labelStyles="w-[3rem]"
              inputStyles="w-full"
              defaultValue={""}
            />
            <FormField
              inputType="text"
              labelName="year"
              labelPrompt="Year:"
              labelStyles="w-[3rem]"
              inputStyles="w-full"
              defaultValue={""}
            />
          </div>
        </div>

        <div className="w-1/2 pl-2">
          <label>Next Appointment:</label>
          <div className="flex flex-col justify-start items-start space-y-5">
            <FormField
              inputType="text"
              labelName="month"
              labelPrompt="Month:"
              labelStyles="w-[3rem]"
              inputStyles="w-full"
              defaultValue={""}
            />
            <FormField
              inputType="text"
              labelName="year"
              labelPrompt="Year:"
              labelStyles="w-[3rem]"
              inputStyles="w-full"
            />
          </div>
          <button className="bg-blue-500 text-white p-1 mt-2">Calculate Next Appointment</button>
        </div>
      </div>

      <div className="border border-black rounded-md shadow-md">
        <div className="w-1/3 p-4 flex flex-row gap-10">
          <FormField
            inputType="text"
            labelName="nia_status"
            labelPrompt="NIA STATUS:"
            labelStyles="w-[4rem]"
            inputStyles="w-full"
            className="flex-1 grid"
            defaultValue={""}
          />

          <FormField
            inputType="text"
            labelName="nia_reason"
            labelPrompt="NIA REASON:"
            labelStyles="w-[4rem]"
            inputStyles="w-full"
            className="flex-1 grid"
            defaultValue={""}
          />

          <FormField
            inputType="text"
            labelName="nia_date"
            labelPrompt="NIA DATE:"
            labelStyles="w-[4rem]"
            inputStyles="w-full"
            className="flex-1 grid"
            defaultValue={""}
          />
        </div>

        <div className="mb-4 p-4 flex flex-row gap-5">
          <FormField
            inputType="checkbox"
            labelName="status_of_registry_protocol"
            labelPrompt=""
            checkOptionsMap={CHECK_OPTIONS_TRANSFERED_TO_DIFF_ADRC_MAP({
              transfered_to_diff_adrc: false,
            })}
            className="grid gap-5 w-max -mt-3"
          />

          <FormField
            inputType="text"
            labelName="center"
            labelPrompt="CENTER:"
            labelStyles="w-[4rem]"
            inputStyles="w-full max-w-[7rem]"
            className="flex-1 grid"
            defaultValue={""}
          />
        </div>

      </div>
      
      <FormField
        inputType="textarea"
        labelName="scheduling_impacted_by_coenrollment_in_other_studies"
        labelPrompt="Scheduling impacted by co-enrollment in other studies:"
        labelStyles="w-[26rem]"
        inputStyles="w-full max-w-[25rem]"
        className="flex-1 grid"
        defaultValue={""}

      />
    </div>
  );
};


const RightSection: React.FC = () => {
  return (
    <div className="w-1/3 p-4 border border-black rounded-md shadow-md">
      
      <div className="flex flex-col justify-start items-start space-y-5">
        <FormField
          inputType="text"
          labelName="adrc_year"
          labelPrompt="ADRC Year:"
          labelStyles="w-[7rem]"
          inputStyles="w-full"
          defaultValue={""}
        />

      <Dropdown
          labelName='visit_location'
          labelPrompt='Visit Location:'
          labelStyles="w-[7rem]"
          defaultValue={""}
          inputStyles="w-full text-clip overflow-hidden"
        />

        <FormField
          inputType="textarea"
          labelName="visit_notes"
          labelPrompt="Visit Notes:"
          labelStyles="w-[7rem]"
          inputStyles="w-full"
          defaultValue={""}
        />

        <FormField
          inputType="text"
          labelName="study_partner_adrc"
          labelPrompt="Study partner ADRC#:"
          labelStyles="w-[7rem]"
          inputStyles="w-full"
          defaultValue={""}
        />

        <FormField
          inputType="checkbox"
          labelName="dual_lang_testing_required"
          labelPrompt=""
          checkOptionsMap={CHECK_OPTIONS_DUAL_LANG_TESTING_REQUIRED_MAP({
            dual_lang_testing_required: false,
          })}
        />

      </div>

      <div className="border border-black rounded-md shadow-md">
        <div className="w-1/3 p-4 flex flex-row gap-12">
          <Dropdown
            labelName='ftd_module_need'
            labelPrompt='FTD Module Needed:'
            labelStyles="w-[4rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-full text-clip overflow-hidden"
            className="flex-1 grid"
          />

          <Dropdown
            labelName='dlb_module_need'
            labelPrompt='DLB Module Needed:'
            labelStyles="w-[4rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-full text-clip overflow-hidden"
            className="flex-1 grid"
          />

          <Dropdown
            labelName='down_module_need'
            labelPrompt='DOWN&apos;s Module Needed:'
            labelStyles="w-[4rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-full text-clip overflow-hidden"
            className="flex-1 grid"
          />

        </div>

      </div>

    </div>
  );
};

export function Longitudinal({
  subjectID,
}: {
  subjectID: number,
}) {
  const [subjectLongitudinal, setSubjectLongitudinal, changeHandler] = useChangeHandler<SubjectLongitudinal>(
    DefaultSubjectLongitudinal,
    ENDPOINTS.subject_longitudinal,
    () => {}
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
  const [data, setData] = useState<VisitData[]>([]);

  const newRow: VisitData = {
    adrcYear: '',
    udsYear: '',
    nurseExamDate: '',
    nurse: "",
    neuroDate: '',
    mdName: '',
    psychometryDate: '',
    psychometrist: '',
    biometricsDate: '',
    biometrist: '',
    ncradCollected: '',
    mcradSent: '',
    localLabSent: '',
    note: '',
    diagnosisCallMade: '',
    diagnosisCallNote: '',
    diagnosisLetterSent: '',
    feedbackLetterSent: '',
    appointmentLetterSent: '',
    transportationProvided: '',
    voucherOffered: '',
    voucherNote: '',
  };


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
            defaultValue={""}
            inputStyles="w-[9rem] text-clip overflow-hidden"
          />
          <div className="flex flex-row justify-start items-center">
            <FormField
              inputType="date"
              labelName="demographic_consent_version_date"
              labelPrompt="Signed Date:"
              labelStyles="w-max"
              defaultValue={""}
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
            labelName='autospy'
            labelPrompt='Autopsy:'
            labelStyles="w-[5rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-[9rem] text-clip overflow-hidden"
          />

          {/* MRI */}
          <Dropdown
            labelName='mri'
            labelPrompt='MRI:'
            labelStyles="w-[3rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-[9rem] text-clip overflow-hidden"
          />

          {/* LP */}
          <Dropdown
            labelName='lp'
            labelPrompt='LP:'
            labelStyles="w-[2rem]"
            datalist={Object.values(ENUM_YES_NO)}
            defaultValue={""}
            inputStyles="w-[9rem] text-clip overflow-hidden"
          />
        </div>
      </div>


      
       
      
      <div className='flex p-1'>
        <LeftSection />
        <MiddleSection />
        <RightSection />
      </div>
     
      <div className='flex'>
        <DataTable<VisitData>
          data={data}
          columns={columns}
          editable={true}
          setData={setData}
        />
      </div>


    </div>
  );
}
