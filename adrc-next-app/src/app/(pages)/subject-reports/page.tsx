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

function SchedulingBeata({ className }: { className?: string | undefined }) {
  return (
    <button
      title="download scheduling beata csv"
      type="button"
      className={className}
      onClick={() => {
        getData<SchedulingBeataData>(ENDPOINTS.scheduling_beata_qa, DefaultSchedulingBeataData)
          .then(convertToCSV)
          .then(window.open);
      }}
    >
      Beata&apos;s Scheduling Query
    </button>
  );
}

function BeataAlgorithm({ className }: { className?: string | undefined }) {
  return (
    <button
      title="download beata algorithm csv"
      type="button"
      className={className}
      onClick={() => {
        getData<BeataAlgorithmData>(ENDPOINTS.beata_algorithm_qa, DefaultBeataAlgorithm)
          .then(convertToCSV)
          .then(window.open);
      }}
    >
      Algorithm
    </button>
  );
}

function ConsentAutopsy({ className }: { className?: string | undefined }) {
  return (
    <button
      title="download scheduling beata csv"
      type="button"
      className={className}
      onClick={() => {
        getData<ConsentAutopsyData>(ENDPOINTS.consent_autopsy_qa, DefaultConsentAutopsyData)
          .then(convertToCSV)
          .then(window.open);
      }}
    >
      Autopsy Consents
    </button>
  );
}
