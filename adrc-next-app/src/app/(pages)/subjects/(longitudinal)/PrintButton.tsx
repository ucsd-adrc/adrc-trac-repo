import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import DWS from "@/components/pdfs/DWS";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { DWSData, DefaultDWSData, ProtocolAssignedData, DefaultProtocolAssignedData } from "@/lib/types";

export function PrintButton({ subject_id }: { subject_id: number }) {
  const [data, setData] = useState<DWSData>(DefaultDWSData);
  const [protocolData, setProtocolData] = useState<ProtocolAssignedData[]>([DefaultProtocolAssignedData]);
  const [title, setTitle] = useState("");
  const filename = `DWS_${data.adrc_long_id}_${data.yr_in_study}.pdf`;

  useEffect(() => {
    async function fetchData() {
      try {
        const protocolResponse = await getDataByID(subject_id, ENDPOINTS.Protocol_DWS, DefaultProtocolAssignedData);
        setProtocolData(protocolResponse);

        const dwsResponse = await getDataByID(subject_id, ENDPOINTS.DWS, DefaultDWSData);
        const dwsData = dwsResponse[0];
        setData(dwsData);

        // Set title based on availability of data
        setTitle(dwsData?.id ? "Download DWS Report PDF" : "No Report Data Available");
      } catch (error) {
        console.error("Error fetching data:", error);
        setTitle("Error loading data");
      }
    }

    fetchData();
  }, [subject_id]);

  return (
    <PDFDownloadLink document={<DWS data={data} protocol_data={protocolData} />} fileName={filename}>
      {({ blob, url, loading, error }) => (
        // Conditionally render based on loading state
        <button title={title} disabled={!data.id} className="btn bg-gray-100 p-3 disabled:text-gray-400">
          {loading ? "Loading document..." : "Print DWS Report"}
        </button>
      )}
    </PDFDownloadLink>
  );
}
