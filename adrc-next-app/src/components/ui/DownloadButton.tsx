import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/app/constants";
import { convertToCSV, getData, getDataByID } from "@/lib/functions";
import { ValueOf } from "next/dist/shared/lib/constants";

export type DownloadButtonProps<Data> = {
  className?: string;
  subject_id?: number;
  endpoint: ValueOf<typeof ENDPOINTS>;
  defaultData: Data;
  text: string;
  csv?: boolean;
};

export function DownloadButton<Data extends Object>({
  className,
  subject_id,
  endpoint,
  defaultData,
  text,
  csv,
}: DownloadButtonProps<Data>) {
  // download report data as CSV
  const [csvUrl, setCsvUrl] = useState<string>("");
  const [isDisabled, setIsDisabled] = useState<boolean>(true);
  const [title, setTitle] = useState<string>("");

  useEffect(() => {
    if (csv) {
      const setUrl = async () => {
        const res = await fetch(endpoint, { cache: "no-cache", headers: { "Content-Type": "text/csv" } });
        if (!res.ok) {
          let err = new Error(`Received no data from endpoint ${endpoint}`);
          setTitle(String(err));
          return;
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);

        setCsvUrl(url);
        setIsDisabled(false);
      };
      setUrl();
    } else if (subject_id) {
      getDataByID<Data>(subject_id, endpoint, defaultData)
        .then((data) => (data[0] === defaultData ? convertToCSV(data) : convertToCSV([defaultData, ...data])))
        .then((CSV) => setCsvUrl(CSV))
        .then(() => setIsDisabled(false));
    } else {
      getData<Data>(endpoint, defaultData)
        .then((datalist) => {
          if (datalist.length <= 1) {
            throw new Error(`Received no data from endpoint ${endpoint}`);
          }
          return datalist;
        })
        .then(convertToCSV)
        .then((CSV) => setCsvUrl(CSV))
        .then(() => setIsDisabled(false))
        .catch((err) => {
          setTitle(err);
        });
    }
  }, [endpoint, defaultData]);

  // programatically set CSV download name based off button text
  const downloadName = text
    ?.toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "_");

  return (
    <a
      title={title}
      className={className}
      download={downloadName}
      href={csvUrl}
      onClick={(e) => isDisabled && e.preventDefault()}
      style={
        isDisabled
          ? {
              color: "gray",
              cursor: "not-allowed",
              background: "#30576B",
            }
          : {}
      }
    >
      {text}
    </a>
  );
}
