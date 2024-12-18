import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AddendumData, DefaultAddendumData } from "@/lib/types";
import AddenumPDF from "@/components/pdfs/ADRCContactInformation";
import { AdrcContactData, DefaultAdrcContactData } from "@/lib/types";

export function AddendumButton({ subject_id }: { subject_id: number }) {
  const [data, setData] = useState<AdrcContactData>(DefaultAdrcContactData);
  const filename = `Addendum_${data.adrc_long_id}_${null}.pdf`;

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.adrccontact, DefaultAdrcContactData).then((responseData) =>
      setData(responseData[0]),
    );
  }, [subject_id]);

  return (
    <div>
      <PDFDownloadLink document={<AddenumPDF data={data} />} fileName={filename}>
        {({ blob, url, loading, error }) => (
          // Conditionally render based on loading state
          <section id="PrintButtons" className="flex justify-start">
            <button className="btn btn-padding self-end">
              {loading ? "Loading document..." : "Print A1 Addendum"}
            </button>
          </section>
        )}
      </PDFDownloadLink>
    </div>
  );
}
