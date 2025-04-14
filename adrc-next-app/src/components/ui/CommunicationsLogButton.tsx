import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/app/constants";
import {
  DefaultCommunicationsLogData,
  CommunicationsLogData,
  DefaultContactsData,
  DefaultSubjReferredData,
} from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useModal } from "@/contexts/ModalContext";

export function CommunicationsLogButton({ subjectID }: { subjectID: number }) {
  const { isOpen, toggleIsOpen, setData, setContactsInfo, setSubjectId, setprotocolAssignedContextInfo } = useModal();

  useEffect(() => {
    setSubjectId(subjectID);

    getDataByID<CommunicationsLogData>(subjectID, ENDPOINTS.communications_log, DefaultCommunicationsLogData).then(
      (responseData) => {
        if (JSON.stringify(responseData) === JSON.stringify([DefaultCommunicationsLogData])) {
          setData([]);
          return;
        }

        setData(responseData);
      },
    );

    getDataByID(subjectID, ENDPOINTS.contacts, {
      ...DefaultContactsData,
      subject_id: subjectID,
    }).then((responseData) => {
      if (JSON.stringify(responseData) === JSON.stringify([DefaultContactsData])) {
        setData([]);
        return;
      }

      setContactsInfo(responseData);
    });

    getDataByID(
      subjectID,
      ENDPOINTS.subject_referred,
      {
        ...DefaultSubjReferredData,
        subject_id: subjectID,
      },
      { queryBy: "subject" },
    ).then((responseData) => {
      if (JSON.stringify(responseData) === JSON.stringify([DefaultSubjReferredData])) {
        setData([]);
        return;
      }

      setprotocolAssignedContextInfo(responseData);
    });
  }, [subjectID, setData, setSubjectId, isOpen]);

  return (
    <div>
      <button type="button" className="btn btn-padding w-full text-sm" onClick={() => toggleIsOpen(true)}>
        Communications Log
      </button>
    </div>
  );
}
