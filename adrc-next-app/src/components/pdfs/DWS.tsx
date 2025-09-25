// MyPdfReport.tsx
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { DWSData, NullInt, ProtocolAssignedData } from "@/lib/types";
import React from "react";

const FONT_SIZE = 10;
const BOTTOM_MARGIN = 8;
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "white",
    padding: 20,
  },
  label: {
    fontWeight: "bold",
    fontSize: FONT_SIZE,
    color: "black",
  },
  inputBox: {
    marginLeft: 10,
    fontSize: FONT_SIZE,
    borderBottom: 1,
    borderBottomColor: "black",
  },
  title: {
    textAlign: "center",
    fontSize: 16,
    marginBottom: BOTTOM_MARGIN,
    color: "black",
    fontFamily: "Helvetica-Bold",
    fontWeight: "bold",
  },
  bold: {
    fontFamily: "Helvetica-Bold",
    fontWeight: "bold",
  },
  tableRow: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
  },
});

function formatDate(date: string) {
  return date ? new Date(date).toLocaleDateString() : "";
}

function formatInt(val: NullInt) {
  return val ? String(val) : "";
}

function FormField({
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
          fontSize: FONT_SIZE,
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
function TextArea({ label, input, customHeight }: { label: string; input: string; customHeight?: number }) {
  return (
    <View style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: BOTTOM_MARGIN }}>
      <Text style={[styles.label]}>{label}</Text>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          flexGrow: 1,
          fontSize: FONT_SIZE,
          minHeight: customHeight || 100,
          border: 1,
          borderColor: "black",
          padding: 4,
        }}
      >
        <Text>{input}</Text>
      </View>
    </View>
  );
}
function SubTitle({ title }: { title: string }) {
  return (
    <Text
      style={[
        styles.bold,
        {
          fontSize: 12,
          marginBottom: BOTTOM_MARGIN,
          backgroundColor: "#4C4C4B",
          color: "white",
          padding: 6,
        },
      ]}
    >
      {title.toUpperCase()}
    </Text>
  );
}
function HeaderSection({ data }: { data: DWSData }) {
  return (
    <View style={{ marginBottom: BOTTOM_MARGIN }}>
      <View style={{ display: "flex", flexDirection: "row", flexGrow: 1, marginBottom: BOTTOM_MARGIN }}>
        <FormField label="ADRC ID:" input={formatInt(data.adrc_long_id)} isFirstInRow={true} />
        <FormField label="Visit Date:" input={formatDate(data.exam_date)} />
        <FormField label="ADRC Visit #:" input={formatInt(data.yr_in_study)} />
      </View>
      <View style={{ display: "flex", flexDirection: "row", flexGrow: 1 }}>
        <FormField label="Participant Initials:" input={data.initials} isFirstInRow={true} customWidth="150px" />
        <FormField label="Coordinator/EXMRID:" input={data.coordinator} />
      </View>
    </View>
  );
}

// Table Components
function TableCell({ text, customWidth }: { text: string; customWidth?: string }) {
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
function TableHeaderCell({ text, customWidth }: { text: string; customWidth?: string }) {
  return (
    <Text
      style={[
        styles.bold,
        {
          borderRightWidth: 1,
          borderBottomWidth: 1,
          borderColor: "black",
          color: "black",
          paddingHorizontal: 6,
          paddingVertical: 4,
          display: "flex",
          flexDirection: "row",
          flexGrow: 1,
          width: customWidth || "100%",
        },
      ]}
    >
      {text}
    </Text>
  );
}
function TableCellDemographics({ rows }: { rows: string[] }) {
  return (
    <View
      style={[
        {
          borderRightWidth: 1,
          borderBottomWidth: 1,
          borderColor: "black",
          paddingHorizontal: 6,
          paddingVertical: 4,
          display: "flex",
          flexDirection: "column",
          width: "100%",
          overflow: "hidden",
        },
      ]}
    >
      {rows.map((text, index) => (
        <Text key={index} style={index != rows.length - 1 ? { marginBottom: 4 } : {}}>
          {text ? text : " "}
        </Text>
      ))}
    </View>
  );
}
function TableHeaderRow({ cells, customWidths }: { cells: string[]; customWidths?: string[] }) {
  return (
    <View style={styles.tableRow}>
      {cells.map((text, index) => {
        return <TableHeaderCell key={index} text={text} customWidth={customWidths && customWidths[index]} />;
      })}
    </View>
  );
}
function TableRow({ cells, customWidths }: { cells: string[]; customWidths?: string[] }) {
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
function Table({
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
    <View style={[customStyle, { display: "flex", flexDirection: "column", borderLeftWidth: 1, borderTopWidth: 1 }]}>
      {header && <TableHeaderRow cells={header} customWidths={customWidths} />}
      {data.map((rowdata, index) => (
        <TableRow key={index} cells={rowdata} customWidths={customWidths} />
      ))}
    </View>
  );
}

export default function DWS({ data, protocol_data }: { data: DWSData; protocol_data: ProtocolAssignedData[] }) {
  // Concominant Issues/Significant Medical History Section Data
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
  // Cognitive Table Section Data
  const CognitiveTableHeader = [
    "ADRC Visit /#",
    "Date",
    "SDC",
    "Clin\nImpression",
    "ADRC\nDiagnosis",
    "MMSE",
    "MoCA",
    "DRS",
    "CDR",
  ];
  type CognitiveTableType = {
    yr_in_study: number;
    visit_date: Date;
    contact_memory_prob: string;
    neuro_dx: string;
    dx: string;
    mmse: string;
    moca: string;
    drs: string;
    cdr_glob: string;
  };
  const CognitiveTableKeys: (keyof CognitiveTableType)[] = [
    "yr_in_study",
    "visit_date",
    "contact_memory_prob",
    "neuro_dx",
    "dx",
    "mmse",
    "moca",
    "drs",
    "cdr_glob",
  ];

  // Processing Cognitive(visit) Data, so only the needed columns are used in the pdf
  const CognitiveTableData = data.visits.map((row) =>
    CognitiveTableKeys.map((key) => {
      if (key == "visit_date") {
        return formatDate(row[key]);
      } else {
        return String(row[key]);
      }
    }),
  );
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>ADRC Longitudinal Study Annual Summary</Text>
        {/* Section 1: Header Information */}
        <HeaderSection data={data} />
        {/* Section 2: Demographics */}
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            borderLeftWidth: 1,
            borderTopWidth: 1,
            fontSize: FONT_SIZE,
            marginBottom: BOTTOM_MARGIN,
          }}
        >
          <View style={styles.tableRow}>
            <TableCellDemographics rows={["Age:", formatInt(data.age)]} />
            <TableCellDemographics rows={["Education Years:", formatInt(data.education_level)]} />
            <TableCellDemographics rows={["Gender:", data.demographic_gender]} />
          </View>
          <View style={styles.tableRow}>
            <TableCellDemographics rows={["Language of Testing:", data.demographic_language_testing]} />
            <TableCellDemographics rows={["Veteran:", data.veteran]} />
            <TableCellDemographics rows={["Occupation:", data.subject_occupation]} />
          </View>
          <View style={styles.tableRow}>
            <TableCellDemographics rows={["Informant Relationship:", data.relationship_with_subject]} />
            <TableCellDemographics rows={["Agree to Surrogate:", data.demographic_agree_consent_surrogate_signed]} />
          </View>
          <View style={styles.tableRow}>
            <TableCellDemographics rows={["Referral Source:", data.recruitment_referral]} />
          </View>
        </View>
        {/*Section 3: Concominant Issues/Significant Medical History*/}
        <SubTitle title={"Concominant Issues/Significant Medical History"} />
        <Table
          header={ConditionTableHeader}
          data={ConditionTableData}
          customWidths={["300px", "200px", "100%"]}
          customStyle={{ fontSize: FONT_SIZE, marginBottom: BOTTOM_MARGIN }}
        />
        <Table
          header={TreatmentTableHeader}
          data={TreatmentTableData}
          customWidths={["300px", "200px", "100%"]}
          customStyle={{ fontSize: FONT_SIZE, marginBottom: BOTTOM_MARGIN }}
        />
        <SubTitle title={"Family History"} />
        <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FormField label={"Family Hx of AD or Dementia?"} input={data.ms_famhxad} isFirstInRow={true} />
          <TextArea label={"Family Hx Details:"} input={data.adhx_comment} />
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>ADRC Longitudinal Study Annual Summary</Text>
        {/*Section 5: Cognitive Scores Summary*/}
        <SubTitle title={"Cognitive Scores Summary"} />
        <Table
          header={CognitiveTableHeader}
          data={CognitiveTableData}
          customStyle={{ fontSize: FONT_SIZE }}
          customWidths={["200px", "250px", "140px", "350px", "330px", "170px", "170px", "140px", "140px"]}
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
            fontSize: FONT_SIZE,
            borderLeft: 1,
            borderColor: "black",
            borderTop: 1,
            marginBottom: BOTTOM_MARGIN,
          }}
        >
          <TableHeaderRow
            cells={["Agree to LP:", "Date of Last LP:", "Protocol:"]}
            customWidths={["25%", "25%", "50%"]}
          />
          <TableRow
            cells={[data.agree_to_lp, formatDate(data.last_lp), data.lp_protocol_title]}
            customWidths={["25%", "25%", "50%"]}
          />
          <TableHeaderRow cells={["LP Contraindiction:"]} />
          <TableRow cells={[data.contra_lp]} />
          <TableHeaderRow
            cells={["Agree to MRI:", "Date of Last MRI:", "Protocol:"]}
            customWidths={["25%", "25%", "50%"]}
          />
          <TableRow
            cells={[data.agree_to_mri, formatDate(data.last_mri), data.mri_protocol_title]}
            customWidths={["25%", "25%", "50%"]}
          />
          <TableHeaderRow cells={["MRI Contraindiction:"]} />
          <TableRow cells={[data.contra_mri]} />
          <TableHeaderRow cells={["Agree to Pet:", "Pet Contraindiction:"]} customWidths={["25%", "75%"]} />
          <TableRow cells={[data.agree_to_pet, data.contra_pet]} customWidths={["25%", "75%"]} />
          <TableHeaderRow cells={["Date of Last Amy:", "Protocol:"]} customWidths={["25%", "75%"]} />
          <TableRow
            cells={[formatDate(data.last_pet_amy), data.pet_amy_protocol_title]}
            customWidths={["25%", "75%"]}
          />
          <TableHeaderRow cells={["Date of Last Tau:", "Protocol:"]} customWidths={["25%", "75%"]} />
          <TableRow
            cells={[formatDate(data.last_pet_tau), data.pet_tau_protocol_title]}
            customWidths={["25%", "75%"]}
          />
          <TableHeaderRow
            cells={["Agree to Autopsy:", "Autopsy Consent Signed Date:", "Agree to Intervention Trials:"]}
          />
          <TableRow
            cells={[data.consent_autopsy, formatDate(data.consent_autopsy_date), data.agree_to_intervention_trial]}
          />
          <TableHeaderRow cells={["Agree to Skin Donation:", "Date of Last Skin Donation:", "Protocol:"]} />
          <TableRow cells={[data.agree_to_skin, formatDate(data.last_skin), data.skin_protocol_title]} />
        </View>
        {/*Section 7: Feedback Preferences*/}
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
