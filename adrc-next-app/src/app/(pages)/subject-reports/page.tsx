"use client";
import { useEffect, useState } from "react";
import { REPORT_BUTTONS_SUBJECTS, REPORT_BUTTONS_MAILING, REPORT_QA, ENDPOINTS } from "../../constants";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { convertToCSV, getData, getDataByID } from "@/lib/functions";
import {
  DefaultReferredLabCountData,
  DefaultSchedulingBeataData,
  DefaultConsentAutopsyData,
  DefaultBeataAlgorithm,
  DefaultSubjectLabLP,
  DefaultSubjectLabMri,
  DefaultSubjectLabPet,
} from "@/lib/types";
import { ValueOf } from "next/dist/shared/lib/constants";

export type DownloadButtonProps<Data> = {
  className?: string;
  subject_id?: number;
  endpoint: ValueOf<typeof ENDPOINTS>;
  defaultData: Data;
  text: string;
};

export function DownloadButton<Data extends Object>({
  className,
  subject_id,
  endpoint,
  defaultData,
  text,
}: DownloadButtonProps<Data>) {
  // download report data as CSV
  const [csvUrl, setCsvUrl] = useState<string>("");

  useEffect(() => {
    if (subject_id) {
      getDataByID<Data>(subject_id, endpoint, defaultData)
        .then((data) => (data[0] === defaultData ? convertToCSV(data) : convertToCSV([defaultData, ...data])))
        .then((CSV) => setCsvUrl(CSV));
    } else {
      getData<Data>(endpoint, defaultData)
        .then(convertToCSV)
        .then((CSV) => setCsvUrl(CSV));
    }
  }, [endpoint, defaultData]);

  // programatically set CSV download name based off button text
  const downloadName = text
    ?.toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "_");

  return (
    <a className={className} download={downloadName} href={csvUrl}>
      {text}
    </a>
  );
}

export default function SubjectReports() {
  const SUBJECT_REPORTS: Partial<Record<keyof typeof REPORT_BUTTONS_SUBJECTS, DownloadButtonProps<any>>> = {
    "Beata's Scheduling Query": {
      endpoint: ENDPOINTS.scheduling_beata_qa,
      defaultData: DefaultSchedulingBeataData,
      text: "Beata's Scheduling Query",
    },
    Algorithm: {
      endpoint: ENDPOINTS.beata_algorithm_qa,
      defaultData: DefaultBeataAlgorithm,
      text: "Algorithm",
    },
    "Autopsy Consents": {
      endpoint: ENDPOINTS.consent_autopsy_qa,
      defaultData: DefaultConsentAutopsyData,
      text: "Autopsy Consents",
    },
    "LP List": {
      endpoint: ENDPOINTS.subject_lab_lp_qa,
      defaultData: DefaultSubjectLabLP,
      text: "LP List",
    },
    "MRI List": {
      endpoint: ENDPOINTS.subject_lab_mri_qa,
      defaultData: DefaultSubjectLabMri,
      text: "MRI List",
    },
    "PET List": {
      endpoint: ENDPOINTS.qry_subject_lab_pet,
      defaultData: DefaultSubjectLabPet,
      text: "PET List",
    },
  };

  const QA_REPORTS: Partial<Record<keyof typeof REPORT_QA, DownloadButtonProps<any>>> = {
    "Procedure Compliance": {
      endpoint: ENDPOINTS.referred_lab_count,
      defaultData: DefaultReferredLabCountData,
      text: "Procedure Compliance",
    },
  };

  return (
    <main className="mt-[80px] min-w-[640px] space-y-5 sm:overflow-auto">
      <section id="reportTitle" className="px-5">
        <div className="flex h-32 items-center border-4 border-double bg-charcoal pt-4 md:pt-12">
          <h1 className="pl-8 text-white">Subject Reports</h1>
          <hr className="mx-8 flex-1 border-2 border-white" />
        </div>
      </section>
      <section id="reportNav" className="flex justify-around">
        <div className="inline-block pl-8 pr-8 text-black">
          <h2 className="pl-2">Subject</h2>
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
              {Object.entries(REPORT_BUTTONS_MAILING).map(([tabName, link]) => {
                const commonClasses =
                  "btn btn-padding bg-charcoal hover:bg-gunmetal text-white " +
                  (tabName.length > 21 ? "whitespace-break-spaces text-center " : " ");
                return (
                  <div key={tabName} className={link.match(/\/$|\#/) ? "hidden" : "flex-initial space-y-2"}>
                    <Link href={link} className={commonClasses}>
                      {tabName}
                    </Link>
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
