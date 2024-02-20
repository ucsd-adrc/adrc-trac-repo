'use client'
import DataTable from "@/components/ui/DataTable";
import { useMemo } from "react";
import { ProtocolAssignedColumns } from '@/app/columns';
import { ContactsButton } from "../(recruitments)/recruitments";
import { COMBOS, ENDPOINTS } from "@/app/constants";
import { DefaultComboData, DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { useColumnData, useComboData } from "@/lib/hooks";

export function ADRCButton() {
  return <button className="btn btn-padding self-end">ADRC #</button>;
}

export function ProtocolsAssigned({
  subject_id
} : {
  subject_id: number
}) {

  const params = useMemo(() => ({ queryBy: 'subject' }), [])

  const [data, setData, originalData, setOriginalData] = useColumnData<SubjReferredData>(
    subject_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params
  )

  const emptyComboState = useMemo(() => ({
    [COMBOS.referral_src]: [DefaultComboData], 
    [COMBOS.subject_referred_status]: [DefaultComboData],
  }), []);

  const ENUM_COMBOS = useComboData<keyof typeof emptyComboState>(
    emptyComboState
  )

  return (
    <div className="m-5 space-y-5">
      <section id="protoAssignHeader" className="flex gap-2 justify-end">
        <ContactsButton />
        <ADRCButton />
      </section>
      <section id="protoAssignTable">
        <DataTable<SubjReferredData>
          editable
          columns={ProtocolAssignedColumns(ENUM_COMBOS)}
          localData={data}
          setLocalData={setData}
          endpoint={ENDPOINTS.subject_referred}
          serverData={originalData}
          setServerData={setOriginalData}
        />
      </section>
    </div>
  );
}
