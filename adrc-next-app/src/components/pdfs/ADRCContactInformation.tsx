import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import React from "react";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    padding: 36,
  },
  section: {
    paddingTop: 8,
    borderTop: 2,
    paddingBottom: 5,
    borderTopStyle: "dashed",
    borderTopColor: "#000000",
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    alignSelf: "center",
  },
  row: {
    flexDirection: "row",
    marginBottom: 7,
    alignItems: "flex-start",
  },
  line: {
    flex: 1,
    borderBottom: 1,
    borderBottomColor: "#000000",
  },
  text: {
    fontSize: 12,
  },
  bold: {
    fontFamily: "Helvetica-Bold",
    fontWeight: "bold",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    marginRight: 10,
  },
  checkbox: {
    width: 10,
    height: 10,
    borderWidth: 1,
    borderColor: "black",
    marginLeft: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  checked: {
    width: 6,
    height: 6,
    backgroundColor: "black",
  },
  marginBottom: {
    marginBottom: 8,
  },
});

// Label with a line
interface EntryProps {
  label: string;
  isFirstInRow?: boolean;
  bold?: boolean;
  widthVal?: number;
  inputText?: string;
}
const Entry: React.FC<EntryProps> = ({ label, isFirstInRow, bold, widthVal, inputText }) => {
  return bold ? (
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-end",
        width: widthVal ? widthVal : "auto",
        flex: widthVal ? "0 0 auto" : 1,
      }}
    >
      <Text style={[styles.bold, { paddingLeft: isFirstInRow ? 0 : 4, paddingRight: 4 }]}>{label}</Text>
      <View style={styles.line}>
        <Text>{inputText}</Text>
      </View>
    </View>
  ) : (
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-end",
        width: widthVal ? widthVal : "auto",
        flex: widthVal ? "0 0 auto" : 1,
      }}
    >
      <Text style={{ paddingLeft: isFirstInRow ? 0 : 4, paddingRight: 4 }}>{label}</Text>
      <View style={styles.line}>
        <Text>{inputText}</Text>
      </View>
    </View>
  );
};
Entry.defaultProps = {
  isFirstInRow: false,
  bold: false,
  inputText: " ",
};

// Line that has text underneath
interface LineWithLabelProps {
  label: string;
  inputText?: string;
}
const LineWithLabel: React.FC<LineWithLabelProps> = ({ label, inputText }) => {
  return (
    <View style={{ flexDirection: "column", textAlign: "center", paddingLeft: 4, flex: 1 }}>
      <Text>{inputText}</Text>
      <View style={styles.line} />
      <Text style={{ fontSize: 8 }}>{label}</Text>
    </View>
  );
};
LineWithLabel.defaultProps = {
  inputText: " ",
};

// Label with line that has text underneath
interface EntryWithLineLabelProps {
  mainLabel: string;
  sublabels: string[];
  inputData?: string[];
  bold?: boolean;
  widthVal?: number;
  paddingLeft?: number;
}
const EntryWithLineLabel: React.FC<EntryWithLineLabelProps> = ({
  mainLabel,
  sublabels,
  inputData,
  bold,
  widthVal,
  paddingLeft,
}) => {
  return bold ? (
    <View
      style={{
        flexDirection: "row",
        width: widthVal ? widthVal : "auto",
        flex: widthVal ? "0 0 auto" : 1,
        paddingLeft: paddingLeft ? paddingLeft : 0,
      }}
    >
      <Text style={styles.bold}>{mainLabel}</Text>
      {sublabels.map((item, index) => (
        <LineWithLabel key={index} label={item} inputText={inputData ? inputData[index] : " "} />
      ))}
    </View>
  ) : (
    <View
      style={{
        flexDirection: "row",
        width: widthVal ? widthVal : "auto",
        flex: widthVal ? "0 0 auto" : 1,
        paddingLeft: paddingLeft ? paddingLeft : 0,
      }}
    >
      <Text>{mainLabel}</Text>
      {sublabels.map((item, index) => (
        <LineWithLabel key={index} label={item} inputText={inputData ? inputData[index] : " "} />
      ))}
    </View>
  );
};
EntryWithLineLabel.defaultProps = {
  bold: false,
};

//Checkbox component, copied from old Longitudinal_Addenum.tsx
interface CheckboxProps {
  label: string;
  checked?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked = false }) => (
  <View style={styles.checkboxContainer}>
    <Text style={styles.text}>{label}</Text>
    <View style={styles.checkbox}>{checked && <View style={styles.checked} />}</View>
  </View>
);

// Creates PDF Doccument
export default function AddenumPDF() {
  return (
    <Document>
      <Page style={styles.page}>
        <View style={[styles.section, { borderTop: 0, paddingTop: 0 }]}>
          <Text style={[styles.title, { border: 1, borderColor: "#000000", padding: 5 }]}>
            ADRC Contact Information
          </Text>
        </View>
        {/*Section 1*/}
        <View style={[styles.section, styles.text]}>
          <View style={styles.row}>
            <Entry label="ADRC Long ID:" isFirstInRow={true} bold={true} />
            <Entry label="TRAC ID:" bold={true} />
          </View>
          <View style={styles.row}>
            <Entry label="ADRC Visit Number:" bold={true} isFirstInRow={true} />
            <EntryWithLineLabel
              mainLabel="Date:"
              sublabels={["Month/Date/Year"]}
              bold={true}
              widthVal={115}
              paddingLeft={4}
            />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Name:"
              sublabels={["Last, Jr./Sr./etc.", "First", "Middle Name/Initial"]}
              bold={true}
            />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel mainLabel="Birth Date:" sublabels={["Month/Date/Year"]} widthVal={140} />
            <Entry label="Language of Testing:" bold={true} />
          </View>
        </View>
        {/*Section 2*/}
        <View style={[styles.section, styles.text]}>
          <View style={[styles.row, { justifyContent: "space-around" }]}>
            <EntryWithLineLabel mainLabel="Appointment Date:" sublabels={["Month/Date/Year"]} widthVal={180} />
            <EntryWithLineLabel mainLabel="Neuro Date:" sublabels={["Month/Date/Year"]} widthVal={150} />
          </View>
          <View style={styles.row}>
            <Entry label="Facility:" isFirstInRow={true} />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel mainLabel="Address:" sublabels={["Street 1", "Street 2"]} />
          </View>
          <View style={styles.row}>
            <Entry label="Town/City:" isFirstInRow={true} />
            <Entry label="State:" />
            <Entry label="Zip Code:" />
          </View>
          <View style={styles.row}>
            <Entry label="Home Phone:" isFirstInRow={true} />
            <Entry label="Email:" />
          </View>
          <View style={styles.row}>
            <Entry label="Office Phone:" isFirstInRow={true} />
            <Entry label="Other Phone:" />
          </View>
          <View style={styles.row}>
            <View style={{ flexDirection: "column", flex: 1 }}>
              <Checkbox label="FTD Module Needed?" checked={false} />
              <Checkbox label="Dual Language Testing Required" checked={false} />
              <View style={styles.row}>
                <Entry label="LANGUAGE of current testing:" isFirstInRow={true} />
              </View>
              <View style={styles.row}>
                <Entry label="Type of visit:" isFirstInRow={true} />
              </View>
              <View style={styles.row}>
                <Entry label="Language #1:" isFirstInRow={true} />
                <Entry label="Proficiency:" />
              </View>
              <View style={styles.row}>
                <Entry label="Language #2:" isFirstInRow={true} />
                <Entry label="Proficiency:" />
              </View>
            </View>
            <View style={{ flexDirection: "column", flex: 1, marginLeft: 10 }}>
              <Text style={[styles.bold, styles.marginBottom]}>LOCATION OF VISIT(Circle One):</Text>
              <Text style={styles.marginBottom}>1.) ADRC La Jolla</Text>
              <Text style={styles.marginBottom}>2.) ADRC Chula Vista</Text>
              <Text style={styles.marginBottom}>3.) Home Visit</Text>
              <Text style={styles.marginBottom}>4.) Nursing Home Visit</Text>
              <View style={styles.row}>
                <Entry label="5). Other(Please Specify):" isFirstInRow={true} />
              </View>
            </View>
          </View>
        </View>
        {/*Section 3: Who to contact for appointment*/}
        <View style={[styles.section, styles.text]}>
          <View style={styles.row}>
            <Text style={styles.bold}>Who to contact for appointment:</Text>
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Entry label="1.) SUBJECT" widthVal={100} />
            <Entry label="2.) INFORMANT" widthVal={115} />
            <Entry label="3.) NEXT OF KIN" widthVal={120} />
            <Entry label="4.) OTHER, Specify:" />
          </View>
        </View>
        {/*Section 4: Informant*/}
        <View style={[styles.section, styles.text, { borderTop: 0, borderBottom: 0 }]}>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Informant:"
              sublabels={["Last, Jr./Sr./etc.", "First"]}
              bold={true}
              widthVal={270}
            />
            <Entry label="Relationship:" />
            <EntryWithLineLabel mainLabel="Duration:" sublabels={["Years"]} widthVal={100} paddingLeft={4} />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel mainLabel="Address:" sublabels={["Street 1", "Street 2"]} />
          </View>
          <View style={styles.row}>
            <Entry label="Town/City:" isFirstInRow={true} />
            <Entry label="State:" isFirstInRow={false} />
            <Entry label="Zip Code:" />
            <Entry label="Country:" />
          </View>
          <View style={styles.row}>
            <Entry label="Home Phone:" isFirstInRow={true} />
            <Entry label="Email:" isFirstInRow={false} />
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Entry label="Office Phone:" isFirstInRow={true} />
            <Entry label="Other Phone:" isFirstInRow={false} />
          </View>
        </View>
        {/*Section 5: Next of Kin*/}
        <View style={[styles.section, styles.text, { borderTop: 0, borderBottom: 0 }]}>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Next of Kin:"
              sublabels={["Last, Jr./Sr./etc.", "First"]}
              bold={true}
              widthVal={270}
            />
            <Entry label="Relationship:" />
            <EntryWithLineLabel mainLabel="Duration:" sublabels={["Years"]} widthVal={100} paddingLeft={4} />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel mainLabel="Address:" sublabels={["Street 1", "Street 2"]} />
          </View>
          <View style={styles.row}>
            <Entry label="Town/City:" isFirstInRow={true} />
            <Entry label="State:" isFirstInRow={false} />
            <Entry label="Zip Code:" />
            <Entry label="Country:" />
          </View>
          <View style={styles.row}>
            <Entry label="Home Phone:" isFirstInRow={true} />
            <Entry label="Email:" isFirstInRow={false} />
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Entry label="Office Phone:" isFirstInRow={true} />
            <Entry label="Other Phone:" isFirstInRow={false} />
          </View>
        </View>
      </Page>
    </Document>
  );
}
