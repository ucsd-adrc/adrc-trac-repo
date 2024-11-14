"use client";
import { CommunicationsLogData, ContactsData, DefaultCommunicationsLogData, DefaultContactsData } from "@/lib/types";
import React, { createContext, Dispatch, SetStateAction, useContext, useState } from "react";

const defaultModelContext = {
  isOpen: false,
  toggleIsOpen: () => {},
  data: [DefaultCommunicationsLogData],
  contactsInfo: [DefaultContactsData],
  setData: () => {},
  setContactsInfo: () => {},
  subjectId: 0,
  setSubjectId: () => {},
};

type ModelContextType = {
  isOpen: boolean;
  toggleIsOpen: Dispatch<SetStateAction<boolean>>;
  data: CommunicationsLogData[];
  contactsInfo: ContactsData[];
  setData: Dispatch<SetStateAction<CommunicationsLogData[]>>;
  setContactsInfo: Dispatch<SetStateAction<ContactsData[]>>;
  subjectId: number;
  setSubjectId: Dispatch<SetStateAction<number>>;
};

const ModalContext = createContext<ModelContextType>(defaultModelContext);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, toggleIsOpen] = useState(false);
  const [data, setData] = useState([DefaultCommunicationsLogData]);
  const [contactsInfo, setContactsInfo] = useState([DefaultContactsData]);
  const [subjectId, setSubjectId] = useState(0);

  return (
    <ModalContext.Provider
      value={{ isOpen, toggleIsOpen, data, contactsInfo, setData, setContactsInfo, subjectId, setSubjectId }}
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
