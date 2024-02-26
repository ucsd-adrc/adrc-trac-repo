'use client'
import React, { useState, useEffect } from "react";
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import {PopupWindow} from "./PopupWindow"; // Assuming PopupWindow is in the same directory
import { columns } from "./cog-column/columns";
import {Popup} from './Popup';
import { getDataByID } from "@/lib/functions";
import { ENDPOINTS, MAIN_PAGES} from "@/app/constants";
import { DefaultCognitiveData, CognitiveData } from "@/lib/types";

interface AddRowButtonProps {
  onClick: () => void;
}

export function AddRowButton({ onClick }: AddRowButtonProps) {
  const handleClick = () => {
    // Call the provided onClick handler
    onClick();

  };

  return (
    <button className="bg-black text-white btn btn-padding self-end" onClick={handleClick}>
      Add a new row
    </button>
  );
}

export function Cognitive({
  subject_id
} : {
  subject_id: number
}) {
  const [showPopup, setShowPopup] = useState(false);
  const [showPopup_display, setShowPopup_display] = useState(false);
  const [data, setData] = useState<CognitiveData[]>([]);
  const [ardcVisitNumber, setArdcVisitNumber] = useState<number>(0);  
  const [PopupIndex, setPopupIndex] = useState<number>(0);
  const [arraySize, setArraySize] = useState<number>(0);


  //a duplicate array to store all rows from DataTable
  const [duplicateData, setDuplicateData] = useState<DuplicateDataItem[]>([]);

  const togglePopup_display = () => {
    setShowPopup_display(!showPopup_display);
  };

  const toggle_Index = (index: number) => {
    setPopupIndex(index);
  };

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  useEffect(() => {
    (async () => {
      const cognitiveList = await getDataByID<CognitiveData>(
        subject_id,
        ENDPOINTS.score_bbl,
        DefaultCognitiveData,
        { queryBy: 'subject'}
      )

      if (JSON.stringify(cognitiveList) === JSON.stringify([DefaultCognitiveData])) {
        setData([])
        return
      }

      // convert from JSON results --> table data
      const table_data: CognitiveData[] = cognitiveList.map(cognitiveEntry => ({
        ...cognitiveEntry,
        link: `${MAIN_PAGES.Subjects}?id=${cognitiveEntry.subject_id}`,
        del: ''
      }))

      setData(table_data)
      console.log(data);
    })()
  }, [subject_id]);

  type CognitiveData = {
    subject_id: number;
    ardc_visit_number: string;
    date: string;
    mmse: number;
    moca: number;
    drs: number;
    cdr: number;
    immed_1: number;
    delay_1: number;
    immed_2: number;
    delay_2: number;
    subjective_complaint: string;
    clinical_impression: string;
    adrc_diagnosis: string;
    source_protocol: string;
    comment: string;
  };

  type DuplicateDataItem = {
    subject_id: number;
    ardc_visit_number: string;
    date: string;
    mmse: [number, string];
    moca: [number, string];
    drs: [number, string];
    cdr: [number, string];
    immed_1: [number, string];
    delay_1: [number, string];
    immed_2: [number, string];
    delay_2: [number, string];
    subjective_complaint: [string, string];
    clinical_impression: [string, string];
    adrc_diagnosis: string;
    source_protocol: string;
    comment: string;
  };


const updateData = (
  dataArray: { labelName: string; date: string; value: any }[],
  VisitDate: string,
  source: string,
  edit: boolean,
  sizeArray: number,
  setAdrc: boolean,
  comment: string,
) => {
  setData((prevData) => {
    const updatedData = [...prevData];
    const updatedDuplicateData = [...duplicateData];

    console.log(updatedData);

    dataArray.forEach(({ labelName, date, value }) => {

      const newArdcVisitNumber = setAdrc ? ardcVisitNumber + 1 : "";
      
      if(edit){
        const oldArdcVisitNumber = updatedData[sizeArray].ardc_visit_number;

        (updatedData[sizeArray] as any)[labelName] = value;
        updatedData[sizeArray].date = VisitDate;
        updatedData[sizeArray].source_protocol = source;
        updatedData[sizeArray].comment = comment;

        (updatedDuplicateData[sizeArray] as any)[labelName][0] = value;
        (updatedDuplicateData[sizeArray] as any)[labelName][1] = date;
        updatedDuplicateData[sizeArray].date = VisitDate;
        updatedDuplicateData[sizeArray].source_protocol = source;
        updatedDuplicateData[sizeArray].comment = comment;

        if (oldArdcVisitNumber !== "" && newArdcVisitNumber === "") {
          // A row was changed to be empty, so decrease ardc_visit_number for affected rows
          setArdcVisitNumber((prev) => Math.max(0, prev - 1));
          for (let index = 0; index < updatedData.length; index++) {
            const row = updatedData[index];
            if (index < sizeArray && row.ardc_visit_number !== "" && parseInt(row.ardc_visit_number, 10) > parseInt(oldArdcVisitNumber, 10)) {
              row.ardc_visit_number = (parseInt(row.ardc_visit_number, 10) - 1).toString();
              updatedDuplicateData[index].ardc_visit_number = row.ardc_visit_number;
            }
          }
        }
        updatedData[sizeArray].ardc_visit_number = newArdcVisitNumber.toString();
        updatedDuplicateData[sizeArray].ardc_visit_number = newArdcVisitNumber.toString();
      }
      else {
        const index = updatedData.findIndex((item) => item.date === VisitDate);
        if (index !== -1) {
          if ((updatedData[index] as any)[labelName] === "") {
            (updatedData[index] as any)[labelName] = value;
          }
          updatedData[index].date = VisitDate;
          updatedData[index].source_protocol = source;
          updatedData[index].comment = comment;
          
          const duplicateIndex = updatedDuplicateData.findIndex(
            (item) => item.date === VisitDate
          );
          if (duplicateIndex !== -1) {
            // Update the values in duplicateData
            (updatedDuplicateData[duplicateIndex] as any)[labelName][0] = value;
            (updatedDuplicateData[duplicateIndex] as any)[labelName][1] = date;
            updatedDuplicateData[duplicateIndex].date = VisitDate;
            updatedDuplicateData[duplicateIndex].source_protocol = source;
            updatedDuplicateData[duplicateIndex].comment = comment;
          }
        }
        else {
          const newRow: CognitiveData = {
            subject_id: subject_id,
            ardc_visit_number: newArdcVisitNumber.toString(),
            date: VisitDate,
            mmse: labelName === 'mmse' ? value : "",
            moca: labelName === 'moca' ? value : "",
            drs: labelName === 'drs' ? value : "",
            cdr: labelName === 'cdr' ? value : "",
            immed_1: labelName === 'immed_1' ? value : "",
            delay_1: labelName === 'delay_1' ? value : "",
            immed_2: labelName === 'immed_2' ? value : "",
            delay_2: labelName === 'delay_2' ? value : "",
            subjective_complaint: labelName === 'subjective_complaint' ? value : "",
            clinical_impression: labelName === 'clinical_impression' ? value : "",
            adrc_diagnosis: labelName === 'adrc_diagnosis' ? value : "",
            source_protocol: source,
            comment: comment,
          };

          const newDuplicateRow: DuplicateDataItem = {
            subject_id: subject_id,
            ardc_visit_number: newArdcVisitNumber.toString(),
            date: VisitDate,
            mmse: labelName === 'mmse' ? [value || "", value ? date : ""] : ["", ""],
            moca: labelName === 'moca' ? [value || "", value ? date : ""] : ["", ""],
            drs: labelName === 'drs' ? [value || "", value ? date : ""] : ["", ""],
            cdr: labelName === 'cdr' ? [value || "", value ? date : ""] : ["", ""],
            immed_1: labelName === 'immed_1' ? [value || "", value ? date : ""] : ["", ""],
            delay_1: labelName === 'delay_1' ? [value || "", value ? date : ""] : ["", ""],
            immed_2: labelName === 'immed_2' ? [value || "", value ? date : ""] : ["", ""],
            delay_2: labelName === 'delay_2' ? [value || "", value ? date : ""] : ["", ""],
            subjective_complaint: labelName === 'subjective_complaint' ? [value || "", ""] : ["", ""],
            clinical_impression: labelName === 'clinical_impression' ? [value || "", ""] : ["", ""],
            adrc_diagnosis: "",
            source_protocol: source,
            comment: comment,
          };
        
          updatedDuplicateData.push(newDuplicateRow);
          setDuplicateData(updatedDuplicateData); // Update duplicateData state

          setArdcVisitNumber((prev) => prev+1);
          updatedData.push(newRow);
        }
      }
    });

    setArraySize(updatedData.length);
    return updatedData;
  });
  };

  const handleClick = (index: number) => {
    togglePopup_display();
    toggle_Index(index);
  };
  const generateEditButtons = () => {
    return data.map((row, index) => (
      <button 
      key={index} 
      className="bg-black text-white px-2 py-1 mb-1 text-sm"
      onClick={() => handleClick(index)}      
      >
        Edit
      </button>
    ));
  };

  const tableColumns = columns({
    dropdowns: ['1', '2', '3', '4']
  })

  return (
    <div className="p-20 space-y-5">
      <div className="flex justify-center">
        <h1>Cognitive Scores Summary</h1>
      </div>
      <div className="flex flex-col md:flex-row ">
        <DataTable<CognitiveData>
          data={data}
          columns={tableColumns}
          editable={true}
          setData={setData}
        />

        <div className="flex flex-col items-end mt-16 ml-2">
          {generateEditButtons()}
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex space-x-4">
          <button className="bg-black text-white btn btn-padding self-end ">
            Push to hide non-ADRC
          </button>
          <AddRowButton onClick={togglePopup} />
          {showPopup && <PopupWindow togglePopup={togglePopup} updateData={updateData} Array_size={arraySize+1}/>}
          {showPopup_display && <Popup  rowData={duplicateData[PopupIndex]} togglePopup_display={togglePopup_display} updateData={updateData} PopupIndex={PopupIndex}/>}
        </div>
      </div>
    </div>
  );
}