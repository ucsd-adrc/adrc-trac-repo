import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
import { DefaultContactsData, ContactsData } from "@/lib/types";
import { DefaultParticipantReportData, ParticipantReportData } from '@/lib/types';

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

  export default function ParticipantReport({ 
    data
  }: {
    data: ParticipantReportData
  }) {     // Access your data directly here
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
              <Text >{data.id}</Text>
            </View>
            <Text style={styles.smallerLabel}>First Name:</Text>
            <View style={styles.inputBox}>
              <Text >{data.first_name}</Text>
            </View>
            <Text style={styles.smallerLabel}>Middle Name:</Text>
            <View style={styles.inputBox}>
              <Text >{data.middle_name}</Text>
            </View>
            <Text style={styles.smallerLabel}>Last Name:</Text>
            <View style={styles.inputBox}>
              <Text >{data.last_name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Mailing Address:</Text>
            <View style={styles.inputBox}>
              <Text >{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Date of Birth:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{new Date(data.dob).toLocaleDateString()}</Text>
            </View>
            <Text style={styles.smallerLabel}>Age:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.age}</Text>
            </View>
            <Text style={styles.smallerLabel}>Primary Language:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_language_1}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Gender:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_sex_at_birth}</Text>
            </View>
            <Text style={styles.smallerLabel}>Primary Proficiency:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_language_1_degree}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Marital Status:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_marital_status_id}</Text>
            </View>
            <Text style={styles.smallerLabel}>Secondary Language:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_language_2}</Text>
            </View>

          </View>
          <View style={styles.row}>
          <Text style={styles.smallerLabel}>Occupation:</Text>
            <View style={styles.inputBox}>
              <Text >{data.subject_occupation}</Text>
            </View>
            <Text style={styles.smallerLabel}>Secondary Proficiency:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_language_2_degree}</Text>
            </View>
          </View>
          <View style={styles.row}>            
          <Text style={styles.smallerLabel}>Education:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{data.education_level}</Text>
            </View>
            <Text style={styles.smallerLabel}>Language of Testing:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_language_testing}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Woodcock-Munoz Test:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{}</Text>
            </View>
            <Text style={styles.smallerLabel}>Language of Informant:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{data.demographic_language_caregiver}</Text>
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
              <Text>{data.referral_source_id}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Inquiry Facilitated By:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Inquiry Facilitated By" */}
              <Text>{data.facilitating_program_id}</Text>
            </View>
            <Text style={styles.smallerLabel}>Referring Physician:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Referring Physician" */}
              <Text>{data.referring_physician_name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Comments Regarding Contact Availability:</Text>
            <View style={styles.inputBox}>
              {/* Large input box for comments */}
              <Text>{data.comments}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Initial Contact Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Initial Contact Date" */}
              <Text>{data.initial_contact_date}</Text>
            </View>
            <Text style={styles.smallerLabel}>Contact For Follow-up:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Contact For Follow-up" */}
              <Text>{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Latest Contact Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Latest Contact Date" */}
              <Text>{}</Text>
            </View>
            <Text style={styles.smallerLabel}> Follow ups Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Follow-up's Phone #" */}
              <Text>{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Person Interviewed:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Person Interviewed" */}
              <Text>{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Informant Name:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Informant Name" */}
              <Text>{}</Text>
            </View>
            <Text style={styles.smallerLabel}>Informant Relationship:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Informant Relationship" */}
              <Text>{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Informant Email:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Informant Email" */}
              <Text>{}</Text>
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
              <Text>{data.contact_memory_prob}</Text>
            </View>
            <Text style={styles.smallerLabel}>What year did you start to worry about these?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "What year did you start to worry about these?" */}
              <Text>{data.contact_memory_prob_onset_yr}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Spoken With Doctor About Your Concern?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Spoken With Doctor About Your Concern?" */}
              <Text>{data.contact_dx}</Text>
            </View>
            <Text style={styles.smallerLabel}>Medical Assessment Addressing Concerns About Thinking?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Medical Assessment Addressing Concerns About Thinking?" */}
              <Text>{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Description of Cognitive Changes:</Text>
            <View style={styles.inputBox}>
              {/* Large input box for "Description of Cognitive Changes" */}
              <Text>{data.cont_memprob_desc}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Clinical Impression:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Clinical Impression" */}
              <Text>{data.drs_comment}</Text>
            </View>
            <Text style={styles.smallerLabel}>Date Clinical Impression Given:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Date Clinical Impression Given" */}
              <Text>{data.drs_date}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Clinical Impression Source:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Clinical Impression Source" */}
              <Text>{data.drs}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Have you had a Brain Scan?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Have you had a Brain Scan?" */}
              <Text>{data.ms_brainscan}</Text>
            </View>
            <Text style={styles.smallerLabel}>Type:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Type of Brain Scan" */}
              <Text>{data.ms_brainscan_type}</Text>
            </View>
            <Text style={styles.smallerLabel}>Date of Scan:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "Date of Brain Scan" */}
              <Text>{data.ms_brainscan_date}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>MMSE Score:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MMSE Score" */}
              <Text>{}</Text>
            </View>
            <Text style={styles.smallerLabel}>MMSE Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MMSE Date" */}
              <Text>{}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>MOCA Score:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MOCA Score" */}
              <Text>{data.moca}</Text>
            </View>
            <Text style={styles.smallerLabel}>MOCA Date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for "MOCA Date" */}
              <Text>{data.moca_date}</Text>
            </View>
          </View>
        </View>
          
        {/* Medical History Section */}
        <Text style={styles.label}>Medical Hx</Text>
        <View style={styles.box}>
          {/* Grouping #1 */}
          <Text style={styles.label}>Grouping #1</Text>
          <View style={styles.box}>
          

          {/* Header Row */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Condition</Text>
            <Text style={styles.smallerLabel}>Yes/No</Text>
            <Text style={styles.smallerLabel}>Year</Text>
            <Text style={styles.smallerLabel}>Comments</Text>
          </View>

          {/* Heart Attack */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Condition: */} Heart Attack</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Heart Attack */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Heart Attack */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Comments for Heart Attack */}
              <Text>{}</Text>
            </View>
          </View>

          {/* Other Heart */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Condition: */} Other Heart</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Other Heart */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Other Heart */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Comments for Other Heart */}
              <Text>{}</Text>
            </View>
          </View>

          {/* Stroke */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Condition: */} Stroke</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Stroke */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Stroke */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Comments for Stroke */}
              <Text>{}</Text>
            </View>
          </View>

          {/* Insulin Dependent Diabetes */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Condition: */} Insulin Dependent Diabetes</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Insulin Dependent Diabetes */}
              <Text>{}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Insulin Dependent Diabetes */}
              <Text>{}</Text>
            </View>
            {/* No Comments for Insulin Dependent Diabetes */}
          </View>
        </View>  
       
          {/* Grouping #2 */}
          <Text style={styles.label}>Grouping #2</Text>
          <View style={styles.box}>
            
            {/* Psychiatric Hx */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Psychiatric Hx</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Psychiatric Hx */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Psychiatric Hx */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Psychiatric Hx */}
                <Text>{}</Text>
              </View>
            </View>

            {/* Substance Abuse */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Substance Abuse</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Substance Abuse */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Substance Abuse */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Substance Abuse */}
                <Text>{}</Text>
              </View>
            </View>

            {/* Impaired Vision */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Impaired Vision</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Impaired Vision */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Impaired Vision */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Impaired Vision */}
                <Text>{}</Text>
              </View>
            </View>

            {/* Impaired Hearing */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Impaired Hearing</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Impaired Hearing */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Impaired Hearing */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Impaired Hearing */}
                <Text>{}</Text>
              </View>
            </View>

            {/* Head Trauma */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Head Trauma</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Head Trauma */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Head Trauma */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Head Trauma */}
                <Text>{}</Text>
              </View>
              {/* If yes, How long was LOC */}
              <View style={styles.inputBox}>
                <Text>{}</Text>
              </View>
            </View>

            {/* Depression */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Depression</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Depression */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Depression */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Depression */}
                <Text>{}</Text>
              </View>
            </View>

            {/* Cancer */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Cancer</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Cancer */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Cancer */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Cancer */}
                <Text>{}</Text>
              </View>
            </View>

          
          </View>
          {/* Biomarker Contraindications */}
          <Text style={styles.label}>Biomarker Contraindications</Text>
          <View style={styles.box}>
            

            {/* LP Contraindications */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} LP Contraindications</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for LP Contraindications */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for LP Contraindications */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for LP Contraindications */}
                <Text>{}</Text>
              </View>
            </View>
          </View>

          {/* LBD Symptoms */}
          <Text style={styles.label}>LBD Symptoms</Text>
          <View style={styles.box}>
            

            {/* Hallucinations */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Hallucinations</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Hallucinations */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Hallucinations */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Hallucinations */}
                <Text>{}</Text>
              </View>
            </View>
          </View>

          {/* Treatments */}
          <Text style={styles.label}>Treatments</Text>
          <View style={styles.box}>
            

            {/* Azheimers Meds */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Azheimers Meds</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Azheimers Meds */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox_fixed}>
                {/* Year for Azheimers Meds */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Comments for Azheimers Meds */}
                <Text>{}</Text>
              </View>
            </View>
          </View>

          {/* Family Hx */}
          <Text style={styles.label}>Family Hx</Text>
          <View style={styles.box}>
            {/* Family Hx of Dementia and PD */}
            <View style={styles.row}>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{}</Text>
              </View>
            </View>
            {/* All Other Med Hx Comments */}
            <Text style={styles.label}>All Other Med Hx Comments</Text>
            {/* Input for All Other Med Hx Comments */}
            <View style={styles.inputBox}>
              <Text>{}</Text>
          </View>        
         </View>

      </View> 
        <Text style={styles.label}>Consents</Text>
        <View style={styles.box}>

          {/* Agree Autopsy */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Agree Autopsy? */} Agree Autopsy?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree Autopsy */}
              <Text>{data.demographic_procedure_agree_consent_autopsy_signed}</Text>
            </View>
          </View>

          {/* Agree Imaging */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Agree Imaging? */} Agree Imaging?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree Imaging */}
              <Text>{data.demographic_procedure_agree_consent_imaging}</Text>
            </View>
          </View>

          {/* Agree to Outside Studies */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Agree to Outside Studies? */} Agree to Outside Studies?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree to Outside Studies */}
              <Text>{data.demographic_agree_outside_contact}</Text>
            </View>
          </View>

          {/* Agree LP */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Agree LP? */} Agree LP?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree LP */}
              <Text>{data.demographic_procedure_agree_lumbar_puncture}</Text>
            </View>
          </View>

          {/* Agree Exp. Med */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Agree Exp. Med? */} Agree Exp. Med?</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree Exp. Med */}
              <Text>{data.demographic_procedure_agree_experimental_medication}</Text>
            </View>
          </View>

          {/* Agree date */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Agree date: */} Agree date:</Text>
            <View style={styles.inputBox_fixed}>
              {/* Input for Agree date */}
              <Text>{data.demographic_consent_version_date}</Text>
            </View>
          </View>

        </View>
        </Page>
      </Document>
    );
  };
  


