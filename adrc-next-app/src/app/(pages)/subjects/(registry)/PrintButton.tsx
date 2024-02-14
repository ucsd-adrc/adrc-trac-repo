import React, { useEffect, useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import AutopsyReport from '@/components/pdfs/AutopsyReport';
import { ENDPOINTS } from '@/app/constants';
import { getDataByID } from '@/lib/functions';
import { AutopsyReportData, DefaultAutopsyReportData } from '@/lib/types';

export function PrintButton({
  subject_id
}: {
  subject_id: number
}) {
  const current_datestr = new Date().toLocaleDateString().replace(/\//g, '-')
  const [data, setData] = useState<AutopsyReportData>(DefaultAutopsyReportData)
  const filename = `autopsy_report_${data.last_name}_${data.first_name}_${data.middle_name}_${current_datestr}.pdf`

  useEffect(() => {
    getDataByID(
      subject_id,
      ENDPOINTS.autopsy,
      DefaultAutopsyReportData
    ).then(
      responseData => setData(responseData[0])
    )
  }, [subject_id])

  return (
    <PDFDownloadLink 
      document={ <AutopsyReport data={data} /> } 
      fileName={ filename }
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