import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { AutopsyReportPdf } from '@/components/ui/ReportPDF';
import { FILENAMES } from '@/app/constants';

export function PrintButton({
  subject_id
}: {
  subject_id: number
}) {
  return (
    <PDFDownloadLink 
      document={ <AutopsyReportPdf subject_id={subject_id} /> } 
      fileName={ FILENAMES.autopsy_report }
    >
      {({ blob, url, loading, error }) => (
        // Conditionally render based on loading state
        <button className="bg-white text-black font-semibold py-3 w-[12rem] border border-gray-400 rounded shadow">
          {loading ? 'Loading document...' : 'Print Autopsy Report'}
        </button>
      )}
    </PDFDownloadLink>
  );
};