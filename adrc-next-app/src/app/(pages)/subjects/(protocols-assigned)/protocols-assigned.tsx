'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ProtocolAssignedData, STATUSES, columns } from "./columns";
import { ContactsButton } from "../(cognitive)/(recruitments)/recruitments";
import { ENDPOINTS, ENUM_REFERRED_STATUS, MAIN_PAGES, SubjReferredData } from "@/app/constants";

async function getData(subject_id: number): Promise<SubjReferredData[]> {
  // async fetch on subject_referred endpoint
  const subj_ref_res = await fetch(`${ENDPOINTS.subject_referred}/${subject_id}?queryBy=subject`).catch(err => console.log(err))

  // log unsuccessful requests
  if (!subj_ref_res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.subject_referred}: ${subj_ref_res?.status}`)
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const subj_ref_json: Promise<{
    data: SubjReferredData[]
  }> = await subj_ref_res?.json()

  // retrieve data from response
  const subjectRefferredList = (await subj_ref_json)?.data

  // return serversideprop (data)
  return subjectRefferredList
}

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
      const protocolAssignedList = subject_id ? await getData(subject_id) : []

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
