import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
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
      flex: 1,
      padding: 5,
      fontSize: 10, 
      marginLeft: 10,
    },
    inputBox_fixed: {
      borderWidth: 1,
      borderColor: 'black',
      borderStyle: 'solid',
      width: 80,
      padding: 5,
      fontSize: 10, 
      marginLeft: 10,
    },
    smallerLabel: {
      fontSize: 10,
      marginRight: 5,
    },
  });

  const MyPDFSummary: React.FC = () => {
    // Access your data directly here
    const demographics = {
      subjectId: '1',
      firstName: 'John',
      middleName: 'Doe',
      lastName: '',
      mailingAddress: '',
      dateOfBirth: '12/10/1949',
      age: '74',
      primaryLanguage: '',
      gender: 'Male',
      primaryProficiency: '',
      maritalStatus: '',
      occupation: '',
      education: '',
      secondaryLanguage: '',
      secondaryProficiency: '',
      languageOfTesting: 'ENGLISH',
      woodcockMunozTest: '',
      languageOfInformant: 'English',
    };
  
  
    return (
      <Document>
        <Page size="A4" style={styles.page}>
        <Text style={styles.coverSheet}>Potential Participant Data: Cover Sheet</Text>
          {/* Demographics Section */}
          <Text style={styles.label}>Demographics</Text>
          <View style={styles.box}>
          
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Subject ID:</Text>
            <View style={styles.inputBox}>
              <Text >{demographics.subjectId}</Text>
            </View>
            <Text style={styles.smallerLabel}>First Name:</Text>
            <View style={styles.inputBox}>
              <Text >{demographics.firstName}</Text>
            </View>
            <Text style={styles.smallerLabel}>Middle Name:</Text>
            <View style={styles.inputBox}>
              <Text >{demographics.middleName}</Text>
            </View>
            <Text style={styles.smallerLabel}>Last Name:</Text>
            <View style={styles.inputBox}>
              <Text >{demographics.lastName}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Mailing Address:</Text>
            <View style={styles.inputBox}>
              <Text >{demographics.mailingAddress}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Date of Birth:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.dateOfBirth}</Text>
            </View>
            <Text style={styles.smallerLabel}>Age:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.age}</Text>
            </View>
            <Text style={styles.smallerLabel}>Primary Language:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.primaryLanguage}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Gender:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.gender}</Text>
            </View>
            <Text style={styles.smallerLabel}>Primary Proficiency:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.primaryProficiency}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Marital Status:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.maritalStatus}</Text>
            </View>
            <Text style={styles.smallerLabel}>Secondary Language:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.secondaryLanguage}</Text>
            </View>

          </View>
          <View style={styles.row}>
          <Text style={styles.smallerLabel}>Occupation:</Text>
            <View style={styles.inputBox}>
              <Text >{demographics.occupation}</Text>
            </View>
            <Text style={styles.smallerLabel}>Secondary Proficiency:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.secondaryProficiency}</Text>
            </View>
          </View>
          <View style={styles.row}>            
          <Text style={styles.smallerLabel}>Education:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{demographics.education}</Text>
            </View>
            <Text style={styles.smallerLabel}>Language of Testing:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.languageOfTesting}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Woodcock-Munoz Test:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.woodcockMunozTest}</Text>
            </View>
            <Text style={styles.smallerLabel}>Language of Informant:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.languageOfInformant}</Text>
            </View>
          </View>
        </View>
  

        {/* Recruitment Section */}
        <Text style={styles.label}>Recruitment</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Discovered ADRC Through:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Discovered ADRC Through" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Inquiry Facilitated By:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Inquiry Facilitated By" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Referring Physician:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Referring Physician" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Comments Regarding Contact Availability:</Text>
            <View style={styles.inputBox}>
              {/* Large input box for comments */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Initial Contact Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Initial Contact Date" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Contact For Follow-up:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Contact For Follow-up" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Latest Contact Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Latest Contact Date" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}> Follow ups Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Follow-up's Phone #" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Person Interviewed:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Person Interviewed" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Informant Name:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Informant Name" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Informant Relationship:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Informant Relationship" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Informant Email:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Informant Email" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
        </View>
          
        {/* Cognitive History Section */}
        <Text style={styles.label}>Cognitive Hx</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Concern About Memory Function?:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Concern About Memory Function?" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>What year did you start to worry about these?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "What year did you start to worry about these?" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Spoken With Doctor About Your Concern?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Spoken With Doctor About Your Concern?" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Medical Assessment Addressing Concerns About Thinking?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Medical Assessment Addressing Concerns About Thinking?" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Description of Cognitive Changes:</Text>
            <View style={styles.inputBox}>
              {/* Large input box for "Description of Cognitive Changes" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Clinical Impression:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Clinical Impression" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Date Clinical Impression Given:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Date Clinical Impression Given" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Clinical Impression Source:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Clinical Impression Source" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Have you had a Brain Scan?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Have you had a Brain Scan?" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Type:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Type of Brain Scan" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>Date of Scan:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Date of Brain Scan" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>MMSE Score:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MMSE Score" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>MMSE Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MMSE Date" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>MOCA Score:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MOCA Score" */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <Text style={styles.smallerLabel}>MOCA Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MOCA Date" */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
        </View>
          
        {/* Medical History Section */}
        <Text style={styles.label}>Medical Hx</Text>
        <View style={styles.box}>
          {/* Grouping #1 */}
          <View style={styles.box}>
          <Text style={styles.label}>Grouping #1</Text>

          {/* Header Row */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Condition</Text>
            <Text style={styles.smallerLabel}>Yes/No</Text>
            <Text style={styles.smallerLabel}>Year</Text>
            <Text style={styles.smallerLabel}>Comments</Text>
          </View>

          {/* Heart Attack */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Condition: */} Heart Attack</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Heart Attack */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Heart Attack */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Comments for Heart Attack */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Other Heart */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Condition: */} Other Heart</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Other Heart */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Other Heart */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Comments for Other Heart */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Stroke */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Condition: */} Stroke</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Stroke */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Stroke */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Comments for Stroke */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Insulin Dependent Diabetes */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Condition: */} Insulin Dependent Diabetes</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Insulin Dependent Diabetes */}
              <Text>{/* Add your data here */}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Insulin Dependent Diabetes */}
              <Text>{/* Add your data here */}</Text>
            </View>
            {/* No Comments for Insulin Dependent Diabetes */}
          </View>
        </View>  
       
          {/* Grouping #2 */}
          <Text style={styles.label}>Grouping #2</Text>
          <View style={styles.box}>
            
            {/* Psychiatric Hx */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Psychiatric Hx</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Psychiatric Hx */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Psychiatric Hx */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Psychiatric Hx */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>

            {/* Substance Abuse */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Substance Abuse</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Substance Abuse */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Substance Abuse */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Substance Abuse */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>

            {/* Impaired Vision */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Impaired Vision</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Impaired Vision */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Impaired Vision */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Impaired Vision */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>

            {/* Impaired Hearing */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Impaired Hearing</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Impaired Hearing */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Impaired Hearing */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Impaired Hearing */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>

            {/* Head Trauma */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Head Trauma</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Head Trauma */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Head Trauma */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Head Trauma */}
                <Text>{/* Add your data here */}</Text>
              </View>
              {/* If yes, How long was LOC */}
              <View style={styles.inputBox}>
                <Text>{/* If yes, How long was LOC */}</Text>
              </View>
            </View>

            {/* Depression */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Depression</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Depression */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Depression */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Depression */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>

            {/* Cancer */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Cancer</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Cancer */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Cancer */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Cancer */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>

          
          </View>
          {/* Biomarker Contraindications */}
          <View style={styles.box}>
            <Text style={styles.label}>Biomarker Contraindications</Text>

            {/* LP Contraindications */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} LP Contraindications</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for LP Contraindications */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for LP Contraindications */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for LP Contraindications */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>
          </View>

          {/* LBD Symptoms */}
          <View style={styles.box}>
            <Text style={styles.label}>LBD Symptoms</Text>

            {/* Hallucinations */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Hallucinations</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Hallucinations */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Hallucinations */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Hallucinations */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>
          </View>

          {/* Treatments */}
          <View style={styles.box}>
            <Text style={styles.label}>Treatments</Text>

            {/* Azheimers Meds */}
            <View style={styles.row}>
              <Text style={styles.inputBox}>{/* Condition: */} Azheimers Meds</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Azheimers Meds */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Azheimers Meds */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Azheimers Meds */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>
          </View>

          {/* Family Hx */}
          <View style={styles.box}>
            <Text style={styles.label}>Family Hx</Text>

            {/* Family Hx of Dementia and PD */}
            <View style={styles.row}>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{/* Add your data here */}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{/* Add your data here */}</Text>
              </View>
            </View>        
         </View>
            {/* All Other Med Hx Comments */}
                  <View style={styles.box}>
            <Text style={styles.label}>All Other Med Hx Comments</Text>

            {/* Input for All Other Med Hx Comments */}
            <View style={styles.inputBox}>
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>
      </View> 
        <Text style={styles.label}>Consents</Text>
        <View style={styles.box}>

          {/* Agree Autopsy */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Agree Autopsy? */} Agree Autopsy?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree Autopsy */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Agree Imaging */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Agree Imaging? */} Agree Imaging?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree Imaging */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Agree to Outside Studies */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Agree to Outside Studies? */} Agree to Outside Studies?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree to Outside Studies */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Agree LP */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Agree LP? */} Agree LP?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree LP */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Agree Exp. Med */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Agree Exp. Med? */} Agree Exp. Med?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree Exp. Med */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

          {/* Agree date */}
          <View style={styles.row}>
            <Text style={styles.inputBox}>{/* Agree date: */} Agree date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree date */}
              <Text>{/* Add your data here */}</Text>
            </View>
          </View>

        </View>
        </Page>
      </Document>
    );
  };
  
  export default MyPDFSummary;


