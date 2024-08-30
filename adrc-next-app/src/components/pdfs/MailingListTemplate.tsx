import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    padding: 18,
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: "10%",
  },
  entry: {
    border: 1,
    borderRadius: 10,
    borderColor: "#000000",
    width: "33%",
    flexDirection: "column",
    justifyContent: "space-between",
    textAlign: "center",
    padding: 10,
  },
});

// Mailing Label Component
interface EntryProps {
  line1?: string;
  line2?: string;
  line3?: string;
}
const Entry: React.FC<EntryProps> = ({ line1, line2, line3 }) => {
  return (
    <View style={styles.entry}>
      <Text>{line1}</Text>
      <Text>{line2}</Text>
      <Text>{line3}</Text>
    </View>
  );
};

Entry.defaultProps = {
  line1: "",
  line2: "",
  line3: "",
};

// Each horizontal row has 3 labels
let rows = [];
for (let i = 0; i < 10; i++) {
  rows.push(
    <View style={styles.row} key={i}>
      <Entry />
      <Entry />
      <Entry />
    </View>,
  );
}

// Final Rendered PDF
export default function MailingListTemplate() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {rows}
      </Page>
    </Document>
  );
}
