import React from "react";
import { ReportButton } from "@/components/Reportbutton/ReportButton";
import { DefaultParticipantReportData } from "@/lib/types";
import ParticipantReport from "./ParticipantReport";
import { ENDPOINTS } from "@/app/constants";

export function PreviewReportButton({ subject_id }: { subject_id: number }) {
  return (
    <ReportButton
      subject_id={subject_id}
      endpoints={[
        {
          key: "participant",
          url: ENDPOINTS.participant,
          defaultData: DefaultParticipantReportData,
          processResponse: (responseData) => responseData[0],
        },
      ]}
      fileNameTemplate={(data) => `rpt_${data.participant.adrc_long_id}_${data.participant.yr_in_study}.pdf`}
      label="Participant Summary Sheet"
      documentComponent={(data) => <ParticipantReport subject_id={subject_id} data={data.participant} />}
    />
  );
}
