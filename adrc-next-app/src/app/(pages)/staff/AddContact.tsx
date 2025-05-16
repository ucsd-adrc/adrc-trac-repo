"use client";
import { useData } from "@/contexts/DataContext";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import React from "react";
import { useContact } from "@/contexts/ContactContext";
import validator from "validator";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function AddContact() {
  const router = useRouter();

  const { staffList } = useData();
  const { setContactData } = useContact();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [duplicates, setDuplicates] = useState<{ id: number; firstName: string; lastName: string; email: string }[]>(
    [],
  );
  const [submitted, setSubmitted] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  const handleSubmit = (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    setSubmitted(true);

    setError("");
    setDuplicates([]);

    if (!validator.isEmail(email)) {
      setError("The email address is invalid.");
      return;
    }

    const lowerFirstName = firstName.toLowerCase();
    const lowerLastName = lastName.toLowerCase();
    const lowerEmail = email.toLowerCase();

    const nameAndEmailDuplicates = staffList.filter((staff) => {
      const staffFirstName = staff.first_name?.toLowerCase() || "";
      const staffLastName = staff.last_name?.toLowerCase() || "";
      const staffEmail = (staff.email_primary || "").toLowerCase();
      return staffFirstName === lowerFirstName && staffLastName === lowerLastName && staffEmail === lowerEmail;
    });

    const nameDuplicates = staffList.filter((staff) => {
      const staffFirstName = staff.first_name?.toLowerCase() || "";
      const staffLastName = staff.last_name?.toLowerCase() || "";
      return (
        staffFirstName === lowerFirstName &&
        staffLastName === lowerLastName &&
        staff.email_primary?.toLowerCase() !== lowerEmail
      );
    });

    const emailDuplicates = staffList.filter((staff) => {
      const staffEmail = (staff.email_primary || "").toLowerCase();
      return (
        staffEmail === lowerEmail &&
        !(staff.first_name?.toLowerCase() === lowerFirstName && staff.last_name?.toLowerCase() === lowerLastName)
      );
    });

    const allDuplicates = [...nameAndEmailDuplicates, ...nameDuplicates, ...emailDuplicates];

    const uniqueDuplicates = Array.from(new Map(allDuplicates.map((dup) => [dup.id, dup])).values());

    if (uniqueDuplicates.length > 0) {
      setDuplicates(
        uniqueDuplicates.map((staff) => ({
          id: staff.id,
          firstName: staff.first_name || "",
          lastName: staff.last_name || "",
          email: staff.email_primary || "",
        })),
      );
      setError("Duplicate contacts found.");
      setShowConfirmation(true);
      setLoading(false);
      return;
    }

    setContactData({ firstName, lastName, email });
    router.push("/staff?page=finalize-contact");
  };

  const handleConfirm = () => {
    setLoading(true);
    setShowConfirmation(false);
    setContactData({ firstName, lastName, email });
    router.push("/staff?page=finalize-contact");
  };

  const handleCancel = () => {
    setShowConfirmation(false);
  };

  return (
    <>
      {loading && <LoadingSpinner />}
      <div className="mx-auto mt-20 max-w-md rounded-lg border border-blue-200 bg-white p-4 shadow-md">
        <h2 className="mb-4 text-xl font-bold">Add New Contact</h2>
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
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              required
              className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm ${submitted && !validator.isEmail(email) ? "border-red-500" : "border-gray-300"} focus:border-blue-200`}
            />
          </div>
          {error && (
            <div>
              <p className="text-sm text-red-500">{error}</p>
              {duplicates.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-semibold">Existing Contacts:</h3>
                  <ul className="list-disc pl-5">
                    {duplicates.map((dup) => (
                      <li key={dup.id}>
                        <a href={`/staff?page=staff&id=${dup.id}`} className="text-indigo-600 hover:text-indigo-800">
                          {dup.firstName} {dup.lastName} (Email: {dup.email})
                        </a>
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
            Add Contact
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
                There are duplicate contacts. Are you sure you want to add this contact?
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
    </>
  );
}
