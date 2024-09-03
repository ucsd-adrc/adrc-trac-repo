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
  return (
    <View style={styles.entry}>
      {stringData.map((item) => (
        <Text key={item}>{item}</Text>
      ))}
    </View>
  );
};

Entry.defaultProps = {
  stringData: [],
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
      <Page style={styles.page}>{rows}</Page>
    </Document>
  );
}
