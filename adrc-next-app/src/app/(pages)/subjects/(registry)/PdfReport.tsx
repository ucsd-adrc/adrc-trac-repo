// MyPdfReport.tsx
import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ENDPOINTS } from "@/app/constants";
import { getDataByID,useChangeHandler } from "@/lib/functions";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
import { DefaultContactsData, ContactsData } from "@/lib/types";
import { DefaultSubjectDemographics, SubjectDemographicsData } from '@/lib/types';
import { DefaultSubjectRegistry, SubjectRegistryData } from '@/lib/types'; 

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
        subject_id,
        ENDPOINTS.contacts,
        DefaultContactsData
      );
        
      const matchingContacts = subjectContactInfo.filter(contact => contact.id === subject_id);

      // If a matching contact is found, use the first one
      if (matchingContacts.length > 0) {
        setSubjectContactData(matchingContacts[0]);
      }
    })();
  }, [setSubjectContactData, subject_id]);

  const [subjectRegistryData, setSubjectRegistryData] = useState<SubjectRegistryData>(DefaultSubjectRegistry);
  useEffect(() => {
    (async () => {
      const subjectRegistryInfo = await getDataByID(
        subject_id,
        ENDPOINTS.subject_registry,
        DefaultSubjectRegistry
      );
  
      setSubjectRegistryData(subjectRegistryInfo[0]);
    })();
  }, [setSubjectRegistryData, subject_id]);

  const [subjectDemographicsData, setSubjectDemographics] = useState<SubjectDemographicsData>(DefaultSubjectDemographics);
  useEffect(() => {
    (async () => {
      const subjectDemoInfo = await getDataByID(
        subject_id,
        ENDPOINTS.subject_demographics,
        DefaultSubjectDemographics
      );
  
      setSubjectDemographics(subjectDemoInfo[0]);
    })();
  }, [setSubjectDemographics, subject_id]);
  
  const calculateAgeFromDates = (dob: string, dod: string): number | null => {
    const convertToDateNumber = (dateString: string): number | null => {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? null : date.getTime();
    };
  
    const dobAsNumber = convertToDateNumber(dob);
    const dodAsNumber = convertToDateNumber(dod);
  
    if (dobAsNumber === null) {
      console.error("Invalid date of birth:", dob);
      return null;
    }
  
    if (dodAsNumber === null) {
      console.error("Invalid date of death:", dod);
      return null;
    }
  
    const ageInMilliseconds = dodAsNumber - dobAsNumber;
    const ageInYears = ageInMilliseconds / (365.25 * 24 * 60 * 60 * 1000);
  
    return Math.abs(Math.floor(ageInYears));
  };

  const age = calculateAgeFromDates(subjectDemographicsData.dob, subjectRegistryData.dod);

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
            <Text style={styles.inputBox}>{subjectDemographicsData.dob}</Text>
          </View>

        <View style={styles.row}>
          <Text style={styles.label}>Date of Death:</Text>
          <Text style={styles.inputBox}>{subjectRegistryData.dod}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Age of Death:</Text>
          <Text style={styles.inputBox}>{age}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Gender:</Text>
          <Text style={styles.inputBox}>{subjectDemographicsData.demographic_sex_at_birth}</Text>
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
