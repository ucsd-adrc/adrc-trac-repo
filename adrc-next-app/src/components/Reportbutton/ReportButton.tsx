import React, { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { getDataByID } from "@/lib/functions";
import { ENDPOINTS } from "@/app/constants";

// Generalized component for rendering a PDF download button for any report
interface ReportButtonProps {
  subject_id: number; // ID of the subject whose report data is fetched
  endpoint: (typeof ENDPOINTS)[keyof typeof ENDPOINTS]; // API endpoint specific to the report type
  defaultData: any; // Default data structure used if no data is returned
  DocumentComponent: React.ComponentType<{ data: any }>; // Component rendering the PDF with the fetched data
  filenamePattern: (data: any) => string; // Function to format the filename based on report data
  buttonText: string; // Text displayed on the download button
}

export function ReportButton({
  subject_id,
  endpoint,
  defaultData,
  DocumentComponent,
  filenamePattern,
  buttonText,
}: ReportButtonProps) {
  const [data, setData] = useState(defaultData);
  const [title, setTitle] = useState("");
  const [filename, setFilename] = useState("");

  // Fetches report data whenever the subject_id changes
  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch data from API; expects a single record (response[0])
        const response = await getDataByID(subject_id, endpoint, defaultData);
        const fetchedData = response[0];
        setData(fetchedData);

        // Set button title based on whether data is available
        setTitle(fetchedData?.id ? `Download ${buttonText} PDF` : "No Report Data Available");

        // Generate the filename for the PDF using the provided pattern
        setFilename(filenamePattern(fetchedData));
      } catch (error) {
        console.error(`Error fetching data from ${endpoint}:`, error);
        setTitle("Error loading data"); // Display error title if fetching fails
      }
    }

    fetchData();
  }, [subject_id, endpoint, defaultData, filenamePattern, buttonText]);

  return (
    // PDFDownloadLink generates a downloadable link for the PDF report
    <PDFDownloadLink document={<DocumentComponent data={data} />} fileName={filename}>
      {({ loading }) => (
        // Conditionally render the button with a loading state and disabled state if no data is available
        <button title={title} disabled={!data.id} className="btn bg-gray-100 p-3 disabled:text-gray-400">
          {loading ? "Loading document..." : buttonText}
        </button>
      )}
    </PDFDownloadLink>
  );
}
