import { SHIB_MOCK_DATA } from "./constants";
import { createContext, useState, useContext } from "react";
import { ShibData } from "@/lib/types";

export const shibContext = createContext<any>({});

export function useShibContext() {
  const { shibData, setShibData } = useContext(shibContext);

  return { shibData, setShibData };
}

export function ShibProvider({ children }: { children: JSX.Element }) {
  const [shibData, setShibData] = useState<ShibData>(SHIB_MOCK_DATA);

  return <shibContext.Provider value={{ shibData, setShibData }}>{children}</shibContext.Provider>;
}
