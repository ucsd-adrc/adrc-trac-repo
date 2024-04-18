"use client";
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import Dropdown from "@/components/ui/dropdown";
import { ComponentProps, HTMLAttributes, HTMLProps, forwardRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SubjectReportData, columns } from "./columns";
import { REPORT_BUTTONS_SUBJECTS, REPORT_BUTTONS_MAILING } from "../../constants";
import Link from "next/link";
import { CHECK_STAFF_CHARACTERISTICS_MAP, ENUM_STATES_ABBREV } from "@/app/constants";

export default function SubjectReports() {
  const [data, setData] = useState<SubjectReportData[]>([]);
  /*useEffect(() => {
      (async () => {
        /*const result = await getData()
        console.log(result)
        setData(result)
      })()
    }, [])*/

  return (
    <main className="min-w-[640px] space-y-5 sm:overflow-auto">
      <section id="reportTitle" className="px-5">
        <div className="flex h-32 items-center border-4 border-double bg-charcoal pt-4 md:pt-12">
          <h1 className="pl-8 text-white">Subject Reports</h1>
          <hr className="mx-8 flex-1 border-2 border-white" />
        </div>
      </section>
      <section id="reportNav" className="px-5">
        <div className="mr-32 inline-block pl-8 pr-8 text-black">
          <h2 className="pl-2">Subject</h2>
          <hr className="m-2 w-64 flex-auto border-2 border-black" />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] ">
            <div className="gap-4 space-y-4 whitespace-nowrap p-2">
              {Object.entries(REPORT_BUTTONS_SUBJECTS).map(([tabName, link]) => {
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
      </section>
    </main>
  );
}
