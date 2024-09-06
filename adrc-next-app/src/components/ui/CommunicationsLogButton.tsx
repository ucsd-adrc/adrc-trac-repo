import DataTable from "@/components/ui/DataTable";
import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/app/constants";
import { DefaultCommunicationsLogData, CommunicationsLogData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { CommunicationsLogColumns } from "@/app/columns";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { CommunicationsLogPopup } from "@/components/ui/CommunicationsLogPopup";
import { useAuthContext } from "@/app/contexts";

export function CommunicationsLogButton({ subjectID }: { subjectID: number }) {
  const [open, setOpen] = useState(false);
  const [communicationsLogData, setCommunicationsLogData] = useState<CommunicationsLogData[]>([]);
  const [defaultCommunicationsLogData, setDefaultCommunicationsLogData] =
    useState<CommunicationsLogData>(DefaultCommunicationsLogData);
  const { shibData } = useAuthContext();

  useEffect(() => {
    const attributes = shibData ? (shibData["attributes"] ? shibData["attributes"] : []) : [];
    for (let att of attributes) {
      if (att.name === "ADUSERNAME") {
        setDefaultCommunicationsLogData({ ...defaultCommunicationsLogData, username: att.values[0] });
        break;
      }
    }
  }, []);

  useEffect(() => {
    getDataByID<CommunicationsLogData>(subjectID, ENDPOINTS.communications_log, DefaultCommunicationsLogData).then(
      (responseData) => {
        // getDataByID returns defaultData if response is empty (useful for form pages)
        // empty results should be displayed as such by tables though
        if (JSON.stringify(responseData) === JSON.stringify([DefaultCommunicationsLogData])) {
          setCommunicationsLogData([]);
          return;
        }

        // do a deep copy to ensure states track separate references
        setCommunicationsLogData(responseData);
      },
    );
  }, [subjectID, open]);

  return (
    <div>
      <button className="btn btn-padding w-full text-sm" onClick={() => setOpen(true)}>
        Communications Log
      </button>

      {open && (
        <div className="fixed left-0 top-0 z-50 flex h-full w-full items-center justify-center bg-black/80">
          <div className="flex w-fit flex-col items-stretch space-y-3 overflow-auto rounded-md bg-[#DCD2B4] p-4 shadow-lg">
            <div className="flex flex-row">
              <div className="w-8"></div>
              <div className="flex grow flex-col items-center">
                <h2> Communications Log </h2>
              </div>
              <button title="close" className="self-end rounded-3xl text-black " onClick={() => setOpen(false)}>
                {" "}
                <XMarkIcon className="h-8" />{" "}
              </button>
            </div>

            <DataTable<CommunicationsLogData>
              initialData={communicationsLogData}
              columns={CommunicationsLogColumns()}
              editable={true}
              endpoint={ENDPOINTS.communications_log}
              component={CommunicationsLogPopup}
              subjectID={subjectID}
              defaultData={defaultCommunicationsLogData}
            />
          </div>
        </div>
      )}
    </div>
  );
}
