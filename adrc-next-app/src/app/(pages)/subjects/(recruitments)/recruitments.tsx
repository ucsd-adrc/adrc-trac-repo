'use client'
import Dropdown from "@/app/(components)/dropdown";
import FormField from "@/app/(components)/formfield";
import { PhysicianData, columns } from "./columns";
import { faker } from "@faker-js/faker";
import { useEffect, useState } from "react";
import DataTable from "@/app/(components)/DataTable";

export function ContactsButton() {
  return <button className="btn btn-padding self-end">Contacts Log</button>;
}

async function getData(): Promise<any[]> {
  return new Array(3).fill(null).map(() => ({
    physName: "Physician Name",
    org: "Organization",
    dept: "Department",
    phone: faker.phone.number('+1-123-###-####'),
    fax: faker.phone.number('+1-123-###-####'),
    sent: false,
    reqDate: new Date(faker.date.past({ years: 10 })),
    respDate: new Date(faker.date.past({ years: 10 })),
    note: "Note"
  }))
}

export function Recruitments() {
  const [data, setData] = useState<PhysicianData[]>([]);
  useEffect(() => {
    (async () => {
      const result = await getData()
      console.log(result)
      setData(result)
    })()
  }, [])

  const contactsBtn = <ContactsButton />;

  const previewReportBtn = (
    <button className="btn btn-padding self-end">Preview Report</button>
  );

  const faxSheetBtn = (
    <button className="btn btn-padding self-end">Fax Sheet</button>
  );

  return (
    <div className="space-y-10 my-10">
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
              labelName="excludeCheck"
              labelPrompt="Exclude from ALL Studies"
              className="flex gap-3"
              labelStyles="bg-red-300 text-red-700 font-bold"
              inputStyles="flex-none"
            />
            <FormField
              inputType="date"
              labelName="excludeDate"
              labelPrompt="Date Excluded"
              labelStyles="w-[16rem]"
            />
          </div>
          <FormField
            inputType="textarea"
            labelName="excludeComments"
            labelPrompt="Comments regarding Exclusion from ALL Studies"
            className="flex-1 grid gap-1"
          />
        </div>
        <hr />
        <div id="initInfo" className="space-y-3 xl:space-y-0 xl:flex gap-5">
          <div className="flex-1 space-y-3">
            <Dropdown
              labelName="initSource"
              labelPrompt="How did Caller hear about ADRC?"
              labelStyles="w-[16rem]"
            />
            <Dropdown
              labelName="initPeer"
              labelPrompt="Did Caller hear about this from a non-professional (family, friend, coworker)?"
              className="grid gap-3 md:flex md:justify-between"
              labelStyles="whitespace-nowrap md:w-[37rem]"
            />
            <Dropdown
              labelName="initResearch"
              labelPrompt="INITIATION of Caller's research inquiry/involvement was facilitated by?"
              className="grid gap-3 md:flex md:justify-between"
              labelStyles="whitespace-nowrap md:w-[37rem]"
            />
          </div>
          <div className="space-y-3">
            <FormField
              inputType="date"
              labelName="initDate"
              labelPrompt="Date Initial Contact"
              labelStyles="w-[16rem]"
            />
            <Dropdown
              labelName="initName"
              labelPrompt="Physician Name"
              labelStyles="w-[16rem]"
            />
            <p>(or Recruiter's Name, if not a Physician Referral)</p>
          </div>
        </div>
        <div id="reportInfo" className="flex gap-5">
          <div id="commentsInfo" className="flex-1 space-y-3">
            <FormField
              inputType="textarea"
              labelName="sourceComments"
              labelPrompt="Comments about Referral Source or Research Inquiry"
              className="grid gap-1"
            />
            <FormField
              inputType="textarea"
              labelName="sourceComments"
              labelPrompt="Comments regarding Contact Availability"
              className="grid gap-1"
            />
          </div>
          <div id="previewInfo" className="grid">
            {contactsBtn}
            {previewReportBtn}
            {faxSheetBtn}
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
        <div className="block lg:flex space-y-5 lg:space-y-0 gap-3">
          <div className="flex-[2_2_40%] flex gap-3">
            <div className="shrink-0 self-end">Authorization / Packet</div>
            <FormField
              inputType="date"
              labelName="subDate1"
              labelPrompt="Submit 1"
              className="flex-1 grid items-end"
            />
            <FormField
              inputType="date"
              labelName="subDate2"
              labelPrompt="Submit 2"
              className="flex-1 grid items-end"
            />
            <FormField
              inputType="date"
              labelName="recDate"
              labelPrompt="Received"
              className="flex-1 grid items-end"
            />
          </div>
          <div className="flex-[2_3_60%] flex gap-3">
            <FormField
              inputType="date"
              labelName="permDate"
              labelPrompt="Date written permission to provide Referring Physician with Enrollment Status form received"
              className="flex-1 grid items-end"
            />
            <FormField
              inputType="date"
              labelName="sendDate"
              labelPrompt="Date letter with Enrollment Status sent to Referring Physician"
              className="flex-1 grid"
              inputStyles="self-end"
            />
          </div>
        </div>
        <DataTable<PhysicianData> data={data} columns={columns} setData={setData} />
      </section>
      <section
        id="trackingInfo"
        className="space-y-5 m-2 px-5 pb-5 border border-black bg-gray-300"
      >
        <div className="bg-charcoal text-white font-semibold text-center -mx-5">
          Recruitment Tracking
        </div>
        <div className="block space-y-3 lg:space-y-0 lg:grid lg:gap-3 lg:grid-rows-5 lg:grid-cols-2 lg:grid-flow-col 4xl:grid-rows-3 4xl:grid-cols-3">
          <div id="A" className="">
            <Dropdown
              labelName="protocol"
              labelPrompt="Protocol"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
          </div>
          <div id="BC" className="grid grid-cols-2 gap-3">
            <FormField
              inputType="number"
              labelName="pid"
              labelPrompt="Protocol ID"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
            <FormField
              inputType="number"
              labelName="adrc"
              labelPrompt="ADRC"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
          </div>
          <div id="DE" className="grid grid-cols-2 gap-3">
            <Dropdown
              labelName="status"
              labelPrompt="Status"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
            <FormField
              inputType="date"
              labelName="sdate"
              labelPrompt="Status Date"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
          </div>
          <div id="F">
            <Dropdown
              labelName="sreason"
              labelPrompt="Status Reason"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
          </div>
          <div id="G">
            <FormField
              inputType="text"
              labelName="ssource"
              labelPrompt="Status Comment"
              labelStyles="w-[8rem] whitespace-nowrap"
            />
          </div>
          <div id="[ ]" className="h-6 hidden lg:block 4xl:hidden" />
          <div id="H">
            <FormField
              inputType="text"
              labelName="psid"
              labelPrompt="Protocol's Subject ID"
              labelStyles="w-[12rem] whitespace-nowrap"
            />
          </div>
          <div id="I">
            <Dropdown
              labelName="referral"
              labelPrompt="Referral Source"
              labelStyles="w-[12rem] whitespace-nowrap"
            />
          </div>
          <div id="J">
            <FormField
              inputType="text"
              labelName="ci"
              labelPrompt="Clinical Impression"
              labelStyles="w-[12rem] whitespace-nowrap"
            />
          </div>
          <div id="K">
            <FormField
              inputType="text"
              labelName="cisource"
              labelPrompt="Clinical Impression Source"
              labelStyles="w-[12rem] whitespace-nowrap"
            />
          </div>
        </div>
        <div className="flex gap-5">
          <FormField
            inputType="textarea"
            labelName="recnotes"
            labelPrompt="Recruitment/Enrollment Process Notes"
            className="flex-1 grid gap-3"
            rows={8}
          />
          {contactsBtn}
        </div>
      </section>
    </div>
  );
}
