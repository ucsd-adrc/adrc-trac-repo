"use client";
import React from "react";
import DataTable from "@/components/ui/DataTable";
import { PopupWindow } from "./PopupWindow"; // Assuming PopupWindow is in the same directory
import { CognitiveColumns } from "@/app/columns";
import { ENDPOINTS } from "@/app/constants";
import { DefaultCognitiveData, CognitiveData } from "@/lib/types";
import { useTableData } from "@/lib/hooks";

export function Cognitive({ subject_id }: { subject_id: number }) {
  const data = useTableData<CognitiveData>(subject_id, ENDPOINTS.score_bbl, DefaultCognitiveData);

  return (
    <div className="space-y-5 p-20">
      <div className="flex justify-center">
        <h1>Cognitive Scores Summary</h1>
      </div>
      <div className="flex flex-col md:flex-row ">
        <DataTable<CognitiveData>
          initialData={data}
          columns={CognitiveColumns({})}
          endpoint={ENDPOINTS.score_bbl}
          editable={true}
          defaultData={DefaultCognitiveData}
          subjectID={subject_id}
          component={PopupWindow}
          usePopup={true}
        />
      </div>
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <button className="btn btn-padding self-end bg-black text-white ">Push to hide non-ADRC</button>
        </div>
      </div>
    </div>
  );
}
