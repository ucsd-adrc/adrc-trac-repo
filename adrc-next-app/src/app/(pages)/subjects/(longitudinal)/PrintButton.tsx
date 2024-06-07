import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import DWS from "@/components/pdfs/DWS";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AutopsyReportData, DefaultAutopsyReportData } from "@/lib/types";

export function PrintButton({ subject_id }: { subject_id: number }) {
  const current_datestr = new Date().toLocaleDateString().replace(/\//g, "-");
  const [data, setData] = useState<AutopsyReportData>(DefaultAutopsyReportData);
  const filename = `DWS_${data.last_name}_${data.first_name}_${data.middle_name}_${current_datestr}.pdf`;

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.autopsy, DefaultAutopsyReportData).then((responseData) =>
      setData(responseData[0]),
    );
  }, [subject_id]);

  return (
    <div>
      {/* Render PDF in real-time */}
      <PDFViewer width="1600px" height="1080px">
        <DWS />
      </PDFViewer>
    </div>
    /*
    <PDFDownloadLink document={<DWS />} fileName={filename}>
      {({ blob, url, loading, error }) => (
        // Conditionally render based on loading state
        <button className="w-[12rem] rounded border border-gray-400 bg-white py-3 font-semibold text-black shadow">
          {loading ? "Loading document..." : "Print DWS Report"}
        </button>
      )}
    </PDFDownloadLink>
    */
  );
}
