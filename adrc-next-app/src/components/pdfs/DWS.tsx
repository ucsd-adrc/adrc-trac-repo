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

export default function DWS({ data }: { data: AutopsyReportData }) {
  const currentDate = new Date();

  return <Document></Document>;
}
