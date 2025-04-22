import { ENDPOINTS } from "@/app/constants";
import { NursingLabelTemplate } from "@/components/pdfs/MailingListTemplate";
import { getData, getDataByID } from "@/lib/functions";
import { DefaultNursingLabelData, NursingLabelData, VisitsData } from "@/lib/types";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { CellContext } from "@tanstack/react-table";
import { ValueOf } from "next/dist/shared/lib/constants";
import { useEffect, useState } from "react";

export function LabelsPDFButton({ row }: CellContext<VisitsData, unknown>) {
  const [data, setData] = useState<NursingLabelData[]>([]);
  const [ready, setReady] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleClick = () => {
    getDataByID(row.original.subject_id, ENDPOINTS.nursing_label, DefaultNursingLabelData, {
      yrInStudy: row.original.yr_in_study.toString(),
    }).then((responseData) => {
      setData(responseData);
      setFileName(
        `ADRClongid_${responseData[0].adrc_long_id ?? 0}_visit_${row.original.yr_in_study}_neuro_page_label.pdf`,
      );
      setReady(true);
    });
  };

  return (
    <div>
      <section id="PrintButtons">
        <button className="btn flex border-gray-300 px-2 " onClick={handleClick}>
          Label
        </button>
      </section>
      {ready && (
        <PDFDownloadLink document={<NursingLabelTemplate entries={data} />} fileName={fileName}>
          {({ url, loading }) => {
            if (ready && !loading && url) {
              setReady(false);
              const a = document.createElement("a");
              a.href = url;
              a.download = fileName;
              a.click();
            }
            return null;
          }}
        </PDFDownloadLink>
      )}
    </div>
  );
}
