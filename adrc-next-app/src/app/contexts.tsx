"use client";
import { AUTH_RESTRICTED_PAGES, ENDPOINTS, MAIN_PAGES } from "./constants";
import { createContext, useState, useContext, useEffect } from "react";
import {
  AdUserData,
  AuthContext,
  DefaultAdUserData,
  DefaultAuthContext,
  LocalDevAdUserData,
  ShibData,
  ValidAuthLevels,
} from "@/lib/types";
import { filterObjectEntries } from "@/lib/functions";
import MOCK_SHIB_DATA from "./mock_shib_data.json" assert { type: "json" };
import LoadingSpinner from "@/components/ui/LoadingSpinner";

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

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    fetch("/Shibboleth.sso/Session", { mode: "no-cors", cache: "no-store" })
      .then((response) => {
        if (response.ok && response.status === 200) {
          return response.json();
        } else {
          throw new Error(`Failed to retrieve Shibboleth Session. [${response.status}] code: ${response.statusText}`);
        }
      })
      .then((json) => {
        setLoading(false);
        setShibData(json);
      })
      .catch((error) => {
        if (process.env.NODE_ENV === "development") {
          setShibData(MOCK_SHIB_DATA);
          return;
        }
        console.error(error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (adUserName === "") return;
    setLoading(true);
    fetch(`${ENDPOINTS.aduser}?user=${adUserName}`)
      .then((response) => {
        if (response.ok && response.status === 200) {
          return response.json();
        } else {
          throw new Error(
            `Failed to retrieve auth data for aduser [${adUserName}]. [${response.status}] code: ${response.statusText}`,
          );
        }
      })
      .then((json: { data: AdUserData[] }) => {
        let { authorized_protocol_ids, auth_level, aduser } = json.data[0];

        if (!ValidAuthLevels.includes(auth_level)) {
          console.warn("adUserData includes invalid auth_level:", auth_level);
          console.warn("coalescing invalid adUserData auth_level to 'affiliate'");
          auth_level = "affiliate";
        }

        setAdUserData({
          authorized_protocol_ids: [0].concat(authorized_protocol_ids ?? []),
          auth_level,
          aduser,
        });
        setLoading(false);
      })
      .catch((err) => {
        if (process.env.NODE_ENV === "development") {
          setAdUserData(LocalDevAdUserData);
          return;
        }
        console.error(err);
        setLoading(false);
      });
  }, [adUserName]);

  return (
    <>
      {loading && <LoadingSpinner />}
      <authContext.Provider
        value={{
          authLevel: auth_level,
          authorized_protocol_ids,
          isReadonlyTab,
          setIsReadonlyTab,
          authPages,
          shibData,
          adUserName,
          setAdUserData,
        }}
      >
        {children}
      </authContext.Provider>
    </>
  );
}
