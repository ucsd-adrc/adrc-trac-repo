"use client";
import { AUTH_RESTRICTED_PAGES, ENDPOINTS, MAIN_PAGES } from "./constants";
import { createContext, useState, useContext, useEffect } from "react";
import { AdUserData, AuthContext, AuthLevelTypes, DefaultAdUserData, DefaultAuthContext, ShibData } from "@/lib/types";
import { filterObjectEntries } from "@/lib/functions";
import MOCK_SHIB_DATA from "./mock_shib_data.json" assert { type: "json" };

const authContext = createContext<AuthContext>(DefaultAuthContext);

export function useAuthContext() {
  return useContext(authContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [adUserData, setAdUserData] = useState<AdUserData>(DefaultAdUserData);
  const [shibData, setShibData] = useState<ShibData>({});
  const [isReadonlyTab, setIsReadonlyTab] = useState(DefaultAuthContext.isReadonlyTab);

  const { auth_level, authorized_protocol_ids } = adUserData;
  const adUserName = shibData?.attributes?.find(({ name }) => name === "ADUSERNAME")?.values[0] ?? "";
  const authPages = filterObjectEntries({
    object: MAIN_PAGES,
    excludeKeys: AUTH_RESTRICTED_PAGES[auth_level],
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

  useEffect(() => {
    fetch(`${ENDPOINTS.aduser}?user=${adUserName}`)
      .then((response) => {
        if (response.ok && response.status === 200) {
          return response.json();
        } else if (process.env.NODE_ENV === "development") {
          return DefaultAdUserData;
        } else {
          throw new Error(
            `Failed to retrieve auth data for aduser [${adUserName}]. [${response.status}] code: ${response.statusText}`,
          );
        }
      })
      .then((data: AdUserData) => {
        setAdUserData(data);
      })
      .catch((err) => console.error(err));
  }, [adUserName]);

  return (
    <authContext.Provider
      value={{
        authLevel: auth_level,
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
