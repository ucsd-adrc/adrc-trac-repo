"use client";
import { useMemo, useEffect, useState, ReactNode } from "react";
import { CommunicationsLogColumns } from "@/app/columns";
import { ENDPOINTS } from "@/app/constants";
import { useAuthContext } from "@/app/contexts";
import { CommunicationsLogPopup } from "@/components/ui/CommunicationsLogPopup";
import DataTable from "@/components/ui/DataTable";
import { useModal } from "@/contexts/ModalContext";
import { CommunicationsLogData, DefaultCommunicationsLogData } from "@/lib/types";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { useData } from "@/contexts/DataContext";

export function CommunicationsLogModal() {
  const { data, isOpen, toggleIsOpen, subjectId, contactsInfo, protocolAssignedContextInfo } = useModal();
  const { subjectList } = useData();
  const { adUserName } = useAuthContext();

  const { protocolList, setProtocolList } = useData();

  const protocolTitleSearchList = useMemo(
    () =>
      protocolList.reduce(
        (acc: { [key: number]: string }, protocol) => {
          acc[protocol.id] = protocol.title;
          return acc;
        },
        { 0: "" },
      ),
    [protocolList],
  );

  const subjectNameSearchList = useMemo(
    () =>
      subjectList
        .map((subject) => ({ id: subject.id, name: `${subject.first_name} ${subject.last_name}` }))
        .reduce(
          (acc: { [key: number]: string }, subject) => {
            acc[subject.id] = subject.name;
            return acc;
          },
          { 0: "" },
        ),
    [subjectList],
  );

  const protocolAssignedStatusMatchList = useMemo(
    () =>
      protocolAssignedContextInfo?.reduce(
        (acc: { [key: number]: string }, protocol) => {
          acc[protocol.protocol_id as number] = protocol.subject_referred_status_combo;
          return acc;
        },
        { 0: "" },
      ),
    [protocolAssignedContextInfo],
  );

  const contactsMethodList = useMemo(
    () =>
      contactsInfo.reduce(
        (acc: { [key: string]: { call: boolean; email: boolean } }, contacts) => {
          if (["Subject", "Informant"].includes(contacts.contact_type)) {
            const person =
              contacts.contact_type === "Subject"
                ? `${subjectNameSearchList[subjectId]}`
                : `${contacts.first_name} ${contacts.last_name}`;
            const contactsMethod = `(${person} - ${contacts.contact_type === "Subject" ? "Participant" : contacts.contact_type})`;

            if (contacts.phone_primary !== "") {
              let key = `${contacts.phone_primary} ${contacts.phone_primary_mobile ? "[mobile]" : ""} ${contactsMethod}`;
              acc[key] = { call: true, email: false };
            }
            if (contacts.phone_alt !== "") {
              let key = `${contacts.phone_alt} ${contacts.phone_alt_mobile ? "[mobile]" : ""} [Alt] ${contactsMethod}`;
              acc[key] = { call: true, email: false };
            }
            if (contacts.email_primary !== "") {
              let key = `${contacts.email_primary} ${contactsMethod}`;
              acc[key] = { call: false, email: true };
            }
            if (contacts.email_secondary !== "") {
              let key = `${contacts.email_secondary} [Alt] ${contactsMethod}`;
              acc[key] = { call: false, email: true };
            }
          }
          return acc;
        },
        { "Other (specify type below)": { call: false, email: false } },
      ),
    [contactsInfo],
  );

  const params = useMemo(() => ({ queryBy: "subject" }), []);

  const popupParams: {
    togglePopup?: (show: boolean) => void;
    protocolDropdown: { [key: number]: string };
    protocolStatusList: { [key: number]: string };
    contactsMethodDropdown: { [key: string]: { call: boolean; email: boolean } };
    subjectID: number;
    params: { queryBy: string };
  } = {
    protocolDropdown: protocolTitleSearchList,
    protocolStatusList: protocolAssignedStatusMatchList,
    contactsMethodDropdown: contactsMethodList,
    subjectID: subjectId,
    params: params,
  };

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
            columns={CommunicationsLogColumns({ protocolTitleSearchList })}
            editable={true}
            endpoint={ENDPOINTS.communications_log}
            component={CommunicationsLogPopup}
            componentParams={popupParams}
            subjectID={subjectId}
            defaultData={{ ...DefaultCommunicationsLogData, documented_by: adUserName }}
            usePopup
            hasDateTimeLocal
          />
        </div>
      </div>
    )
  );
}
