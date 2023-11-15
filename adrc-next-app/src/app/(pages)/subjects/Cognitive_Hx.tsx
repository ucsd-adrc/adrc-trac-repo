
// cognitive_hx.tsx
import React, { useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { CognitiveData, columns } from "./cog-column/columns";

interface Cognitive_HxProps {
  // Add any props you may need
}

type SubjReferredData = {
  ardc_visit_number: number;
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

export function Cognitive_Hx({}: Cognitive_HxProps) {
  const [data, setData] = useState<SubjReferredData[]>([]);
  const [editingRow, setEditingRow] = useState<number | null>(null);

  const handleEditRow = (rowIndex: number) => {
    setEditingRow(rowIndex);
  };

  const handleSaveRow = (editedData: SubjReferredData, rowIndex: number) => {
    // Save the edited data to your backend or perform any other necessary logic
    const newData = [...data];
    newData[rowIndex] = editedData;
    setData(newData);

    // Clear the editing state
    setEditingRow(null);
  };

  const handleCancelEdit = () => {
    // Clear the editing state without saving changes
    setEditingRow(null);
  };

  const handleAddRowClick = () => {
    // Add a new empty row to the data
    setData([
      ...data,
      {
        ardc_visit_number: 0,
        date: "",
        mmse: 0,
        moca: 0,
        drs: 0,
        cdr: 0,
        immed_1: 0,
        delay_1: 0,
        immed_2: 0,
        delay_2: 0,
        subjective_complaint: "",
        clinical_impression: "",
        adrc_diagnosis: "",
        source_protocol: "",
        comment: "",
      },
    ]);
  };

  return (
    <div className="p-20 space-y-5">
      <DataTable<SubjReferredData>
        data={data}
        columns={columns}
        editable={true}
        setData={setData}
      />

      {/* Your existing buttons */}
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <button className="bg-black text-white py-2 px-4 rounded" onClick={handleAddRowClick}>
            Push to Add New Row
          </button>
          {/* Add your other existing buttons here */}
        </div>
      </div>
    </div>
  );
}