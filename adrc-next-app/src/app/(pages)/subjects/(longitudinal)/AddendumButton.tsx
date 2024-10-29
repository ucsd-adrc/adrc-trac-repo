import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AddendumData, DefaultAddendumData } from "@/lib/types";
import AddenumPDF from "@/components/pdfs/ADRCContactInformation";

export function AddendumButton({ subject_id }: { subject_id: number }) {
  const [data, setData] = useState<AddendumData>(DefaultAddendumData);
  const [title, setTitle] = useState("");
  const filename = `Addendum_${data.adrc_long_id || "N/A"}.pdf`;

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getDataByID(subject_id, ENDPOINTS.addendum, DefaultAddendumData);
        const addendumData = response[0];
        setData(addendumData);

        // Set title based on data availability
        setTitle(addendumData?.id ? "Download A1 Addendum PDF" : "No Report Data Available");
      } catch (error) {
        console.error("Error fetching addendum data:", error);
        setTitle("Error loading data");
      }
    }

    fetchData();
  }, [subject_id]);

  return (
    <PDFDownloadLink document={<AddenumPDF />} fileName={filename}>
      {({ blob, url, loading, error }) => (
        // Conditionally render based on loading state
        <section id="PrintButtons" className="flex justify-start">
          <button title={title} disabled={!data.id} className="btn bg-gray-100 p-3 disabled:text-gray-400">
            {loading ? "Loading document..." : "Print A1 Addendum"}
          </button>
        </section>
      )}
    </PDFDownloadLink>
  );
}
