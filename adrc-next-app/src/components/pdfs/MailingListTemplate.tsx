import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";
import { DefaultMailingData, MailingData } from "@/lib/types";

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
export default function MailingListTemplate({ entries }: { entries: MailingData[] }) {
  const chunks = [];
  const paddedEntries = [...entries];
  const NUM_LABELS = 30;
  paddedEntries.shift();

  for (let i = paddedEntries.length; i < NUM_LABELS; i++) {
    paddedEntries.push(DefaultMailingData);
  }

  for (let i = 0; i < NUM_LABELS; i += 3) {
    chunks.push(paddedEntries.slice(i, i + 3));
  }

  return (
    <Document>
      <Page style={styles.page}>
        {chunks.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((entry, _) => (
              <Entry
                key={entry.adrc_long_id}
                stringData={
                  entry &&
                  entry.contact_first_name !== "" &&
                  entry.contact_last_name !== "" &&
                  entry.mailing_address_street1 !== "" &&
                  entry.mailing_address_city !== "" &&
                  entry.mailing_address_state !== ""
                    ? [
                        `${entry.contact_first_name} ${entry.contact_last_name}`,
                        entry.mailing_address_street1,
                        entry.mailing_address_city,
                        entry.mailing_address_state,
                        entry.mailing_address_zip,
                      ].filter((value) => value !== "")
                    : []
                }
              />
            ))}
          </View>
        ))}
      </Page>
    </Document>
  );
}
