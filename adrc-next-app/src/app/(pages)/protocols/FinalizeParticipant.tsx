"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useData } from "@/contexts/DataContext";
import { useProtocolContext } from "@/contexts/ProtocolContext";
import { usePopupContext } from "@/contexts/PopupContext";
import { DefaultSubjectData, SubjectData } from "@/lib/types";
import { ENDPOINTS } from "@/app/constants";
import { usePostHandler } from "@/lib/hooks";

const FinalizeParticipant = () => {
  const router = useRouter();
  const { subjectList } = useData();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const { setParticipantData } = useParticipant();
  const { protocolId } = useProtocolContext();
  const { setOpenPopup, setSubjectSelected } = usePopupContext();
  const [subjectData, setSubjectData, postHandler] = usePostHandler<SubjectData>(DefaultSubjectData, ENDPOINTS.subjects);

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [duplicates, setDuplicates] = useState<{ id: number; firstName: string; lastName: string;}[]>(
    [],
  );
  const [showConfirmation, setShowConfirmation] = useState(false);

    const defaultID = useMemo(() => {
      if (subjectList && subjectList.length > 0) {
        return Math.max(...subjectList.map((subject) => subject.id)) + 1;
      }
      return 1;
    }, [subjectList]);


function getTodayRFC3339(): string {
  return new Date().toISOString();;
}

  // function toRFC3339(dateString: string): string {
  //   const date = new Date(dateString);
  //   const year = date.getUTCFullYear();
  //   const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  //   const day = String(date.getUTCDate()).padStart(2, "0");
  //   const hours = String(date.getUTCHours()).padStart(2, "0");
  //   const minutes = String(date.getUTCMinutes()).padStart(2, "0");

  //   return `${year}-${month}-${day}T${hours}:${minutes}`;
  // }
function toRFC3339(dateString: string): string {
  const date = new Date(dateString);


  if (isNaN(date.getTime())) {
    throw new Error("Invalid date string");
  }

  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");


  return `${year}-${month}-${day}T${hours}:${minutes}:00Z`; 
}











  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setError("");
    setDuplicates([]);


    const lowerFirstName = firstName.toLowerCase();
    const lowerLastName = lastName.toLowerCase();
    const nameDuplicates = subjectList.filter((subject) => {
      const subjectFirstName = subject.first_name?.toLowerCase() || "";
      const subjectLastName = subject.last_name?.toLowerCase() || "";
      return subjectFirstName === lowerFirstName && subjectLastName === lowerLastName;
    });

    if (nameDuplicates.length > 0) {
      const formattedDuplicates = nameDuplicates.map((subject) => ({
        id: subject.id,
        firstName: subject.first_name || "",
        lastName: subject.last_name || "",
    }));

    setDuplicates(formattedDuplicates);
    console.log("Duplicate participants found:", formattedDuplicates); 
      setError("Duplicate participants found.");
      setShowConfirmation(true);
      return;
    }

    const newSubjectData = {
      ...subjectData,
      id: defaultID,
      first_name: firstName,
      middle_name: "H",
      last_name: lastName,
      create_date: "2024-09-25T00:00:00Z",
      initials: "KHF",
    };



    setSubjectData(newSubjectData);

      postHandler(newSubjectData);

    
  };



  const handleConfirm = () => {
    setShowConfirmation(false);
    // setParticipantData({ firstName, lastName });
    setOpenPopup(true);
    setSubjectSelected(true);
    router.push(`/protocols?id=${protocolId}&tab=Protocol+Participants`);
  };



  const handleCancel = () => {
    setShowConfirmation(false);
  };

  return (
    <div className="mx-auto mt-20 max-w-md rounded-lg border border-blue-200 bg-white p-4 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Finalize Participant</h2>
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
        {error && (
          <div>
            <p className="text-sm text-red-500">{error}</p>
            {duplicates.length > 0 && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Existing Participants:</h3>
                <ul className="list-disc pl-5">
                  {duplicates.map((dup) => (
                    <li key={dup.id}>
                      {/* <a href={`/staff?page=staff&id=${dup.id}`} className="text-indigo-600 hover:text-indigo-800"> */}
                        {dup.firstName} {dup.lastName} {protocolId}
                      {/* </a> */}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        <button
          type="submit"
          className="w-full rounded-lg bg-charcoal px-4 py-2 font-semibold text-white shadow-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Finalize Subject
        </button>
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
