"use client";
import React, { createContext, useContext, useState } from 'react';

interface ProtocolContextType {
  protocolId: number | null;
  setProtocolId: (id: number) => void;
}

const ProtocolContext = createContext<ProtocolContextType | undefined>(undefined);

export const ProtocolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [protocolId, setProtocolId] = useState<number | null>(null);

  return (
    <ProtocolContext.Provider value={{ protocolId, setProtocolId }}>
      {children}
    </ProtocolContext.Provider>
  );
};

export const useProtocolContext = () => {
  const context = useContext(ProtocolContext);
  if (!context) {
    throw new Error('useProtocolContext must be used within a ProtocolProvider');
  }
  return context;
};