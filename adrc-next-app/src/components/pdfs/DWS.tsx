// MyPdfReport.tsx
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "white", // Set background to white
    padding: 20,
  },
  label: {
    fontWeight: "bold",
    fontSize: 11,
    marginBottom: 5,
    color: "darkblue", // Set label text color to dark blue
    width: 120,
    fontStyle: "italic",
  },
  row: {
    flexDirection: "row",
    marginBottom: 10, // Increase margin between rows
    alignItems: "center",
  },
  inputBox: {
    marginLeft: 10,
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "solid",
    padding: 5,
    fontSize: 9,
    width: 60, // Set fixed width for input boxes
  },
  date: {
    position: "absolute",
    top: 20,
    right: 20,
    fontSize: 10,
  },
});

export default function DWS() {
  const currentDate = new Date().toLocaleDateString();
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <Text style={{ textAlign: "center", fontSize: 18, marginBottom: 20, color: "darkblue" }}>DWS Cover Page</Text>

        {/* Section 1: Demographics */}
        <View style={styles.row}>
          <Text style={[styles.label, { width: 60, fontStyle: "italic" }]}>ID:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.label, { paddingLeft: "10", width: 60 }]}>Initials:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.label, { paddingLeft: "5", width: 60 }]}>Age:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.label, { paddingLeft: "5", width: 60 }]}>YR</Text>
          <Text style={styles.inputBox}></Text>
        </View>

        {/* Section 2: Exam Dates and Diagnosis */}
        <View style={styles.row}>
          <Text style={[styles.label, { paddingRight: "0" }]}>Exam Date:</Text>
          <Text style={[styles.inputBox, { width: 70, paddingLeft: "0" }]}></Text>
          <Text style={styles.label}>Last Psych Date:</Text>
          <Text style={[styles.inputBox, { width: 70 }]}></Text>
          <Text style={styles.label}>Last Diagnosis:</Text>
          <Text style={[styles.inputBox, { width: 70 }]}></Text>
        </View>

        {/* Section 3: Status */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Status:</Text>
          <Text style={styles.inputBox}></Text>
        </View>

        {/* Section 4: Status Description and Coordinator */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Status Description:</Text>
          <Text style={[styles.inputBox, { paddingRight: "200", marginLeft: "10" }]}></Text>
          <Text style={[styles.label, { paddingLeft: "50" }]}>Coordinator:</Text>
          <Text style={[styles.inputBox, { paddingRight: "0", marginLeft: "10" }]}></Text>
        </View>

        {/* Section 5: Recruitment and Referral */}
        <View style={styles.row}>
          <Text style={styles.label}>Recruitment Referral:</Text>
          <Text style={[styles.inputBox, { width: 80 }]}></Text>
        </View>

        {/* Section 6: MRI */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Agree to MRI:</Text>
          <Text style={styles.inputBox}></Text>
        </View>
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last MRI:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>MRI Protocol:</Text>
          <Text style={[styles.inputBox, { width: "200" }]}></Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Contra MRI:</Text>
          <Text style={styles.inputBox}></Text>
        </View>

        {/* Section 7: Lumbar Puncture (LP) */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Agree to LP:</Text>
          <Text style={styles.inputBox}></Text>
        </View>
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last LP:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>LP Protocol:</Text>
          <Text style={[styles.inputBox, { width: "200" }]}></Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Contra LP:</Text>
          <Text style={styles.inputBox}></Text>
        </View>

        {/* Section 8: PET */}
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Agree to PET:</Text>
          <Text style={styles.inputBox}></Text>
        </View>
        <View style={[styles.row, { marginBottom: "0" }]}>
          <Text style={styles.label}>Last PET:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.label, { paddingLeft: "5" }]}>PET Protocol:</Text>
          <Text style={[styles.inputBox, { width: "200" }]}></Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Contra PET:</Text>
          <Text style={styles.inputBox}></Text>
          <Text style={[styles.inputBox, { width: "300" }]}></Text>
        </View>

        {/* Protocols Assigned */}
        <Text style={{ fontSize: 9, fontWeight: "bold", marginTop: 20, color: "darkblue" }}>Protocols Assigned</Text>

        {/* Date */}
        <Text style={[styles.date, { color: "darkblue" }]}>{currentDate}</Text>
      </Page>
    </Document>
  );
}
