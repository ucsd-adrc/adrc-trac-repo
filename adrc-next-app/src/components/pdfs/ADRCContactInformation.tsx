import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import React from "react";
import { AdrcContactData } from "@/lib/types";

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
export default function AddenumPDF({ data }: { data: AdrcContactData }) {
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
            <Entry label="ADRC Long ID:" isFirstInRow={true} bold={true} inputText={String(data.adrc_long_id)} />
            <Entry label="TRAC ID:" bold={true} inputText={String(data.id)} />
          </View>
          <View style={styles.row}>
            <Entry label="ADRC Visit Number:" bold={true} isFirstInRow={true} inputText={String(data.visit_number)} />
            <EntryWithLineLabel
              mainLabel="Date:"
              sublabels={["Month/Date/Year"]}
              bold={true}
              widthVal={115}
              paddingLeft={4}
              inputData={data.create_date ? [data.create_date.replace(/(\d+)-(\d{2})-(\d{2})T.*/, "$2/$3/$1")] : [""]}
            />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Name:"
              sublabels={["Last, Jr./Sr./etc.", "First", "Middle Name/Initial"]}
              bold={true}
              inputData={data.subject_name ? data.subject_name.split(" ") : ["", "", ""]}
            />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Birth Date:"
              sublabels={["Month/Date/Year"]}
              widthVal={140}
              inputData={data.dob ? [data.dob.replace(/(\d+)-(\d{2})-(\d{2})T.*/, "$2/$3/$1")] : [""]}
            />
            <Entry label="Language of Testing:" inputText={data.language_testing} />
          </View>
        </View>
        {/*Section 2*/}
        <View style={[styles.section, styles.text]}>
          <View style={[styles.row, { justifyContent: "space-around" }]}>
            <EntryWithLineLabel
              mainLabel="Appointment Date:"
              sublabels={["Month/Date/Year"]}
              widthVal={180}
              inputData={
                data.appointment_date ? [data.appointment_date.replace(/(\d+)-(\d{2})-(\d{2})T.*/, "$2/$3/$1")] : [""]
              }
            />
            <EntryWithLineLabel
              mainLabel="Neuro Date:"
              sublabels={["Month/Date/Year"]}
              widthVal={150}
              inputData={
                data.neuro_date ? [data.neuro_date.replace(/(\d+)-(\d{2})-(\d{2})T.*/, "$2/$3/$1")] : ["", "", ""]
              }
            />
          </View>
          <View style={styles.row}>
            <Entry label="Facility:" isFirstInRow={true} inputText={data.facilitating_program_combo || ""} />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Address:"
              sublabels={["Street 1", "Street 2"]}
              inputData={[data.address_street_1 || "", data.address_street_2 || ""]}
            />
          </View>
          <View style={styles.row}>
            <Entry label="Town/City:" isFirstInRow={true} inputText={data.address_city || ""} />
            <Entry label="State:" inputText={data.address_state || ""} />
            <Entry label="Zip Code:" inputText={data.address_zip || ""} />
          </View>
          <View style={styles.row}>
            <Entry label="Home Phone:" isFirstInRow={true} inputText={data.home_phone || ""} />
            <Entry label="Email:" inputText={data.email || ""} />
          </View>
          <View style={styles.row}>
            <Entry label="Office Phone:" isFirstInRow={true} inputText={data.office_phone || ""} />
            <Entry label="Other Phone:" inputText={data.other_phone || ""} />
          </View>
          <View style={styles.row}>
            <View style={{ flexDirection: "column", flex: 1 }}>
              <Checkbox label="FTD Module Needed?" checked={data.ftd_module_needed === "Yes" ? true : false} />
              <Checkbox label="Dual Language Testing Required" checked={!!data.dual_language_testing_required} />
              <View style={styles.row}>
                <Entry
                  label="LANGUAGE of current testing:"
                  isFirstInRow={true}
                  inputText={data.language_testing || ""}
                />
              </View>
              <View style={styles.row}>
                <Entry label="Type of visit:" isFirstInRow={true} inputText={data.visit_type || ""} />
              </View>
              <View style={styles.row}>
                <Entry label="Language #1:" isFirstInRow={true} inputText={data.language_1 || ""} />
                <Entry label="Proficiency:" inputText={data.language_1_degree || ""} />
              </View>
              <View style={styles.row}>
                <Entry label="Language #2:" isFirstInRow={true} inputText={data.language_2 || ""} />
                <Entry label="Proficiency:" inputText={data.language_2_degree || ""} />
              </View>
            </View>
            <View style={{ flexDirection: "column", flex: 1, marginLeft: 10 }}>
              <Text style={[styles.bold, styles.marginBottom]}>LOCATION OF VISIT(Circle One):</Text>
              <Text style={styles.marginBottom}>1.) ADRC La Jolla</Text>
              <Text style={styles.marginBottom}>2.) ADRC Chula Vista</Text>
              <Text style={styles.marginBottom}>3.) Home Visit</Text>
              <Text style={styles.marginBottom}>4.) Nursing Home Visit</Text>
              <View style={styles.row}>
                <Entry
                  label="5). Other(Please Specify):"
                  isFirstInRow={true}
                  inputText={data.referral_source_combo || ""}
                />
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
            <Entry
              label="1.) SUBJECT"
              widthVal={100}
              inputText={["Yes", "No"].includes(data.subject_agree_contact) ? data.subject_agree_contact : ""}
            />
            <Entry
              label="2.) INFORMANT"
              widthVal={115}
              inputText={["Yes", "No"].includes(data.informant_agree_contact) ? data.informant_agree_contact : ""}
            />
            <Entry
              label="3.) NEXT OF KIN"
              widthVal={120}
              inputText={["Yes", "No"].includes(data.next_of_kin_agree_contact) ? data.next_of_kin_agree_contact : ""}
            />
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
              inputData={data.informant_name ? data.informant_name.split(" ") : ["", ""]}
            />
            <Entry label="Relationship:" inputText={data.informant_relationship || ""} />
            <EntryWithLineLabel
              mainLabel="Duration:"
              sublabels={["Years"]}
              widthVal={100}
              paddingLeft={4}
              inputData={data.informant_relationship ? data.informant_duration.split("-") : ["", "", ""]}
            />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Address:"
              sublabels={["Street 1", "Street 2"]}
              inputData={[data.informant_address_street1 || "", data.informant_address_street2 || ""]}
            />
          </View>
          <View style={styles.row}>
            <Entry label="Town/City:" isFirstInRow={true} inputText={data.informant_address_city || ""} />
            <Entry label="State:" isFirstInRow={false} inputText={data.informant_address_state || ""} />
            <Entry label="Zip Code:" inputText={data.informant_address_zip || ""} />
            <Entry label="Country:" inputText={data.informant_address_state || ""} />
          </View>
          <View style={styles.row}>
            <Entry label="Home Phone:" isFirstInRow={true} inputText={data.informant_home_phone || ""} />
            <Entry label="Email:" isFirstInRow={false} inputText={data.informant_email || ""} />
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Entry label="Office Phone:" isFirstInRow={true} inputText={data.informant_office_phone || ""} />
            <Entry label="Other Phone:" isFirstInRow={false} inputText={data.informant_other_phone || ""} />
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
              inputData={data.next_of_kin_name ? data.next_of_kin_name.split(" ") : ["", ""]}
            />
            <Entry label="Relationship:" inputText={data.next_of_kin_relationship || ""} />
            <EntryWithLineLabel
              mainLabel="Duration:"
              sublabels={["Years"]}
              widthVal={100}
              paddingLeft={4}
              inputData={data.next_of_kin_duration ? data.next_of_kin_duration.split("-") : ["", "", ""]}
            />
          </View>
          <View style={styles.row}>
            <EntryWithLineLabel
              mainLabel="Address:"
              sublabels={["Street 1", "Street 2"]}
              inputData={[data.next_of_kin_address_street1 || "", data.next_of_kin_address_street2 || ""]}
            />
          </View>
          <View style={styles.row}>
            <Entry label="Town/City:" isFirstInRow={true} inputText={data.next_of_kin_address_city || ""} />
            <Entry label="State:" isFirstInRow={false} inputText={data.next_of_kin_address_state || ""} />
            <Entry label="Zip Code:" inputText={data.next_of_kin_address_zip || ""} />
            <Entry label="Country:" inputText={data.next_of_kin_address_state || ""} />
          </View>
          <View style={styles.row}>
            <Entry label="Home Phone:" isFirstInRow={true} inputText={data.next_of_kin_home_phone || ""} />
            <Entry label="Email:" isFirstInRow={false} inputText={data.next_of_kin_email || ""} />
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Entry label="Office Phone:" isFirstInRow={true} inputText={data.next_of_kin_office_phone || ""} />
            <Entry label="Other Phone:" isFirstInRow={false} inputText={data.next_of_kin_other_phone || ""} />
          </View>
        </View>
      </Page>
    </Document>
  );
}
