"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ParticipantData {
  id: number; 
  firstName: string;
  lastName: string;
}

interface ParticipantContextProps {
  participantData: ParticipantData;
  setParticipantData: React.Dispatch<React.SetStateAction<ParticipantData>>;
}

const ParticipantContext = createContext<ParticipantContextProps | undefined>(undefined);

export const ParticipantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [participantData, setParticipantData] = useState<ParticipantData>({
    id: 0,
    firstName: '',
    lastName: '',
  });

  return (
    <ParticipantContext.Provider value={{ participantData, setParticipantData }}>
      {children}
    </ParticipantContext.Provider>
  );
};

export const useParticipant = () => {
  const context = useContext(ParticipantContext);
  if (context === undefined) {
    throw new Error('useParticipant must be used within a ParticipantProvider');
  }
  return context;
};