import React from "react";
import AddenumPDF from "@/components/pdfs/ADRCContactInformation";
import { AdrcContactData, DefaultAdrcContactData } from "@/lib/types";

import { ENDPOINTS } from "@/app/constants";
import { ReportButton } from "@/components/Reportbutton/ReportButton";

export function AddendumButton({ subject_id }: { subject_id: number }) {
  return (
    <ReportButton
      subject_id={subject_id}
      endpoints={[
        {
          key: "adrccontact",
          url: ENDPOINTS.adrccontact,
          defaultData: DefaultAdrcContactData, // Default data specific to Addendum
          processResponse: (responseData) => responseData[0], // Use the first element
        },
      ]}
      fileNameTemplate={(data) => `Addendum_${data.adrccontact.adrc_long_id}_${null}.pdf`}
      label="Print A1 Addendum"
      documentComponent={(data) => <AddenumPDF data={data.adrccontact} />}
    />
  );
}
