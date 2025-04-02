import { useEffect, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { ValueOf } from "next/dist/shared/lib/constants";
import { ENDPOINTS } from "@/app/constants";
import { parseEvent } from "@/lib/functions";
import React from "react";
import { useParticipant } from "@/contexts/ParticipantContext";
import { usePopupContext } from "@/contexts/PopupContext";
import { useData } from "@/contexts/DataContext";
import { toast } from "sonner";

export function PopUp({
  togglePopup,
  setLocalData,
  endpoint,
  defaultData,
  subjectID = 0,
  protocolID,
  rowID,
  component,
  componentParams,
  toggleEdit,
  hasRequiredFields,
  hasDateTimeLocal,
}: {
  togglePopup: (show: boolean) => void;
  setLocalData: (rowData: any) => void;
  endpoint?: ValueOf<typeof ENDPOINTS>;
  defaultData?: any;
  subjectID?: number;
  protocolID?: number;
  rowID?: number;
  component?: React.FC<any>;
  componentParams?: any;
  toggleEdit?: (rowId: string) => void;
  hasRequiredFields?: boolean;
  hasDateTimeLocal?: boolean;
}) {
  type RData = typeof defaultData;

  const [rowData, setRowData] = useState<RData>(subjectID ? { ...defaultData, subject_id: subjectID } : defaultData);
  const { participantData, setParticipantData } = useParticipant();
  const { subjectSelected, setSubjectSelected } = usePopupContext();
  const { staffList, setStaffList } = useData();

  useEffect(() => {
    if (rowID && !defaultData.score) {
      const request = new Request(
        `${endpoint}/${subjectID ? subjectID : protocolID}?${componentParams && new URLSearchParams(componentParams.params)}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      fetch(request)
        .catch((err) => console.error(err))
        .then((res) => {
          if (!res?.ok) {
            console.error(
              `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed ${request.method} request [${request.body}]`,
            );
          } else {
            console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
          }
          return res ? res.json() : null;
        })
        .then((res_data) => {
          const matchedScore = res_data.data.find((score: any) => score.id === rowID);
          if (matchedScore) {
            // Update rowData with matched score
            setRowData(subjectID ? { ...matchedScore, subject_id: subjectID } : matchedScore);
          }
        });
    }
  }, [endpoint, subjectID, rowID]);

  const changeHandler = (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent) => {
    const [fieldname, newVal] = parseEvent(rowData, event) as [keyof RData, RData[keyof RData]];
    if (!fieldname) {
      return;
    }

    const newData = {
      ...rowData,
      [fieldname]: newVal,
    };
    setRowData(newData);
  };

  const handleSave = () => {
    // Call the updateData function passed down from the parent component
    let rData = { ...rowData };
    if (hasDateTimeLocal) {
      for (const k in rowData) {
        if (k.endsWith("date_and_time")) {
          const currTime = new Date().toLocaleString("sv-SE").replace(" ", "T");
          rData = {
            ...rowData,
            [k]: new Date(rowData[k] === "" ? currTime : rowData[k]).toISOString().split(".")[0],
          };
        }
      }
    }

    const request = new Request(`${endpoint}/${rowID && rowID !== 0 ? rowID : ""}`, {
      method: rowID ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body:
        rowID && rowID !== 0
          ? JSON.stringify(Object.fromEntries(Object.entries(rData).filter(([key]) => key !== "id")))
          : JSON.stringify(rData),
    });

    // push changes to db using passed in endpoint's PATCH handler
    const promise = fetch(request)
      .then((res) => {
        if (!res?.ok) {
          const err = `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed ${request.method} request [${request.body}]`;
          console.error(err);
          throw err;
        } else {
          console.log(`${res?.status} ${res?.statusText} - successful ${request.method} request [${request.body}]`);
        }
        return res ? res.json() : null;
      })
      .then((res_data) => {
        if (res_data) {
          if ("data" in res_data) {
            setLocalData({ ...rowData, ...res_data.data });
            setSubjectSelected(false);
          } else if ("id" in res_data) {
            // Chain get request to get updated value
            /*fetch(`${endpoint}/${res_data.id}`)
              .then((res) => {
                if (!res?.ok) {
                  throw `${res?.status ?? "NO STATUS"} ${res?.statusText ?? "NO STATUS TEXT"} - failed get request`;
                } else {
                  console.log(`${res?.status} ${res?.statusText} - successful get request`);
                }
                return res ? res.json() : null;
              })
              .then((res_data) => {
                if (res_data) {
                  console.log(res_data.data);
                  setLocalData(res_data.data);
                }
              });*/
            setLocalData({ ...rowData, id: res_data.id });
          }
        } else {
          setLocalData(rowData);
        }
        //window.location.reload();
        return `Successful`;
      })
      .catch((err) => {
        throw err;
      });

    toast.promise(promise, {
      loading: "Loading...",
      success: (msg) => msg,
      error: (msg) => msg,
    });

    if (toggleEdit !== undefined && rowID) {
      toggleEdit(rowID.toString());
    }
    // Close the popup
    togglePopup(false);
  };

  const cancel = () => {
    if (toggleEdit !== undefined && rowID) {
      toggleEdit(rowID.toString());
    }

    setSubjectSelected(false);
    // Close the popup
    togglePopup(false);
  };

  return (
    <div className="fixed left-0 top-0 z-50 flex h-full w-full items-center justify-center overflow-y-auto backdrop-brightness-50">
      <div className="mt-20 max-h-screen">
        <div className="flex flex-col rounded-md bg-[#DCD2B4] p-4">
          <div className="align-center relative flex flex-row justify-center">
            <div className="py-3 text-lg font-bold">Enter data for visit and push SUBMIT </div>
            <button title="close" className="l-36 absolute right-0 self-start rounded-3xl text-black" onClick={cancel}>
              <XMarkIcon className="h-8" />
            </button>
          </div>
          {component == null ? (
            <div>
              <h4> *Customized Component Here* </h4>
            </div>
          ) : (
            React.createElement(component, { changeHandler, rowData, rowID, ...componentParams })
          )}
          <div className="align-center relative flex flex-row justify-center">
            <div className="py-3 text-sm">NOTE: Data will automatically be added into row by date</div>
          </div>
          <div className="align-center relative flex flex-row justify-center">
            <button
              title="close"
              className="tn btn-padding h-1/6 w-1/3 rounded-3xl bg-black text-white"
              onClick={handleSave}
            >
              SUBMIT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
