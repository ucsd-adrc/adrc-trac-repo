"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { getData } from "@/lib/functions"; // Adjust the import path as necessary
import { ENDPOINTS } from "@/app/constants";
import { StaffData, DefaultStaffData, SubjectData, DefaultSubjectData, ProtocolData, DefaultProtocolData } from "@/lib/types";


interface DataContextType {
  staffList: StaffData[];
  setStaffList: (staffList: StaffData[]) => void;
  subjectList: SubjectData[];
  setSubjectList: (subjectList: SubjectData[]) => void;
  protocolList: ProtocolData[];
  setProtocolList: (protocolList: ProtocolData[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [staffList, setStaffList] = useState<StaffData[]>([]);
  const [subjectList, setSubjectList] = useState<SubjectData[]>([]);
  const [protocolList, setProtocolList] = useState<ProtocolData[]>([]);

  useEffect(() => {
    const fetchStaffList = async () => {
      const data = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);
      setStaffList(data);
    };
    const fetchProtocolList = async () => {
      const data = await getData<ProtocolData>(ENDPOINTS.protocols, DefaultProtocolData);
      setProtocolList(data);
    };

    const fetchSubjectList = async () => {
      const data = await getData<SubjectData>(ENDPOINTS.subjects, DefaultSubjectData);
      setSubjectList(data);
    };

    fetchStaffList();
    fetchSubjectList();
    fetchProtocolList();
  }, []);
  

  return (
    <DataContext.Provider value={{ staffList, setStaffList, subjectList, setSubjectList, protocolList, setProtocolList }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataContextProvider");
  }
  return context;
};
