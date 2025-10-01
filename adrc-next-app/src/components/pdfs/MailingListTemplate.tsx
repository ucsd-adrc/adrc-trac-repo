import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";
import { DefaultMailingData, DefaultNursingLabelData, MailingData, NursingLabelData } from "@/lib/types";
import { formatDate } from "@/app/columns";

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
export function MailingListTemplate({ entries }: { entries: MailingData[] }) {
  const pageChunks = [];
  const chunks = [];
  const paddedEntries = [...entries];
  const NUM_LABELS_PER_PAGE = 30;
  const NUM_LABELS = entries.length;
  const NUM_LABELS_PADDED = Math.ceil(NUM_LABELS / NUM_LABELS_PER_PAGE) * NUM_LABELS_PER_PAGE;
  paddedEntries.shift();

  for (let i = paddedEntries.length; i < NUM_LABELS_PADDED; i++) {
    paddedEntries.push(DefaultMailingData);
  }

  for (let i = 0; i < NUM_LABELS_PADDED; i += 3) {
    if (i % NUM_LABELS_PER_PAGE === 0 && i !== 0) {
      pageChunks.push(Array.from(chunks));
      chunks.splice(0, chunks.length);
    }
    chunks.push(paddedEntries.slice(i, i + 3));
  }

  if (chunks.length > 0) {
    pageChunks.push(chunks);
  }
  console.log(pageChunks);

  return (
    <Document>
      {pageChunks.map((pageChunk, _) => (
        <Page style={styles.page}>
          {pageChunk.map((row, rowIndex) => (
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
      ))}
    </Document>
  );
}

export function NursingLabelTemplate({ entries }: { entries: NursingLabelData[] }) {
  const chunks = [];
  const paddedEntries = [...entries];
  const NUM_LABELS = 30;
  paddedEntries.shift();

  for (let i = paddedEntries.length; i < NUM_LABELS; i++) {
    paddedEntries.push(entries[0]);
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
                key={entry?.adrc_long_id}
                stringData={
                  entry
                    ? [
                        `Subject ID: ${entry.adrc_long_id}-${entry.initials}`,
                        `Date: ${formatDate(entry.exam_date)}`,
                        `ADRC Visit: ${entry.yr_in_study}`,
                        `Exmr ID: ${entry.nurse_initials}-${entry.nurse_id}`,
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
