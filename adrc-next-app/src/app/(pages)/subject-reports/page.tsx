"use client";
import { useEffect, useState } from "react";
import { SubjectReportData } from "./columns";
import { REPORT_BUTTONS_SUBJECTS, REPORT_BUTTONS_MAILING, REPORT_QA, ENDPOINTS } from "../../constants";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { convertToCSV, getData } from "@/lib/functions";
import {
  ReferredLabCountData,
  DefaultReferredLabCountData,
  DefaultSchedulingBeataData,
  SchedulingBeataData,
  ConsentAutopsyData,
  DefaultConsentAutopsyData,
  BeataAlgorithmData,
  DefaultBeataAlgorithm,
} from "@/lib/types";
import { ValueOf } from "next/dist/shared/lib/constants";

export default function SubjectReports() {
  const [data, setData] = useState<SubjectReportData[]>([]);
  /*useEffect(() => {
      (async () => {
        /*const result = await getData()
        console.log(result)
        setData(result)
      })()
    }, [])*/

  const SUBJECT_REPORTS = {
    "Beata's Scheduling Query": SchedulingBeata,
    Algorithm: BeataAlgorithm,
    "Autopsy Consents": ConsentAutopsy,
  };

  const QA_REPORTS = {
    "Procedure Compliance": ProcedureCompliance,
  };

  return (
    <main className="min-w-[640px] space-y-5 sm:overflow-auto">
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
              {Object.entries(SUBJECT_REPORTS).map(([tabName, CustomLink]) => {
                const commonClasses = cn(
                  "btn btn-padding bg-charcoal hover:bg-gunmetal text-white ",
                  tabName.length > 21 ? "whitespace-break-spaces text-center" : "",
                );
                return (
                  <div key={tabName} className="flex-initial space-y-2">
                    <CustomLink className={commonClasses} />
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
              {Object.entries(QA_REPORTS).map(([tabName, CustomLink]) => {
                const commonClasses = cn(
                  "btn btn-padding bg-charcoal hover:bg-gunmetal text-white ",
                  tabName.length > 21 ? "whitespace-break-spaces text-center" : "",
                );
                return (
                  <div key={tabName} className="flex-initial space-y-2">
                    <CustomLink className={commonClasses} />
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

function ProcedureCompliance({ className }: { className?: string | undefined }) {
  const [csvUrl, setCsvUrl] = useState<string>("");

  useEffect(() => {
    getData<ReferredLabCountData>(ENDPOINTS.referred_lab_count, DefaultReferredLabCountData)
      .then(convertToCSV)
      .then((CSV) => setCsvUrl(CSV));
  }, []);

  return (
    <a className={className} download="procedure_compliance.csv" href={csvUrl}>
      Procedure Compliance
    </a>
  );
}

function DownloadButton<Data extends Object>({
  title,
  className,
  endpoint,
  defaultData,
  text
}: {
  title: string,
  className?: string | undefined,
  endpoint: ValueOf<typeof ENDPOINTS>,
  defaultData: Data,
  text?: string | undefined
}) {
  const downloadName = text?.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().replace(/\s+/g, '_');

  return (
    <button
      title={title}
      type="button"
      className={className}
      onClick={() => {
        getData<Data>(endpoint, defaultData)
          .then(convertToCSV)
          .then((csvData) => {
          const blob = new Blob([csvData], { type: 'text/csv' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${downloadName}`;
          a.click();
        });
      }}
    >
      {text}
    </button>
  );
}

function SchedulingBeata({ className }: { className?: string | undefined }) {
  return (
    <DownloadButton 
      title="download scheduling beata csv" 
      className={className}
      endpoint={ENDPOINTS.scheduling_beata_qa}
      defaultData={DefaultSchedulingBeataData}
      text="Beata's Scheduling Query">
    </DownloadButton>
  );
}

function BeataAlgorithm({ className }: { className?: string | undefined }) {
  return (
    <DownloadButton 
      title="download beata algorithm csv" 
      className={className}
      endpoint={ENDPOINTS.beata_algorithm_qa}
      defaultData={DefaultBeataAlgorithm}
      text="Algorithm">
    </DownloadButton>
  );
}

function ConsentAutopsy({ className }: { className?: string | undefined }) {
  return (
    <DownloadButton 
      title="download scheduling beata csv" 
      className={className}
      endpoint={ENDPOINTS.consent_autopsy_qa}
      defaultData={DefaultConsentAutopsyData}
      text="Autopsy Consents">
    </DownloadButton>
  );
}
