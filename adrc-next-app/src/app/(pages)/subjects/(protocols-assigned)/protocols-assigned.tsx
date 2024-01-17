'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ProtocolAssignedData, columns } from "./columns";
import { ContactsButton } from "../(recruitments)/recruitments";
import { ENDPOINTS, ENUM_REFERRED_STATUS, MAIN_PAGES} from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";

export function ADRCButton() {
  return <button className="btn btn-padding self-end">ADRC #</button>;
}

export function ProtocolsAssigned({
  subject_id
} : {
  subject_id: number
}) {
  const [data, setData] = useState<ProtocolAssignedData[]>([]);
  useEffect(() => {
    (async () => {
      const protocolAssignedList = await getDataByID<SubjReferredData>(
        subject_id,
        ENDPOINTS.subject_referred,
        DefaultSubjReferredData,
        { queryBy: 'subject'}
      )

      if (JSON.stringify(protocolAssignedList) === JSON.stringify([DefaultSubjReferredData])) {
        setData([])
        return
      }

      // convert from JSON results --> table data
      const table_data: ProtocolAssignedData[] = protocolAssignedList.map(protocolAssignedEntry => ({
        ...protocolAssignedEntry,
        subject_referred_status: Object.values(ENUM_REFERRED_STATUS)[protocolAssignedEntry.subject_referred_status_id],
        link: `${MAIN_PAGES.Protocols}?id=${protocolAssignedEntry.protocol_id}`,
        del: ''
      }))

      setData(table_data)
    })()
  }, [subject_id])

  return (
    <div className="m-5 space-y-5">
      <section id="protoAssignHeader" className="flex gap-2 justify-end">
        <ContactsButton />
        <ADRCButton />
      </section>
      <section id="protoAssignTable">
        <DataTable<ProtocolAssignedData> columns={columns} data={data} setData={setData} editable />
      </section>
    </div>
  );
}
