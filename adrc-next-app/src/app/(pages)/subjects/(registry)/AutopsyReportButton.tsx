import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import AutopsyReport from "@/components/pdfs/AutopsyReport";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AutopsyReportData, DefaultAutopsyReportData } from "@/lib/types";

export function AutopsyReportButton({ subject_id }: { subject_id: number }) {
  const [data, setData] = useState<AutopsyReportData>(DefaultAutopsyReportData);
  const [title, setTitle] = useState("");
  const filename = `autopsy_report_${data.adrc_long_id}.pdf`;

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.autopsy, DefaultAutopsyReportData).then((responseData) => {
      const newData = responseData[0];
      setData(newData);
      if (!newData.id) {
        setTitle("No Report Data Available");
      } else {
        setTitle("Download Autopsy Report PDF");
      }
    });
  }, [subject_id]);

  return (
    <PDFDownloadLink document={<AutopsyReport data={data} />} fileName={filename}>
      {({ blob, url, loading, error }) => (
        // Conditionally render based on loading state
        <button title={title} disabled={!data.id} className="btn bg-gray-100 p-3 disabled:text-gray-400">
          {loading ? "Loading document..." : "Print Autopsy Report"}
        </button>
      )}
    </PDFDownloadLink>
  );
}
