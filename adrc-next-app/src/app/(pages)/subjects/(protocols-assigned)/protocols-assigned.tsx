"use client";
import DataTable from "@/components/ui/DataTable";
import { useMemo, useEffect, useState } from "react";
import { ProtocolAssignedColumns } from "@/app/columns";
import { COMBOS, ENDPOINTS } from "@/app/constants";
import {
  SubjectData,
  ProtocolData,
  DefaultProtoAssignedData,
  ProtoAssignedData,
  SubjectIdentifierData,
  DefaultSubjectIdentifierData,
  DefaultProtocolData,
  DefaultOldPendingProtocols,
} from "@/lib/types";
import { useTableData, useComboData, useMissingLabRecordsMap, useChangeHandler } from "@/lib/hooks";
import FormField from "@/components/ui/formfield";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { Tooltip } from "react-tooltip";
import { getDataByID } from "@/lib/functions";
import { ProtocolPopUp } from "./ProtocolPopUp";
import { CommunicationsLogButton } from "@/components/ui/CommunicationsLogButton";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { DownloadButton, DownloadButtonProps } from "@/components/ui/DownloadButton";
import { useData } from "@/contexts/DataContext";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export function ADRCButton({
  subjectID,
  adrc_long_id,
  trigger,
}: {
  subjectID: number;
  adrc_long_id: number;
  trigger: boolean;
}) {
  const [subjectIdentifierData, setSubjectIdentifierData, changeHandler] = useChangeHandler<SubjectIdentifierData>(
    DefaultSubjectIdentifierData,
    ENDPOINTS.subject_identifier,
  );
  const [isOpen, setIsOpen] = useState(false);
  const [disable, setDisable] = useState(true);

  const closeAndReload = () => {
    setIsOpen(false);
    window.location.reload();
  };

  const buttonChangeHandler = (event: React.MouseEvent) => {
    let params = {
      queryBy: (event.target as HTMLButtonElement).id,
    };
    changeHandler(event, params);
    closeAndReload();
  };

  useEffect(() => {
    (async () => {
      const subjectIdentifierInfo = await getDataByID(subjectID, ENDPOINTS.subject_identifier, {
        ...DefaultSubjectIdentifierData,
        id: subjectID,
      });

      setDisable(!subjectIdentifierInfo[0].is_enrolled || Boolean(adrc_long_id));
      setSubjectIdentifierData(subjectIdentifierInfo[0]);
    })();
  }, [setDisable, setSubjectIdentifierData, subjectID, trigger]);

  return (
    <div key={subjectIdentifierData.adrc_long_id}>
      <button className="btn btn-padding self-end" onClick={() => setIsOpen(true)} disabled={disable}>
        ADRC #
      </button>
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80">
          <div className="fixed left-[50%] top-[50%] z-50 flex w-fit translate-x-[-50%] translate-y-[-50%] gap-4 bg-[#DCD2B4] p-4 shadow-lg duration-200 dark:border-slate-800 dark:bg-slate-950 sm:rounded-lg">
            <div className="flex flex-col space-y-3">
              <div className="align-center relative flex flex-row justify-center">
                <div>
                  <h2>ADRC #</h2>
                </div>
                <button
                  title="close"
                  className="l-36 absolute right-0 self-start rounded-3xl text-black"
                  onClick={closeAndReload}
                >
                  {" "}
                  <XMarkIcon className="h-8" />{" "}
                </button>
              </div>
              <div className="flex w-fit flex-col items-center space-y-5 rounded-md border border-black bg-[#FFF] p-4 text-sm">
                <div className="flex flex-row items-center space-x-3">
                  <FormField
                    readOnly
                    inputType="number"
                    labelName="id"
                    labelPrompt="TRACID:"
                    labelStyles="w-max"
                    inputStyles="w-[5rem] border shadow-sm"
                    defaultValue={subjectIdentifierData.id}
                    disabled={true}
                  />
                  <FormField
                    readOnly
                    inputType="text"
                    labelName="demo"
                    labelPrompt="Subject Demographic hispanic:"
                    labelStyles="w-max"
                    inputStyles="w-[5rem] border shadow-sm"
                    defaultValue={"No"}
                    disabled={true}
                  />
                </div>
                <div className="flex flex-row space-x-5">
                  <label className="text-xl"> Click Button To Generated ID: </label>
                  <div className="flex flex-col  items-center space-y-2">
                    <button
                      className="btn btn-padding max-w-[10rem] self-end"
                      onClick={buttonChangeHandler}
                      id="non_hispanic_adrc_long_id"
                    >
                      {" "}
                      Not Hispanic (3000&apos;s)
                    </button>
                    <FormField
                      readOnly
                      inputType="number"
                      labelName=""
                      labelPrompt=""
                      labelStyles="w-[5rem]"
                      className="w-[5rem] border shadow-sm"
                      inputStyles="w-[4rem]"
                      defaultValue={subjectIdentifierData.non_hispanic_adrc_long_id + 1}
                      disabled={true}
                    />
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <button
                      className="btn btn-padding max-w-[10rem] self-end"
                      onClick={buttonChangeHandler}
                      id="hispanic_adrc_long_id"
                    >
                      {" "}
                      Hispanic (8000&apos;s)
                    </button>
                    <FormField
                      readOnly
                      inputType="number"
                      labelName=""
                      labelPrompt=""
                      labelStyles="w-[5rem]"
                      className="w-[5rem] border shadow-sm"
                      inputStyles="w-[4rem]"
                      defaultValue={subjectIdentifierData.hispanic_adrc_long_id + 1}
                      disabled={true}
                    />
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <button
                      className="btn btn-padding max-w-[10rem] self-end"
                      onClick={buttonChangeHandler}
                      id="young_onset_adrc_long_id"
                    >
                      {" "}
                      Young Onset (19000&apos;s)
                    </button>
                    <FormField
                      readOnly
                      inputType="number"
                      labelName=""
                      labelPrompt=""
                      labelStyles="w-[5rem]"
                      className="w-[5rem] border shadow-sm"
                      inputStyles="w-[4rem]"
                      defaultValue={subjectIdentifierData.young_onset_adrc_long_id + 1}
                      disabled={true}
                    />
                  </div>
                  <div className="flex flex-col  items-center space-y-2">
                    <button
                      className="btn btn-padding max-w-[12rem] self-end"
                      onClick={buttonChangeHandler}
                      id="down_syndrome_adrc_long_id"
                    >
                      {" "}
                      Down Syndrome (20000&apos;s)
                    </button>
                    <FormField
                      readOnly
                      inputType="number"
                      labelName=""
                      labelPrompt=""
                      labelStyles="w-[5rem]"
                      className="w-[5rem] border shadow-sm"
                      inputStyles="w-[4rem]"
                      defaultValue={subjectIdentifierData.down_syndrome_adrc_long_id + 1}
                      disabled={true}
                    />
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <button
                      className="btn btn-padding max-w-[10rem] self-end"
                      onClick={buttonChangeHandler}
                      id="autopsy_only_adrc_long_id"
                    >
                      {" "}
                      Autospy Only (9000&apos;s)
                    </button>
                    <FormField
                      readOnly
                      inputType="number"
                      labelName=""
                      labelPrompt=""
                      labelStyles="w-[5rem]"
                      className="w-[5rem] border shadow-sm"
                      inputStyles="w-[4rem]"
                      defaultValue={subjectIdentifierData.autopsy_only_adrc_long_id + 1}
                      disabled={true}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProtocolsAssigned({ subject_id, currSubject }: { subject_id: number; currSubject: SubjectData }) {
  const params = useMemo(() => ({ queryBy: "subject" }), []);

  const [isTableLoaded, setIsTableLoaded] = useState(false);
  const [trigger, setTrigger] = useState(true);

  const tableData = useTableData<ProtoAssignedData>(
    subject_id,
    ENDPOINTS.subject_referred,
    DefaultProtoAssignedData,
    params,
    setIsTableLoaded,
  );

  const { protocolTitleSearchList } = useData();

  const comboTableNames = useMemo(() => [COMBOS.referral_src, COMBOS.subject_referred_status], []);
  const ENUM_COMBOS = useComboData(comboTableNames);

  const [ProtocolAssignedData, setProtocolAssignedData] = useState<ProtoAssignedData>();

  const missingLabRecordsMap = useMissingLabRecordsMap(subject_id);
  type LabTypes = keyof typeof missingLabRecordsMap;

  useEffect(() => {
    setProtocolAssignedData({
      ...DefaultProtoAssignedData,
      first_name: currSubject.first_name,
      last_name: currSubject.last_name,
    });
  }, [setProtocolAssignedData, subject_id]);

  let last_non_empty_index: number | null = null;

  (Object.keys(missingLabRecordsMap) as LabTypes[]).forEach((labType, index) => {
    if (missingLabRecordsMap[labType].length > 0) {
      last_non_empty_index = index;
    }
  });
  const popupParams: {
    togglePopup?: (show: boolean) => void;
    protocolDropdown: Map<number, string>;
    subjectID: number;
    params: { queryBy: string };
    onSubmitSuccess: () => void;
  } = {
    protocolDropdown: protocolTitleSearchList,
    subjectID: subject_id,
    params: params,
    onSubmitSuccess: () => {
      setTrigger((prev) => !prev);
    },
  };

  const OLD_PENDING_PROTOCOLS: Partial<Record<"Old Pending Protocols Assigned", DownloadButtonProps<any>>> = {
    "Old Pending Protocols Assigned": {
      subject_id: subject_id,
      endpoint: ENDPOINTS.qry_old_pending_protocols,
      defaultData: DefaultOldPendingProtocols,
      text: "Old Pending Protocols Assigned",
    },
  };
  return isTableLoaded ? (
    <div className="m-5 space-y-3">
      <div id="protoAssignHeader" className="flex">
        {last_non_empty_index && (
          <div className="flex items-center rounded-md border border-red-500 bg-gray-100 text-red-500">
            <ExclamationTriangleIcon className="h-7 px-2 " />
            {(Object.keys(missingLabRecordsMap) as LabTypes[]).map((labType, index) => (
              <div
                className={cn(
                  `${labType}-tooltip`,
                  "flex h-full items-center border-l border-red-500 px-2 text-sm first:border-0 last:rounded-r-md hover:bg-red-200",
                  !missingLabRecordsMap[labType].length && "hidden",
                )}
                key={labType}
              >
                {labType.toUpperCase()}
                <Tooltip className="z-10 py-2" anchorSelect={`.${labType}-tooltip`} place="right">
                  {labType.toUpperCase()} records <b>MISSING</b> and <b>REQUIRED</b> by the following completed/enrolled
                  protocols:
                  <ul className="list-disc pl-8">
                    {missingLabRecordsMap[labType].map((protocol_id) => (
                      <li key={protocol_id}>{protocolTitleSearchList.get(protocol_id)}</li>
                    ))}
                  </ul>
                </Tooltip>
              </div>
            ))}
          </div>
        )}
        <div className="ml-auto flex gap-2">
          <div>
            {Object.entries(OLD_PENDING_PROTOCOLS).map(([tabName, protocols_data]) => {
              const commonClasses = cn(
                "btn btn-padding bg-charcoal hover:bg-gunmetal text-white ",
                tabName.length > 21 ? "whitespace-break-spaces text-center" : "",
              );
              return (
                <div key={tabName} className="flex-initial space-y-2">
                  <DownloadButton className={commonClasses} {...protocols_data} />
                </div>
              );
            })}
          </div>
          <CommunicationsLogButton subjectID={subject_id} />
          <ADRCButton subjectID={subject_id} adrc_long_id={currSubject.adrc_long_id} trigger={trigger} />
        </div>
      </div>
      <section id="protoAssignTable">
        <DataTable<ProtoAssignedData>
          editable
          columns={ProtocolAssignedColumns({ protocolTitleSearchList, ...ENUM_COMBOS })}
          initialData={tableData}
          defaultData={ProtocolAssignedData}
          endpoint={ENDPOINTS.subject_referred}
          subjectID={subject_id}
          component={ProtocolPopUp}
          componentParams={popupParams}
          usePopup={true}
          customAddHoverText="add protocol"
        />
      </section>
    </div>
  ) : (
    <LoadingSpinner />
  );
}
