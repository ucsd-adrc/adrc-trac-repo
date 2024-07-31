"use client";
import { AUTH_RESTRICTED_PAGES, MAIN_PAGES } from "./constants";
import { createContext, useState, useContext, useEffect } from "react";
import { AuthContext, AuthLevelTypes, DefaultAuthContext, ShibData } from "@/lib/types";
import { filterObjectEntries } from "@/lib/functions";
import MOCK_SHIB_DATA from "./mock_shib_data.json" assert { type: "json" };

const authContext = createContext<AuthContext>(DefaultAuthContext);

export function useAuthContext() {
  return useContext(authContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authLevel, setAuthLevel] = useState<AuthLevelTypes>(DefaultAuthContext.authLevel);
  const [shibData, setShibData] = useState<ShibData>({});
  const [isReadonlyTab, setIsReadonlyTab] = useState(DefaultAuthContext.isReadonlyTab);

  const authPages = filterObjectEntries({
    object: MAIN_PAGES,
    excludeKeys: AUTH_RESTRICTED_PAGES[authLevel],
  });

  useEffect(() => {
    fetch("https://localhost/Shibboleth.sso/Session", { mode: "no-cors", cache: "no-store" })
      .then((response) => {
        if (response.ok && response.status === 200) {
          return response.json();
        } else if (process.env.NODE_ENV === "development") {
          return MOCK_SHIB_DATA;
        } else {
          throw new Error(`Failed to retrieve Shibboleth Session. [${response.status}] code: ${response.statusText}`);
        }
      })
      .then((json) => setShibData(json))
      .catch((error) => console.error(`Shibboleth session failure: ${error}`));
  }, []);

  return (
    <authContext.Provider
      value={{
        authLevel,
        setAuthLevel,
        isReadonlyTab,
        setIsReadonlyTab,
        authPages,
        shibData,
      }}
    >
      {children}
    </authContext.Provider>
  );
}
