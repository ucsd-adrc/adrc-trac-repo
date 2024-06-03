"use client";
import DataTable from "@/components/ui/DataTable";
import { useMemo, useEffect, useState } from "react";
import { ProtocolAssignedColumns } from "@/app/columns";
import { ContactsButton } from "../(recruitments)/recruitments";
import { COMBOS, ENDPOINTS } from "@/app/constants";
import { SubjectData, ProtocolData, DefaultProtoAssignedData, ProtoAssignedData } from "@/lib/types";
import { useTableData, useComboData, useMissingLabRecordsMap } from "@/lib/hooks";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import FormField from "@/components/ui/formfield";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { Tooltip } from "react-tooltip";

export function ADRCButton() {
  return (
    <Dialog>
      <DialogTrigger className="btn btn-padding self-end">ADRC #</DialogTrigger>
      <DialogContent className="flex flex-col space-x-2">
        <DialogHeader>
          <DialogTitle>ADRC #</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col space-y-7">
          <div className="flex flex-row items-center space-x-3">
            <FormField
              readOnly
              inputType="number"
              labelName="id"
              labelPrompt="Subject ID:"
              labelStyles="w-max"
              inputStyles="w-[5rem] border-2 border-grey"
              defaultValue={0}
              disabled={true}
            />
            <FormField
              readOnly
              inputType="text"
              labelName="demo"
              labelPrompt="Subject Demographic hispanic:"
              labelStyles="w-max"
              inputStyles="w-[5rem] border-2 border-grey"
              defaultValue={"No"}
              disabled={true}
            />
          </div>
          <div className="flex flex-row space-x-5">
            <label className="text-xl"> Click Button To Generated ID: </label>
            <div className="flex flex-col  items-center space-y-2">
              <button className="btn btn-padding max-w-[10rem] self-end"> Not Hispanic (3000&apos;s)</button>
              <FormField
                readOnly
                inputType="number"
                labelName="not_hispanic"
                labelPrompt=""
                labelStyles="w-[5rem]"
                className="border-grey w-[5rem] border-2"
                inputStyles="w-[4rem]"
                defaultValue={0}
                disabled={true}
              />
            </div>
            <div className="flex flex-col items-center space-y-2">
              <button className="btn btn-padding max-w-[10rem] self-end"> Hispanic (8000&apos;s)</button>
              <FormField
                readOnly
                inputType="number"
                labelName="hispanic"
                labelPrompt=""
                labelStyles="w-[5rem]"
                className="border-grey w-[5rem] border-2"
                inputStyles="w-[4rem]"
                defaultValue={0}
                disabled={true}
              />
            </div>
            <div className="flex flex-col items-center space-y-2">
              <button className="btn btn-padding max-w-[10rem] self-end"> Young Onset (90000&apos;s)</button>
              <FormField
                readOnly
                inputType="number"
                labelName="young_onset"
                labelPrompt=""
                labelStyles="w-[5rem]"
                className="border-grey w-[5rem] border-2"
                inputStyles="w-[4rem]"
                defaultValue={0}
                disabled={true}
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProtocolsAssigned({
  subject_id,
  currSubject,
  protocolList,
}: {
  subject_id: number;
  currSubject: SubjectData;
  protocolList: ProtocolData[];
}) {
  const params = useMemo(() => ({ queryBy: "subject" }), []);

  const tableData = useTableData<ProtoAssignedData>(
    subject_id,
    ENDPOINTS.subject_referred,
    DefaultProtoAssignedData,
    params,
  );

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
  return (
    <div className="m-5 space-y-3">
      <div id="protoAssignHeader" className="flex justify-between">
        {last_non_empty_index && (
          <div className="flex items-start rounded-md border border-red-500 bg-gray-100 p-2">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="h-7 text-red-500" />
            </div>
            {(Object.keys(missingLabRecordsMap) as LabTypes[]).map((labType, index) => (
              <div
                className={cn(
                  `${labType}-tooltip`,
                  "flex items-center",
                  missingLabRecordsMap[labType].length ? "text-red-500" : "hidden",
                )}
                key={labType}
              >
                {index === last_non_empty_index || index == Object.keys(missingLabRecordsMap).length - 1 ? (
                  <div className="text-sm">{labType.toUpperCase()}</div>
                ) : (
                  <div className="flex flex-row">
                    <div className="text-sm">{labType.toUpperCase()}</div>
                    <div className="lg:mx-5 lg:border-l lg:border-red-500"></div>
                  </div>
                )}
                <Tooltip className="z-10" anchorSelect={`.${labType}-tooltip`} place="bottom">
                  {labType.toUpperCase()} records <b>MISSING</b> and <b>REQUIRED</b> by the following completed/enrolled
                  protocols:
                  <ul className="list-disc pl-8">
                    {missingLabRecordsMap[labType].map((protocol_id) => (
                      <li key={protocol_id}>{protocolTitleSearchList[protocol_id]}</li>
                    ))}
                  </ul>
                </Tooltip>
              </div>
            ))}
          </div>
        )}
        <div className="flex items-end justify-end gap-2">
          <ContactsButton subjectID={subject_id} />
          <ADRCButton />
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
        />
      </section>
    </div>
  );
}
