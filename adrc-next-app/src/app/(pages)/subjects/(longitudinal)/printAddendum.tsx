import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import NACCForm from "@/components/pdfs/Longitudinal_Addenum";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AddendumData, DefaultAddendumData } from "@/lib/types";

export function PrintButton_2({ subject_id }: { subject_id: number }) {
  const current_datestr = new Date().toLocaleDateString().replace(/\//g, "-");
  const [data, setData] = useState<AddendumData>(DefaultAddendumData);
  const filename = `Addendum_${current_datestr}.pdf`;

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.addendum, DefaultAddendumData).then((responseData) => setData(responseData[0]));
  }, [subject_id]);

  return (
    <div>
      {/* Render PDF in real-time */}
      <PDFViewer width="1600px" height="1080px">
        <NACCForm data={data} />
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
