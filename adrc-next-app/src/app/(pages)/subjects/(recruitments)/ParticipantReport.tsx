import React, { useEffect, useState } from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
import { DefaultContactsData, ContactsData } from "@/lib/types";
import { DefaultParticipantReportData, ParticipantReportData } from "@/lib/types";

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
  label_ex: {
    fontWeight: 1200,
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
    flex: 1,
    padding: 5,
    fontSize: 10,
    marginLeft: 10,
  },
  inputBox_fixed: {
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "solid",
    width: 80,
    padding: 5,
    fontSize: 10,
    marginLeft: 10,
  },
  smallerLabel: {
    fontSize: 10,
    marginRight: 5,
  },
  /* Medical History/Treatments */
  conditionLabel: {
    fontSize: 10,
    width: 140,
  },
  /* Consents */
  consentsLabel: {
    fontSize: 10,
    width: 100,
  },
  yesNoInputBox: {
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "solid",
    width: 35,
    padding: 5,
    fontSize: 10,
    marginLeft: 10,
  },
});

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
  const hasBirthdayOccurred =
    deathDate.getMonth() > birthDate.getMonth() ||
    (deathDate.getMonth() === birthDate.getMonth() && deathDate.getDate() >= birthDate.getDate());

  // Adjust age if the birthday has not occurred yet
  const finalAgeOfDeath = hasBirthdayOccurred ? ageOfDeath : ageOfDeath - 1;

  return finalAgeOfDeath;
}

export default function ParticipantReport({ subject_id, data }: { data: ParticipantReportData; subject_id: number }) {
  const [ParticpantData, setParticpantData] = useState<ParticipantReportData>(DefaultParticipantReportData);
  useEffect(() => {
    (async () => {
      const ParticpantInfo = await getDataByID(101, ENDPOINTS.participant, DefaultParticipantReportData);

      setParticpantData(ParticpantInfo[0]);
    })();
  }, [setParticpantData, subject_id]);

  const age = calculateAgeOfDeath(ParticpantData.dob, ParticpantData.dod);
  const isSubjectContact = ParticpantData.contact_type == "Subject";
  const isInformatContact = ParticpantData.contact_type == "Informant";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.coverSheet}>Participant Data: Cover Sheet</Text>
        {/* Demographics Section */}
        <Text style={styles.label_ex}>Demographics</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>First Name:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.first_name}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>Middle Name:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.middle_name}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>Last Name:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.last_name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>TRACID:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.id}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>ADRC LONG ID:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{ParticpantData.adrc_long_id}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>Date of Birth:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{new Date(ParticpantData.dob).toLocaleDateString()}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>Age:</Text>
            <View style={[styles.inputBox_fixed, { width: 30 }]}>
              <Text>{age}</Text>
            </View>
          </View>

          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <View style={{ flexDirection: "row", width: 260 }}>
              <Text style={styles.smallerLabel}>Hispanic? If yes, origin:</Text>
              <View style={styles.inputBox}>
                <Text>{ParticpantData.hispanic}</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", width: 260 }}>
              <Text style={styles.smallerLabel}>Origin:</Text>
              <View style={styles.inputBox}>
                <Text>{ParticpantData.demographic_country_origin}</Text>
              </View>
            </View>
          </View>

          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <View style={{ flexDirection: "row", width: 260 }}>
              <Text style={styles.smallerLabel}>Education:</Text>
              <View style={styles.inputBox}>
                <Text>{ParticpantData.education_level}</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", width: 260 }}>
              <Text style={styles.smallerLabel}>Language of Testing:</Text>
              <View style={styles.inputBox}>
                <Text>{ParticpantData.demographic_language_testing}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recruitment Section */}
        <Text style={styles.label_ex}>Recruitment</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Discovered ADRC Through:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Discovered ADRC Through" */}
              <Text>{ParticpantData.referral_source_combo}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>Discovered ADRC Through Non-Professional:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Discovered ADRC Through non-prof" */}
              <Text>{ParticpantData.referral_is_nonprof_combo}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Initial Date Contact:</Text>
            <View style={styles.inputBox_fixed}>
              <Text>{ParticpantData.initial_contact_date}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Inquiry Facilitated By:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Inquiry Facilitated By" */}
              <Text>{ParticpantData.facilitating_program_combo}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>Referring Clinician:</Text>
            <View style={styles.inputBox}>
              {/* Input for "Referring Clinician" */}
              <Text>{ParticpantData.referring_clinician_name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Comments about referral source or research inquiry:</Text>
            <View style={styles.inputBox}>
              {/* Large input box for comments */}
              <Text>{ParticpantData.referral_comments}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Comments Regarding Contact Availability:</Text>
            <View style={styles.inputBox}>
              {/* Large input box for comments */}
              <Text>{ParticpantData.comments}</Text>
            </View>
          </View>
        </View>

        {/* Contacts Section */}
        <Text style={styles.label_ex}>Contacts</Text>
        <View style={styles.box}>
          {/* Subjects Section */}
          <Text style={styles.label_ex}>Contact-Subject</Text>
          <View style={styles.box}>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Initial Contact Date:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.initial_contact_date}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Contact For Follow-up:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.contact_type}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Follow ups Home Phone #:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.tel_home}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Follow ups Work Phone #:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.tel_work}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Follow ups Mobile Phone #:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.tel_mobile}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Subject Email 1:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.email_primary}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Subject Email 2:</Text>
                <View style={styles.inputBox}>
                  <Text>{isInformatContact ? "" : ParticpantData.email_secondary}</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Informat Section */}
          <Text style={styles.label_ex}>Contact-Informant</Text>
          <View style={styles.box}>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Initial Contact Date:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.initial_contact_date}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Contact For Follow-up:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.contact_type}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Follow ups Home Phone #:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.tel_home}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Follow ups Work Phone #:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.tel_work}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Follow ups Mobile Phone #:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.tel_mobile}</Text>
                </View>
              </View>
            </View>
            <View style={[styles.row, { justifyContent: "space-between" }]}>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Informant Email 1:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.email_primary}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", width: 250 }}>
                <Text style={styles.smallerLabel}>Informant Email 2:</Text>
                <View style={styles.inputBox}>
                  <Text>{isSubjectContact ? "" : ParticpantData.email_secondary}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Cognitive Hx*/}
        <Text style={styles.label_ex}>Medical Hx</Text>
        <View style={styles.box}>
          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <View style={{ flexDirection: "row", width: 260 }}>
              <Text style={styles.smallerLabel}>ADRC Visit # (most recent):</Text>
              <View style={styles.inputBox}>
                <Text>{ParticpantData.adrc_visit}</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", width: 260 }}>
              <Text style={styles.smallerLabel}>Date:</Text>
              <View style={styles.inputBox}>
                <Text>{ParticpantData.visit_date}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <Text style={styles.smallerLabel}>MMSE:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.mmse}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>MoCA:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.moca}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>MoCA MIS:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.moca_mis}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>T-MoCA:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.t_moca}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>DRS:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.drs}</Text>
            </View>
          </View>
          <View style={[styles.row, { justifyContent: "space-between" }]}>
            <Text style={styles.smallerLabel}>CDR:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.cdr_glob}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>LM-I:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.lm_immediate_recall}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>LM-D:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.lm_delayed_recall}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>CS-I:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.cs_immediate_recall}</Text>
            </View>
            <Text style={[styles.smallerLabel, { paddingLeft: 10 }]}>CS-D:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.cs_delayed_recall}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Subjective Complaint Date:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.subjective_complaint_date}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Subjective Complaint:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.subjective_complaint}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Clinical Impression:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.cog_comment}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>ADRC Diagnosis:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.adrc_diagnosis}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Source Protocol:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.source_protocol}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <Text style={styles.smallerLabel}>Comment:</Text>
            <View style={styles.inputBox}>
              <Text>{ParticpantData.cog_comment}</Text>
            </View>
          </View>
        </View>

        {/* Medical History Section */}
        <Text style={styles.label_ex}>Medical Hx</Text>
        <View style={styles.box}>
          {/* Header Row */}
          <View style={{ flexDirection: "row", marginBottom: 5 }}>
            <Text style={{ fontSize: 10, width: 140 }}>Condition</Text>
            <Text style={{ fontSize: 10, width: 35, marginLeft: 8 }}>Yes/No</Text>
            <Text style={{ fontSize: 10, marginLeft: 12 }}>Details</Text>
          </View>
          {/* Stroke */}
          <View style={{ flexDirection: "row", alignItems: "flex-end", marginBottom: 5 }}>
            <Text style={styles.conditionLabel}>{/* Condition: */} Stroke</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for Stroke */}
              <Text>{ParticpantData.ms_stroke}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Year for Stroke */}
              <Text>{ParticpantData.ms_stroke_memo}</Text>
            </View>
          </View>

          {/* Cancer */}
          <View style={{ flexDirection: "row", alignItems: "flex-end", marginBottom: 5 }}>
            <Text style={styles.conditionLabel}>{/* Condition: */} Cancer</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for Cancer */}
              <Text>{ParticpantData.ms_cancer}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Year for Cancer */}
              <Text>{ParticpantData.ms_cancer_memo}</Text>
            </View>
          </View>

          {/* Insulin Dependent Diabetes */}
          <View style={{ flexDirection: "row", alignItems: "flex-end", marginBottom: 5 }}>
            <Text style={styles.conditionLabel}>{/* Condition: */} Insulin Dependent Diabetes</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for Insulin Dependent Diabetes */}
              <Text>{ParticpantData.ms_diabetes_insulindep}</Text>
            </View>
          </View>

          {/* Head Trauma */}
          <View style={[styles.row, { alignItems: "flex-end" }]}>
            <Text style={styles.conditionLabel}>{/* Condition: */} Head Trauma</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for Head Trauma */}
              <Text>{ParticpantData.ms_headtraum_wloss}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Year for Head Trauma */}
              <Text>{ParticpantData.ms_trauma_comment}</Text>
            </View>
          </View>

          {/* Psychiatric */}
          <View style={styles.row}>
            <Text style={styles.conditionLabel}>{/* Condition: */} Psychiatric</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for Psychiatric */}
              <Text>{ParticpantData.ms_psychiatric_dx}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Year for Psychiatric */}
              <Text>{ParticpantData.ms_psychiatric_dx_memo}</Text>
            </View>
          </View>

          {/* Dementia */}
          <View style={styles.row}>
            <Text style={styles.conditionLabel}>{/* Condition: */} Dementia</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for Dementia */}
              <Text>{ParticpantData.ms_dementia_dx}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Year for Dementia */}
              <Text>{ParticpantData.ms_dementia_dx_memo}</Text>
            </View>
          </View>

          {/* MCI */}
          <View style={styles.row}>
            <Text style={styles.conditionLabel}>{/* Condition: */} MCI</Text>
            <View style={styles.yesNoInputBox}>
              {/* Yes/No for MCI */}
              <Text>{ParticpantData.ms_mci_dx}</Text>
            </View>
            <View style={styles.inputBox}>
              {/* Year for MCI */}
              <Text>{ParticpantData.ms_mci_dx_memo}</Text>
            </View>
          </View>
        </View>

        {/* Treatments */}
        <Text style={styles.label}>Treatments</Text>
        <View style={styles.box}>
          {/* Header Row */}
          <View style={{ flexDirection: "row", marginBottom: 5 }}>
            <Text style={{ fontSize: 10, width: 140 }}>Condition</Text>
            <Text style={{ fontSize: 10, width: 35, marginLeft: 8 }}>Yes/No</Text>
            <Text style={{ fontSize: 10, marginLeft: 12 }}>Details</Text>
          </View>

          <View>
            {/* Disease modifying */}

            <View style={styles.row}>
              <Text style={styles.conditionLabel}>{/* Treatment: */} Disease modifying</Text>
              <View style={styles.yesNoInputBox}>
                {/* Family Hx of Dementia */}
                <Text>{ParticpantData.ad_disease_modifying}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{ParticpantData.ad_disease_modifying_memo}</Text>
              </View>
            </View>
          </View>

          <View>
            {/* Symptomatic */}

            <View style={styles.row}>
              <Text style={[styles.conditionLabel, { paddingLeft: 3 }]}>{/* Treatment: */}Symptomatic</Text>
              <View style={styles.yesNoInputBox}>
                {/* Family Hx of Dementia */}
                <Text>{ParticpantData.ad_symptomatic}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{ParticpantData.ad_symptomatic_memo}</Text>
              </View>
            </View>
          </View>

          {/* Family Hx */}
          <Text style={styles.label}>Family Hx</Text>
          <View style={styles.box}>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 5 }}>
              {/* Family Hx of Dementia and PD */}
              <Text style={styles.conditionLabel}>{/* Consents: */}Family Hx of AD or Dementia</Text>
              <View style={[styles.yesNoInputBox, { marginLeft: 0 }]}>
                {/* Family Hx of Dementia */}
                <Text>{ParticpantData.ms_famhxad}</Text>
              </View>
              <View style={styles.inputBox}>
                {/* Family Hx of PD */}
                <Text>{ParticpantData.adhx_comment}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Medical History Section */}
        <Text style={styles.label_ex}>Consents</Text>
        <View style={styles.box}>
          {/* Consents */}

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} Agree MRI </Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_imaging}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} MRI Contraindication</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_imaging_con}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} MRI NOTE</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_imaging_note}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} Agree to LP </Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_lumbar_puncture}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} LP Contraindication</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_lumbar_puncture_con}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} LP NOTE</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_lumbar_puncture_note}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} Agree to PET Scan</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_amyloid_imaging}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} PET Contraindication</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_amyloid_imaging_con}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text style={styles.consentsLabel}>{/* Consents: */} PET NOTE</Text>
            <View style={styles.inputBox}>
              {/* Family Hx of Dementia */}
              <Text>{ParticpantData.demographic_procedure_agree_consent_pet_note}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
