'use client'
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import Dropdown from "@/components/ui/dropdown";
import { ComponentProps, HTMLAttributes, HTMLProps, forwardRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SubjectReportData, columns } from "./columns";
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
      <main>
        <div className="mx-5 py-5 space-y-5">
          <section id="reportHeader" className="flex gap-5 items-center justify-between">
            <h2>Work In Progress</h2>
          </section>
        </div>
      </main>
    );
  }