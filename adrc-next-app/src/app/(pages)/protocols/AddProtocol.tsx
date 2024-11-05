"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { ENDPOINTS } from "@/app/constants";
import { useData } from "@/contexts/DataContext";
import { getClinicianName } from "@/lib/functions";
import Dropdown from "@/components/ui/dropdown";
import { DefaultProtocolData, ProtocolData } from "@/lib/types";
import { useChangeHandler, usePostHandler } from "@/lib/hooks";
import FormField from "@/components/ui/formfield";

export default function AddProtocol() {
  const router = useRouter();
  const { staffList } = useData();

  const [protocolData, setProtocolData, postHandler] = usePostHandler<ProtocolData>(
    DefaultProtocolData,
    ENDPOINTS.protocols,
  );

  const staffSearchList = useMemo(
    () =>
      staffList
        .filter((staff) => staff.last_name)
        .sort((a, b) => (getClinicianName(a) < getClinicianName(b) ? -1 : 1))
        .reduce(
          (acc: { [key: number]: string }, staff) => {
            acc[staff.id] = getClinicianName(staff);
            return acc;
          },
          { 0: "" },
        ),
    [staffList],
  );
  const [formData, setFormData] = useState({
    title: "",
    abbreviation: "",
    primaryContact: "",
    primaryInvestigator: "",
    secondaryInvestigator: "",
    statusCombo: "",
    createBy: "",
    createDate: new Date().toISOString(),
  });

  const handleSubmit = async () => {
    try {
      const protocolDataWithId = {
        ...protocolData,
        id: 0,
      };

      const staffResponse = await fetch(ENDPOINTS.staff);
      if (!staffResponse.ok) throw new Error("Failed to fetch staff list");

      const staffData = await staffResponse.json();
      console.log("Staff data:", staffData);

      const responseData = await postHandler(protocolDataWithId);
      console.log("Complete POST response data:", responseData);

      const id = responseData?.id;

      if (id) {
        router.push(`/protocols?id=${id}`);
      } else {
        console.error("No valid ID returned in the POST response");
      }
    } catch (error) {
      console.error("Error handling submit:", error);
    }
  };

  const handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (e) => {
    const { name, value } = e.target;
    setProtocolData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="mx-auto mt-20 max-w-md rounded-lg border border-blue-200 bg-white p-4 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Add New Protocol</h2>

      <FormField
        inputType="text"
        labelName="title"
        labelPrompt="Title"
        inputStyles="mt-1 block w-full h-12 rounded-md border px-3 py-2 shadow-sm"
        defaultValue={protocolData.title}
        onChange={handleChange}
        className="grid flex-1 gap-1"
      />

      <FormField
        inputType="text"
        labelName="abbreviation"
        labelPrompt="Abbreviation"
        inputStyles="mt-1 block w-full h-12 rounded-md border px-3 py-2 shadow-sm"
        defaultValue={protocolData.abbreviation}
        onChange={handleChange}
        className="grid flex-1 gap-1"
      />

      <Dropdown
        labelName="primary_investigator"
        labelPrompt="Primary PI"
        labelStyles="w-[8rem] mr-1 text-sm"
        inputStyles="text-sm border shadow-sm"
        datalist={staffSearchList}
        byID
        defaultValue={protocolData.primary_investigator}
        onChange={handleChange}
        className="flex flex-1"
      />

      <Dropdown
        labelName="secondary_investigator"
        labelPrompt="Secondary Investigator"
        inputStyles="mt-1 block w-full h-12 rounded-md border px-3 py-2 shadow-sm"
        datalist={staffSearchList}
        byID
        defaultValue={protocolData.secondary_investigator}
        onChange={handleChange}
        className="grid flex-1 gap-1"
      />
      <FormField
        inputType="text"
        labelName="status_combo"
        labelPrompt="Status combo"
        inputStyles="mt-1 block w-full h-12 rounded-md border px-3 py-2 shadow-sm"
        defaultValue={protocolData.status_combo}
        onChange={handleChange}
        className="grid flex-1 gap-1"
      />

      <FormField
        inputType="text"
        labelName="primary_contact_staff"
        labelPrompt="Primary Contact"
        inputStyles="mt-1 block w-full h-12 rounded-md border px-3 py-2 shadow-sm"
        defaultValue={protocolData.primary_contact_staff}
        onChange={handleChange}
        className="grid flex-1 gap-1"
      />
      <button type="button" onClick={handleSubmit} className="mt-4 rounded bg-blue-500 px-4 py-2 text-white">
        Submit
      </button>
    </div>
  );
}
