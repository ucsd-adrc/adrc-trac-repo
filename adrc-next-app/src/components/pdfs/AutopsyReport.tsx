'use client'
// MyPdfReport.tsx
import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ENDPOINTS } from "@/app/constants";
import { getDataByID } from "@/lib/functions";
import { AutopsyReportData, DefaultAutopsyReportData } from "@/lib/types";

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


export default function AutopsyReport({ 
  subject_id 
}: {
  subject_id: number
}) {  

  const [data, setData] = useState<AutopsyReportData>(DefaultAutopsyReportData)

  useEffect(() => {
    getDataByID(
      subject_id,
      ENDPOINTS.autopsy,
      DefaultAutopsyReportData
    ).then(
      responseData => setData(responseData[0])
    )
  }, [subject_id])

  return (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Cover Sheet */}
      <Text style={styles.coverSheet}>Autopsy Report: Cover Sheet</Text>

      <Text style={styles.label}>Demographics</Text>
      <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.label}>Register ID:</Text>
            <Text style={styles.inputBox}>{data.regtry_id}</Text>

            <Text style={styles.label}>First Name:</Text>
            <Text style={styles.inputBox}>{data.first_name}</Text>

            <Text style={styles.label}>Middle Name:</Text>
            <Text style={styles.inputBox}>{data.middle_name}</Text>

            <Text style={styles.label}>Last Name:</Text>
            <Text style={styles.inputBox}>{data.last_name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Date of Birth:</Text>
            <Text style={styles.inputBox}>{new Date(data.dob).toLocaleDateString()}</Text>
          </View>

        <View style={styles.row}>
          <Text style={styles.label}>Date of Death:</Text>
          <Text style={styles.inputBox}>{new Date(data.dod).toLocaleDateString()}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Age of Death:</Text>
          <Text style={styles.inputBox}>{data.age}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Gender:</Text>
          <Text style={styles.inputBox}>{data.demographic_sex_at_birth}</Text>
        </View>
      </View>

      <Text style={styles.label}>Informant/N OK</Text>
      <View style={styles.box}>

        <View style={styles.row}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.inputBox}>{data.contact_first_name}</Text>
          <Text style={styles.inputBox}>{data.contact_last_name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Relationship:</Text>
          <Text style={styles.inputBox}>{data.contact_type}</Text>
          <Text style={styles.inputBox}>{data.relationship_with_subject}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Mail:</Text>
          <Text  style={styles.inputBox}>{data.address_street1}</Text>
          <Text  style={styles.inputBox}>{data.address_street2}</Text>
          <Text  style={styles.inputBox}>{data.address_city}</Text>
          <Text  style={styles.inputBox}>{data.address_state}</Text>
          <Text  style={styles.inputBox}>{data.address_zip}</Text>

        </View>
      </View>
    </Page>
  </Document>
 );
};