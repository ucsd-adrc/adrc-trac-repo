//NOTE: Not being used currently
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { AddendumData } from "@/lib/types";
import React from "react";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    padding: 20,
  },
  section: {
    margin: 10,
    padding: 10,
    border: "1 solid black",
  },
  section_2: {
    margin: 10,
    padding: 0,
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    alignSelf: "center",
  },
  text: {
    fontSize: 8,
    marginBottom: 10,
  },
  questionContainer: {
    marginRight: 10,
  },
  bold: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 10,
  },
  underline: {
    textDecoration: "underline",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginRight: 10,
  },
  checkbox: {
    width: 10,
    height: 10,
    borderWidth: 1,
    borderColor: "black",
    marginRight: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  checked: {
    width: 6,
    height: 6,
    backgroundColor: "black",
  },
});

const getExaminersInitials = (nurse: string) => {
  switch (nurse) {
    case "Deborah":
      return "DOF";
    case "Helen":
      return "HMV";
    case "Sarah":
      return "SGE";
    case "Chi":
      return "CK";
    case "Frances":
      return "FMG";
    case "Sandra":
      return "SJ";
    default:
      return " ";
  }
};

interface CheckboxProps {
  label: string;
  checked?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked = false }) => (
  <View style={styles.checkboxContainer}>
    <View style={styles.checkbox}>{checked && <View style={styles.checked} />}</View>
    <Text style={styles.text}>{label}</Text>
  </View>
);

export default function NACCForm({ data }: { data: AddendumData }) {
  return (
    <Document>
      <Page style={styles.page}>
        <View style={styles.section_2}>
          <Text style={[styles.text, styles.bold, styles.underline, styles.title]}>NACC Uniform Data Set (UDS)</Text>
          <Text style={[styles.text, styles.bold, styles.underline, styles.title]}>
            Follow-up Form A1: Subject Demographics
          </Text>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>Center: </Text>
            <Text style={[styles.text, styles.questionContainer, styles.bold]}>{data.id ? "UC San Diego" : ""}</Text>
            <Text style={[styles.text, styles.questionContainer]}>ADRC LONG ID:</Text>
            <Text style={[styles.text, styles.questionContainer, styles.bold]}>{data.adrc_long_id}</Text>
            <Text style={[styles.text, styles.questionContainer]}>Form Date:</Text>
            <Text style={[styles.text, styles.questionContainer, styles.bold]}>{data.exam}</Text>
          </View>
          <Text style={styles.text}>
            NOTE: This form is to be completed by intake interviewer per ADC scheduling records, subject interview,
            medical records, and proxy informant report (as needed). For additional clarification and examples, see UDS
            Coding Guidebook for Follow-up Visit Packet, Form A1.
          </Text>
          <Text style={styles.text}>Check only one box per question.</Text>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>Examiners initials:</Text>
            <Text style={[styles.text, styles.questionContainer, styles.bold]}>{getExaminersInitials(data.nurse)}</Text>
            <Text style={[styles.text, styles.questionContainer]}>ADRC Visit #:</Text>
            <Text style={[styles.text, styles.questionContainer, styles.bold]}>{data.uds_yr}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.text}>Subject Demographics</Text>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>1. Subjects month/year of birth:</Text>
            <Text style={[styles.text, styles.questionContainer, styles.bold]}>
              {new Date(data.dob).toLocaleDateString().replace(/\/\d+\//, "/")}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>2. Subjects sex:</Text>
            <Checkbox label="Male" checked={data.gender === "Male"} />
            <Checkbox label="Female" checked={data.gender === "Female"} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>3. What is the subjects living situation?</Text>
            <Checkbox label="Lives alone" checked={false} />
            <Checkbox label="Lives with spouse or partner" checked={false} />
          </View>
          <View style={styles.row}>
            <Checkbox label="Lives with relative or friend" checked={false} />
            <Checkbox label="Lives with group" checked={false} />
            <Checkbox label="Other (specify)" checked={false} />
            <Checkbox label="Unknown" checked={false} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>4. What is the subjects level of independence?</Text>
            <Checkbox label="Able to live independently" checked={false} />
            <Checkbox label="Requires some assistance with complex activities" checked={false} />
          </View>
          <View style={styles.row}>
            <Checkbox label="Requires some assistance with basic activities" checked={false} />
            <Checkbox label="Completely dependent" checked={false} />
            <Checkbox label="Unknown" checked={false} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>
              5. What is the subjects primary type of residence?
            </Text>
            <Checkbox label="Single family residence" checked={false} />
            <Checkbox label="Retirement community" checked={false} />
          </View>
          <View style={styles.row}>
            <Checkbox label="Assisted living/boarding home/adult family home" checked={false} />
            <Checkbox label="Skilled nursing facility/nursing home" checked={false} />
            <Checkbox label="Other (specify)" checked={false} />
            <Checkbox label="Unknown" checked={false} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.text, styles.questionContainer]}>
            6. Subjects primary residence zip code (first 3 digits):
          </Text>
          <Text style={[styles.text, styles.questionContainer, styles.bold]}>{data.subject_contact_address1_zip}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={[styles.text, styles.questionContainer]}>7. Subjects current marital status:</Text>
            <Checkbox label="Married" checked={data.marital_status === "Married"} />
            <Checkbox label="Widowed" checked={data.marital_status === "Widowed"} />
            <Checkbox label="Divorced" checked={data.marital_status === "Divorced"} />
            <Checkbox label="Separated" checked={data.marital_status === "Separated"} />
            <Checkbox label="Never married" checked={data.marital_status === "Never married"} />
          </View>
          <View style={styles.row}>
            <Checkbox label="Living as married" checked={data.marital_status === "Living as married"} />
            <Checkbox label="Other (specify)" checked={data.marital_status === "Other"} />
            <Checkbox label="Unknown" checked={data.marital_status === "Unknown"} />
          </View>
        </View>
      </Page>
    </Document>
  );
}
