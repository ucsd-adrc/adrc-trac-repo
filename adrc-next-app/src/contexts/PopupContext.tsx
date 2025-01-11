"use client";

import React, { createContext, useContext, useState } from 'react';

interface PopupContextType {
  openPopup: boolean;
  setOpenPopup: (show: boolean) => void;
  subjectSelected: boolean; 
  setSubjectSelected: (show: boolean) => void;
}

const PopupContext = createContext<PopupContextType | undefined>(undefined);

export const PopupProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [openPopup, setOpenPopup] = useState<boolean>(false);
  const [subjectSelected, setSubjectSelected] = useState<boolean>(false);

  return (
    <PopupContext.Provider value={{ openPopup, setOpenPopup, subjectSelected, setSubjectSelected }}>
      {children}
    </PopupContext.Provider>
  );
};

export const usePopupContext = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error('usePopupContext must be used within a PopupProvider');
  }
  return context;
};
