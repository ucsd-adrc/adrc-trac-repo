import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { toast } from "sonner";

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

async function getDataByIDNoDefault<Data>(id: number | string, endpoint: ValueOf<typeof ENDPOINTS>, defaultData: Data) {
  const url = `${endpoint}/${id}`;
  const response = await fetch(url, { cache: "no-cache" }).catch((err) => {
    console.error(err);
    throw new Error(err);
  });

  // throw error on failure
  if (!response?.ok) {
    let err = `Failed to fetch ${url}: ${response?.status}`;
    console.error(err);
    throw new Error(err);
  }

  // retrieve entire JSON resonse
  const json: Promise<{ data: Data[] }> = await response?.json();

  // retrieve data from response
  const data = (await json)?.data;

  // check for empty list (return default otherwise)
  if (!data.length) {
    return [defaultData];
  }

  // return serversideprop (data)
  return data;
}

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
    const toastId = toast.loading("Fetching report...");
    try {
      const results = await Promise.all(
        endpoints.map(async (endpoint) => {
          const responseData = await getDataByIDNoDefault(subject_id, endpoint.url, endpoint.defaultData);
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

      toast.success(`Fetched report`, {
        id: toastId,
      });
    } catch (error) {
      toast.error("Failed to fetch report. Please try again.", {
        id: toastId,
      });
      console.error("Error fetching report", error);
    }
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
