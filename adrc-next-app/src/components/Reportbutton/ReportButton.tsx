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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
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
      } catch (err) {
        console.error("Failed to fetch data for ReportButton:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [subject_id, endpoints]);

  if (loading) {
    return (
      <div className="btn btn-padding self-end">
        <p>Loading report data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-12 items-center justify-center text-red-500">
        <p>Failed to load report data. Please try again.</p>
      </div>
    );
  }

  const fileName = fileNameTemplate(data);

  return (
    <PDFDownloadLink document={documentComponent(data)} fileName={fileName}>
      {({ blob, url, loading: pdfLoading, error }) => (
        <section id="PrintButtons" className="flex justify-start">
          <button className="btn btn-padding self-end">{pdfLoading ? "Preparing document..." : label}</button>
        </section>
      )}
    </PDFDownloadLink>
  );
}
