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
  
    const isSubjectContact = data.contact_type === 'subject';
    const isInformatContact = data.contact_type === 'informat';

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
            <Text style={styles.smallerLabel}>Date of Birth:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{new Date(data.dob).toLocaleDateString()}</Text>
            </View>
            <Text style={styles.smallerLabel}>Age:</Text>
            <View style={styles.inputBox_fixed}>
              <Text >{demographics.age}</Text>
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
        </View>
  

        {/* Recruitment Section */}
        <Text style={styles.label}>Recruitment</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Discovered ADRC Through:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Discovered ADRC Through" */}
              <Text>{data.referral_source_combo}</Text>
            </View>
            <Text style={styles.smallerLabel}>Discovered ADRC Through Non-Professional:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Discovered ADRC Through non-prof" */}
              <Text>{data.referral_is_nonprof_combo}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Inquiry Facilitated By:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Inquiry Facilitated By" */}
              <Text>{data.facilitating_program_combo}</Text>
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
              <Text>{data.referral_comments}</Text>
            </View>
          </View>

        </View>
          
        {/* Contacts Section */}
        {/* Subjects Section */}
        <Text style={styles.label}>Contact-Subject</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Initial Contact Date:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isInformatContact ? '' : data.initial_contact_date}</Text>
            </View>
            <Text style={styles.smallerLabel}>Contact For Follow-up:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isInformatContact ? '' : data.contact_type}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Follow ups Home Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isInformatContact ? '' : data.tel_home}</Text>
            </View>
            <Text style={styles.smallerLabel}>Follow ups Work Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isInformatContact ? '' : data.tel_work}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Follow ups Mobil Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isInformatContact ? '' : data.tel_mobile}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Subject Email 1:</Text>
            <View style={styles.inputBox}>
              <Text>{isInformatContact ? '' : data.email_primary}</Text>
            </View>
            <Text style={styles.smallerLabel}>Subject Email 2:</Text>
            <View style={styles.inputBox}>
              <Text>{isInformatContact ? '' : data.email_secondary}</Text>
            </View>
          </View>
        </View>

        {/* Informat Section */}
        <Text style={styles.label}>Contact-Informat</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Initial Contact Date:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isSubjectContact ? '' : data.initial_contact_date}</Text>
            </View>
            <Text style={styles.smallerLabel}>Contact For Follow-up:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isSubjectContact ? '' : data.contact_type}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Follow ups Home Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isSubjectContact ? '' : data.tel_home}</Text>
            </View>
            <Text style={styles.smallerLabel}>Follow ups Work Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isSubjectContact ? '' : data.tel_work}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Follow ups Mobil Phone #:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{isSubjectContact ? '' : data.tel_mobile}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Informant Email 1:</Text>
            <View style={styles.inputBox}>
              <Text>{isSubjectContact ? '' : data.email_primary}</Text>
            </View>
            <Text style={styles.smallerLabel}>Informant Email 2:</Text>
            <View style={styles.inputBox}>
              <Text>{isSubjectContact ? '' : data.email_secondary}</Text>
            </View>
          </View>
        </View>


        {/* Medical History Section */}
        <Text style={styles.label}>Medical Hx</Text>
        <View style={styles.box}>    

          {/* Header Row */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Condition</Text>
            <Text style={styles.smallerLabel}>Yes/No</Text>
            <Text style={styles.smallerLabel}>Details</Text>
          </View>

          {/* Stroke */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Condition: */} Stroke</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Stroke */}
              <Text>{data.ms_stroke}</Text>
            </View>
            <View style={styles.inputBox_fixed}>
              {/* Year for Stroke */}
              <Text>{data.ms_stroke_memo}</Text>
            </View>
          </View>
            
            {/* Cancer */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Cancer</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Cancer */}
                <Text>{data.ms_cancer}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Year for Cancer */}
                <Text>{data.ms_cancer_memo}</Text>
              </View>
            </View>         
          
          

          {/* Insulin Dependent Diabetes */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Condition: */} Insulin Dependent Diabetes</Text>
            <View style={styles.inputBox_fixed}>
              {/* Yes/No for Insulin Dependent Diabetes */}
              <Text>{data.ms_diabetes_insulindep}</Text>
            </View>            
          </View>
        
            {/* Head Trauma */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Head Trauma</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Head Trauma */}
                <Text>{data.ms_headtraum_wloss}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Year for Head Trauma */}
                <Text>{data.ms_trauma_comment}</Text>
              </View>
            </View>

            {/* Psychiatric */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Psychiatric</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Psychiatric */}
                <Text>{data.ms_psychiatric_dx}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Year for Psychiatric */}
                <Text>{data.ms_psychiatric_dx_memo}</Text>
              </View>
            </View>
          
            {/* Dementia */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} Dementia</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for Dementia */}
                <Text>{data.ms_dementia_dx}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Year for Dementia */}
                <Text>{data.ms_dementia_dx_memo}</Text>
              </View>
            </View>

            {/* MCI */}
            <View style={styles.row}>
              <Text style={styles.smallerLabel}>{/* Condition: */} MCI</Text>
              <View style={styles.inputBox_fixed}>
                {/* Yes/No for MCI */}
                <Text>{data.ms_mci_dx}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Year for MCI */}
                <Text>{data.ms_mci_dx_memo}</Text>
              </View>
            </View>

          </View>

        {/* Treatments */}
        <Text style={styles.label}>Treatments</Text>
        <View style={styles.box}>          

          {/* Header Row */}
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Treatment</Text>
            <Text style={styles.smallerLabel}>Yes/No</Text>
            <Text style={styles.smallerLabel}>Details</Text>
          </View>


          <View>
            {/* Disease modifying */}
            
            <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Treatment: */} Disease modifying</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.ad_disease_modifying}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{data.ad_disease_modifying_memo}</Text>
              </View>
            </View>        
          </View>
          

          <View>
            {/* Symptomatic */}
           
            <View style={styles.row}>
            <Text style={styles.smallerLabel}>{/* Treatment: */}Symptomatic</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.ad_symptomatic}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{data.ad_symptomatic_memo}</Text>
              </View>
            </View>        
         </View>



          {/* Family Hx */}
          <Text style={styles.label}>Family Hx</Text>
          <View style={styles.box}>
            {/* Family Hx of Dementia and PD */}
            <Text style={styles.smallerLabel}>{/* Consents: */}Family Hx of AD or Dementia</Text>
            <View style={styles.row}>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.ms_famhxad}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{data.adhx_comment}</Text>
              </View>
            </View>        
         </View>

        </View> 
        
        {/* Medical History Section */}
      <Text style={styles.label}>Consents</Text>
      <View style={styles.box}> 
        {/* Consents */}
        
        
        <View style={styles.row}>
          <Text style={styles.smallerLabel}>{/* Consents: */} MRI Contraindication</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.procedure_agree_consent_imaging_con}</Text>
              </View>

            </View>
         
        
        <View style={styles.row}>
          <Text style={styles.smallerLabel}>{/* Consents: */} MRI NOTE</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.procedure_agree_consent_imaging_con}</Text>
              </View>
               
        </View>  

        <View style={styles.row}>
          <Text style={styles.smallerLabel}>{/* Consents: */} LP Contraindication</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.procedure_agree_lumbar_puncture_con}</Text>
              </View>
               
        </View>

        <View style={styles.row}>
          <Text style={styles.smallerLabel}>{/* Consents: */} LP NOTE</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.procedure_agree_consent_lumbar_puncture_note}</Text>
              </View>
               
        </View>

        <View style={styles.row}>
          <Text style={styles.smallerLabel}>{/* Consents: */} Agree to PET Scan</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.procedure_agree_consent_amyloid_imaging_con}</Text>
              </View>
               
        </View>

        <View style={styles.row}>
          <Text style={styles.smallerLabel}>{/* Consents: */} PET NOTE</Text>
              <View style={styles.inputBox}>
                {/* Family Hx of Dementia */}
                <Text>{data.procedure_agree_consent_pet_note}</Text>
              </View>
               
        </View>
      </View>

        </Page>
      </Document>
    );
  };
  


