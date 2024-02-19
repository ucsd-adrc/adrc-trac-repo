'use client'
import DataTable from "@/components/ui/DataTable";
import { ENDPOINTS } from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { ProtocolSubjectColumns } from "@/app/columns";
import { useColumnData } from "@/lib/hooks";
import { useMemo } from "react";

export function ProtocolSubjects({
  protocol_id
}: {
  protocol_id: number
}) {
  const params = useMemo(() => ({ queryBy: 'protocol' }), [])
  const [data, setData, originalData, setOriginalData] = useColumnData<SubjReferredData>(
    protocol_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params
  )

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
