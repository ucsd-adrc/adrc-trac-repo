"use client";
import { CommunicationsLogColumns } from "@/app/columns";
import { ENDPOINTS } from "@/app/constants";
import { useAuthContext } from "@/app/contexts";
import { CommunicationsLogPopup } from "@/components/ui/CommunicationsLogPopup";
import DataTable from "@/components/ui/DataTable";
import { useModal } from "@/contexts/ModalContext";
import { CommunicationsLogData, DefaultCommunicationsLogData } from "@/lib/types";
import { XMarkIcon } from "@heroicons/react/24/solid";

export function CommunicationsLogModal() {
  const { data, isOpen, toggleIsOpen, subjectId } = useModal();
  const { adUserName } = useAuthContext();

  return (
    isOpen && (
      <div className="fixed left-0 top-0 z-50 flex h-full w-full items-center justify-center bg-black/80">
        <div className="flex w-fit flex-col items-stretch space-y-3 overflow-auto rounded-md bg-[#DCD2B4] p-4 shadow-lg">
          <div className="flex flex-row">
            <div className="w-8"></div>
            <div className="flex grow flex-col items-center">
              <h2> Communications Log </h2>
            </div>
            <button
              type="button"
              title="close"
              className="self-end rounded-3xl text-black "
              onClick={() => toggleIsOpen(false)}
            >
              {" "}
              <XMarkIcon className="h-8" />{" "}
            </button>
          </div>

          <DataTable<CommunicationsLogData>
            initialData={data}
            columns={CommunicationsLogColumns()}
            editable={true}
            endpoint={ENDPOINTS.communications_log}
            component={CommunicationsLogPopup}
            subjectID={subjectId}
            defaultData={{ ...DefaultCommunicationsLogData, documented_by: adUserName }}
            usePopup
          />
        </div>
      </div>
    )
  );
}
