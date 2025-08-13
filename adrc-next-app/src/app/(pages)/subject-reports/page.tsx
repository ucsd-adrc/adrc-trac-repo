"use client";
import { useEffect, useState } from "react";
import { REPORT_BUTTONS_SUBJECTS, REPORT_BUTTONS_MAILING, REPORT_QA, ENDPOINTS } from "../../constants";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { DownloadButton, DownloadButtonProps } from "@/components/ui/DownloadButton";
import {
  DefaultReferredLabCountData,
  DefaultSchedulingBeataData,
  DefaultConsentAutopsyData,
  DefaultBeataAlgorithm,
  DefaultSubjectLabLP,
  DefaultSubjectLabMri,
  DefaultSubjectLabPet,
  DefaultNeuroNotEnteredAtSDSC,
  DefaultCgReferralInfo1,
  DefaultEmailData,
  DefaultEmailingStaff,
  DefaultSubjectsContactsList,
  DefaultMailingData,
} from "@/lib/types";
import { MailingLabelsPDFButton } from "./mailingLabelsPDF";

export default function SubjectReports() {
  const SUBJECT_REPORTS: Partial<Record<keyof typeof REPORT_BUTTONS_SUBJECTS, DownloadButtonProps<any>>> = {
    "Beata's Scheduling Query": {
      endpoint: ENDPOINTS.scheduling_beata_qa,
      defaultData: DefaultSchedulingBeataData,
      text: "Longitudinal Study Scheduling",
      csv: true,
    },
    Algorithm: {
      endpoint: ENDPOINTS.beata_algorithm_qa,
      defaultData: DefaultBeataAlgorithm,
      text: "Longitudinal Visit Summary",
      csv: true,
    },
    "Autopsy Consents": {
      endpoint: ENDPOINTS.consent_autopsy_qa,
      defaultData: DefaultConsentAutopsyData,
      text: "Autopsy Consents",
      csv: true,
    },
    "LP List": {
      endpoint: ENDPOINTS.subject_lab_lp_qa,
      defaultData: DefaultSubjectLabLP,
      text: "LP List",
      csv: true,
    },
    "MRI List": {
      endpoint: ENDPOINTS.subject_lab_mri_qa,
      defaultData: DefaultSubjectLabMri,
      text: "MRI List",
      csv: true,
    },
    "PET List": {
      endpoint: ENDPOINTS.qry_subject_lab_pet,
      defaultData: DefaultSubjectLabPet,
      text: "PET List",
      csv: true,
    },
    "Neuros not at SDSC": {
      endpoint: ENDPOINTS.qry_neuro_not_entered_at_sdsc,
      defaultData: DefaultNeuroNotEnteredAtSDSC,
      text: "Neuros not at SDSC",
      csv: true,
    },
    Referrals: {
      endpoint: ENDPOINTS.qry_cg_referral_info1,
      defaultData: DefaultCgReferralInfo1,
      text: "Referrals",
      csv: true,
    },
  };

  const MAILING_REPORTS: Partial<Record<keyof typeof REPORT_BUTTONS_MAILING, DownloadButtonProps<any>>> = {
    "Mailing List English Labels": {
      endpoint: ENDPOINTS.mailing_list_english,
      defaultData: DefaultMailingData,
      text: "Mailing List English Labels",
    },
    "Mailing List Spanish Labels": {
      endpoint: ENDPOINTS.mailing_list_hispanic,
      defaultData: DefaultMailingData,
      text: "Mailing List Spanish Labels",
    },
    "Mailing List English": {
      endpoint: ENDPOINTS.mailing_list_english,
      defaultData: DefaultMailingData,
      text: "Mailing List English",
      csv: true,
    },
    "Mailing List Spanish": {
      endpoint: ENDPOINTS.mailing_list_hispanic,
      defaultData: DefaultMailingData,
      text: "Mailing List Spanish",
      csv: true,
    },
    "Email List - Active \n consent_contact=Yes \n longitudinal_active=Yes": {
      endpoint: ENDPOINTS.email_list_active,
      defaultData: DefaultEmailData,
      text: "Email List - Active \n consent_contact=Yes \n longitudinal_active=Yes",
      csv: true,
    },
    "Email List \n consent_contact=Yes": {
      endpoint: ENDPOINTS.email_list,
      defaultData: DefaultEmailData,
      text: "Email List \n consent_contact=Yes",
      csv: true,
    },
    "Email List (Eblasts) \n consent_contact=Yes \n eblasts_OK=Yes": {
      endpoint: ENDPOINTS.email_list_eblasts,
      defaultData: DefaultEmailData,
      text: "Email List (Eblasts) \n consent_contact=Yes \n eblasts_OK=Yes",
      csv: true,
    },
    "Email List (Trials Ready) \n consent_contact=Yes \n eblasts_OK=Yes\n longitudinal_active=No": {
      endpoint: ENDPOINTS.email_list_eblasts_no_long,
      defaultData: DefaultEmailingStaff,
      text: "Email List (Trials Ready) \n consent_contact=Yes \n eblasts_OK=Yes\n longitudinal_active=No",
      csv: true,
    },
    "Email List \n Professional Contacts": {
      endpoint: ENDPOINTS.email_list_staff,
      defaultData: DefaultEmailingStaff,
      text: "Email List \n Professional Contacts",
      csv: true,
    },
    tbl_subject_contacts_list: {
      endpoint: ENDPOINTS.subject_contacts_list,
      defaultData: DefaultSubjectsContactsList,
      text: "tbl_subject_contacts_list",
      csv: true,
    },
  };

  const QA_REPORTS: Partial<Record<keyof typeof REPORT_QA, DownloadButtonProps<any>>> = {
    "Procedure Compliance": {
      endpoint: ENDPOINTS.referred_lab_count,
      defaultData: DefaultReferredLabCountData,
      text: "Procedure Compliance",
      csv: true,
    },
  };

  return (
    <main className="mt-[40px] min-w-[640px] space-y-5 sm:overflow-auto">
      <section id="reportTitle" className="px-5">
        <div className="flex h-32 items-center border-4 border-double bg-charcoal pt-4 md:pt-12">
          <h1 className="pl-8 text-white">Participant Reports</h1>
          <hr className="mx-8 flex-1 border-2 border-white" />
        </div>
      </section>
      <section id="reportNav" className="flex justify-around">
        <div className="inline-block pl-8 pr-8 text-black">
          <h2 className="pl-2">Participant</h2>
          <hr className="m-2 w-64 flex-auto border-2 border-black" />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] ">
            <div className="gap-4 space-y-4 whitespace-nowrap p-2">
              {Object.entries(SUBJECT_REPORTS).map(([tabName, props]) => {
                const commonClasses = cn(
                  "btn btn-padding bg-charcoal hover:bg-gunmetal text-white ",
                  tabName.length > 21 ? "whitespace-break-spaces text-center" : "",
                );
                return (
                  <div key={tabName} className="flex-initial space-y-2">
                    <DownloadButton className={commonClasses} {...props} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="inline-block pl-8 pr-8 text-black">
          <h2 className="pl-2">Mailing</h2>
          <hr className="m-2 w-64 flex-auto border-2 border-black" />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] ">
            <div className="gap-4 space-y-4 whitespace-nowrap p-2 ">
              {Object.entries(MAILING_REPORTS).map(([tabName, props]) => {
                const commonClasses =
                  "btn btn-padding bg-charcoal hover:bg-gunmetal text-white " +
                  (tabName.length > 21 ? "whitespace-break-spaces text-center " : " ");
                if (tabName === "Mailing List English Labels" || tabName === "Mailing List Spanish Labels") {
                  return (
                    <div key={tabName} className="flex-initial space-y-2">
                      <MailingLabelsPDFButton className={commonClasses} {...props} />
                    </div>
                  );
                }
                return (
                  <div key={tabName} className="flex-initial space-y-2">
                    <DownloadButton className={commonClasses} {...props} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="inline-block px-8">
          <h2>QA</h2>
          <hr className="m-2 w-64 flex-auto border-2 border-black" />
          <div className="grid-cols-[repeat(auto-fill,minmax(16rem, 1fr))] grid">
            <div className="gap-4 space-y-4 whitespace-nowrap p-2">
              {Object.entries(QA_REPORTS).map(([tabName, report_data]) => {
                const commonClasses = cn(
                  "btn btn-padding bg-charcoal hover:bg-gunmetal text-white ",
                  tabName.length > 21 ? "whitespace-break-spaces text-center" : "",
                );
                return (
                  <div key={tabName} className="flex-initial space-y-2">
                    <DownloadButton className={commonClasses} {...report_data} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
