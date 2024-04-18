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
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
    fontSize: 12,
    marginBottom: 5,
  },
  row: {
    flexDirection: "row",
    marginBottom: 5,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "solid",
    padding: 5,
    flex: 1,
    fontSize: 10,
    marginLeft: 10,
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
            <Text style={styles.label}>Register ID:</Text>
            <Text style={styles.inputBox}>{data.adrcid}</Text>

            <Text style={styles.label}>First Name:</Text>
            <Text style={styles.inputBox}>{data.first_name}</Text>

            <Text style={styles.label}>Middle Name:</Text>
            <Text style={styles.inputBox}>{data.middle_name}</Text>

            <Text style={styles.label}>Last Name:</Text>
            <Text style={styles.inputBox}>{data.last_name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Date of Birth:</Text>
            <Text style={styles.inputBox}>{new Date(data.dob).toLocaleDateString()}</Text>
          </View>

        <View style={styles.row}>
          <Text style={styles.label}>Age of Death:</Text>
          <Text style={styles.inputBox}>{data.age}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Gender:</Text>
          <Text style={styles.inputBox}>{data.demographic_sex_at_birth}</Text>
        </View>
      </View>

      <Text style={styles.label}>Informant/N OK</Text>
      <View style={styles.box}>

        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.inputBox}>{data.contact_first_name}</Text>
          <Text style={styles.inputBox}>{data.contact_last_name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Relationship:</Text>
          <Text style={styles.inputBox}>{data.contact_type}</Text>
          <Text style={styles.inputBox}>{data.relationship_with_subject}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Mail:</Text>
          <Text  style={styles.inputBox}>{data.address_street1}</Text>
          <Text  style={styles.inputBox}>{data.address_street2}</Text>
          <Text  style={styles.inputBox}>{data.address_city}</Text>
          <Text  style={styles.inputBox}>{data.address_state}</Text>
          <Text  style={styles.inputBox}>{data.address_zip}</Text>

        </View>
      
       
      </View>

      <Text style={styles.label}>Death information</Text>
        <View style={styles.box}>

        <View style={styles.row}>
            <Text style={styles.label}>Date of Death:</Text>
            <Text style={styles.inputBox}>{new Date(data.dod).toLocaleDateString()}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Time of Death:</Text>
            <Text style={styles.inputBox}>{data.time_died}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Cause of Death:</Text>
            <Text style={styles.inputBox}>{data.cause_of_death}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Death Location:</Text>
            <Text style={styles.inputBox}>{data.where_died}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Notes:</Text>
            <Text style={styles.inputBox}>
              {`${data.patient_type} ${data.patient_type_note} ${data.mortuary_plans}`}
            </Text>
          </View>    

        </View>

    </Page>
  </Document>
 );
};