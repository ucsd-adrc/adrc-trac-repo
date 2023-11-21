// Cognitive.tsx

import React, { useState } from "react";
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import {PopupWindow} from "./PopupWindow"; // Assuming PopupWindow is in the same directory
import { columns } from "./cog-column/columns";

export function AddRowButton({ onClick }: { onClick: () => void }) {
  return <button className="bg-black text-white btn btn-padding self-end" onClick={onClick}> Add a new row </button>;
}
interface Cognitive_HxProps {
  // Add any props you may need
}


export function Cognitive() {
  const [showPopup, setShowPopup] = useState(false);
  const [data, setData] = useState<SubjReferredData[]>([]);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  type SubjReferredData = {
    ardc_visit_number: string;
    date: string;
    mmse: number;
    moca: number;
    drs: number;
    cdr: number;
    immed_1: number;
    delay_1: number;
    immed_2: number;
    delay_2: number;
    subjective_complaint: string;
    clinical_impression: string;
    adrc_diagnosis: string;
    source_protocol: string;
    comment: string;
  };
  
  const updateData = (
    dataArray: { labelName: string; date: string; value: any }[],
    dateArray: string,
    source: string,
    comment: string
  ) => {
    setData((prevData) => {
      const updatedData = [...prevData];
  
      dataArray.forEach(({ labelName, date, value }) => {
        const index = updatedData.findIndex((item) => item.date === date);
        
       console.log(index)

        if (index !== -1) {
          (updatedData[index] as any)[labelName] = value;
          updatedData[index].date = dateArray;
          updatedData[index].source_protocol = source;
          updatedData[index].comment = comment;
        } else {
          const newRow: SubjReferredData = {
            ardc_visit_number: "",
            date,
            mmse: labelName === 'mmse' ? value : "",
            moca: labelName === 'moca' ? value : "",
            drs: labelName === 'drs' ? value : "",
            cdr: labelName === 'cdr' ? value : "",
            immed_1: labelName === 'immed_1' ? value : "",
            delay_1: labelName === 'delay_1' ? value : "",
            immed_2: labelName === 'immed_2' ? value : "",
            delay_2: labelName === 'delay_2' ? value : "",
            subjective_complaint: labelName === 'subjective_complaint' ? value : "",
            clinical_impression: labelName === 'clinical_impression' ? value : "",
            adrc_diagnosis: labelName === 'adrc_diagnosis' ? value : "",
            source_protocol: source,
            comment: comment,
          };
          updatedData.push(newRow);
        }
      });   
      console.log(updatedData);
      return updatedData;
    });
  };

  return (
    <div className="p-20 space-y-5">
      <div className="flex justify-center"><h1>Cognitive Scores Summary</h1></div>
      <DataTable<SubjReferredData>
        data={data}
        columns={columns}
        editable={true}
        setData={setData}
      />
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <button className="bg-black text-white btn btn-padding self-end ">
            Push to hide non-ADRC
          </button>
          <AddRowButton onClick={togglePopup} />
          {showPopup && <PopupWindow togglePopup={togglePopup} updateData={updateData} />}
        </div>
      </div>
    </div>
  );
}
