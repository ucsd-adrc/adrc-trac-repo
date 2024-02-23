'use client'
import DataTable from "@/components/ui/DataTable";
import { ENDPOINTS } from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { ProtocolSubjectColumns } from "@/app/columns";
import { useTableData } from "@/lib/hooks";
import { useCallback, useMemo } from "react";

export function ProtocolSubjects({
  protocol_id
}: {
  protocol_id: number
}) {
  const params = useMemo(() => ({ queryBy: 'protocol' }), [])
  const tableData = useTableData<SubjReferredData>(
    protocol_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params
  )

  return (
    <section>
      <DataTable<SubjReferredData> 
        editable
        initialData={tableData} 
        columns={ProtocolSubjectColumns}
        endpoint={ENDPOINTS.subject_referred}
      />
    </section>
  );
}
