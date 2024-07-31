"use client";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import { useEffect, useMemo, useState, useContext } from "react";
import { COMBOS, ENDPOINTS, CHECK_OPTIONS_EXCLUDE_MAP } from "@/app/constants";
import {
  DefaultContactsLogData,
  ContactsLogData,
  DefaultMedRecordData,
  DefaultRecruitmentInfoData,
  MedRecordData,
  RecruitmentInfoData,
  StaffData,
} from "@/lib/types";
import { getDataByID, getRefClinicianName, getRefClinicianIdName } from "@/lib/functions";
import { useChangeHandler, useTableData, useComboData } from "@/lib/hooks";
import { ContactsLogColumns, MedicalRecordsColumns } from "@/app/columns";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ParticipantReport from "./ParticipantReport";
import { DefaultParticipantReportData, ParticipantReportData } from "@/lib/types";
import { RecruitmentPopUp } from "./RecruitmentPopUp";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { ContactsLogPopup } from "./contactsLogPopup";
import { useShibContext } from "@/app/contexts";

export function ContactsButton({ subjectID }: { subjectID: number }) {
  const [open, setOpen] = useState(false);
  const [contactsLogData, setContactsLogData] = useState<ContactsLogData[]>([]);
  const [defaultContactsLogData, setDefaultContactsLogData] = useState<ContactsLogData>(DefaultContactsLogData);
  const { shibData } = useShibContext();
  useEffect(() => {
    const attributes = shibData ? (shibData["attributes"] ? shibData["attributes"] : []) : [];
    for (let att of attributes) {
      if (att.name === "ADUSERNAME") {
        setDefaultContactsLogData({ ...defaultContactsLogData, username: att.values[0] });
        break;
      }
    }
  }, []);

  useEffect(() => {
    getDataByID<ContactsLogData>(subjectID, ENDPOINTS.contacts_log, DefaultContactsLogData).then((responseData) => {
      // getDataByID returns defaultData if response is empty (useful for form pages)
      // empty results should be displayed as such by tables though
      if (JSON.stringify(responseData) === JSON.stringify([DefaultContactsLogData])) {
        setContactsLogData([]);
        return;
      }

      // do a deep copy to ensure states track separate references
      setContactsLogData(responseData);
    });
  }, [subjectID, open]);

  return (
    <div>
      <button className="btn btn-padding w-full text-sm" onClick={() => setOpen(true)}>
        Communications Log
      </button>

      {open && (
        <div className="fixed left-0 top-0 z-50 flex h-full w-full items-center justify-center">
          <div className="flex w-fit flex-col items-stretch space-y-3 rounded-md bg-[#DCD2B4] p-4 shadow-lg">
            <div className="flex flex-row">
              <div className="w-8"></div>
              <div className="flex grow flex-col items-center">
                <h2> Communications Log </h2>
              </div>
              <button title="close" className="self-end rounded-3xl text-black " onClick={() => setOpen(false)}>
                {" "}
                <XMarkIcon className="h-8" />{" "}
              </button>
            </div>

            <DataTable<ContactsLogData>
              initialData={contactsLogData}
              columns={ContactsLogColumns()}
              editable={true}
              endpoint={ENDPOINTS.contacts_log}
              component={ContactsLogPopup}
              subjectID={subjectID}
              defaultData={defaultContactsLogData}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function Recruitments({ staffList, subjectID }: { staffList: StaffData[]; subjectID: number }) {
  const [recruitmentData, setRecruitmentData, changeHandler] = useChangeHandler<RecruitmentInfoData>(
    DefaultRecruitmentInfoData,
    ENDPOINTS.subject_recruitment,
  );

  const [data, setData] = useState<ParticipantReportData>(DefaultParticipantReportData);

  useEffect(() => {
    getDataByID(subjectID, ENDPOINTS.subject_recruitment, {
      ...DefaultRecruitmentInfoData,
      subject_id: subjectID,
    }).then((recInfo) => setRecruitmentData(recInfo[0]));
  }, [setRecruitmentData, subjectID]);

  const params = useMemo(() => ({ queryBy: "subject" }), []);
  const tableData = useTableData<MedRecordData>(subjectID, ENDPOINTS.med_records, DefaultMedRecordData, params);

  const clinicianSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefClinicianName)
        .sort(),
    [staffList],
  );

  // for temp popup
  const clinicianIdSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.is_active)
        .map(getRefClinicianIdName)
        .sort((a, b) => (a.name >= b.name ? 1 : -1))
        .reduce(
          (acc: { [key: number]: string }, clinician) => {
            acc[clinician.id] = clinician.name;
            return acc;
          },
          { 0: "" },
        ),
    [staffList],
  );

  const contactsBtn = <ContactsButton subjectID={subjectID} />;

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

  const previewReportBtn = (
    <div className="preview-report-btn-container self-end">
      <PDFDownloadLink
        document={<ParticipantReport subject_id={subjectID} data={data} />}
        fileName="rpt_coversheet.pdf"
      >
        <button className="btn btn-padding self-end">
          Participant
          <br />
          summary sheet
        </button>
      </PDFDownloadLink>
    </div>
  );

  const faxSheetBtn = (
    // <a href="2024-Template_Fax_Cover_Sheet.docx" download="myFile" target="_blank">
    //   <button className="btn btn-padding self-end">Fax Sheet</button>
    // </a>
    <button className="btn btn-padding self-end" onClick={downloadFaxSheet}>
      Fax Sheet
    </button>
  );

  const ComboTablenames = useMemo(() => [COMBOS.referral_src, COMBOS.yes_no, COMBOS.facilitating_program], []);

  const COMBO_ENUM_MAP = useComboData(ComboTablenames);

  const popupParams: {
    togglePopup?: (show: boolean) => void;
    subjectID: number;
    clinicianDropdown: { [key: number]: string };
        params: { queryBy: string };
    } = { subjectID: subjectID, clinicianDropdown: clinicianIdSearchList, params: params };

  return (
    <div className="mt-[270px] space-y-2 py-5" key={recruitmentData.id}>
      <section id="recruitInfo" className="space-y-5 rounded-md border border-black bg-white p-4">
        <div className="text-base font-bold">Referral Source</div>
        <div id="initInfo" className="gap-5 space-y-5 lg:flex lg:space-y-0">
          <div className="flex-1 space-y-3 lg:w-1/3">
            <Dropdown
              labelName="referral_source_combo"
              labelPrompt="How did Caller hear about ADRC?"
              labelStyles="w-[16rem]"
              className="grid gap-3 text-sm lg:flex lg:justify-between"
              inputStyles="border shadow-sm"
              datalist={COMBO_ENUM_MAP.combo_referral_src}
              defaultValue={recruitmentData.referral_source_combo}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="referral_is_nonprof_combo"
              labelPrompt="Did Caller hear about this from a non-professional (family, friend, coworker)?"
              className="grid gap-3 text-sm lg:flex lg:justify-between"
              labelStyles="whitespace-normal md:w-[35rem]"
              inputStyles="border shadow-sm"
              datalist={COMBO_ENUM_MAP.combo_yes_no}
              defaultValue={recruitmentData.referral_is_nonprof_combo}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="facilitating_program_combo"
              labelPrompt="INITIATION of Caller's research inquiry/involvement was facilitated by?"
              className="grid gap-3 text-sm lg:flex lg:justify-between"
              labelStyles="whitespace-nowrap md:w-[35rem]"
              inputStyles="border shadow-sm"
              datalist={COMBO_ENUM_MAP.combo_facilitating_program}
              defaultValue={recruitmentData.facilitating_program_combo}
              onChange={changeHandler}
            />
          </div>
          <div className="space-y-3 lg:w-1/3">
            <FormField
              inputType="date"
              labelName="initial_contact_date"
              labelPrompt="Date Initial Contact"
              labelStyles="w-[16rem] lg:w-[8rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              defaultValue={recruitmentData.initial_contact_date}
              onChange={changeHandler}
            />
            <Dropdown
              labelName="referring_clinician_name"
              labelPrompt="Clinician Name"
              labelStyles="w-[16rem] lg:w-[8rem] text-sm"
              inputStyles="text-sm border shadow-sm"
              datalist={clinicianSearchList}
              defaultValue={recruitmentData.referring_clinician_name}
              onChange={changeHandler}
            />
            <p className="text-sm">(or Recruiter&apos;s Name, if not a Clinician Referral)</p>
          </div>
        </div>
        <div id="reportInfo" className="flex gap-5">
          <div id="commentsInfo" className="flex-1 space-y-3">
            <FormField
              inputType="textarea"
              labelName="referral_comments"
              labelPrompt="Comments about Referral Source or Research Inquiry"
              inputStyles="min-h-[5rem] border shadow-sm"
              className="grid gap-1 text-sm"
              defaultValue={recruitmentData.referral_comments}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="textarea"
              labelName="comments"
              labelPrompt="Comments regarding Contact Availability"
              inputStyles="min-h-[5rem] border shadow-sm"
              className="grid gap-1 text-sm"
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
      <section id="medicalRecords" className="space-y-5 rounded-md border border-black bg-white p-4">
        <div className="text-base font-bold">Medical Records</div>
        <div className="block gap-3 space-y-5 text-sm">
          <div className="flex gap-3">
            <div className="shrink-0 self-end">Authorization / Packet</div>
            <FormField
              inputType="date"
              labelName="med_record_packet_mailed_date_1"
              labelPrompt="Submit 1"
              className="grid flex-1 items-end"
              inputStyles="border shadow-sm"
              defaultValue={recruitmentData.med_record_packet_mailed_date_1}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="med_record_packet_mailed_date_2"
              labelPrompt="Submit 2"
              className="grid flex-1 items-end"
              inputStyles="border shadow-sm"
              defaultValue={recruitmentData.med_record_packet_mailed_date_2}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="med_record_signed_auth_receive_date"
              labelPrompt="Received"
              className="grid flex-1 items-end"
              inputStyles="border shadow-sm"
              defaultValue={recruitmentData.med_record_signed_auth_receive_date}
              onChange={changeHandler}
            />
            {faxSheetBtn}
          </div>
          <div className="flex gap-3">
            <FormField
              inputType="date"
              labelName="med_record_permission_receive_date"
              labelPrompt="Date written permission to provide Referring Clinician with Enrollment Status form received"
              className="grid flex-1 items-end md:flex md:gap-3"
              inputStyles="min-w-min md:self-center text-sm border shadow-sm"
              defaultValue={recruitmentData.med_record_permission_receive_date}
              onChange={changeHandler}
            />
            <FormField
              inputType="date"
              labelName="med_record_enrollment_status_send_date"
              labelPrompt="Date letter with Enrollment Status sent to Referring Clinician"
              className="grid flex-1 items-end md:flex md:gap-3"
              inputStyles="min-w-min md:self-center text-sm border shadow-sm"
              defaultValue={recruitmentData.med_record_enrollment_status_send_date}
              onChange={changeHandler}
            />
          </div>
        </div>
        <DataTable<MedRecordData>
          initialData={tableData}
          columns={MedicalRecordsColumns}
          endpoint={ENDPOINTS.med_records}
          editable
          defaultData={DefaultMedRecordData}
          subjectID={subjectID}
          component={RecruitmentPopUp}
          componentParams={popupParams}
          usePopup={true}
        />
      </section>
    </div>
  );
}
