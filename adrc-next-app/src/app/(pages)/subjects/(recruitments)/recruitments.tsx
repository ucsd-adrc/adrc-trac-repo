"use client";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import { PhysicianData, columns } from "./columns";
import { useEffect, useMemo, useState } from "react";
import {
  ENUM_FACILITATING_PROGRAM,
  ENUM_REFERRAL_SRC,
  ENUM_YES_NO,
  ENDPOINTS,
  CHECK_OPTIONS_EXCLUDE_MAP,
} from "@/app/constants";
import { DefaultMedRecordData, DefaultRecruitmentInfoData, RecruitmentInfoData, StaffData } from "@/lib/types";
import { getDataByID, getPhysicianName } from "@/lib/functions";
import { useChangeHandler } from "@/lib/hooks";


export function ContactsButton() {
  return <button className="btn btn-padding self-end">Contacts Log</button>;
}

export function Recruitments({
  staffList,
  subjectID,
}: {
  staffList: StaffData[];
  subjectID: number;
}) {
  const [tableData, setTableData] = useState<PhysicianData[]>([]);

  const [recruitmentData, setRecruitmentData, changeHandler] = useChangeHandler<RecruitmentInfoData>(
    DefaultRecruitmentInfoData,
    ENDPOINTS.subject_recruitment,
    () => {}
  )

  useEffect(() => {
    (async () => {
      const medRecords = await getDataByID(
        subjectID, 
        ENDPOINTS.med_records, 
        {
          ...DefaultMedRecordData, 
          subject_id: subjectID
        }) 
      const recInfo = await getDataByID(
        subjectID, 
        ENDPOINTS.subject_recruitment, 
        {
          ...DefaultRecruitmentInfoData,
          subject_id: subjectID
        })
      // convert from JSON results --> table data
      const table_data: PhysicianData[] = medRecords.map((medrecord) => ({
        physName: `${medrecord.first_name} ${medrecord.middle_name} ${medrecord.last_name}`,
        org: medrecord.organization,
        dept: medrecord.department,
        phone: medrecord.tel_primary,
        fax: medrecord.fax_primary,
        sent: medrecord.request_sent,
        reqDate: medrecord.request_date,
        respDate: medrecord.response_date,
        note: medrecord.request_note,
      }));

      setTableData(table_data);
      setRecruitmentData(recInfo[0])
    })();
  }, [setRecruitmentData, subjectID]);

  const physicianSearchList = useMemo(() => 
  staffList.filter(staff => staff.is_active).map(getPhysicianName).sort(),
  [staffList]
  )

  const contactsBtn = <ContactsButton />;

  const previewReportBtn = (
    <button className="btn btn-padding self-end">
      Participant
      <br />
      summary sheet
    </button>
  );

  const downloadFaxSheet = () => {

    const fileName = "2024-Template_Fax_Cover_Sheet.docx";

    const filePath = `/adrc-next-app/src/app/(pages)/subjects/(recruitments)/${fileName}`;

    const a = document.createElement("a");
    a.href = filePath;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const faxSheetBtn = (
    // <a href="2024-Template_Fax_Cover_Sheet.docx" download="myFile" target="_blank">
    //   <button className="btn btn-padding self-end">Fax Sheet</button>
    // </a>
    <button className="btn btn-padding self-end" onClick={downloadFaxSheet}>Fax Sheet</button>
    
    
  );

  const physicianTable = (
    <DataTable<PhysicianData>
      data={tableData}
      columns={columns}
      setData={setTableData} /*paginated={true}*/
    />
  );

  return (
    <div className="space-y-10 my-10" key={recruitmentData.id}>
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
              checkOptionsMap={CHECK_OPTIONS_EXCLUDE_MAP({
                exclude_all_protocols: recruitmentData.exclude_all_protocols,
              })}
              key={recruitmentData.exclude_all_protocols ? 0 : 1}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="exclude_all_date"
              labelPrompt="Date Excluded"
              defaultValue={recruitmentData.exclude_all_date}
              onChange={changeHandler}
            />
          </div>
          <FormField
            inputType="textarea"
            labelName="exclude_all_reason"
            labelPrompt="Comments regarding Exclusion from ALL Studies"
            className="flex-1 grid gap-1"
            defaultValue={recruitmentData.exclude_all_reason}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
        <hr />
        <div id="initInfo" className="space-y-3 lg:space-y-0 lg:flex gap-5">
          <div className="flex-1 space-y-3 lg:w-2/3">
            <Dropdown
              labelName="referral_source_combo"
              labelPrompt="How did Caller hear about ADRC?"
              labelStyles="w-[16rem]"
              className="grid gap-3 lg:flex lg:justify-between"
              datalist={Object.values(ENUM_REFERRAL_SRC)}
              defaultValue={recruitmentData.referral_source_combo}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="referral_is_nonprof_combo"
              labelPrompt="Did Caller hear about this from a non-professional (family, friend, coworker)?"
              className="grid gap-3 lg:flex lg:justify-between"
              labelStyles="whitespace-nowrap md:w-[37rem]"
              datalist={Object.values(ENUM_YES_NO)}
              defaultValue={recruitmentData.referral_is_nonprof_combo}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="facilitating_program_combo"
              labelPrompt="INITIATION of Caller's research inquiry/involvement was facilitated by?"
              className="grid gap-3 lg:flex lg:justify-between"
              labelStyles="whitespace-nowrap md:w-[37rem]"
              datalist={Object.values(ENUM_FACILITATING_PROGRAM)}
              defaultValue={recruitmentData.facilitating_program_combo}
              onChange={changeHandler}
            />
          </div>
          <div className="space-y-3 lg:w-1/3">
            <FormField
              inputType="date"
              labelName="initial_contact_date"
              labelPrompt="Date Initial Contact"
              labelStyles="w-[16rem] lg:w-[8rem]"
              defaultValue={recruitmentData.initial_contact_date}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="referring_physician_name"
              labelPrompt="Physician Name"
              labelStyles="w-[16rem] lg:w-[8rem]"
              datalist={physicianSearchList}
              defaultValue={recruitmentData.referring_physician_name}
              onChange={changeHandler}
            />
            <p>(or Recruiter&apos;s Name, if not a Physician Referral)</p>
          </div>
        </div>
        <div id="reportInfo" className="flex gap-5">
          <div id="commentsInfo" className="flex-1 space-y-3">
            <FormField
              inputType="textarea"
              labelName="referral_comments"
              labelPrompt="Comments about Referral Source or Research Inquiry"
              className="grid gap-1"
              defaultValue={recruitmentData.referral_comments}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="textarea"
              labelName="comments"
              labelPrompt="Comments regarding Contact Availability"
              className="grid gap-1"
              defaultValue={recruitmentData.comments}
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
              labelName="med_record_packet_mailed_date_1"
              labelPrompt="Submit 1"
              className="flex-1 grid items-end"
              defaultValue={recruitmentData.med_record_packet_mailed_date_1}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="med_record_packet_mailed_date_2"
              labelPrompt="Submit 2"
              className="flex-1 grid items-end"
              defaultValue={recruitmentData.med_record_packet_mailed_date_2}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="med_record_signed_auth_receive_date"
              labelPrompt="Received"
              className="flex-1 grid items-end"
              defaultValue={recruitmentData.med_record_signed_auth_receive_date}
              onChange={changeHandler}
            />
            {faxSheetBtn}
          </div>
          <div className="flex gap-3">
            <FormField
              inputType="date"
              labelName="med_record_permission_receive_date"
              labelPrompt="Date written permission to provide Referring Physician with Enrollment Status form received"
              className="flex-1 items-end grid md:flex md:gap-3"
              inputStyles="min-w-min md:self-center"
              defaultValue={
                recruitmentData.med_record_permission_receive_date
              }
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="med_record_enrollment_status_send_date"
              labelPrompt="Date letter with Enrollment Status sent to Referring Physician"
              className="flex-1 items-end grid md:flex md:gap-3"
              inputStyles="min-w-min md:self-center"
              defaultValue={recruitmentData.med_record_enrollment_status_send_date}
              onChange={changeHandler}
            />
          </div>
        </div>
        {physicianTable}
      </section>
    </div>
  );
}