import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import NACCForm from "@/components/pdfs/Longitudinal_Addenum";
import { PDFViewer } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AddendumData, DefaultAddendumData } from "@/lib/types";

export function AddendumButton({ subject_id }: { subject_id: number }) {
  const current_datestr = new Date().toLocaleDateString().replace(/\//g, "-");
  const [data, setData] = useState<AddendumData>(DefaultAddendumData);
  const filename = `Addendum_${current_datestr}.pdf`;

  useEffect(() => {
    getDataByID(subject_id, ENDPOINTS.addendum, DefaultAddendumData).then((responseData) => setData(responseData[0]));
  }, [subject_id]);

  return (
    <div>
      <PDFDownloadLink document={<NACCForm data={data} />} fileName={filename}>
        {({ blob, url, loading, error }) => (
          // Conditionally render based on loading state
          <section id="PrintButtons" className="flex justify-start">
            <button className="btn btn-padding self-end">
              {loading ? "Loading document..." : "Print Addendum Report"}
            </button>
          </section>
        )}
      </PDFDownloadLink>
    </div>
  );
}
