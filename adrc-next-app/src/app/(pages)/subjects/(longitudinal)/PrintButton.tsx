import React from "react";
import { DWSData, DefaultDWSData, ProtocolAssignedData, DefaultDWSProtocolAssignedData } from "@/lib/types";
import DWS from "@/components/pdfs/DWS";
import { ENDPOINTS } from "@/app/constants";
import { ReportButton } from "@/components/Reportbutton/ReportButton";

export function PrintButton({ subject_id }: { subject_id: number }) {
  return (
    <ReportButton
      subject_id={subject_id}
      endpoints={[
        {
          key: "dws",
          url: ENDPOINTS.DWS,
          defaultData: DefaultDWSData, // Specific to DWS
          processResponse: (responseData) => responseData[0], // Use only the first element
        },
        {
          key: "protocol",
          url: ENDPOINTS.Protocol_DWS,
          defaultData: [DefaultDWSProtocolAssignedData], // Specific to ProtocolAssignedData
          processResponse: (responseData) => responseData, // Use the entire response
        },
      ]}
      fileNameTemplate={(data) => `DWS_${data.dws.adrc_long_id}_${data.dws.yr_in_study}.pdf`}
      label="Print DWS Report"
      documentComponent={(data) => <DWS data={data.dws} protocol_data={data.protocol} />}
    />
  );
}
