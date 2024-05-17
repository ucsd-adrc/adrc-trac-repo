"use client";
import DataTable from "@/components/ui/DataTable";
import { useMemo, useEffect, useState } from "react";
import { ProtocolAssignedColumns } from "@/app/columns";
import { ContactsButton } from "../(recruitments)/recruitments";
import { COMBOS, ENDPOINTS } from "@/app/constants";
import {
  DefaultSubjReferredData,
  SubjReferredData,
  SubjectData,
  ProtocolData,
  DefaultProtoAssignedData,
  ProtoAssignedData,
} from "@/lib/types";
import { useTableData, useComboData } from "@/lib/hooks";

export function ADRCButton() {
  return <button className="btn btn-padding self-end">ADRC #</button>;
}

export function ProtocolsAssigned({
  subject_id,
  currSubject,
  protocolList,
}: {
  subject_id: number;
  currSubject: SubjectData;
  protocolList: ProtocolData[];
}) {
  const params = useMemo(() => ({ queryBy: "subject" }), []);

  const tableData = useTableData<ProtoAssignedData>(
    subject_id,
    ENDPOINTS.subject_referred,
    DefaultProtoAssignedData,
    params,
  );

  const protocolTitleSearchList = useMemo(
    () =>
      protocolList.reduce(
        (acc: { [key: number]: string }, protocol) => {
          acc[protocol.id] = protocol.title;
          return acc;
        },
        { 0: "" },
      ),
    [protocolList],
  );

  const comboTableNames = useMemo(() => [COMBOS.referral_src, COMBOS.subject_referred_status], []);

  const ENUM_COMBOS = useComboData(comboTableNames);

  const [ProtocolAssignedData, setProtocolAssignedData] = useState<ProtoAssignedData>();

  useEffect(() => {
    setProtocolAssignedData({
      ...DefaultProtoAssignedData,
      first_name: currSubject.first_name,
      last_name: currSubject.last_name,
    });
  }, [setProtocolAssignedData, subject_id]);

  return (
    <div className="m-5 space-y-5">
      <section id="protoAssignHeader" className="flex justify-end gap-2">
        <ContactsButton subjectID={subject_id} />
        <ADRCButton />
      </section>
      <section id="protoAssignTable">
        <DataTable<ProtoAssignedData>
          editable
          columns={ProtocolAssignedColumns({ protocolTitleSearchList, ...ENUM_COMBOS })}
          initialData={tableData}
          defaultData={ProtocolAssignedData}
          endpoint={ENDPOINTS.subject_referred}
          subjectID={subject_id}
        />
      </section>
    </div>
  );
}
