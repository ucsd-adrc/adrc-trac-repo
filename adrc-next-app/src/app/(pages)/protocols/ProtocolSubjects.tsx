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
  const [localData, setLocalData, serverData, setServerData] = useColumnData<SubjReferredData>(
    protocol_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params
  )

  return (
    <section>
      <DataTable<SubjReferredData> 
        editable
        initialData={localData} 
        columns={ProtocolSubjectColumns}
        endpoint={ENDPOINTS.subject_referred}
      />
    </section>
  );
}
