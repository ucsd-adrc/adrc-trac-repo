"use client";
import { AUTH_RESTRICTED_PAGES, MAIN_PAGES, SHIB_MOCK_DATA } from "./constants";
import { createContext, useState, useContext, Dispatch, SetStateAction } from "react";
import { AuthLevelTypes, ShibData } from "@/lib/types";
import { filterObjectEntries } from "@/lib/functions";

export const shibContext = createContext<{
  shibData?: ShibData;
  setShibData?: Dispatch<SetStateAction<ShibData>>;
}>({});

export function useShibContext() {
  const { shibData, setShibData } = useContext(shibContext);

  return { shibData, setShibData };
}

export function ShibProvider({ children }: { children: JSX.Element }) {
  const [shibData, setShibData] = useState<ShibData>(SHIB_MOCK_DATA);

  return <shibContext.Provider value={{ shibData, setShibData }}>{children}</shibContext.Provider>;
}

const authContext = createContext<{
  authLevel?: AuthLevelTypes;
  setAuthLevel?: Dispatch<SetStateAction<AuthLevelTypes>>;
  readonly?: boolean;
  setReadonly?: Dispatch<SetStateAction<boolean>>;
  authPages: Partial<typeof MAIN_PAGES>;
}>({
  authPages: {},
});

export function useAuthContext() {
  return useContext(authContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authLevel, setAuthLevel] = useState<AuthLevelTypes>("affiliate");
  const [readonly, setReadonly] = useState(false);

  const authPages = filterObjectEntries({
    object: MAIN_PAGES,
    excludeKeys: AUTH_RESTRICTED_PAGES[authLevel],
  });

  return (
    <authContext.Provider
      value={{
        authLevel,
        setAuthLevel,
        readonly,
        setReadonly,
        authPages,
      }}
    >
      {children}
    </authContext.Provider>
  );
}
