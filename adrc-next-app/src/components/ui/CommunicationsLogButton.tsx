import { useEffect } from "react";
import { ENDPOINTS } from "@/app/constants";
import { DefaultCommunicationsLogData, CommunicationsLogData } from "@/lib/types";
import { getDataByID } from "@/lib/functions";
import { useModal } from "@/contexts/ModalContext";

export function CommunicationsLogButton({ subjectID }: { subjectID: number }) {
  const { toggleIsOpen, setData, setSubjectId } = useModal();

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
  }, [subjectID, setData, setSubjectId]);

  return (
    <div>
      <button type="button" className="btn btn-padding w-full text-sm" onClick={() => toggleIsOpen(true)}>
        Communications Log
      </button>
    </div>
  );
}

