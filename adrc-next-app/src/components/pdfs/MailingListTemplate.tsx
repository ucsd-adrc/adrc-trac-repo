import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    padding: 9,
    paddingTop: "0.75in",
    paddingBottom: "0.75in",
    fontSize: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: "1in",
  },
  entry: {
    border: 0.5,
    borderRadius: 10,
    borderColor: "#000000",
    width: "2.625in",
    flexDirection: "column",
    justifyContent: "space-around",
    textAlign: "center",
    padding: 10,
  },
});

// Mailing Label Component
interface EntryProps {
  stringData?: string[];
}
const Entry: React.FC<EntryProps> = ({ stringData }) => {
  return stringData ? (
    <View style={styles.entry}>
      {stringData.map((item) => (
        <Text key={item}>{item}</Text>
      ))}
    </View>
  ) : (
    <View style={styles.entry} />
  );
};

Entry.defaultProps = {
  stringData: [],
};

// Final Rendered PDF
export default function MailingListTemplate() {
  return (
    <Document>
      <Page style={styles.page}>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
        <View style={styles.row}>
          <Entry />
          <Entry />
          <Entry />
        </View>
      </Page>
    </Document>
  );
}
