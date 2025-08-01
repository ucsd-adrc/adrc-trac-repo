"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useData } from "@/contexts/DataContext";
import { useParticipant } from "@/contexts/ParticipantContext";
import { useProtocolContext } from "@/contexts/ProtocolContext";
import { usePopupContext } from "@/contexts/PopupContext";
import { DefaultSubjectInsertData, SubjectInsertData, DefaultSubjectData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { usePostHandler } from "@/lib/hooks";
import { getInitials } from "@/lib/functions";
import { formatDate } from "@/app/columns";
import FormField from "@/components/ui/formfield";

const FinalizeParticipant = () => {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");

  const { setSubjectList, subjectList } = useData();
  const { setParticipantData } = useParticipant();
  const { protocolId } = useProtocolContext();
  const { setOpenPopup, setSubjectSelected } = usePopupContext();

  const [subjectData, setSubjectData, postHandler] = usePostHandler<SubjectInsertData>(
    DefaultSubjectInsertData,
    ENDPOINTS.subjects,
  );

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [duplicates, setDuplicates] = useState<
    { id: number; firstName: string; middleName: string; lastName: string; dob: string }[]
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
    setError("");
    setDuplicates([]);

    const lowerFirstName = firstName.toLowerCase();
    const lowerMiddleName = middleName.toLowerCase();
    const lowerLastName = lastName.toLowerCase();
    const nameDuplicates = subjectList.filter((subject) => {
      const subjectFirstName = subject.first_name?.toLowerCase() || "";
      const subjectMiddleName = subject.middle_name?.toLowerCase() || "";
      const subjectLastName = subject.last_name?.toLowerCase() || "";
      return (
        subjectFirstName === lowerFirstName &&
        subjectMiddleName === lowerMiddleName &&
        subjectLastName === lowerLastName
      );
    });

    if (nameDuplicates.length > 0) {
      const formattedDuplicates = nameDuplicates.map((subject) => ({
        id: subject.id,
        firstName: subject.first_name || "",
        middleName: subject.middle_name || "",
        lastName: subject.last_name || "",
        dob: subject.dob || "",
        email: subject.email_primary || "",
      }));

      setDuplicates(formattedDuplicates);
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
      first_name: firstName,
      middle_name: middleName,
      last_name: lastName,
      dob: dob,
      email_primary: email,
    };
    const newSubjectInsertData = {
      ...subjectData,
      id: defaultID,
      first_name: firstName,
      middle_name: middleName,
      last_name: lastName,
      dob: dob,
      email_primary: email,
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
    createNewSubject();
  };

  const handleUseDuplicate = () => {
    if (selectedParticipantId !== null) {
      const duplicate = duplicates.find((dup) => dup.id === selectedParticipantId);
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

  const resetForm = () => {
    setFirstName("");
    setMiddleName("");
    setLastName("");
    setSubmitted(false);
    setDuplicates([]);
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
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            First Name
          </label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
            required
            className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !firstName ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          />
        </div>
        <div>
          <label htmlFor="middleName" className="block text-sm font-medium text-gray-700">
            Middle Name
          </label>
          <input
            id="middleName"
            type="text"
            value={middleName}
            onChange={(e) => {
              setMiddleName(e.target.value);
            }}
            className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !firstName ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Last Name
          </label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
            required
            className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !lastName ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
          />
        </div>
        <div>
          <label htmlFor="dob" className="block text-sm font-medium text-gray-700">
            Date of Birth
          </label>
          <FormField
            inputType="date"
            labelName="dob"
            labelPrompt=""
            placeholder=""
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value;
              setDob(value ? `${value}T00:00` : value);
            }}
            required
            inputStyles={`mt-1 w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !lastName ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
            className="flex flex-col"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Primary Email
          </label>
          <FormField
            inputType="email"
            labelName="email_primary"
            labelPrompt=""
            placeholder=""
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setEmail(e.target.value);
            }}
            required
            inputStyles={`text-sm mt-1 w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !lastName ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
            className="flex flex-col"
          />
        </div>
        {error && (
          <div>
            <p className="text-sm text-red-500">{error}</p>
            {duplicates.length > 0 && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Existing Participants:</h3>
                <ul className="list-disc pl-5">
                  {duplicates.map((dup) => (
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
                        {dup.firstName} {dup.lastName} {formatDate(dup.dob)}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        {duplicates.length > 0 && (
          <button
            type="button"
            onClick={handleUseDuplicate}
            className="w-full rounded-lg bg-green-500 px-4 py-2 font-semibold text-white shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
            style={{
              pointerEvents: isDisabled ? "none" : "auto",
              backgroundColor: isDisabled ? "lightgray" : "#22c55e",
            }}
          >
            Use Existing Subject
          </button>
        )}
        {duplicates.length > 0 && (
          <button
            type="button"
            onClick={resetForm}
            className="w-full rounded-lg bg-green-500 px-4 py-2 font-semibold text-white shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Create New Participant
          </button>
        )}

        {duplicates.length === 0 && (
          <button
            type="submit"
            className="w-full rounded-lg bg-charcoal px-4 py-2 font-semibold text-white shadow-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Create New Participant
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
