// Popup.tsx
import React from 'react';
type SubjReferredData = {
    ardc_visit_number: string;
    date: string;
    mmse: number;
    moca: number;
    drs: number;
    cdr: number;
    immed_1: number;
    delay_1: number;
    immed_2: number;
    delay_2: number;
    subjective_complaint: string;
    clinical_impression: string;
    adrc_diagnosis: string;
    source_protocol: string;
    comment: string;
  };

  interface PopupProps {
    rowData: SubjReferredData | null;
    togglePopup_display: () => void;
  }

  export function Popup({ togglePopup_display, rowData }: PopupProps) {
    if (!rowData) {
      return null;
    }

  return (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
      <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
        <div className="popup-content">
          <h2>Row Information</h2>
          <p>ardc_visit_number: {rowData.ardc_visit_number}</p>
          <p>Date: {rowData.date}</p>
          
          <button onClick={togglePopup_display}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default Popup;
