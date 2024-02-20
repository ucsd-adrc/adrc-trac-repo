'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ProtocolAssignedData, columns } from "./columns";
import { ContactsButton } from "../(recruitments)/recruitments";
import { COMBOS, ENDPOINTS, MAIN_PAGES} from "@/app/constants";
import { DefaultComboData, DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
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
        link: `${MAIN_PAGES.Protocols}?id=${protocolAssignedEntry.protocol_id}`,
        del: ''
      }))

      setData(table_data)
    })()
  }, [subject_id])

  const [comboReferralSrc, setComboReferralSrc] = useState<string[]>([])
  const [comboSubjectReferredStatus, setComboSubjectReferredStatus] = useState<string[]>([])
  useEffect(() => {
      getDataByID(COMBOS.referral_src, ENDPOINTS.combo, DefaultComboData)
      .then(data => setComboReferralSrc(data.map(entry => entry.enum).sort()))

      getDataByID(COMBOS.subject_referred_status, ENDPOINTS.combo, DefaultComboData)
      .then(data => setComboSubjectReferredStatus(data.map(entry => entry.enum).sort()))
  }, [])

  const tableColumns = columns({
    combo_referral_src: comboReferralSrc,
    combo_subject_referred_status: comboSubjectReferredStatus
  })

  return (
    <div className="m-5 space-y-5">
      <section id="protoAssignHeader" className="flex gap-2 justify-end">
        <ContactsButton />
        <ADRCButton />
      </section>
      <section id="protoAssignTable">
        <DataTable<ProtocolAssignedData> columns={tableColumns} localData={data} setLocalData={setData} editable />
      </section>
    </div>
  );
}
