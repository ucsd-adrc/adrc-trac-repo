'use client'
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import { PhysicianData, columns } from "./columns";
import { useEffect, useState } from "react";
import { SubjectData } from "../page";
import { ENUM_FACILITATING_PROGRAM, ENUM_REFERRAL_SRC, ENUM_YES_NO, endpoints } from "@/app/constants";

export function ContactsButton() {
  return <button className="btn btn-padding self-end">Contacts Log</button>;
}

type MedRecordData = {
  request_sent: boolean,
  request_date: string | null,
  response_date: string | null,
  request_note: string,
  first_name: string,
  middle_name: string,
  last_name: string,
  organization: string,
  department: string,
  tel_primary: string,
  fax_primary: string,
}

type JsonResponse = {
  data: MedRecordData[]
}

async function getMedRecordData(subjId: number) {
  // Set the URL based off subjId
  const url = `${endpoints.med_records}/${subjId}`

  // async fetch on med_records endpoint
  const res = await fetch(url).catch(err => console.log(err))

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${url}: ${res?.status}`)
    return []
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<JsonResponse> = await res!.json()

  // retrieve data from response
  const medRecords = (await resp).data

  // return serversideprop (data)
  return medRecords
}

export function Recruitments({
  subjectData,
  changeHandler
}: {
  subjectData?: SubjectData,
  changeHandler: (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => void
}) {
  subjectData = subjectData!
  const [data, setData] = useState<PhysicianData[]>([]);
  useEffect(() => {
    (async () => {
      const medRecords = await getMedRecordData(subjectData!.id)

      // convert from JSON results --> table data
      const table_data: PhysicianData[] = medRecords.map(medrecord => ({
        physName: `${medrecord.first_name} ${medrecord.middle_name} ${medrecord.last_name}`,
        org: medrecord.organization,
        dept: medrecord.department,
        phone: medrecord.tel_primary,
        fax: medrecord.fax_primary,
        sent: medrecord.request_sent,
        reqDate: medrecord.request_date,
        respDate: medrecord.response_date,
        note: medrecord.request_note,
      }))
      setData(table_data)
    })()
  }, [subjectData.id])

  const contactsBtn = <ContactsButton />;

  const previewReportBtn = (
    <button className="btn btn-padding self-end">
      Participant<br />
      summary sheet
    </button>
  );

  const faxSheetBtn = (
    <button className="btn btn-padding self-end">Fax Sheet</button>
  );

  const physicianTable = (
    <DataTable<PhysicianData> data={data} columns={columns} setData={setData} /*paginated={true}*/ />
  )

  return (
    <div className="space-y-10 my-10" key={subjectData.id}>
      <section
        id="recruitInfo"
        className="space-y-5 m-2 px-5 pb-5 border border-black bg-gray-300"
      >
        <div className="bg-charcoal text-white font-semibold text-center -mx-5">
          Referral Source
        </div>
        <div id="excludeInfo" className="space-y-5 lg:space-y-0 lg:flex gap-5">
          <div className="space-y-5 sm:space-y-0 sm:flex sm:items-center gap-5 justify-between">
            <FormField
              inputType="checkbox"
              labelName="recruitment_exclude_all_protocols"
              labelPrompt="Exclude from ALL Studies"
              className="flex gap-3"
              labelStyles="bg-red-300 text-red-700 font-bold"
              inputStyles="flex-none"
              radioOptions={[""]}
              defaultOption={subjectData.recruitment_exclude_all_protocols ? 0 : 1}
              key={subjectData.recruitment_exclude_all_protocols ? 0 : 1}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="recruitment_exclude_all_date"
              labelPrompt="Date Excluded"
              defaultOption={subjectData.recruitment_exclude_all_date ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <FormField
            inputType="textarea"
            labelName="recruitment_exclude_all_reason"
            labelPrompt="Comments regarding Exclusion from ALL Studies"
            className="flex-1 grid gap-1"
            defaultOption={subjectData.recruitment_exclude_all_reason}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
        <hr />
        <div id="initInfo" className="flex-wrap space-y-3 xl:space-y-0 xl:flex gap-5">
          <div className="flex-1 space-y-3">
            <Dropdown
              labelName="recruitment_referral_source_id"
              labelPrompt="How did Caller hear about ADRC?"
              labelStyles="w-[16rem]"
              className="grid gap-3 lg:flex lg:justify-between"
              datalist={Object.values(ENUM_REFERRAL_SRC)}
              defaultValue={subjectData.recruitment_referral_source_id}
            />
            <Dropdown
              labelName="recruitment_referral_is_nonprof"
              labelPrompt="Did Caller hear about this from a non-professional (family, friend, coworker)?"
              className="grid gap-3 lg:flex lg:justify-between"
              labelStyles="whitespace-nowrap md:w-[37rem]"
              datalist={Object.values(ENUM_YES_NO)}
              defaultValue={subjectData.recruitment_referral_is_nonprof ? 1 : 2}
            />
            <Dropdown
              labelName="recruitment_facilitating_program_id"
              labelPrompt="INITIATION of Caller's research inquiry/involvement was facilitated by?"
              className="grid gap-3 lg:flex lg:justify-between"
              labelStyles="whitespace-nowrap md:w-[37rem]"
              datalist={Object.values(ENUM_FACILITATING_PROGRAM)}
              defaultValue={subjectData.recruitment_facilitating_program_id}
            />
          </div>
          <div className="space-y-3">
            <FormField
              inputType="date"
              labelName="recruitment_initial_contact_date"
              labelPrompt="Date Initial Contact"
              labelStyles="w-[16rem] xl:w-[8rem]"
              defaultOption={subjectData.recruitment_initial_contact_date ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <Dropdown
              labelName="initName"
              labelPrompt="Physician Name"
              labelStyles="w-[16rem] xl:w-[8rem]"
            />
            <p>(or Recruiter's Name, if not a Physician Referral)</p>
          </div>
        </div>
        <div id="reportInfo" className="flex gap-5">
          <div id="commentsInfo" className="flex-1 space-y-3">
            <FormField
              inputType="textarea"
              labelName="recruitment_referral_comments"
              labelPrompt="Comments about Referral Source or Research Inquiry"
              className="grid gap-1"
              defaultOption={subjectData.recruitment_referral_comments}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="textarea"
              labelName="recruitment_comments"
              labelPrompt="Comments regarding Contact Availability"
              className="grid gap-1"
              defaultOption={subjectData.recruitment_comments}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
          <div id="previewInfo" className="grid">
            {contactsBtn}
            {previewReportBtn}
          </div>
        </div>
      </section>
      <section
        id="medicalRecords"
        className="space-y-5 m-2 px-5 pb-5 border border-black bg-gray-300"
      >
        <div className="bg-charcoal text-white font-semibold text-center -mx-5">
          Medical Records
        </div>
        <div className="block space-y-5 gap-3">
          <div className="flex gap-3">
            <div className="shrink-0 self-end">Authorization / Packet</div>
            <FormField
              inputType="date"
              labelName="recruitment_packet_mailed_date_1"
              labelPrompt="Submit 1"
              className="flex-1 grid items-end"
              defaultOption={subjectData.recruitment_packet_mailed_date_1 ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="recruitment_packet_mailed_date_2"
              labelPrompt="Submit 2"
              className="flex-1 grid items-end"
              defaultOption={subjectData.recruitment_packet_mailed_date_2 ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="recruitment_signed_auth_received"
              labelPrompt="Received"
              className="flex-1 grid items-end"
              defaultOption={subjectData.recruitment_signed_auth_received ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            {faxSheetBtn}
          </div>
          <div className="flex gap-3">
            <FormField
              inputType="date"
              labelName="recruitment_perm_provide_enrollment_status_receive_date"
              labelPrompt="Date written permission to provide Referring Physician with Enrollment Status form received"
              className="flex-1 items-end grid md:flex md:gap-3"
              inputStyles="min-w-min md:self-center"
              defaultOption={subjectData.recruitment_perm_provide_enrollment_status_receive_date ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="recruitment_enrollment_status_send_date"
              labelPrompt="Date letter with Enrollment Status sent to Referring Physician"
              className="flex-1 items-end grid md:flex md:gap-3"
              inputStyles="min-w-min md:self-center"
              defaultOption={subjectData.recruitment_enrollment_status_send_date ?? ""}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
        {physicianTable}
      </section>
    </div>
  );
}
