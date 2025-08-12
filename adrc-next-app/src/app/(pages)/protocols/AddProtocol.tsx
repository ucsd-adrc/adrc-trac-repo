"use client";
import { useMemo, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

import { ENDPOINTS, COMBOS } from "@/app/constants";
import { useData } from "@/contexts/DataContext";
import { getClinicianName } from "@/lib/functions";
import Dropdown from "@/components/ui/dropdown";
import { DefaultProtocolData, ProtocolData } from "@/lib/types";
import { useComboData } from "@/lib/hooks";
import FormField from "@/components/ui/formfield";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { toast } from "sonner";

export default function AddProtocol() {
  const router = useRouter();
  const { staffList } = useData();
  const { addProtocol } = useData();
  const { setProtocolList } = useData();
  const pathname = usePathname();

  const [protocolData, setProtocolData] = useState<ProtocolData>(DefaultProtocolData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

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

  const comboTableNames = useMemo(() => [COMBOS.protocol_status], []);
  const COMBO_ENUM_MAP = useComboData(comboTableNames, true);

  const handleSubmit = async () => {
    const toastId = toast.loading("Creating new protocol...");
    try {
      console.log("protocolData before submit:", protocolData);
      setLoading(true);
      const protocolDataWithId = {
        ...protocolData,
        id: 0,
      };

      const response = await fetch(ENDPOINTS.protocols, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(protocolDataWithId),
      });

      if (!response.ok) {
        throw new Error("The response from the network request is invalid or incomplete");
      }
      const responseData = await response.json();
      console.log("Complete POST response data:", responseData);
      const id = responseData?.id;
      console.log("protocolDataWithId:", protocolDataWithId);

      const listResponse = await fetch(ENDPOINTS.protocols);
      if (!listResponse.ok) throw new Error("Failed to fetch protocol list");
      const { data: updatedProtocolList } = await listResponse.json();

      if (Array.isArray(updatedProtocolList)) {
        setProtocolList(updatedProtocolList);
      } else {
        toast.error("Error: Updated protocol list is not an array");
        console.error("Updated protocol list is not an array:", updatedProtocolList);
      }

      if (id) {
        addProtocol({ ...protocolDataWithId, id });
        window.location.href = `/protocols?id=${id}`;
        toast.success(`New protocol added`, {
          id: toastId,
        });
      } else {
        toast.error("Error: No valid ID returned in the POST response");
        console.error("No valid ID returned in the POST response");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Failed to add protocol. Please try again.", {
        id: toastId,
      });
      console.error("Error handling submit:", error);
    }
  };

  const handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (e) => {
    const { name, value } = e.target;

    const integerFields = ["primary_investigator_id", "secondary_investigator_id", "primary_contact_staff_id"];

    const isIntegerField = integerFields.includes(name);

    const parsedValue = isIntegerField ? parseInt(value, 10) : value;

    setProtocolData((prevData) => {
      const newData = {
        ...prevData,
        [name]: parsedValue,
      };
      return newData;
    });
  };

  return (
    <>
      {loading && <LoadingSpinner />}
      <div className="mx-auto mt-10 max-w-md rounded-lg border border-blue-200 bg-white p-6 shadow-md">
        <h2 className="mb-6 text-center text-xl font-bold">Add New Protocol</h2>

        <div className="space-y-4">
          <FormField
            inputType="text"
            labelName="title"
            labelPrompt="Title"
            inputStyles="block w-full h-[56px] rounded-md border px-3 py-2 shadow-sm"
            defaultValue={protocolData.title}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />

          <FormField
            inputType="text"
            labelName="abbreviation"
            labelPrompt="Abbreviation"
            inputStyles="block w-full h-[56px] rounded-md border px-3 py-2 shadow-sm"
            defaultValue={protocolData.abbreviation}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />

          <Dropdown
            labelName="primary_investigator_id"
            labelPrompt="Primary PI"
            inputStyles="block w-full h-[56px] rounded-md border px-3 py-2 shadow-sm"
            datalist={staffSearchList}
            byID
            defaultValue={protocolData.primary_investigator_id}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />

          <Dropdown
            labelName="secondary_investigator_id"
            labelPrompt="Secondary Investigator"
            inputStyles="block w-full h-[56px] rounded-md border px-3 py-2 shadow-sm"
            datalist={staffSearchList}
            byID
            defaultValue={protocolData.secondary_investigator_id}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />

          <Dropdown
            labelName="status_combo"
            labelPrompt="Status"
            inputStyles="block w-full h-[56px] rounded-md border px-3 py-2 shadow-sm"
            datalist={COMBO_ENUM_MAP.combo_protocol_status}
            defaultValue={protocolData.status_combo}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />

          <Dropdown
            labelName="primary_contact_staff_id"
            labelPrompt="Primary Contact"
            inputStyles="block w-full h-[56px] rounded-md border px-3 py-2 shadow-sm"
            datalist={staffSearchList}
            byID
            defaultValue={protocolData.primary_contact_staff_id}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />
        </div>

        <button type="button" onClick={handleSubmit} className="mt-4 rounded bg-blue-500 px-4 py-2 text-white">
          Submit
        </button>
      </div>
    </>
  );
}
