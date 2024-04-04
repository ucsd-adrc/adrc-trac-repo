'use client'
import DataTable from "@/components/ui/DataTable";
import { useMemo, useEffect, useState } from "react";
import { ProtocolAssignedColumns } from '@/app/columns';
import { ContactsButton } from "../(recruitments)/recruitments";
import { COMBOS, ENDPOINTS } from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData, SubjectData } from "@/lib/types";
import { useTableData, useComboData } from "@/lib/hooks";

export function ADRCButton() {
  return <button className="btn btn-padding self-end">ADRC #</button>;
}

export function ProtocolsAssigned({
  subject_id,
  currSubject
} : {
  subject_id: number
  currSubject: SubjectData
}) {

  const params = useMemo(() => ({ queryBy: 'subject' }), [])

  const tableData = useTableData<SubjReferredData>(
    subject_id,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params
  )

  const comboTableNames = useMemo(() => ([
    COMBOS.referral_src,
    COMBOS.subject_referred_status,
  ]), []);

  const ENUM_COMBOS = useComboData(
    comboTableNames
  )

  const [SubjReferredData, setSubjReferredData] = useState<any>()

  useEffect(() => {
    const {protocol_id:_, adrcid:__, title:___, ...DefaultSubjReferredDataNoProt} = DefaultSubjReferredData
    setSubjReferredData({...DefaultSubjReferredDataNoProt, first_name: currSubject.first_name, last_name: currSubject.last_name})
  }, [setSubjReferredData, subject_id]);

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
          initialData={tableData}
          defaultData={SubjReferredData}
          endpoint={ENDPOINTS.subject_referred}
          subjectID={subject_id}
        />
      </section>
    </div>
  );
}
