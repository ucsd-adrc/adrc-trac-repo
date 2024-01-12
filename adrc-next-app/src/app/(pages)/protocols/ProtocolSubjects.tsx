'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ProtocolSubjectData, columns } from "./columns";
import { ENDPOINTS, ENUM_REFERRAL_SRC, ENUM_REFERRED_STATUS, MAIN_PAGES} from "@/app/constants";
import { DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";

export function ProtocolSubjects({
  protocol_id
}: {
  protocol_id: number
}) {
  const [data, setData] = useState<ProtocolSubjectData[]>([]);
  useEffect(() => {
    (async () => {
      const subjReferredList = await getDataByID<SubjReferredData>(
        protocol_id, 
        ENDPOINTS.subject_referred, 
        DefaultSubjReferredData,
        { queryBy: 'protocol' }
      )

      if (JSON.stringify(subjReferredList) === JSON.stringify([DefaultSubjReferredData])) {
        setData([])
        return
      }

      // convert from JSON results --> table data
      const table_data: ProtocolSubjectData[] = subjReferredList.map(subjectReferredEntry => ({
        ...subjectReferredEntry,
        recruitment_referral_source: Object.values(ENUM_REFERRAL_SRC)[subjectReferredEntry.recruitment_referral_source_id],
        subject_referred_status: Object.values(ENUM_REFERRED_STATUS)[subjectReferredEntry.subject_referred_status_id],
        protocol_subject_id: subjectReferredEntry.id,
        link: `${MAIN_PAGES.Subjects}?id=${subjectReferredEntry.subject_id}`,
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
