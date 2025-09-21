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
    fontSize: 12,
    color: "black",
  },
  inputBox: {
    marginLeft: 10,
    fontSize: 12,
    borderBottom: 1,
    borderBottomColor: "black",
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 20,
    color: "black",
  },
  bold: {
    fontFamily: "Helvetica-Bold",
    fontWeight: "bold",
  },
});

export function FormField({
  label,
  input = "",
  isFirstInRow = false,
  customWidth,
}: {
  label: string;
  input?: string;
  isFirstInRow?: boolean;
  customWidth?: string;
}) {
  return (
    <View style={[{ display: "flex", flexDirection: "row" }, customWidth ? { width: customWidth } : { flexGrow: 1 }]}>
      <Text style={[styles.label, !isFirstInRow ? { paddingLeft: 10 } : {}]}>{label}</Text>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          marginLeft: 2,
          fontSize: 12,
          borderBottom: 1,
          borderBottomColor: "black",
          flexGrow: 1,
        }}
      >
        <Text style={{ marginLeft: 10 }}>{input}</Text>
      </View>
    </View>
  );
}
export function TextArea({ label, input }: { label: string; input: string }) {
  return (
    <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Text style={[styles.label]}>{label}</Text>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          flexGrow: 1,
          fontSize: 12,
          height: 100,
          border: 1,
          borderColor: "black",
        }}
      >
        <Text style={{ marginLeft: 10 }}>{input}</Text>
      </View>
    </View>
  );
}
export function SubTitle({ title }: { title: string }) {
  return (
    <Text
      style={{
        fontSize: 14,
        marginBottom: 20,
        backgroundColor: "#3254A4",
        color: "white",
        padding: 6,
        fontWeight: "bold",
      }}
    >
      {title}
    </Text>
  );
}
export function HeaderSection({ data }: { data: DWSData }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <View style={{ display: "flex", flexDirection: "row", flexGrow: 1, marginBottom: 10 }}>
        <FormField label="ADRC ID:" input={String(data.adrc_long_id)} isFirstInRow={true} />
        <FormField label="Visit Date:" input={new Date(data.exam_date).toLocaleDateString()} />
        <FormField label="ADRC Visit #:" input={String(data.yr_in_study)} />
      </View>
      <View style={{ display: "flex", flexDirection: "row", flexGrow: 1, marginBottom: 10 }}>
        <FormField label="Participant Initials:" input={data.initials} isFirstInRow={true} customWidth="150px" />
        <FormField label="Coordinator/EXMRID:" input={data.coordinator} />
      </View>
    </View>
  );
}
export function TableCell({ text, customWidth }: { text: string; customWidth?: string }) {
  return (
    <Text
      style={[
        {
          borderRightWidth: 1,
          borderBottomWidth: 1,
          borderColor: "black",
          paddingHorizontal: 6,
          paddingVertical: 4,
          display: "flex",
          flexDirection: "row",
          flexGrow: 1,
          width: customWidth || "100%",
          overflow: "hidden",
        },
      ]}
    >
      {text ? text : " "}
    </Text>
  );
}
export function TableHeaderCell({ text, customWidth }: { text: string; customWidth?: string }) {
  return (
    <Text
      style={{
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderColor: "black",
        backgroundColor: "#3B5FBF",
        color: "white",
        paddingHorizontal: 6,
        paddingVertical: 4,
        display: "flex",
        flexDirection: "row",
        flexGrow: 1,
        width: customWidth || "100%",
      }}
    >
      {text}
    </Text>
  );
}
export function TableHeaderRow({ cells, customWidths }: { cells: string[]; customWidths?: string[] }) {
  return (
    <View style={{ display: "flex", flexDirection: "row", width: "100%" }}>
      {cells.map((text, index) => {
        return <TableHeaderCell key={index} text={text} customWidth={customWidths && customWidths[index]} />;
      })}
    </View>
  );
}
export function TableRow({ cells, customWidths }: { cells: string[]; customWidths?: string[] }) {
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
        return <TableCell key={index} text={text} customWidth={customWidths && customWidths[index]} />;
      })}
    </View>
  );
}
export function Table({
  header,
  data,
  customStyle = {},
  customWidths,
}: {
  header?: string[];
  data: string[][];
  customStyle?: {};
  customWidths?: string[];
}) {
  return (
    <View
      style={[
        customStyle,
        { display: "flex", flexDirection: "column", borderLeftWidth: 1, borderTopWidth: 1, marginBottom: 20 },
      ]}
    >
      {header && <TableHeaderRow cells={header} customWidths={customWidths} />}
      {data.map((rowdata, index) => (
        <TableRow key={index} cells={rowdata} customWidths={customWidths} />
      ))}
    </View>
  );
}

export default function DWS({ data, protocol_data }: { data: DWSData; protocol_data: ProtocolAssignedData[] }) {
  console.log(data);
  const DemographicsTableData = [
    [
      `Age:\n${data.age || " "}`,
      `Education Years:\n${data.education_level || " "}`,
      `Gender:\n${data.demographic_gender || " "}`,
    ],
    [
      `Language of Testing:\n${data.demographic_language_testing || " "}`,
      `Veteran:\n${data.veteran || " "}`,
      `Occupation:\n${data.subject_occupation || " "}`,
    ],
    [
      `Informant Relationship:\n${data.relationship_with_subject || " "}`,
      `Agree to Surrogate:\n${data.demographic_agree_consent_surrogate_signed || " "}`,
      `Referral Source:\n${data.recruitment_referral}`,
    ],
  ];
  const ConditionTableHeader = ["Condition", "Yes/No", "Details"];
  const ConditionTableData = [
    ["Stroke", data.ms_stroke, data.ms_stroke_memo],
    ["Cancer", data.ms_cancer, data.ms_cancer_memo],
    ["Diabetes Insulin Dep", data.ms_diabetes_insulindep, "N/A"],
    ["Head Injury", data.ms_headtraum_wloss, data.ms_trauma_comment],
    ["Psychiatric Diagnosis", data.ms_psychiatric_dx, data.ms_psychiatric_dx_memo],
    ["Dementia Diagnosis", data.ms_dementia_dx, data.ms_dementia_dx_memo],
    ["MCI Diagnosis", data.ms_mci_dx, data.ms_mci_dx_memo],
  ];
  const TreatmentTableHeader = ["Treatment", "Yes/No", "Details"];
  const TreatmentTableData = [
    ["Disease Modifying", data.ad_disease_modifying, data.ad_disease_modifying_memo],
    ["Symptomatic", data.ad_symptomatic, data.ad_symptomatic_memo],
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
        <Text style={styles.title}>ADRC Longitudinal Study Annual Summary</Text>
        {/* Section 1: Header Information */}
        <HeaderSection data={data} />
        {/* Section 2: Demographics */}
        <Table data={DemographicsTableData} customStyle={{ fontSize: 12 }} />
        {/*Section 3: Concominant Issues/Significant Medical History*/}
        <SubTitle title={"Concominant Issues/Significant Medical History"} />
        <Table
          header={ConditionTableHeader}
          data={ConditionTableData}
          customWidths={["300px", "120px", "100%"]}
          customStyle={{ fontSize: 12 }}
        />
        <Table
          header={TreatmentTableHeader}
          data={TreatmentTableData}
          customWidths={["300px", "120px", "100%"]}
          customStyle={{ fontSize: 12 }}
        />
        <SubTitle title={"Family History"} />
        <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FormField label={"Family Hx of AD or Dementia?"} input={data.ms_famhxad} isFirstInRow={true} />
          <TextArea label={"Family Hx Details:"} input={data.adhx_comment} />
        </View>
      </Page>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <Text style={styles.title}>ADRC Longitudinal Study Annual Summary</Text>
        {/*Section 5: Cognitive Scores Summary*/}
        <SubTitle title={"Cognitive Scores Summary"} />
        <Table
          header={CognitiveTableHeader}
          data={data.visits.map((obj) => Object.values(obj).map((val) => String(val)))}
          customStyle={{ fontSize: 8 }}
          customWidths={[
            "200px",
            "200px",
            "400px",
            "400px",
            "400px",
            "160px",
            "160px",
            "160px",
            "180px",
            "160px",
            "160px",
            "450px",
            "450px",
          ]}
        />
      </Page>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>ADRC Longitudinal Study Annual Summary</Text>
        {/* Section 1: Header Information */}
        <HeaderSection data={data} />
        {/*Section 6: Biomarker Participation Summary*/}
        <SubTitle title={"Biomarker Participation Summary"} />
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            borderLeftWidth: 1,
            borderTopWidth: 1,
            marginBottom: 20,
            fontSize: 12,
          }}
        >
          <TableHeaderRow cells={["Agree to LP:", "Date of Last LP:", "Protocol:", "LP Contraindiction:"]} />
          <TableRow cells={[data.agree_to_lp, "data.lp_date_extracted", data.lp_protocol_title, data.contra_lp]} />
          <TableHeaderRow cells={["Agree to MRI:", "Date of Last MRI:", "Protocol:", "MRI Contraindiction:"]} />
          <TableRow cells={[data.agree_to_mri, "data.scanned_date", data.mri_protocol_title, data.contra_mri]} />
          <View style={{ display: "flex", flexDirection: "row" }}>
            <TableHeaderCell text="Agree to Pet:" />
            <View style={{ display: "flex", flexDirection: "column" }}>
              <TableHeaderRow cells={["Date of Last Amy:", "Protocol:"]} />
              <TableRow cells={["data.amy_scanned_date", data.pet_amy_protocol_title]} />
              <TableHeaderRow cells={["Date of Last Tau:", "Protocol:"]} />
              <TableRow cells={[data.last_pet_tau, data.pet_tau_protocol_title]} />
            </View>
            <View style={{ display: "flex", flexDirection: "column", width: "100%" }}>
              <TableHeaderCell text={"Pet Contraindication:"} />
              <TableCell text={data.contra_pet} />
            </View>
          </View>
          <TableHeaderRow cells={["Agree to Autopsy:", "Autopsy Consent Signed Date:"]} />
          <TableRow cells={[data.consent_autopsy, data.consent_autopsy_date]} />
          <TableHeaderRow cells={["Agree to Skin Biopsy:", "Date of Last Skin Biopsy:", "Protocol:"]} />
          <TableRow cells={Array(3).fill("missing field name")} />
          <TableHeaderRow cells={["Agree to Intervention Trials:", "Date of Enrollment in Last Trial", "Protocol"]} />
          <TableRow cells={Array(3).fill("missing field name")} />
        </View>
        <SubTitle title={"Feedback Preferences"} />
        <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FormField label={"Participant wants to know Dx:"} input={data.wants_diagnosis} isFirstInRow={true} />
          <FormField
            label={"Participant wants to know Neuropsych:"}
            input={data.wants_neuropsych}
            isFirstInRow={true}
          />
          <FormField
            label={"Participant wants to know biomarker results:"}
            input={data.wants_biomarker}
            isFirstInRow={true}
          />
          <FormField label={"Participant feedback to:"} input={data.feedback_to} isFirstInRow={true} />
        </View>
      </Page>
    </Document>
  );
}
