'use client'
import DataTable from "@/components/ui/DataTable";
import { useEffect, useMemo, useState } from "react";
import { ProtocolAssignedColumns } from '@/app/columns';
import { ContactsButton } from "../(recruitments)/recruitments";
import { COMBOS, ENDPOINTS } from "@/app/constants";
import { DefaultComboData, DefaultSubjReferredData, SubjReferredData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useColumnData } from "@/lib/hooks";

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

  type ComboKeys = 'combo_referral_src' | 'combo_subject_referred_status'
  type ComboValue = {id: number, enum: string}

  // state for combo data
  const [comboData, setComboData] = useState<{[K in ComboKeys]: ComboValue[]}>({
    'combo_referral_src': [],
    'combo_subject_referred_status': [],
  })

  // Fetch combo data when the component mounts
  // Promise.all executes the async commands in parallel
  useEffect(() => {
    Promise.all([
      getDataByID(COMBOS.referral_src, ENDPOINTS.combo, DefaultComboData),
      getDataByID(COMBOS.subject_referred_status, ENDPOINTS.combo, DefaultComboData)
    ]).then(([referralSrcData, subjectReferredStatusData]) => {
      setComboData({
        'combo_referral_src': referralSrcData,
        'combo_subject_referred_status': subjectReferredStatusData,
      })
    })
  }, [])

  const ENUM_COMBOS = useMemo<{[K in ComboKeys]: string[]}>(() => {
    const initialMap: Record<ComboKeys, string[]> = {
      combo_referral_src: [],
      combo_subject_referred_status: []
    }

    for (const [key, value] of Object.entries(comboData)) {
      initialMap[key as ComboKeys] = value.map(entry => entry.enum).sort()
    }

    return initialMap
  },[comboData])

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
