import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "white",
    padding: 20,
  },
  header: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 20,
    color: "darkblue",
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 10,
    color: "darkblue",
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "center",
  },
  label: {
    fontWeight: "bold",
    fontSize: 11,
    marginBottom: 5,
    color: "darkblue",
    width: 200,
  },
  checkboxContainer: {
    flexDirection: "column",
    marginLeft: 20,
  },
  checkboxLabel: {
    fontSize: 11,
    marginBottom: 5,
  },
  date: {
    position: "absolute",
    top: 20,
    right: 20,
    fontSize: 10,
  },
});

export default function NACCForm() {
  const currentDate = new Date().toLocaleDateString();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <Text style={styles.header}>NACC Uniform Data Set (UDS) Follow-up Form A1: Subject Demographics</Text>

        {/* Center Information */}
        <View style={styles.row}>
          <Text style={styles.label}>Center:</Text>
          <Text></Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>ADRC Subject ID:</Text>
          <Text></Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Form Date:</Text>
          <Text></Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            NOTE: This form is to be completed by intake interviewer per ADC scheduling records, subject interview,
            medical records, and proxy informant report (as needed). ADC Visit #: For additional clarification and
            examples, see UDS Coding Guidebook for Follow-up Visit Packet, Form A1. Check only one box per question.
            Examiners initials:
          </Text>
          <Text></Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>ADRC Visit:</Text>
          <Text></Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Examinars Initials:</Text>
          <Text></Text>
        </View>

        {/* Questions */}
        <Text style={styles.sectionTitle}>Subject Demographics</Text>

        <View style={styles.row}>
          <Text style={styles.label}>1. Subjects month/year of birth:</Text>
          <Text></Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>2. Subjects sex:</Text>
          <View style={styles.checkboxContainer}>
            <Text style={styles.checkboxLabel}>☐ Male</Text>
            <Text style={styles.checkboxLabel}>☐ Female</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>3. What is the subjects living situation?</Text>
          <View style={styles.checkboxContainer}>
            <Text style={styles.checkboxLabel}>☐ Lives alone</Text>
            <Text style={styles.checkboxLabel}>☐ Lives with spouse or partner</Text>
            <Text style={styles.checkboxLabel}>☐ Lives with relative or friend</Text>
            <Text style={styles.checkboxLabel}>☐ Lives with group</Text>
            <Text style={styles.checkboxLabel}>☐ Other (specify)</Text>
            <Text style={styles.checkboxLabel}>☐ Unknown</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>4. What is the subjects level of independence?</Text>
          <View style={styles.checkboxContainer}>
            <Text style={styles.checkboxLabel}>☐ Able to live independently</Text>
            <Text style={styles.checkboxLabel}>☐ Requires some assistance with complex activities</Text>
            <Text style={styles.checkboxLabel}>☐ Requires some assistance with basic activities</Text>
            <Text style={styles.checkboxLabel}>☐ Completely dependent</Text>
            <Text style={styles.checkboxLabel}>☐ Unknown</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>5. What is the subjects primary type of residence?</Text>
          <View style={styles.checkboxContainer}>
            <Text style={styles.checkboxLabel}>☐ Single family residence</Text>
            <Text style={styles.checkboxLabel}>☐ Retirement community</Text>
            <Text style={styles.checkboxLabel}>☐ Assisted living/boarding home/adult family home</Text>
            <Text style={styles.checkboxLabel}>☐ Skilled nursing facility/nursing home</Text>
            <Text style={styles.checkboxLabel}>☐ Other (specify)</Text>
            <Text style={styles.checkboxLabel}>☐ Unknown</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>6. Subjects primary residence zip code (first 3 digits):</Text>
          <Text>______</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>7. Subjects current marital status:</Text>
          <View style={styles.checkboxContainer}>
            <Text style={styles.checkboxLabel}>☐ Married</Text>
            <Text style={styles.checkboxLabel}>☐ Widowed</Text>
            <Text style={styles.checkboxLabel}>☐ Divorced</Text>
            <Text style={styles.checkboxLabel}>☐ Separated</Text>
            <Text style={styles.checkboxLabel}>☐ Never married</Text>
            <Text style={styles.checkboxLabel}>☐ Living as married</Text>
            <Text style={styles.checkboxLabel}>☐ Other (specify)</Text>
            <Text style={styles.checkboxLabel}>☐ Unknown</Text>
          </View>
        </View>

        {/* Date */}
        <Text style={[styles.date, { color: "darkblue" }]}>{currentDate}</Text>
      </Page>
    </Document>
  );
}
