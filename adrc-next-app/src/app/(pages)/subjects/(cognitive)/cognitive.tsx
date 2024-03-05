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
    id: number;
    subject_id: number;
    yr_in_study: string; // adrc visit number; should this be a number???
    mmse_date: string;
    mmse: number;
    moca_date: string;
    moca: number;
    drs_date: string;
    drs: number;
    dx_date: string;
    dx: number; // adrc diagnosis
    cdr_date: string;
    cdr_glob: number; // CDR
    neuro_date: string;
    neuro_dx: number; // clinical impression
    visit_date: string; // Date
    lm_date: string;
    lm_immediate_recall: number;
    lm_delayed_recall: number;
    cs_date: string;
    cs_immediate_recall: number;
    cs_delayed_recall: number;
    source_protocol: string;
    subjective_complaint_date: string;
    subjective_complaint: string;
    cog_comment: string;
    moca_mis: number;
    t_moca: number;
  };

const updateData = (
  dataArray: { labelName: string; value: any }[],
  visitDate: string,
  source: string,
  edit: boolean,
  sizeArray: number,
  setAdrc: boolean,
  comment: string,
) => {
  setData((prevData) => {
    const updatedData = [...prevData];

    dataArray.forEach(({ labelName, value }) => {
      const newArdcVisitNumber = setAdrc ? ardcVisitNumber + 1 : "";
      
      if (edit) { // case if entry was edited
        const oldArdcVisitNumber = updatedData[sizeArray].yr_in_study;

        (updatedData[sizeArray] as any)[labelName] = value;
        updatedData[sizeArray].visit_date = visitDate;
        updatedData[sizeArray].source_protocol = source;
        updatedData[sizeArray].cog_comment = comment;

        if (oldArdcVisitNumber !== "" && newArdcVisitNumber === "") {
          // A row was changed to be empty, so decrease ardc_visit_number for affected rows
          setArdcVisitNumber((prev) => Math.max(0, prev - 1));
          for (let index = 0; index < updatedData.length; index++) {
            const row = updatedData[index];
            if (index < sizeArray && row.yr_in_study !== "" && parseInt(row.yr_in_study, 10) > parseInt(oldArdcVisitNumber, 10)) {
              row.yr_in_study = (parseInt(row.yr_in_study, 10) - 1).toString();
            }
          }
        }
        updatedData[sizeArray].yr_in_study = newArdcVisitNumber.toString();
      }
      else { // case if entry was not edited
        const index = updatedData.findIndex((item) => item.visit_date === visitDate); // try to find existing entry using visit date
        if (index !== -1) { // if found
          if ((updatedData[index] as any)[labelName] === "") {
            (updatedData[index] as any)[labelName] = value;
          }
          updatedData[index].visit_date = visitDate;
          updatedData[index].source_protocol = source;
          updatedData[index].cog_comment = comment;
        }
        else { // entry not found, create new row
          const newRow: CognitiveData = {
            id: labelName === 'id' ? value : 0,
            subject_id: subject_id,
            yr_in_study: newArdcVisitNumber.toString(),
            mmse_date: labelName === 'mmse_date' ? value : "",
            mmse: labelName === 'mmse' ? value : "",
            moca_date: labelName === 'moca_date' ? value : "",
            moca: labelName === 'moca' ? value : "",
            drs_date: labelName === 'drs_date' ? value : "",
            drs: labelName === 'drs' ? value : "",
            dx_date: labelName === 'dx_date' ? value : "",
            dx: labelName === 'dx' ? value : "",
            cdr_date: labelName === 'cdr_date' ? value : "",
            cdr_glob: labelName === 'cdr' ? value : "",
            neuro_date: labelName === 'neuro_date' ? value : "",
            neuro_dx: labelName === 'neuro_dx' ? value : "",
            visit_date: visitDate,
            lm_date: labelName === 'lm_date' ? value : "",
            lm_immediate_recall: labelName === 'lm_immediate_recall' ? value : "",
            lm_delayed_recall: labelName === 'lm_delayed_recall' ? value : "",
            cs_date : labelName === 'cs_date' ? value : "",
            cs_immediate_recall: labelName === 'cs_immediate_recall' ? value : "",
            cs_delayed_recall: labelName === 'cs_delayed_recall' ? value : "",
            source_protocol: source,
            subjective_complaint_date : labelName === 'subjective_complaint_date' ? value : "",
            subjective_complaint: labelName === 'subjective_complaint' ? value : "",            
            cog_comment: comment,
            moca_mis: labelName === 'moca_mis' ? value : "",
            t_moca: labelName === 't_moca' ? value : ""
          };
        
          setArdcVisitNumber((prev) => prev+1);
          updatedData.push(newRow);
        }
      }
    });

    console.log(updatedData);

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
        {/* <DataTable<CognitiveData>
          initialData={data}
          columns={tableColumns}
          editable={true}
        /> */}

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
          {showPopup_display && <Popup rowData={data[PopupIndex]} togglePopup_display={togglePopup_display} updateData={updateData} PopupIndex={PopupIndex}/>}
        </div>
      </div>
    </div>
  );
}