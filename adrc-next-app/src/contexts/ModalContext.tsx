"use client";
import { CommunicationsLogData, DefaultCommunicationsLogData } from "@/lib/types";
import React, { createContext, Dispatch, SetStateAction, useContext, useState } from "react";

const defaultModelContext = {
  isOpen: false,
  toggleIsOpen: () => {},
  data: [DefaultCommunicationsLogData],
  setData: () => {},
  subjectId: 0,
  setSubjectId: () => {},
};

type ModelContextType = {
  isOpen: boolean;
  toggleIsOpen: Dispatch<SetStateAction<boolean>>;
  data: CommunicationsLogData[];
  setData: Dispatch<SetStateAction<CommunicationsLogData[]>>;
  subjectId: number;
  setSubjectId: Dispatch<SetStateAction<number>>;
};

const ModalContext = createContext<ModelContextType>(defaultModelContext);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, toggleIsOpen] = useState(false);
  const [data, setData] = useState([DefaultCommunicationsLogData]);
  const [subjectId, setSubjectId] = useState(0);

  return (
    <ModalContext.Provider value={{ isOpen, toggleIsOpen, data, setData, subjectId, setSubjectId }}>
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
