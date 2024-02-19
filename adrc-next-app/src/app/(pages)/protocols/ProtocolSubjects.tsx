'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { ProtocolSubjectColumns } from "@/app/columns";

export function ProtocolSubjects({
  protocol_id
}: {
  protocol_id: number
}) {
  const [data, setData] = useState<SubjReferredData[]>([]);
  const [originalData, setOriginalData] = useState<SubjReferredData[]>([])
  useEffect(() => {
    getDataByID<SubjReferredData>(
      protocol_id, 
      ENDPOINTS.subject_referred, 
      DefaultSubjReferredData,
      { queryBy: 'protocol' }
    ).then(responseData => {

      // Don't show [Default]
      if (JSON.stringify(responseData) === JSON.stringify([DefaultSubjReferredData])) {
        setData([])
        return
      }

      // otherwise, set responseData
      setData(responseData)
      setOriginalData([...responseData])
    })
  }, [protocol_id])

  return (
    <section>
      <DataTable<SubjReferredData> 
        editable
        data={data} 
        columns={ProtocolSubjectColumns}
        setData={setData} 
        endpoint={ENDPOINTS.subject_referred}
        originalData={originalData}
        setOriginalData={setOriginalData}
      />
    </section>
  );
}
