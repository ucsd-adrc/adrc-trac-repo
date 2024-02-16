import React from 'react';
import { useState, useEffect } from "react";
import { columns } from "./long-col/columns"
import DataTable from "@/components/ui/DataTable";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { 
  ENUM_CONSENT_VERS, ENUM_COMBO_YES_NO_MAYBE
} from "@/app/constants";
import { SubjectLongitudinal, DefaultSubjectLongitudinal } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useChangeHandler } from "@/lib/hooks";
import { ENDPOINTS } from "@/app/constants";

interface LongitudinalProps {
}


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
<div className="w-1/3 p-2 flex flex-row flex-wrap border border-black rounded-md shadow-md">
  <div className="mb-1 flex flex-row items-center w-full">
    <Dropdown
      labelName={"wants_diagnosis"}
      labelPrompt={"Subject wants to know Dx:"}
      defaultValue={""}
      datalist={ENUM_COMBO_YES_NO_MAYBE}
      //onChange={changeHandler}
      inputStyles="border rounded p-1 w-1/2 h-8"
      labelStyles="w-1/2 text-base pr-2"
      className="mb-1 flex flex-row items-center w-full"
    />
  </div>

  <div className="mb-1 flex flex-row items-center w-full">
    <Dropdown
      labelName={"wants_neuropsych"}
      labelPrompt={"Subject wants to know Psyc:"}
      defaultValue={""}
      datalist={ENUM_COMBO_YES_NO_MAYBE}
      //onChange={changeHandler}
      inputStyles="border rounded p-1 w-1/2 h-8"
      labelStyles="w-1/2 text-base pr-2"
      className="mb-1 flex flex-row items-center w-full"
    />
  </div>

  <div className="mb-1 flex flex-row items-center w-full">
    <label className="w-1/2 text-base pr-2">Subject feedback to:</label>
    <input type="text" className="border rounded p-1 w-1/2" />
  </div>

  <div className="mb-1 flex flex-row items-center w-full">
    <Dropdown
      labelName={"feedback_by_email"}
      labelPrompt={"Subject feedback by e-mail:"}
      defaultValue={""}
      datalist={ENUM_COMBO_YES_NO_MAYBE}
      //onChange={changeHandler}
      inputStyles="border rounded p-1 w-1/2 h-8"
      labelStyles="w-1/2 text-base pr-2"
      className="mb-1 flex flex-row items-center w-full"
    />
  </div>

  <div className="mb-1 flex flex-row items-center w-full">
    <Dropdown
      labelName={"release_records_signed"}
      labelPrompt={"ADRC records/summary report to physician:"}
      defaultValue={""}
      datalist={ENUM_COMBO_YES_NO_MAYBE}
      //onChange={changeHandler}
      inputStyles="border rounded p-1 w-1/2 h-8"
      labelStyles="w-1/2 text-base pr-2"
      className="mb-1 flex flex-row items-center w-full"
    />
  </div>

  <div className="mb-1 flex flex-row items-center w-full">
    <label className="w-1/2 text-base pr-2">Physician authorized to receive records/summary report:</label>
    <select className="border rounded p-1 w-1/2">
      <option value="n/a"></option>
      <option value="yes">Yes</option>
      <option value="no">No</option>
    </select>
  </div>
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
          <div className="flex">
          <div className="w-1/4 pr-16">
              <div className="pt-2">Month:</div>
              <div className="pt-2">Day:</div>
              <div className="pt-2">Year:</div>
            </div>

            <div className="w-1/3 pl-0">
              <input type="text" className="border rounded p-1 w-full" />
              <input type="text" className="border rounded p-1 w-full" />
              <input type="text" className="border rounded p-1 w-full" />
            </div>
        </div>
        </div>

        <div className="w-1/2 pl-2">
          <label>Next Appointment:</label>
          <div className="flex">
            <div className="w-1/4 pr-16">
              <div className="pt-2">Month:</div>
              <div className="pt-2">Year:</div>
            </div>

            <div className="w-1/3 pl-0">
              <input type="text" className="border rounded p-1 w-full" />
              <input type="text" className="border rounded p-1 w-full" />
            </div>
          </div>
          <button className="bg-blue-500 text-white p-1 mt-2">Calculate Next Appointment</button>
        </div>
      </div>
      <div className="border border-black rounded-md shadow-md">
        <div className="w-1/3 p-4 flex flex-row">
          <div className="flex flex-col mr-8">
            <label className="text-sm mb-5">NIA STATUS:</label>
            <input type="text" className="border rounded p-1 text-sm mb-2 w-24" />
          </div>

          <div className="flex flex-col mr-8">
            <label className="text-sm">NIA STATUS REASON:</label>
            <input type="text" className="border rounded p-1 text-sm mb-2 w-24" />
          </div>

          <div className="flex flex-col">
            <label className="text-sm">NIA STATUS DATE:</label>
            <input type="text" className="border rounded p-1 text-sm mb-2 w-24" />
          </div>
        </div>

        <div className="mb-4">
          <label className="text-sm">Transferred to a different ADRC:</label>
          <input type="checkbox" />
          <label className="ml-2">CENTER:</label>
          <input type="text" className="border rounded p-1 w-28" />
        </div>

      </div>
      
      <div className="mb-4 ">
        <label className='text-center'>Scheduling impacted by co-enrollment in other studies:</label>
        <textarea className="border rounded p-1 w-full" />
      </div>
    </div>
  );
};


const RightSection: React.FC = () => {
  return (
    <div className="w-1/3 p-4 border border-black rounded-md shadow-md">
      
      <div className="mb-4">
        <div className="flex flex-row items-center mb-2">
          <label className="text-base mr-8">ADRC Year:</label>
          <input type="text" className="border rounded p-1 w-1/4" />
        </div>

        <div className="flex flex-row items-center mb-2">
          <label className="text-base mr-4">Visit Location:</label>
          <select className="border rounded p-1 w-1/3">
            {/* Add options for the Visit Location dropdown */}
          </select>
        </div>

        <div className="flex flex-row items-center mb-2">
          <label className="text-base mr-16">Visit Notes:</label>
          <textarea className="border rounded p-1 w-full" />
        </div>

        <div className="flex flex-row items-center">
          <label className="text-base mr-2">Study partner ADRC#:</label>
          <input type="text" className="border rounded p-1 w-1/2" />
        </div>
      </div>

      <div className="mb-4">
        <label>Dual Language Testing Required:</label>
        <input type="checkbox" />
      </div>

      <div className="border border-black rounded-md shadow-md">
        <div className="w-1/3 p-4 flex flex-row">
          <div className="flex flex-col mr-8">
            <label className="text-sm mb-5">FTD Module Needed:</label>
            <select className="border rounded p-1 text-sm mb-2 w-24">
              <option value="n/a"></option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div className="flex flex-col mr-8">
            <label className="text-sm mb-5">DLB Module Needed:</label>
            <select className="border rounded p-1 text-sm mb-2 w-24">
              <option value="n/a"></option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="text-sm">DOWN&apos;s Module Needed:</label>
            <select className="border rounded p-1 text-sm mb-2 w-24">
              <option value="n/a"></option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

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

      <div className="flex flex-col mb-4 text-xs w-3/5">
        {/* Longitud Consent Version and Signed Date */}
        <div className="flex flex-row flex-wrap mb-4">
          {/* Longitud Consent Version */}
          <div className="flex flex-row flex-wrap items-center w-full md:w-1/2 lg:w-1/2 pr-2">
            <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Longitud Consent Version</label>
            <select className="w-full md:w-2/4 lg:w-3/5 border rounded p-1 text-base">
              {/* Add options for the dropdown */}
            </select>
          </div>

          {/* Signed Date */}
          <div className="flex flex-row flex-wrap items-center w-full md:w-1/2 lg:w-1/2">
            <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Signed Date:</label>
            <div className="w-full md:w-2/3 lg:w-2/5">
              <input type="text" className="border rounded w-full p-1 text-base" />
            </div>
          </div>
        </div>

        {/* Signed Consent, Autopsy, MRI, LP */}
        <div className="flex flex-row flex-wrap">
          {/* Signed Consent */}
          <div className="w-full md:w-1/6">
            <label className="w-full md:w-1/3 lg:w-1/3 text-base mb-2 md:mb-0">Signed Consent:</label>
          </div>
            
          

          {/* Autopsy */}
          <div className="flex flex-row flex-wrap items-center w-full md:w-1/2 lg:w-1/4 pr-4">
            <label className="w-full md:w-1/3 lg:w-1/2 text-base pr-2 mb-2 md:mb-0">Autopsy:</label>
            <select className="w-full md:w-2/3 lg:w-1/2 border rounded p-1 text-base">
              <option value="n/a"></option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          {/* MRI */}
          <div className="flex flex-row flex-wrap items-center w-full md:w-1/2 lg:w-1/4 pr-4">
            <label className="w-full md:w-1/3 lg:w-1/2 text-base pr-2 mb-2 md:mb-0">MRI:</label>
            <select className="w-full md:w-2/3 lg:w-1/2 border rounded p-1 text-base">
              <option value="n/a"></option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          {/* LP */}
          <div className="flex flex-row flex-wrap items-center w-full md:w-1/3 lg:w-1/5">
            <label className="w-full md:w-1/3 lg:w-1/2 text-base pr-2 mb-2 md:mb-0">LP:</label>
            <select className="w-full md:w-2/3 lg:w-1/2 border rounded p-1 text-base">
              <option value="n/a"></option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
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
