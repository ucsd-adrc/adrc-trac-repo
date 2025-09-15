// MyPdfReport.tsx
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { DWSData, ProtocolAssignedData } from "@/lib/types";
import React from "react";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "white",
    padding: 20,
  },
  label: {
    fontWeight: "bold",
    fontSize: 11,
    color: "darkblue",
    width: 120,
    fontStyle: "italic",
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "center",
  },
  rowFormField: {
    flexDirection: "row",
    marginBottom: 5,
  },
  col: {
    flexDirection: "column",
  },
  inputBox: {
    marginLeft: 10,
    padding: 5,
    fontSize: 9,
    width: 60,
  },
  date: {
    position: "absolute",
    top: 20,
    right: 20,
    fontSize: 10,
  },
  table: {
    flexDirection: "column",
    color: "darkblue",
    marginTop: 20,
  },
  tableRow: {
    flexDirection: "row",
    color: "darkblue",
  },
  tableCol: {
    flex: 1,
    borderWidth: 1,
    color: "darkblue",
    borderColor: "#bfbfbf",
    padding: 5,
    fontSize: 8,
  },
  tableHeader: {
    backgroundColor: "#f0f0f0",
    color: "darkblue",
    fontWeight: "bold",
    fontSize: 8,
  },
});

export function FormField({ label, input = "" }: { label: string; input?: string }) {
  return (
    <View style={styles.rowFormField}>
      <Text style={[styles.label, { paddingLeft: "5" }]}>{label}</Text>
      <Text style={styles.inputBox}>{input}</Text>
    </View>
  );
}
export function SubHeading({ title }: { title: string }) {
  return <Text style={{ textAlign: "center", fontSize: 14, marginBottom: 20, color: "darkblue" }}>{title}</Text>;
}

export default function DWS({ data, protocol_data }: { data: DWSData; protocol_data: ProtocolAssignedData[] }) {
  const currentDate = new Date().toLocaleDateString();
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <Text style={{ textAlign: "center", fontSize: 18, marginBottom: 20, color: "darkblue" }}>DWS Cover Page</Text>
        {/* Section 1: Header Information */}
        <View style={styles.col}>
          <FormField label="ADRC ID:" input={String(data.adrc_long_id)} />
          <FormField label="Visit Date:" input={data.exam_date} />
          <FormField label="ADRC Visit #:" input={String(data.yr_in_study)} />
          <FormField label="Participant Initials:" input={data.initials} />
          <FormField label="Coordinator/EXMRID:" input={data.coordinator} />
          {/*<Text style={[styles.label, { paddingLeft: "5", width: 60 }]}>YR:</Text>
          <Text style={styles.inputBox}>{data.yr_in_study}</Text> */}
        </View>

        {/* Section 2: Demographics */}
        <View style={styles.col}>
          <View style={styles.row}>
            <FormField label="Age:" input={String(data.age)} />
            <FormField label="Education Years:" input={String(data.education_level)} />
            <FormField label="Gender:" input={data.demographic_gender} />
          </View>
          <View style={styles.row}>
            <FormField label="Language of Testing:" input={data.demographic_language_testing} />
            <FormField label="Veteran:" input={data.veteran} />
            <FormField label="Occupation:" input={data.subject_occupation} />
          </View>
          <View style={styles.row}>
            <FormField label="Informant Relationship:" input={data.relationship_with_subject} />
            <FormField label="Agree to Surrogate:" input={data.demographic_agree_consent_surrogate_signed} />
            <FormField label="Referral Source:" input={data.recruitment_referral} />
          </View>
        </View>
        {/*Section 3: Concominant Issues/Significant Medical History*/}
        <SubHeading title={"Concominant Issues/Significant Medical History"} />

        {/* Section 3: Exam Dates and Diagnosis */}
        <View style={styles.row}>
          <Text style={[styles.label, { paddingRight: "0" }]}>Exam Date:</Text>
          <Text style={[styles.inputBox, { width: 70 }]}>{data.exam_date}</Text>
          <Text style={[styles.label, { paddingLeft: "10" }]}>Last Psych Date:</Text>
          <Text style={[styles.inputBox, { width: 70 }]}>{data.last_psych_date}</Text>
          <Text style={[styles.label, { paddingLeft: "10" }]}>Last Diagnosis:</Text>
          <Text style={[styles.inputBox, { width: 70 }]}>{data.last_diagnosis}</Text>
        </View>

        {/* Section 3: Status */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Status:</Text>
          <Text style={[styles.inputBox, { width: "auto" }]}>{data.status}</Text>
        </View>

        {/* Section 4: Status Description and Coordinator */}
        <View style={[styles.row, { marginBottom: "50" }]}>
          <Text style={styles.label}>Status Description:</Text>
          <Text style={[styles.inputBox, { paddingRight: "200", marginLeft: "10" }]}>{data.status_description}</Text>
          <Text style={[styles.label, { paddingLeft: "50" }]}>Coordinator:</Text>
          <Text style={[styles.inputBox, { paddingRight: "0", marginLeft: "10" }]}>{data.coordinator}</Text>
        </View>

        {/* Section 5: Recruitment and Referral */}
        <View style={styles.row}>
          <Text style={styles.label}>Recruitment Referral:</Text>
          <Text style={[styles.inputBox, { width: 80 }]}>{data.recruitment_referral}</Text>
        </View>

        {/* Section 6: MRI */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Agree to MRI:</Text>
          <Text style={styles.inputBox}>{data.agree_to_mri}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last MRI:</Text>
          <Text style={styles.inputBox}>{data.last_mri}</Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>MRI Protocol:</Text>
          <Text style={styles.inputBox}>{data.mri_protocol_title}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "25" }]}>
          <Text style={[styles.label]}>Contra MRI:</Text>
          <Text style={[styles.inputBox, { width: "200" }]}>{data.contra_mri}</Text>
          <Text style={[styles.inputBox, { width: "250" }]}>
            {data.demographic_procedure_agree_consent_imaging_note}
          </Text>
        </View>

        {/* Section 7: Lumbar Puncture (LP) */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Agree to LP:</Text>
          <Text style={styles.inputBox}>{data.agree_to_lp}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last LP:</Text>
          <Text style={styles.inputBox}>{data.last_lp}</Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>LP Protocol:</Text>
          <Text style={styles.inputBox}>{data.lp_protocol_title}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "25" }]}>
          <Text style={[styles.label]}>Contra LP:</Text>
          <Text style={[styles.inputBox, { width: "200" }]}>{data.contra_lp}</Text>
          <Text style={[styles.inputBox, { width: "250" }]}>
            {data.demographic_procedure_agree_consent_lumbar_puncture_note}
          </Text>
        </View>

        {/* Section 8: PET*/}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Agree to PET:</Text>
          <Text style={styles.inputBox}>{data.agree_to_pet}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last PET Amyloid:</Text>
          <Text style={styles.inputBox}>{data.last_pet_amy}</Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>Pet Amyloid Protocol:</Text>
          <Text style={styles.inputBox}>{data.pet_amy_protocol_title}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last PET Tau:</Text>
          <Text style={styles.inputBox}>{data.last_pet_tau}</Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>Pet Tau Protocol:</Text>
          <Text style={styles.inputBox}>{data.pet_tau_protocol_title}</Text>
        </View>

        <View style={[styles.row, { marginBottom: "25" }]}>
          <Text style={[styles.label]}>Contra PET:</Text>
          <Text style={[styles.inputBox, { width: "200" }]}>{data.contra_pet}</Text>
          <Text style={[styles.inputBox, { width: "250" }]}>{data.demographic_procedure_agree_consent_pet_note}</Text>
        </View>

        {/* Section 9: Autopsy */}
        <View style={styles.row}>
          <Text style={styles.label}>Agree Autopsy:</Text>
          <Text style={styles.inputBox}>{data.consent_autopsy}</Text>
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        {/* Protocols Assigned */}
        <Text style={{ fontSize: 9, fontWeight: "bold", marginTop: 20, color: "darkblue" }}>Protocols Assigned</Text>
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={styles.tableCol}>Protocol ID</Text>
            <Text style={styles.tableCol}>Status Date</Text>
            <Text style={styles.tableCol}>Status</Text>
          </View>
          {protocol_data.map((protocol, index) => (
            <View style={styles.tableRow} key={index}>
              <Text style={styles.tableCol}>{protocol.protocol_id}</Text>
              <Text style={styles.tableCol}>{protocol.subject_referred_status_date}</Text>
              <Text style={styles.tableCol}>{protocol.subject_referred_status_combo}</Text>
            </View>
          ))}
        </View>

        {/* Date */}
        <Text style={[styles.date, { color: "darkblue" }]}>{currentDate}</Text>
      </Page>
    </Document>
  );
}
