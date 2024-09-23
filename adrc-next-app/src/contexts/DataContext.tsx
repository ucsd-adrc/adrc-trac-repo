"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { getData } from "@/lib/functions"; // Adjust the import path as necessary
import { ENDPOINTS } from "@/app/constants";
import { StaffData, DefaultStaffData } from "@/lib/types";

interface DataContextType {
  staffList: StaffData[];
  setStaffList: (staffList: StaffData[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [staffList, setStaffList] = useState<StaffData[]>([]);

  useEffect(() => {
    const fetchStaffList = async () => {
      const data = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);
      setStaffList(data);
    };

    fetchStaffList();
  }, []);

  return (
    <DataContext.Provider value={{ staffList, setStaffList }}>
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
