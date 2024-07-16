"use client";
import DataTable from "@/components/ui/DataTable";
import { ENDPOINTS, COMBOS } from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { ProtocolSubjectColumns } from "@/app/columns";
import { useTableData, useComboData } from "@/lib/hooks";
import { useMemo } from "react";

export function ProtocolSubjects({ protocol_id }: { protocol_id: number }) {
  const params = useMemo(() => ({ queryBy: "protocol" }), []);
  const tableData = useTableData<SubjReferredData>(
    protocol_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params,
  );

  const comboTableNames = useMemo(() => [COMBOS.referral_src, COMBOS.subject_referred_status], []);

  const ENUM_COMBOS = useComboData(comboTableNames);

  return (
    <section>
      <DataTable<SubjReferredData>
        editable
        initialData={tableData}
        columns={ProtocolSubjectColumns(ENUM_COMBOS)}
        endpoint={ENDPOINTS.subject_referred}
        customAddHoverText="add subject"
      />
    </section>
  );
}
