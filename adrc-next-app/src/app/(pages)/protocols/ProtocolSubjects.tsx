'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ProtocolSubjectData, columns } from "./columns";
import { ENDPOINTS } from "@/app/constants";

type SubjReferredData = {
  id: number,
  create_date: string,
  create_by: string,
  subject_id: number,
  protocol_id: number,
  protocol_key: string,
  subject_referred_status_id: number,
  subject_referred_status_date: string,
  subject_referred_status_reason: string,
  subject_referred_status_comment: string,
  first_name: string,
  last_name: string,
  regtry_id: number,
  initial_contact_date: string,
  recruitment_referral_source_id: number,
  recruitment_referring_physician_name: string,
  demographic_hispanic: string,
  demographic_primary_language: string,
  last_dx: string,
  contact_dx: string,
}

async function getData(subject_id: number): Promise<SubjReferredData[]> {
  // async fetch on subject_referred endpoint
  const subj_ref_res = await fetch(`${ENDPOINTS.subject_referred}/${subject_id}?queryBy=protocol`).catch(err => console.log(err))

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

export function ProtocolSubjects({
  protocol_id
}: {
  protocol_id: number
}) {
  const [data, setData] = useState<ProtocolSubjectData[]>([]);
  useEffect(() => {
    (async () => {
      const subjReferredList = protocol_id ? await getData(protocol_id) : []

      // convert from JSON results --> table data
      const table_data: ProtocolSubjectData[] = subjReferredList.map(subjectReferredEntry => ({
        ...subjectReferredEntry,
        protocol_subject_id: subjectReferredEntry.id,
        link: `./subjects/${subjectReferredEntry.subject_id}`,
        del: ''
      }))

      setData(table_data)
    })()
  }, [protocol_id])

  return (
    <section>
      <DataTable<ProtocolSubjectData> data={data} columns={columns} editable setData={setData} />
    </section>
  );
}
