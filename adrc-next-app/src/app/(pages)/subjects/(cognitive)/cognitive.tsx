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
export function Cognitive() {
  const [showPopup, setShowPopup] = useState(false);
  const [data, setData] = useState<SubjReferredData[]>([]);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const updateData = (newData: SubjReferredData) => {
    setData((prevData) => [...prevData, newData]);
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
