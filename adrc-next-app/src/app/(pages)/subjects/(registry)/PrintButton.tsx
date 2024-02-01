import React, { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PdfReport from './PdfReport';

const PrintButton: React.FC = () => {
  const [subjectId, setSubjectId] = useState<number>(1);
  return (
    <div>
    <input
      type="number"
      placeholder="Enter Subject ID"
      value={subjectId}
      onChange={(e) => setSubjectId(Number(e.target.value))}
    />

          {/* PDF Download Link */}
          <PDFDownloadLink document={<PdfReport subject_id={subjectId}  />} fileName="autopsy_report.pdf">
        {({ blob, url, loading, error }) => (
          // Conditionally render based on loading state
          <button className="bg-white text-black font-semibold py-3 w-[12rem] border border-gray-400 rounded shadow">
            {loading ? 'Loading document...' : 'Print Autopsy Report'}
          </button>
        )}
      </PDFDownloadLink>
    </div>
  );
};

export default PrintButton;