import React from "react";
import { AddendumData, DefaultAddendumData } from "@/lib/types";
import AddenumPDF from "@/components/pdfs/ADRCContactInformation";
import { ENDPOINTS } from "@/app/constants";
import { ReportButton } from "@/components/Reportbutton/ReportButton";

export function AddendumButton({ subject_id }: { subject_id: number }) {
  return (
    <ReportButton
      subject_id={subject_id}
      endpoints={[
        {
          key: "addendum",
          url: ENDPOINTS.addendum,
          defaultData: DefaultAddendumData, // Default data specific to Addendum
          processResponse: (responseData) => responseData[0], // Use the first element
        },
      ]}
      fileNameTemplate={(data) => `Addendum_${data.addendum.adrc_long_id}_${null}.pdf`}
      label="Print A1 Addendum"
      documentComponent={(data) => <AddenumPDF />}
    />
  );
}
