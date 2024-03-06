// MyPdfReport.tsx
import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ENDPOINTS } from "@/app/constants";
import { getDataByID,useChangeHandler } from "@/lib/functions";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
import { DefaultContactsData, ContactsData } from "@/lib/types";
import { DefaultSubjectDemographic, SubjectDemographic } from "@/lib/types";
import { DefaultSubjectRegistry, SubjectRegistry } from "@/lib/types";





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


function calculateAgeOfDeath(dob: string, dod: string): number | string {
  if (!dob || !dod) {
    // Either dob or dod is not provided, cannot calculate age of death
    return "";
  }

  const birthDate = new Date(dob);
  const deathDate = new Date(dod);

  // Calculate the difference in years
  const ageOfDeath = deathDate.getFullYear() - birthDate.getFullYear();

  // Check if the birthday has occurred for the current year
  const hasBirthdayOccurred = deathDate.getMonth() > birthDate.getMonth() || 
                              (deathDate.getMonth() === birthDate.getMonth() && deathDate.getDate() >= birthDate.getDate());

  // Adjust age if the birthday has not occurred yet
  const finalAgeOfDeath = hasBirthdayOccurred ? ageOfDeath : ageOfDeath - 1;

  return finalAgeOfDeath;
}

const MyPdfReport: React.FC<MyPdfReportProps> = ({ subject_id }) => {  
  
  const [subjectData, setSubjectData] = useState<SubjectData>(DefaultSubjectData);
  useEffect(() => {
    (async () => {
      const subjectInfo = await getDataByID(
        subject_id,
        ENDPOINTS.subjects,
        DefaultSubjectData
      );
  
      setSubjectData(subjectInfo[0]);
    })();
  }, [setSubjectData, subject_id]);

  const [subjectContactData, setSubjectContactData] = useState<ContactsData>(DefaultContactsData);
  useEffect(() => {
    (async () => {
      const subjectContactInfo = await getDataByID(
        1,
        ENDPOINTS.contacts,
        DefaultContactsData
      );
        

      console.log(subjectContactInfo)
     // Use filter to get an array with matching subject_id and shift to get the first item
     const matchingContact = subjectContactInfo.filter(contact => {
      return contact.id === subject_id;
    }).shift();

    console.log(matchingContact)
    // If a matching contact is found, set it as the state
    if (matchingContact) {
      setSubjectContactData(matchingContact);
    }
    
    })();
  }, [setSubjectContactData, subject_id]);

  const [subjectDemoData, setSubjectDemoData] = useState<SubjectDemographic>(DefaultSubjectDemographic);
  useEffect(() => {
    (async () => {
      const subjectDemoInfo = await getDataByID(
        subject_id,
        ENDPOINTS.subject_demographic,
        DefaultSubjectDemographic
      );
  
      setSubjectDemoData(subjectDemoInfo[0]);
    })();
  }, [setSubjectDemoData, subject_id]);

  const [subjectRegData, setSubjectRegData] = useState<SubjectRegistry>(DefaultSubjectRegistry);
  useEffect(() => {
    (async () => {
      const subjectRegInfo = await getDataByID(
        subject_id,
        ENDPOINTS.subject_registry,
        DefaultSubjectRegistry
      );
  
      setSubjectRegData(subjectRegInfo[0]);
    })();
  }, [setSubjectRegData, subject_id]);


  const age = calculateAgeOfDeath(subjectDemoData.dob,subjectRegData.dod);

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
            <Text style={styles.inputBox}>{subjectDemoData.dob}</Text>
          </View>

        <View style={styles.row}>
          <Text style={styles.label}>Date of Death:</Text>
          <Text style={styles.inputBox}>{subjectRegData.dod}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Age of Death:</Text>
          <Text style={styles.inputBox}>{age}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Gender:</Text>
          <Text style={styles.inputBox}>{subjectDemoData.demographic_sex_at_birth}</Text>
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

