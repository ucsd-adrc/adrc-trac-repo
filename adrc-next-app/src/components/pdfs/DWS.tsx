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
    fontSize: 9,
    color: "darkblue",
    width: 200,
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
    fontSize: 9,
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
});

export function FormField({ label, input = "" }: { label: string; input?: string }) {
  return (
    <View style={styles.rowFormField}>
      <Text style={[styles.label, { paddingLeft: "5" }]}>{label}</Text>
      <Text style={styles.inputBox}>{input}</Text>
    </View>
  );
}
export function SubTitle({ title }: { title: string }) {
  return (
    <Text style={{ fontSize: 14, marginBottom: 20, backgroundColor: "darkblue", color: "white", padding: 2 }}>
      {title}
    </Text>
  );
}
export function HeaderSection({ data }: { data: DWSData }) {
  return (
    <View style={[styles.col, { marginBottom: 20 }]}>
      <FormField label="ADRC ID:" input={String(data.adrc_long_id)} />
      <FormField label="Visit Date:" input={data.exam_date} />
      <FormField label="ADRC Visit #:" input={String(data.yr_in_study)} />
      <FormField label="Participant Initials:" input={data.initials} />
      <FormField label="Coordinator/EXMRID:" input={data.coordinator} />
    </View>
  );
}
export function TableCell({ text }: { text: string }) {
  return (
    <Text
      style={{
        fontSize: 9,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderColor: "black",
        paddingHorizontal: 8,
        paddingVertical: 6,
        display: "flex",
        flexDirection: "row",
        flexGrow: 1,
        width: "100%",
      }}
    >
      {text}
    </Text>
  );
}
export function TableHeaderCell({ text }: { text: string }) {
  return (
    <Text
      style={{
        fontSize: 9,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderColor: "black",
        backgroundColor: "#3B5FBF",
        color: "white",
        paddingHorizontal: 8,
        paddingVertical: 6,
        display: "flex",
        flexDirection: "row",
        flexGrow: 1,
        width: "100%",
      }}
    >
      {text}
    </Text>
  );
}
export function TableHeaderRow({ cells }: { cells: string[] }) {
  return (
    <View style={{ display: "flex", flexDirection: "row", width: "100%" }}>
      {cells.map((text, index) => {
        return <TableHeaderCell key={index} text={text} />;
      })}
    </View>
  );
}
export function TableRow({ cells }: { cells: string[] }) {
  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        width: "100%",
        borderColor: "black",
      }}
    >
      {cells.map((text, index) => {
        return <TableCell key={index} text={text} />;
      })}
    </View>
  );
}
export function Table({ header, data }: { header?: string[]; data: string[][] }) {
  return (
    <View style={{ display: "flex", flexDirection: "column", borderLeftWidth: 1, borderTopWidth: 1, marginBottom: 20 }}>
      {header && <TableHeaderRow cells={header} />}
      {data.map((rowdata, index) => (
        <TableRow key={index} cells={rowdata} />
      ))}
    </View>
  );
}

export default function DWS({ data, protocol_data }: { data: DWSData; protocol_data: ProtocolAssignedData[] }) {
  const currentDate = new Date().toLocaleDateString();
  const DemographicsTableData = [
    ["Age: " + data.age, "Education Years: " + data.education_level, "Gender: " + data.demographic_gender],
    [
      "Language of Testing: " + data.demographic_language_testing,
      "Veteran: " + data.veteran,
      "Occupation: " + data.subject_occupation,
    ],
    [
      "Informant Relationship: " + data.relationship_with_subject,
      "Agree to Surrogate: " + data.demographic_agree_consent_surrogate_signed,
      "Referral Source: " + data.recruitment_referral,
    ],
  ];
  const ConditionTableHeader = ["Condition", "Yes/No", "Details"];
  const ConditionTableData = [
    ["Stroke", "No", ""],
    ["Cancer", "", ""],
    ["Diabetes Insulin Dep", "", ""],
    ["Head Injury", "", ""],
    ["Psychiatric Diagnosis", "", ""],
    ["MCI Diagnosis", "", ""],
  ];
  const TreatmentTableHeader = ["Treatment", "Yes/No", "Details"];
  const TreatmentTableData = [
    ["Disease Modifying", "", ""],
    ["Symptomatic", "", ""],
  ];

  const CognitiveTableHeader = [
    "ADRC Visit /#",
    "Date",
    "Subjective Complaint",
    "Clinical Impression",
    "ADRC Diagnosis",
    "MMSE",
    "MoCA",
    "MoCA MIS",
    "T-MoCA",
    "DRS",
    "CDR",
    "Source Protocol",
    "Comment",
  ];
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={{ textAlign: "center", fontSize: 18, marginBottom: 20, color: "darkblue" }}>
          ADRC Longitudinal Study Annual Summary
        </Text>
        {/* Section 1: Header Information */}
        <HeaderSection data={data} />
        {/* Section 2: Demographics */}
        <Table data={DemographicsTableData} />
        {/*Section 3: Concominant Issues/Significant Medical History*/}
        <SubTitle title={"Concominant Issues/Significant Medical History"} />
        <Table header={ConditionTableHeader} data={ConditionTableData} />
        <Table header={TreatmentTableHeader} data={TreatmentTableData} />
        <SubTitle title={"Family History"} />
        <FormField label={"Family Hx of AD or Dementia?"} input={""} />
        <FormField label={"Family Hx Details:"} input={""} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Text style={{ textAlign: "center", fontSize: 18, marginBottom: 20, color: "darkblue" }}>
          ADRC Longitudinal Study Annual Summary
        </Text>
        {/* Section 1: Header Information */}
        <HeaderSection data={data} />
        {/*Section 5: Cognitive Scores Summary*/}
        <SubTitle title={"Cognitive Scores Summary"} />
        <Table header={CognitiveTableHeader} data={[Array(13).fill("")]} />
        {/*Section 6: Biomarker Participation Summary*/}
        <SubTitle title={"Biomarker Participation Summary"} />
        <View style={{ display: "flex", flexDirection: "column", borderLeftWidth: 1, borderTopWidth: 1 }}>
          <TableHeaderRow cells={["Agree to LP:", "Date of Last LP:", "Protocol:", "LP Contraindiction:"]} />
          <TableRow cells={Array(4).fill("")} />
          <TableHeaderRow cells={["Agree to MRI:", "Date of Last MRI:", "Protocol:", "MRI Contraindiction:"]} />
          <TableRow cells={Array(4).fill("")} />
          <View style={{ display: "flex", flexDirection: "row" }}>
            <TableHeaderCell text="Agree to Pet:" />
            <View style={{ display: "flex", flexDirection: "column" }}>
              <TableHeaderRow cells={["Date of Last Amy:", "Protocol:"]} />
              <TableRow cells={Array(2).fill("")} />
              <TableHeaderRow cells={["Date of Last Tau:", "Protocol:"]} />
              <TableRow cells={Array(2).fill("")} />
            </View>
            <View style={{ display: "flex", flexDirection: "column", width: "100%" }}>
              <TableHeaderCell text={"Pet Contraindication:"} />
              <TableCell text={""} />
            </View>
          </View>
          <TableHeaderRow cells={["Agree to Autopsy:", "Autopsy Consent Signed Date:"]} />
          <TableRow cells={Array(2).fill("")} />
          <TableHeaderRow cells={["Agree to Skin Biopsy:", "Date of Last Skin Biopsy:", "Protocol:"]} />
          <TableRow cells={Array(3).fill("")} />
          <TableHeaderRow cells={["Agree to Intervention Trials:", "Date of Enrollment in Last Trial", "Protocol"]} />
          <TableRow cells={Array(3).fill("")} />
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <Text style={{ textAlign: "center", fontSize: 18, marginBottom: 20, color: "darkblue" }}>
          ADRC Longitudinal Study Annual Summary
        </Text>
        {/* Section 1: Header Information */}
        <HeaderSection data={data} />
        {/*Section 7: Feedback Preferences*/}
        <SubTitle title={"Feedback Preferences"} />
        <FormField label={"Participant wants to know Dx:"} input={""} />
        <FormField label={"Participant wants to know Neuropsych:"} input={""} />
        <FormField label={"Participant wants to know biomarker results:"} input={""} />
        <FormField label={"Participant feedback to:"} input={""} />
      </Page>
    </Document>
  );
}
