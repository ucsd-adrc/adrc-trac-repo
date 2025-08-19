"use client";
import React, { createContext, useContext, useState, useEffect, Dispatch, SetStateAction, useMemo } from "react";
import { getData, getRefClinicianIdName, getClinicianName } from "@/lib/functions"; // Adjust the import path as necessary
import { ENDPOINTS } from "@/app/constants";
import {
  StaffData,
  DefaultStaffData,
  SubjectData,
  DefaultSubjectData,
  ProtocolData,
  DefaultProtocolData,
} from "@/lib/types";
import { useAuthContext } from "@/app/contexts";

interface DataContextType {
  staffList: StaffData[];
  setStaffList: Dispatch<SetStateAction<StaffData[]>>;
  subjectList: SubjectData[];
  setSubjectList: Dispatch<SetStateAction<SubjectData[]>>;
  protocolList: ProtocolData[];
  setProtocolList: Dispatch<SetStateAction<ProtocolData[]>>;
  addProtocol: (protocol: ProtocolData) => void;
  protocolTitleSearchList: Map<number, string>;
  clinicianIdSearchList: Map<number, string>;
  staffSearchList: Map<number, string>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [staffList, setStaffList] = useState<StaffData[]>([]);
  const [subjectList, setSubjectList] = useState<SubjectData[]>([]);
  const [protocolList, setProtocolList] = useState<ProtocolData[]>([]);

  const { authLevel, authorized_protocol_ids } = useAuthContext();

  useEffect(() => {
    const fetchStaffList = async () => {
      const data = await getData<StaffData>(ENDPOINTS.staff, DefaultStaffData);
      setStaffList(data);
    };
    const fetchProtocolList = async () => {
      const data = await getData<ProtocolData>(ENDPOINTS.protocols, DefaultProtocolData).then((protocolList) =>
        authLevel === "affiliate"
          ? protocolList.filter(({ id }) => authorized_protocol_ids.includes(id))
          : protocolList,
      );
      setProtocolList(data);
    };

    const fetchSubjectList = async () => {
      const data = await getData<SubjectData>(ENDPOINTS.subjects, DefaultSubjectData);
      setSubjectList(data);
    };

    fetchStaffList();
    fetchSubjectList();
    fetchProtocolList();
  }, [authLevel, authorized_protocol_ids]);

  const addProtocol = (protocol: ProtocolData) => {
    setProtocolList((prevList) => [...prevList, protocol]);
  };

  const protocolTitleSearchList = useMemo(() => {
    const map = new Map<number, string>();
    map.set(0, "");
    for (const protocol of protocolList) {
      map.set(protocol.id, protocol.title);
    }
    return map;
  }, [protocolList]);

  const clinicianIdSearchList = useMemo(() => {
    const map = new Map<number, string>();
    map.set(0, "");
    const filteredList = staffList
      .filter((staff) => staff.is_active)
      .map(getRefClinicianIdName)
      .sort((a, b) => (a.name >= b.name ? 1 : -1));
    for (const clinician of filteredList) {
      map.set(clinician.id, clinician.name);
    }
    return map;
  }, [staffList]);

  const staffSearchList = useMemo(() => {
    const map = new Map<number, string>();
    map.set(0, "");
    const filteredList = staffList
      .filter((staff) => staff.last_name)
      .sort((a, b) => (getClinicianName(a) < getClinicianName(b) ? -1 : 1));
    for (const clinician of filteredList) {
      map.set(clinician.id, getClinicianName(clinician));
    }
    return map;
  }, [staffList]);

  return (
    <DataContext.Provider
      value={{
        staffList,
        setStaffList,
        subjectList,
        setSubjectList,
        protocolList,
        setProtocolList,
        addProtocol,
        protocolTitleSearchList,
        clinicianIdSearchList,
        staffSearchList,
      }}
    >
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
