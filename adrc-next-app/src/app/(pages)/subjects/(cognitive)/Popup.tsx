// Popup.tsx

import React, { useState, ChangeEvent } from "react";

type CognitiveData = {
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
  lm_immediate_recall: number;
  lm_delayed_recall: number;
  cs_immediate_recall: number;
  cs_delayed_recall: number;
  source_protocol: string;
  subjective_complaint: string;
  cog_comment: string;
};

interface PopupProps {
  rowData: CognitiveData;
  togglePopup_display: () => void;
  updateData: (dataArray: { labelName: string; date: string; value: any }[],
    dateArray: string,
    source: string,
    edit: boolean,
    sizeArray: number,
    setAdrc: boolean,
    comment: string) => void;
  PopupIndex: number;
}

interface FormField {
  labelName: string;
  thirdfield?: boolean;
}

const convertRowDataToDataArray = (rowData: CognitiveData): { labelName: string; date: string; value: any }[] => {
  const dataArray: { labelName: string; date: string; value: any }[] = [];

  Object.keys(rowData).forEach((key) => {
    const valueAndDate: [number, string] | [string, string] | undefined = (rowData as any)[key];
    
    if (valueAndDate) {
      const [value, date] = valueAndDate;

      if (key === "adrc_visit_number" || key === "date" || key === "adrc_diagnosis" || key === "source_protocol" || key === "comment" ) {
        return;
      }

      dataArray.push({ labelName: key, date, value });
    }
  });

  const filteredArray = dataArray.filter((entry) => entry.labelName !== "ardc_visit_number");
  return filteredArray;
};


export const Popup: React.FC<PopupProps> = ({ rowData, togglePopup_display, updateData, PopupIndex }) => {
  const formFields: FormField[] = [
    { labelName: "subjective_complaint", thirdfield: false },
    { labelName: "neuro_dx", thirdfield: false },
    { labelName: "moca", thirdfield: false },
    { labelName: "mmse", thirdfield: false },
    { labelName: "drs", thirdfield: false },
    { labelName: "cdr", thirdfield: false },
    { labelName: "immed_1", thirdfield: true },
    { labelName: "immed_2", thirdfield: true },
    { labelName: "delay_1", thirdfield: true },
    { labelName: "delay_2", thirdfield: true },
    // Add more dropdown fields here
  ];
  const [editedRowData, setEditedRowData] = useState<CognitiveData>({ ...rowData });
  const [adrcVal, setAdrcVal] = useState<boolean>(!(editedRowData.yr_in_study == ""));


  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    labelName: string,
    valueType: "value" | "date"
  ) => {
    const newValue = e.target.value;
  
    // setEditedRowData((prevData) => {
    //   const updatedValue =
    //     valueType === "value" ? (newValue as string) : (prevData[labelName as keyof CognitiveData][0] as string);
    //   const updatedDate =
    //     valueType === "date" ? (newValue as string) : (prevData[labelName as keyof CognitiveData][1] as string);

    //   return {
    //     ...prevData,
    //     [labelName]: [updatedValue, updatedDate],
    //   };
    // });
  };

  const handleSave = () => {
    // Call the updateData function passed down from the parent component
    updateData(convertRowDataToDataArray(editedRowData) ,visitDate,source,true,PopupIndex,adrcVal,comment );

    
    // Close the popup 
    togglePopup_display();
  };
  const [visitDate, setVisitDate] = useState<string>(rowData.visit_date);
  const [source, setSource] = useState<string>(rowData.source_protocol);
  const [comment, setComment] = useState<string>(rowData.cog_comment);
  return (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50">
      <div className="bg-[#DCD2B4] w-fit flex flex-col items-center rounded-md p-4 space-y-5">
        <h2 className="text-xl font-semibold mb-4">Edit Row</h2>

        <div className="flex flex-row space-x-1 w-full">
          <div className="flex-grow-3 space-y-1">
            <p>Visit Date:</p>
            <input
              type="date"
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
            />
          </div>
          <div className="flex-grow-2 space-y-1">
            <p>Source:</p>
            <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
            />
          </div>
          <div className="flex-grow-3 space-y-1">
            <p>Comment:</p>
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
          <div className="flex-grow-3 space-y-1">
            <p>Adrc Row:</p>
            <input
              type="checkbox"
              className="w-6 h-6"
              checked={adrcVal}
              onChange={(e) => setAdrcVal((e.target as HTMLInputElement).checked)}
            />
          </div>

        </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-row justify-center">
        <h3 className="w-60">Value</h3>
        <h3 className="">Date</h3>
        
      </div>

          {formFields.map((field) => (
            <div key={field.labelName} className="flex flex-row gap-5">
              <p className="w-40 md:w-48 lg:w-56">{field.labelName}</p>
              <input
                type="text"
                // value={editedRowData[field.labelName as keyof CognitiveData]?.[0]}
                onChange={(e) => handleInputChange(e, field.labelName, "value")}
                className="border border-gray-300 px-2 py-1 rounded"
              />
              <input
                type="date"
                // value={editedRowData[field.labelName as keyof CognitiveData]?.[1]}
                onChange={(e) => handleInputChange(e, field.labelName, "date")}
                className="border border-gray-300 px-2 py-1 rounded"
              />
            </div>
          ))}
        </div>

        <button
          className="bg-black text-white rounded-full px-4 py-2 mt-4"
          onClick={handleSave}
        >
          Update
        </button>
      </div>
    </div>
  );
};