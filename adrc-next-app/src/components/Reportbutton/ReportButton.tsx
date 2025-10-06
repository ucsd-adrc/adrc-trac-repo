import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { getDataByID } from "@/lib/functions";
import { ENDPOINTS } from "@/app/constants";

type ValueOf<T> = T[keyof T];

type Endpoint<T> = {
  key: string;
  url: ValueOf<typeof ENDPOINTS>;
  defaultData: T;
  processResponse?: (responseData: any) => T; // Optional processing function
};

type ReportButtonProps<TData> = {
  subject_id: number;
  endpoints: Endpoint<any>[]; // Accept endpoints with different types
  fileNameTemplate: (data: Record<string, any>) => string;
  label: string;
  documentComponent: (data: Record<string, any>) => JSX.Element;
};

export function ReportButton<TData>({
  subject_id,
  endpoints,
  fileNameTemplate,
  label,
  documentComponent,
}: ReportButtonProps<TData>) {
  const [data, setData] = useState<Record<string, any>>({});
  const [ready, setReady] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const handleClick = async () => {
    const results = await Promise.all(
      endpoints.map(async (endpoint) => {
        const responseData = await getDataByID(subject_id, endpoint.url, endpoint.defaultData);
        return {
          key: endpoint.key,
          data: endpoint.processResponse ? endpoint.processResponse(responseData) : responseData[0],
        };
      }),
    );

    // Consolidate results into a single `data` object
    const newData = results.reduce(
      (acc, { key, data }) => {
        acc[key] = data;
        return acc;
      },
      {} as Record<string, any>,
    );

    setData(newData);
    setFileName(fileNameTemplate(newData));
    setReady(true);
  };

  return (
    <>
      <section id="PrintButtons" className="flex justify-start">
        <button className="btn btn-padding self-end" onClick={handleClick}>
          {label}
        </button>
      </section>
      {ready && (
        <PDFDownloadLink document={documentComponent(data)} fileName={fileName}>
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
    </>
  );
}
