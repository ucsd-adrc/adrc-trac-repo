"use client";
import {
  CommunicationsLogData,
  ContactsData,
  DefaultCommunicationsLogData,
  DefaultContactsData,
  DefaultSubjReferredData,
  SubjReferredData,
} from "@/lib/types";
import React, { createContext, Dispatch, SetStateAction, useContext, useState } from "react";

type ModelContextType = {
  isOpen: boolean;
  toggleIsOpen: Dispatch<SetStateAction<boolean>>;
  data: CommunicationsLogData[];
  setData: Dispatch<SetStateAction<CommunicationsLogData[]>>;
  contactsInfo: ContactsData[];
  setContactsInfo: Dispatch<SetStateAction<ContactsData[]>>;
  protocolAssignedContextInfo: SubjReferredData[];
  setprotocolAssignedContextInfo: Dispatch<SetStateAction<SubjReferredData[]>>;
  subjectId: number;
  setSubjectId: Dispatch<SetStateAction<number>>;
};

const ModalContext = createContext<ModelContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, toggleIsOpen] = useState(false);
  const [data, setData] = useState([DefaultCommunicationsLogData]);
  const [contactsInfo, setContactsInfo] = useState([DefaultContactsData]);
  const [protocolAssignedContextInfo, setprotocolAssignedContextInfo] = useState([DefaultSubjReferredData]);
  const [subjectId, setSubjectId] = useState(0);

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        toggleIsOpen,
        data,
        setData,
        contactsInfo,
        setContactsInfo,
        protocolAssignedContextInfo,
        setprotocolAssignedContextInfo,
        subjectId,
        setSubjectId,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
