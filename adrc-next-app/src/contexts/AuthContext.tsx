"use client";

import React, { createContext, useState, useContext, ReactNode } from "react";

interface AuthContextType {
  authState: any; 
  setAuthState: React.Dispatch<React.SetStateAction<any>>; 
  adUserName: string;
  setAdUserName: React.Dispatch<React.SetStateAction<string>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<any>(null);
  const [adUserName, setAdUserName] = useState<string>(""); 

  return <AuthContext.Provider value={{ authState, setAuthState, adUserName, setAdUserName }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthContextProvider");
  }
  return context;
};
