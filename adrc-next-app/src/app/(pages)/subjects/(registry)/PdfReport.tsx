// MyPdfReport.tsx
import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ENDPOINTS } from "@/app/constants";
import { getDataByID,useChangeHandler } from "@/lib/functions";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
import { DefaultAutopsyData, AutopsyData } from "@/lib/types";
import { DefaultContactsData, ContactsData } from "@/lib/types";



const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#E4E4E4',
    padding: 20,
  },
  coverSheet: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  box: {
    borderWidth: 1,
    borderColor: 'black',
    borderStyle: 'solid',
    padding: 10,
    marginBottom: 10,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 12, 
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: 'black',
    borderStyle: 'solid',
    padding: 5,
    flex: 1,
    fontSize: 10, 
    marginLeft: 10,
  },
});


interface MyPdfReportProps {
  subject_id: number;
}

const MyPdfReport: React.FC<MyPdfReportProps> = ({ subject_id }) => {  
  
  const [subjectData, setSubjectData] = useState<AutopsyData>(DefaultAutopsyData);
  useEffect(() => {
    (async () => {
      const subjectInfo = await getDataByID(
        subject_id,
        ENDPOINTS.autopsy,
        DefaultAutopsyData
      );
  
      setSubjectData(subjectInfo[0]);
    })();
  }, [setSubjectData, subject_id]);

  const [subjectContactData, setSubjectContactData] = useState<ContactsData>(DefaultContactsData);
  useEffect(() => {
    (async () => {
      const subjectContactInfo = await getDataByID(
        subject_id,
        ENDPOINTS.contacts,
        DefaultContactsData
      );
  
      setSubjectContactData(subjectContactInfo[0]);
    })();
  }, [setSubjectContactData, subject_id]);

  console.log(subjectData)
  console.log(subjectData.regtry_id)

  console.log(subjectContactData)
  console.log(subjectData.regtry_id)
  return (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Cover Sheet */}
      <Text style={styles.coverSheet}>Autopsy Report: Cover Sheet</Text>

      <Text style={styles.label}>Demographics</Text>
      <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.label}>Register ID:</Text>
            <Text style={styles.inputBox}>{subjectData.regtry_id}</Text>

            <Text style={styles.label}>First Name:</Text>
            <Text style={styles.inputBox}>{subjectData.first_name}</Text>

            <Text style={styles.label}>Middle Name:</Text>
            <Text style={styles.inputBox}>{subjectData.middle_name}</Text>

            <Text style={styles.label}>Last Name:</Text>
            <Text style={styles.inputBox}>{subjectData.last_name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Date of Birth:</Text>
            <Text style={styles.inputBox}>{}</Text>
          </View>

        <View style={styles.row}>
          <Text style={styles.label}>Date of Death:</Text>
          <Text style={styles.inputBox}>{}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Age of Death:</Text>
          <Text style={styles.inputBox}></Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Gender:</Text>
          <Text style={styles.inputBox}>{}</Text>
        </View>
      </View>

      <Text style={styles.label}>Informant/N OK</Text>
      <View style={styles.box}>

        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.inputBox}>{subjectContactData.first_name}</Text>
          <Text style={styles.inputBox}>{subjectContactData.last_name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Relationship:</Text>
          <Text style={styles.inputBox}>{subjectContactData.contact_type}</Text>
          <Text style={styles.inputBox}>{subjectContactData.autopsy_contact}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Mail:</Text>
          <Text  style={styles.inputBox}>{subjectContactData.address_street1}</Text>
          <Text  style={styles.inputBox}>{subjectContactData.address_street2}</Text>
          <Text  style={styles.inputBox}>{subjectContactData.address_city}</Text>
          <Text  style={styles.inputBox}>{subjectContactData.address_state}</Text>
          <Text  style={styles.inputBox}>{subjectContactData.address_zip}</Text>

        </View>
      </View>
    </Page>
  </Document>
 );
};

export default MyPdfReport;

