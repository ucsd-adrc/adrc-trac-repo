// MyPdfReport.tsx
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { AutopsyReportData } from "@/lib/types";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#E4E4E4",
    padding: 20,
  },
  coverSheet: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  box: {
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "solid",
    padding: 10,
    marginBottom: 16,
  },
  firstLabel: {
    fontWeight: "bold",
    fontSize: 12,
    marginBottom: 5,
    width: 88,
  },
  label: {
    fontWeight: "bold",
    fontSize: 12,
    marginBottom: 5,
  },
  row: {
    flexDirection: "row",
    marginBottom: 5,
    gap: 8,
  },
  field: {
    flexDirection: "row",
    gap: 5,
    display: "flex",
    flex: 1,
    marginLeft: 3,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: "black",
    padding: 5,
    flex: 1,
    fontSize: 10,
    marginLeft: 3,
  },
  followingInputBox: {
    borderWidth: 1,
    borderColor: "black",
    padding: 5,
    flex: 1,
    fontSize: 10,
  },
  date: {
    position: "absolute",
    top: 20,
    right: 20,
    fontSize: 10,
  },
});

export default function AutopsyReport({ data }: { data: AutopsyReportData }) {
  const currentDate = new Date();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/*Date*/}
        <Text style={{ position: "absolute", top: 10, right: 10, fontSize: 10 }}>
          {currentDate.toLocaleDateString()}
        </Text>

        {/* Cover Sheet */}
        <Text style={styles.coverSheet}>Autopsy Report: Cover Sheet</Text>
        <Text style={styles.label}>Demographics</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <View style={styles.field}>
              <Text style={styles.firstLabel}>First Name:</Text>
              <Text style={styles.inputBox}>{data.first_name}</Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Middle Name:</Text>
              <Text style={styles.inputBox}>{data.middle_name}</Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Last Name:</Text>
              <Text style={styles.inputBox}>{data.last_name}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Register ID:</Text>
            <Text style={[styles.inputBox]}>{data.adrcid}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Date of Birth:</Text>
            <Text style={styles.inputBox}>{new Date(data.dob).toLocaleDateString()}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Age of Death:</Text>
            <Text style={styles.inputBox}>{data.age}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Gender:</Text>
            <Text style={styles.inputBox}>{data.demographic_sex_at_birth}</Text>
          </View>
        </View>
        <Text style={styles.label}>Informant/N OK</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.firstLabel}>Name:</Text>
            <Text style={styles.inputBox}>{data.contact_first_name}</Text>
            <Text style={styles.followingInputBox}>{data.contact_last_name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Relationship:</Text>
            <Text style={styles.inputBox}>{data.contact_type}</Text>
            <Text style={styles.followingInputBox}>{data.relationship_with_subject}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Mail:</Text>
            <Text style={styles.inputBox}>{data.address_street1}</Text>
            <Text style={styles.followingInputBox}>{data.address_street2}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}></Text>
            <Text style={styles.inputBox}>{data.address_city}</Text>
            <Text style={styles.followingInputBox}>{data.address_state}</Text>
            <Text style={styles.followingInputBox}>{data.address_zip}</Text>
          </View>
        </View>
        <Text style={styles.label}>Death information</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.firstLabel}>Date of Death:</Text>
            <Text style={styles.inputBox}>{new Date(data.dod).toLocaleDateString()}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Time of Death:</Text>
            <Text style={styles.inputBox}>{data.time_died}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Cause of Death:</Text>
            <Text style={styles.inputBox}>{data.cause_of_death}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Death Location:</Text>
            <Text style={styles.inputBox}>{data.where_died}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.firstLabel}>Notes:</Text>
            <Text style={styles.inputBox}>
              {`${data.patient_type} ${data.patient_type_note} ${data.mortuary_plans}`}
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
