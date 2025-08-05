"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useData } from "@/contexts/DataContext";
import { useParticipant } from "@/contexts/ParticipantContext";
import { useProtocolContext } from "@/contexts/ProtocolContext";
import { usePopupContext } from "@/contexts/PopupContext";
import {
  DefaultSubjectInsertData,
  SubjectInsertData,
  DefaultSubjectData,
  SubjectData,
  SubjectUniqueIdentifierData,
  DefaultSubjectUniqueIdentifierData,
  SubjReferredData,
  DefaultSubjReferredData,
} from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { usePostHandler, useTableData } from "@/lib/hooks";
import { getData, getNormalizedSubjectName, parseEvent } from "@/lib/functions";
import { formatDate } from "@/app/columns";
import FormField from "@/components/ui/formfield";
import { useAuthContext } from "@/app/contexts";
import { Tooltip } from "react-tooltip";

const FinalizeParticipant = () => {
  const router = useRouter();

  const [subjectIdentifier, setSubjectIdentifier] = useState<SubjectUniqueIdentifierData>(
    DefaultSubjectUniqueIdentifierData,
  );
  const localChangeHandler = useCallback(
    (event: React.KeyboardEvent | React.FocusEvent | React.ChangeEvent | React.MouseEvent) => {
      const [fieldname, newVal] = parseEvent(subjectIdentifier, event) as [
        keyof SubjectUniqueIdentifierData,
        SubjectUniqueIdentifierData[keyof SubjectUniqueIdentifierData],
      ];
      if (!fieldname) return;
      setSubjectIdentifier({ ...subjectIdentifier, [fieldname]: newVal });
      setPotentialDuplicates([]);
      setError("");
    },
    [subjectIdentifier],
  );

  const { setSubjectList, subjectList } = useData();
  const { setParticipantData } = useParticipant();
  const { protocolId, setProtocolId } = useProtocolContext();
  const { setOpenPopup, setSubjectSelected } = usePopupContext();

  const searchParams = useSearchParams();
  const { setIsReadonlyTab } = useAuthContext();
  useEffect(() => {
    const protocol_id = Number(searchParams.get("protocol_id")) ?? 0;
    if (protocol_id) setProtocolId(protocol_id);
    setIsReadonlyTab(false);
  }, [searchParams, setProtocolId, setIsReadonlyTab]);

  const [subjectData, setSubjectData, postHandler] = usePostHandler<SubjectInsertData>(
    DefaultSubjectInsertData,
    ENDPOINTS.subjects,
  );

  const params = useMemo(() => ({ queryBy: "protocol" }), []);
  const protocolSubjectsList = useTableData<SubjReferredData>(
    protocolId,
    ENDPOINTS.subject_referred,
    DefaultSubjReferredData,
    params,
  );

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [potentialDuplicates, setPotentialDuplicates] = useState<
    { id: number; firstName: string; middleName: string; lastName: string; dob: string; email_primary: string }[]
  >([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);

  const defaultID = useMemo(() => {
    if (subjectList && subjectList.length > 0) {
      return Math.max(...subjectList.map((subject) => subject.id)) + 1;
    }
    return 1;
  }, [subjectList]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // handle the case where user ignores duplicates and clicks submit ("add new participant") again
    // -- NOTE: If you're trying to refactor this to clean up the logic, know that it's implemented this way
    // -- (both "Add New Participant" buttons) to ensure that the HTML form element mandates the required field
    if (potentialDuplicates.length) return handleIgnoreDuplicates();
    setPotentialDuplicates([]);

    const identifierName = getNormalizedSubjectName(subjectIdentifier);

    // loose duplicate identifier (fullname only in case they meant someone that alr exists)
    const nameDuplicates = subjectList.filter((subject) => {
      const subjectName = getNormalizedSubjectName(subject);

      return (
        identifierName.first_name == subjectName.first_name &&
        identifierName.middle_name == subjectName.middle_name &&
        identifierName.last_name == subjectName.last_name
      );
    });

    if (nameDuplicates.length > 0) {
      const formattedDuplicates = nameDuplicates.map((subject) => ({
        id: subject.id,
        firstName: subject.first_name || "",
        middleName: subject.middle_name || "",
        lastName: subject.last_name || "",
        dob: subject.dob || "",
        email_primary: subject.email_primary || "",
      }));

      setPotentialDuplicates(formattedDuplicates);
      setError("Potential duplicate participants found.");
      return;
    }
    setSubjectSelected(true);
    setOpenPopup(true);
    createNewSubject();
  };

  const createNewSubject = () => {
    const newSubjectData = {
      ...DefaultSubjectData,
      id: defaultID,
      first_name: subjectIdentifier.first_name,
      middle_name: subjectIdentifier.middle_name,
      last_name: subjectIdentifier.last_name,
      dob: subjectIdentifier.dob,
      email_primary: subjectIdentifier.email_primary,
    };
    const newSubjectInsertData = {
      ...subjectData,
      id: defaultID,
      first_name: subjectIdentifier.first_name,
      middle_name: subjectIdentifier.middle_name,
      last_name: subjectIdentifier.last_name,
      dob: subjectIdentifier.dob,
      email_primary: subjectIdentifier.email_primary,
    };

    const updatedSubjectList = [...subjectList, newSubjectData];
    setSubjectList(updatedSubjectList);
    setSubjectData(newSubjectInsertData);
    setParticipantData({
      id: newSubjectData.id,
      firstName: newSubjectData.first_name,
      middleName: newSubjectData.middle_name,
      lastName: newSubjectData.last_name,
    });

    postHandler(newSubjectInsertData);
    setSubjectSelected(true);
    router.push(`/protocols?id=${protocolId}&tab=Protocol+Participants`);
  };

  const handleConfirm = () => {
    setShowConfirmation(false);
    setOpenPopup(true);
    createNewSubject();
  };

  const handleUseDuplicate = () => {
    if (selectedParticipantId !== null) {
      // Prevent user from submitting if subject already assigned to protocol
      // -- dup prevention constraint on table will cause POST to fail
      if (
        protocolSubjectsList.find(
          ({ subject_id, protocol_id }) => protocolId === protocol_id && subject_id === selectedParticipantId,
        )
      ) {
        setError(
          "Selected participant is already assigned to this protocol, please select another or create a new participant",
        );
        return;
      }

      const duplicate = potentialDuplicates.find((dup) => dup.id === selectedParticipantId);
      if (duplicate) {
        setParticipantData({
          id: duplicate.id,
          firstName: duplicate.firstName,
          middleName: "",
          lastName: duplicate.lastName,
        });
        setOpenPopup(true);
        setSubjectSelected(true);
        router.push(`/protocols?id=${protocolId}&tab=Protocol+Participants`);
      }
    }
  };

  const handleIgnoreDuplicates = () => {
    // strict duplicate identifier to prevent user from creating new subject if unique identifiers match
    // loose duplicates already match normalized names so, just compare the other 2 identifier fields now
    const { dob, email_primary } = subjectIdentifier;
    const exact_match = potentialDuplicates.find(
      ({ dob: dup_dob, email_primary: dup_email_primary }) => dup_dob === dob && dup_email_primary === email_primary,
    );

    if (exact_match) {
      setError(
        `Exact match already exists. Please select the matching participant from list below and "Use Existing Participant"`,
      );
      return;
    }

    setShowConfirmation(true);
  };

  const resetForm = () => {
    setSubjectIdentifier(DefaultSubjectUniqueIdentifierData);
    setSubmitted(false);
    setPotentialDuplicates([]);
    setError("");
  };

  const handleCancel = () => {
    setShowConfirmation(false);
  };

  const [selectedParticipantId, setSelectedParticipantId] = useState<number | null>(null);
  return (
    <div className="mx-auto mt-20 max-w-md rounded-lg border border-blue-200 bg-white p-4 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Create New Participant</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField
          inputType="text"
          labelName="first_name"
          labelPrompt="First Name"
          value={subjectIdentifier.first_name}
          onChange={localChangeHandler}
          required
          labelStyles="block text-sm font-medium text-gray-700"
          inputStyles={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !subjectIdentifier.first_name ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          className="flex flex-col"
        />
        <FormField
          inputType="text"
          labelName="middle_name"
          labelPrompt="Middle Name"
          value={subjectIdentifier.middle_name}
          onChange={localChangeHandler}
          labelStyles="block text-sm font-medium text-gray-700"
          inputStyles={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !subjectIdentifier.first_name ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          className="flex flex-col"
        />
        <FormField
          inputType="text"
          labelName="last_name"
          labelPrompt="Last Name"
          value={subjectIdentifier.last_name}
          onChange={localChangeHandler}
          required
          labelStyles="block text-sm font-medium text-gray-700"
          inputStyles={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !subjectIdentifier.last_name ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          className="flex flex-col"
        />
        <FormField
          inputType="date"
          labelName="dob"
          labelPrompt="Date of Birth"
          value={subjectIdentifier.dob.split("T")[0]}
          onChange={localChangeHandler}
          required
          labelStyles="block text-sm font-medium text-gray-700"
          inputStyles={`mt-1 w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !subjectIdentifier.last_name ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          className="flex flex-col"
        />
        <FormField
          inputType="email"
          labelName="email_primary"
          labelPrompt="Primary Email"
          value={subjectIdentifier.email_primary}
          onChange={localChangeHandler}
          required
          labelStyles="block text-sm font-medium text-gray-700"
          inputStyles={`text-sm mt-1 w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !subjectIdentifier.last_name ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          className="flex flex-col"
        />
        {error && (
          <div>
            <p className="text-sm text-red-500">{error}</p>
            {potentialDuplicates.length > 0 && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Existing Participants:</h3>
                <ul className="list-disc pl-5">
                  {potentialDuplicates.map((dup) => (
                    <li key={dup.id} className="flex items-center">
                      <input
                        type="radio"
                        id={`participant-${dup.id}`}
                        name="participant"
                        value={dup.id}
                        checked={selectedParticipantId === dup.id}
                        onChange={() => {
                          setSelectedParticipantId(dup.id);
                          setIsDisabled(false);
                        }}
                        className="mr-2"
                      />
                      <label htmlFor={`participant-${dup.id}`} className="cursor-pointer">
                        {dup.firstName} {dup.lastName} {formatDate(dup.dob)} (
                        {dup.email_primary ? dup.email_primary : "no email"})
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        {potentialDuplicates.length > 0 && (
          <>
            <button
              type="button"
              onClick={handleUseDuplicate}
              className="w-full rounded-lg bg-green-500 px-4 py-2 font-semibold text-white shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              style={{
                backgroundColor: isDisabled ? "lightgray" : "#22c55e",
              }}
              disabled={isDisabled}
              data-tooltip-id="use-participant-tooltip"
            >
              Use Existing Participant
            </button>
            {!selectedParticipantId && (
              <Tooltip id="use-participant-tooltip" place="bottom" className="z-10">
                Select a participant from list above first!
              </Tooltip>
            )}
          </>
        )}
        {potentialDuplicates.length > 0 && (
          <button
            type="submit"
            className="w-full rounded-lg bg-green-500 px-4 py-2 font-semibold text-white shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Create New Participant
          </button>
        )}

        {potentialDuplicates.length === 0 && (
          <button
            type="submit"
            className="w-full rounded-lg bg-charcoal px-4 py-2 font-semibold text-white shadow-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Check for Existing Participants
          </button>
        )}
      </form>
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="relative w-full max-w-sm rounded-lg bg-white p-6 shadow-lg">
            <button
              onClick={handleCancel}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
              aria-label="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="mb-4 text-xl font-semibold text-gray-800">Confirm Addition</h3>
            <p className="mb-4 text-gray-700">
              There are duplicate participants. Are you sure you want to add this participant?
              <br />
              <br />
              If you meant to use an existing participant, please close this popup and click &quot;Use Existing
              Participant&quot;
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={handleConfirm}
                className="rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white shadow transition duration-150 ease-in-out hover:bg-blue-600"
              >
                Confirm
              </button>
              <button
                onClick={handleCancel}
                className="rounded-lg bg-gray-200 px-4 py-2 font-semibold text-gray-800 shadow transition duration-150 ease-in-out hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinalizeParticipant;
