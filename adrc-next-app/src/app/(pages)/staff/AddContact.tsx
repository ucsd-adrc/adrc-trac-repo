"use client";
import { useData } from "@/contexts/DataContext"; 
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import React from "react";

export default function AddContact() {
  const { staffList } = useData();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [duplicates, setDuplicates] = useState<{ id: number; firstName: string; lastName: string; }[]>([]);

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Form Submitted");
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);


    const foundDuplicates = staffList.filter(
      (staff) =>
        staff.first_name === firstName &&
        staff.last_name === lastName &&
        staff.email_primary === email
    );

    if (foundDuplicates.length > 0) {
      console.log("Duplicates Found:", foundDuplicates);
      setDuplicates(foundDuplicates.map(staff => ({
        id: staff.id,
        firstName: staff.first_name,
        lastName: staff.last_name,
      })));
      setError("A contact with this name and email already exists.");
      return;
    }

   //dups from name
    const nameDuplicates = staffList.filter(
      (staff) =>
        staff.first_name === firstName &&
        staff.last_name === lastName
    );

    if (nameDuplicates.length > 0) {
      setError("A contact with this name already exists.");
      setDuplicates(nameDuplicates.map(staff => ({
        id: staff.id,
        firstName: staff.first_name,
        lastName: staff.last_name,
      })));
      return;
    }

    console.log("No duplicates found. Proceeding with adding the contact.");

//   const queryString = new URLSearchParams({
//     firstName,
//     lastName,
//     email,
//   }).toString();


  router.push("/staff?page=finalize-contact");
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md border border-blue-200 mt-20">
      <h2 className="text-xl font-bold mb-4">Add New Contact</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              console.log("First Name Input:", e.target.value);
            }}
            required
            className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-100 sm:text-sm ${error ? 'border-red-500' : 'border-gray-300'} focus:border-blue-200`}
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
              console.log("Last Name Input:", e.target.value);
            }}
            required
            className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-100 sm:text-sm ${error ? 'border-red-500' : 'border-gray-300'} focus:border-blue-200`}
            
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              console.log("Email Input:", e.target.value);
            }}
            required
            className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-100 sm:text-sm ${error ? 'border-red-500' : 'border-gray-300'} focus:border-blue-200`}
          />
        </div>
        {error && (
          <div>
            <p className="text-red-500 text-sm">{error}</p>
            {duplicates.length > 0 && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Existing Contacts:</h3>
                <ul className="list-disc pl-5">
                  {duplicates.map((dup) => (
                    <li key={dup.id}>
                      <a
                        href={`/staff?page=staff&id=${dup.id}`} 
                        className="text-indigo-600 hover:text-indigo-800"
                      >
                        {dup.firstName} {dup.lastName} 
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
          className="w-full py-2 px-4 bg-charcoal text-white font-semibold rounded-lg shadow-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Add Contact
        </button>
      </form>
    </div>
  );
}
