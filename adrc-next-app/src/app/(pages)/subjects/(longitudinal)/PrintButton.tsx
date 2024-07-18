import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import DWS from "@/components/pdfs/DWS";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { DWSData, DefaultDWSData, ProtocolAssignedData, DefaultProtocolAssignedData } from "@/lib/types";

export function PrintButton({ subject_id }: { subject_id: number }) {
  const current_datestr = new Date().toLocaleDateString().replace(/\//g, "-");
  const [data, setData] = useState<DWSData>(DefaultDWSData);
  const filename = `DWS_${current_datestr}.pdf`;

  const [protocol_data, protocol_setData] = useState<ProtocolAssignedData>(DefaultProtocolAssignedData);

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.Protocol_DWS, DefaultProtocolAssignedData).then((responseData) =>
      protocol_setData(responseData[0]),
    );
  }, [subject_id]);

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.DWS, DefaultDWSData).then((responseData) => setData(responseData[0]));
  }, [subject_id]);

  return (
    <div>
      {/* Render PDF in real-time */}
      <PDFViewer width="1600px" height="1080px">
        <DWS data={data} protocol_data={[protocol_data]} />
      </PDFViewer>
    </div>
    /*

    <PDFDownloadLink document={<DWS data={data} />} fileName={filename}>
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
