import React from 'react';
import { useState, useEffect } from "react";
import { columns } from "./long-col/columns"
import DataTable from "@/components/ui/DataTable";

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
    <div className="w-1/3 p-4">
      <div className="mb-4">
        <label>Subject wants to know Dx:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the first dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>Subject wants to know Psyc:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the second dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>Subject feedback to:</label>
        <input type="text" className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>Subject feedback by e-mail:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the third dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>ADRC records/summary report to physician:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the fourth dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>Physician authorized to receive records/summary report:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the fifth dropdown */}
        </select>
      </div>
    </div>
  );
};

const MiddleSection: React.FC = () => {
  return (
    <div className="w-1/3 p-4">
      {/* Mini Section */}
      <div className="flex mb-4">
        <div className="w-1/2 pr-2">
          <label>Anniversary Date:</label>
          <input type="date" className="border rounded p-1 w-full" />
        </div>

        <div className="w-1/2 pl-2">
          <label>Next Appointment:</label>
          <div className="flex">
            <div className="w-1/2 pr-2">
              <label>Month:</label>
              <input type="text" className="border rounded p-1 w-full" />
            </div>

            <div className="w-1/2 pl-2">
              <label>Year:</label>
              <input type="text" className="border rounded p-1 w-full" />
            </div>
          </div>
          <button className="bg-blue-500 text-white p-1 mt-2">Calculate Next Appointment</button>
        </div>
      </div>

      <div className="mb-4">
        <label>NIA STATUS:</label>
        <input type="text" className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>NIA STATUS REASON:</label>
        <input type="text" className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>NIA STATUS DATE:</label>
        <input type="date" className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>Transferred to a different ADRC:</label>
        <input type="checkbox" />
        <label className="ml-2">CENTER:</label>
        <input type="text" className="border rounded p-1" />
      </div>

      <div className="mb-4">
        <label>Scheduling impacted by other enrollment:</label>
        <textarea className="border rounded p-1 w-full" />
      </div>
    </div>
  );
};

const RightSection: React.FC = () => {
  return (
    <div className="w-1/3 p-4">
      <div className="mb-4">
        <label>ADRC Year:</label>
        <input type="text" className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>Visit Location:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the Visit Location dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>Visit Notes:</label>
        <textarea className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>Study partner ADRC#:</label>
        <input type="text" className="border rounded p-1 w-full" />
      </div>

      <div className="mb-4">
        <label>Dual Language Testing Required:</label>
        <input type="checkbox" />
      </div>

      <div className="mb-4">
        <label>FTD Module Needed:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the FTD Module dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>DLB Module Needed:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the DLB Module dropdown */}
        </select>
      </div>

      <div className="mb-4">
        <label>DOWN&aposs Module Needed:</label>
        <select className="border rounded p-1 w-full">
          {/* Add options for the DOWN's Module dropdown */}
        </select>
      </div>
    </div>
  );
};

export function Longitudinal(props: LongitudinalProps) {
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
        <div className='w-1/3'>

        <div className="mb-4 flex flex-row flex-wrap items-center">
          <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Longitud Consent Version</label>
          <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
              {/* Add options for the autopsy dropdown */}
          </select>
        </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Signed Date:</label>
        <div className="w-full md:w-2/3 lg:w-3/4">
          <input type="text" className="border rounded w-full md:w-2/3 lg:w-3/4 border rounded p-1" />
        </div>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center justify-start">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Signed Consent:</label>
        {/* Add the appropriate input or textarea for the signed consent */}
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">Autopsy:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          {/* Add options for the autopsy dropdown */}
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">MRI:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          {/* Add options for the MRI dropdown */}
        </select>
      </div>

      <div className="mb-4 flex flex-row flex-wrap items-center">
        <label className="w-full md:w-1/3 lg:w-1/4 text-base pr-2 mb-2 md:mb-0">LP:</label>
        <select className="w-full md:w-2/3 lg:w-3/4 border rounded p-1 text-base">
          {/* Add options for the LP dropdown */}
        </select>
      </div>    

        </div>
       
      
      <div className='flex'>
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
