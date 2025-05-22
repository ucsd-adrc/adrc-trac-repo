"use client";
import { useRouter, usePathname } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import Dropdown from "@/components/ui/dropdown";
import FormField from "@/components/ui/formfield";
import { useChangeHandler, useComboData, useCustomComboData, usePostHandler } from "@/lib/hooks";
import { ComboStateAbbrevData, DefaultComboStateAbbrevData, DefaultStaffInfoData, StaffInfoData } from "@/lib/types";
import { CHECK_STAFF_CHARACTERISTICS_MAP, COMBOS, ENDPOINTS } from "@/app/constants";
import { HeaderComponent } from "@/components/ui/Header";
import { useData } from "@/contexts/DataContext";
import { useContact } from "@/contexts/ContactContext";
import validator from "validator";
import { useAuthContext } from "@/app/contexts";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { toast } from "sonner";

export default function FinalizeContact() {
  const router = useRouter();
  const { staffList, setStaffList } = useData();
  const { contactData, setContactData } = useContact();

  const [staffData, setStaffData, postHandler] = usePostHandler<StaffInfoData>(DefaultStaffInfoData, ENDPOINTS.staff);
  const { adUserName } = useAuthContext();

  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  useEffect(() => {
    if (contactData) {
      setStaffData((prevData) => ({
        ...prevData,
        first_name: contactData.firstName,
        last_name: contactData.lastName,
        email_primary: contactData.email,
      }));
    }
  }, [contactData]);

  const ComboTablenames = useMemo(() => [COMBOS.staff_type], []);
  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);

  const stateAbbrevEnumMapper = useCallback(({ abbrev }: ComboStateAbbrevData) => `${abbrev}`, []);
  const COMBO_STATE_ABBREV_ENUM = useCustomComboData<ComboStateAbbrevData>({
    tableName: COMBOS.state_abbrev,
    defaultComboData: DefaultComboStateAbbrevData,
    comboMapperCallback: stateAbbrevEnumMapper,
  });

  const welcomeHeader = (
    <div className="flex flex-col gap-5">
      <div className="text-center text-3xl font-bold text-white">Welcome to Professional Contacts</div>
      <div className="mx-80 flex flex-row items-center gap-8"></div>
    </div>
  );

  function isCheckboxInput(element: HTMLInputElement): element is HTMLInputElement & { type: "checkbox" | "radio" } {
    return element.type === "checkbox" || element.type === "radio";
  }

  function toRFC3339(dateString: string): string {
    if (dateString === "") {
      return dateString;
    }

    const date = new Date(dateString);
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  const [errors, setErrors] = useState({
    emailPrimary: "",
    emailAlternate: "",
    staffUrl: "",
    outreachVisitDate: "",
    inactiveDate: "",
  });

  const validateFields = () => {
    const newErrors = {
      emailPrimary: "",
      emailAlternate: "",
      staffUrl: "",
      outreachVisitDate: "",
      inactiveDate: "",
    };

    if (staffData.email_primary && !validator.isEmail(staffData.email_primary)) {
      newErrors.emailPrimary = "Invalid primary email address";
    } else if (!staffData.email_primary) {
      newErrors.emailPrimary = "";
    }

    if (staffData.email_alternate && !validator.isEmail(staffData.email_alternate)) {
      newErrors.emailAlternate = "Invalid alternate email address";
    } else if (!staffData.email_alternate) {
      newErrors.emailAlternate = "";
    }

    if (staffData.staff_url) {
      if (!staffData.staff_url.startsWith("https://")) {
        newErrors.staffUrl = 'Invalid URL. Remember to include "https://" at the beginning of the URL.';
      } else if (!validator.isURL(staffData.staff_url)) {
        newErrors.staffUrl = "Invalid URL. Please check the URL and try again.";
      } else {
        newErrors.staffUrl = "";
      }
    } else {
      newErrors.staffUrl = "";
    }

    return newErrors;
  };

  const handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (e) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    let newValue: string | boolean | number = "";

    if (target instanceof HTMLInputElement) {
      if (isCheckboxInput(target)) {
        newValue = target.checked;
      } else if (target.type === "date") {
        newValue = target.value;
      } else {
        newValue = target.value;
      }
    } else if (target instanceof HTMLSelectElement) {
      newValue = target.value;
    }

    setStaffData((prevData) => {
      const updatedData = {
        ...prevData,
        [target.name]: newValue,
      };

      return updatedData;
    });

    const newErrors = { ...errors };

    if (target.name === "email_primary") {
      if (newValue === "") {
        newErrors.emailPrimary = "";
      } else if (!validator.isEmail(newValue as string)) {
        newErrors.emailPrimary = "Invalid primary email address";
      } else {
        newErrors.emailPrimary = "";
      }
    }

    if (target.name === "email_alternate") {
      if (newValue === "") {
        newErrors.emailAlternate = "";
      } else if (!validator.isEmail(newValue as string)) {
        newErrors.emailAlternate = "Invalid alternate email address";
      } else {
        newErrors.emailAlternate = "";
      }
    }

    if (target.name === "staff_url") {
      if (newValue === "") {
        newErrors.staffUrl = "";
      } else if (!staffData.staff_url.startsWith("https://")) {
        newErrors.staffUrl = 'Invalid URL. Remember to include "https://" at the beginning of the URL.';
      } else if (!validator.isURL(newValue as string)) {
        newErrors.staffUrl = "Invalid URL. Please check the URL and try again.";
      } else {
        newErrors.staffUrl = "";
      }
    }

    setErrors(newErrors);
  };

  const convertForAPI = (data: StaffInfoData) => {
    return {
      ...data,
      outreach_visit_date: toRFC3339(data.outreach_visit_date),
      inactive_date: toRFC3339(data.inactive_date),
    };
  };

  const handleSubmit = async () => {
    const validationErrors = validateFields();
    if (Object.values(validationErrors).some((error) => error)) {
      setErrors(validationErrors);
      return;
    }
    const toastId = toast.loading("Creating new contact...");
    try {
      setLoading(true);
      const apiData = convertForAPI(staffData);

      const postResponse = await postHandler(apiData);

      const { id } = postResponse;

      const response = await fetch(ENDPOINTS.staff);
      if (!response.ok) throw new Error("Failed to fetch staff list");

      const { data: updatedStaffList } = await response.json();

      if (Array.isArray(updatedStaffList)) {
        setStaffList(updatedStaffList);
      } else {
        toast.error("Error: Updated staff list is not an array");
        console.error("Updated staff list is not an array:", updatedStaffList);
      }

      router.push(`/staff?id=${id}`);
      toast.success(`New contact added`, {
        id: toastId,
      });
    } catch (error) {
      toast.error("Failed to add new contact. Please try again.", {
        id: toastId,
      });
      setLoading(false);
      console.error("Error handling submit:", error);
    }
  };

  const defaultID = useMemo(() => {
    if (staffList && staffList.length > 0) {
      return Math.max(...staffList.map((staff) => staff.id)) + 1;
    }
    return 1;
  }, [staffList]);

  useEffect(() => {
    setStaffData((prevData) => ({
      ...prevData,
      id: defaultID,
    }));
  }, [defaultID, setStaffData]);

  const leftFields = (
    <div className="space-y-3 lg:col-span-3">
      <div className="flex flex-1 flex-col flex-wrap gap-5">
        <div className="flex flex-1 flex-row gap-2">
          <FormField
            inputType="text"
            labelName="first_name"
            labelPrompt="First"
            labelStyles="text-sm"
            inputStyles="text-sm"
            defaultValue={staffData.first_name}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />
          <FormField
            inputType="text"
            labelName="middle_name"
            labelPrompt="Middle"
            labelStyles="text-sm"
            inputStyles="text-sm"
            defaultValue={staffData.middle_name}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />
          <FormField
            inputType="text"
            labelName="last_name"
            labelPrompt="Last"
            labelStyles="text-sm"
            inputStyles="text-sm"
            defaultValue={staffData.last_name}
            onChange={handleChange}
            className="grid flex-1 gap-1"
          />
        </div>
      </div>
    </div>
  );

  const rightFields = (
    <div className="flex-1 space-y-3">
      <div className="flex flex-1 flex-row gap-2">
        <FormField
          inputType="text"
          labelName="credentials"
          labelPrompt="Credential"
          labelStyles="text-sm"
          inputStyles="text-sm"
          defaultValue={staffData.credentials}
          onChange={handleChange}
          className="grid flex-1 gap-1"
        />
        <FormField
          readOnly
          inputType="number"
          labelName="id"
          labelPrompt="Prof ID"
          labelStyles="text-sm"
          inputStyles="text-sm"
          defaultValue={defaultID || 0}
          className="grid flex-1 gap-1"
        />
      </div>
    </div>
  );

  return (
    <>
      {loading && <LoadingSpinner />}
      <div>
        <div className="">
          <HeaderComponent
            leftFields={leftFields}
            rightFields={rightFields}
            welcomeHeader={welcomeHeader}
            dataID={1}
            staffHeader
          />
        </div>
        <div className="flex-co my-5 flex w-full p-5 ">
          <div className="mt-[270px] flex w-full flex-row flex-wrap">
            <div className="mb-2 flex w-full flex-1 flex-col rounded border border-black bg-white p-4 sm:mr-2 lg:w-1/2">
              <div className="flex flex-col gap-6">
                <div>
                  <div className="text-base font-bold"> Staff Affiliation/Characteristics</div>
                  <div className="flex flex-col gap-5 pt-3">
                    <div className="flex flex-row flex-wrap gap-8">
                      <Dropdown
                        labelName="staff_type_combo"
                        labelPrompt="Staff Type"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        datalist={COMBO_ENUM_MAP.combo_staff_type}
                        defaultValue={staffData.staff_type_combo}
                        onChange={handleChange}
                      />
                      <FormField
                        inputType="text"
                        labelName="organization"
                        labelPrompt="Organization"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.organization}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="flex flex-row flex-wrap gap-8">
                      <FormField
                        inputType="text"
                        labelName="department"
                        labelPrompt="Department"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.department}
                        onChange={handleChange}
                      />
                      <FormField
                        inputType="text"
                        labelName="medical_group"
                        labelPrompt="Medical Group"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.medical_group}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="flex flex-row flex-wrap gap-8">
                      <FormField
                        inputType="text"
                        labelName="outreach_speciality"
                        labelPrompt="Specialty"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.outreach_speciality}
                        onChange={handleChange}
                      />
                      <FormField
                        inputType="text"
                        labelName="staff_location_id"
                        labelPrompt="Suite/Rm"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.staff_location_id}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="flex flex-row flex-wrap gap-8">
                      <FormField
                        inputType="text"
                        labelName="ucsd_mail_code"
                        labelPrompt="Mail Code"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.ucsd_mail_code}
                        onChange={handleChange}
                      />
                      <FormField
                        inputType="date"
                        labelName="inactive_date"
                        labelPrompt="Inactive"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.inactive_date}
                        onChange={handleChange}
                      />
                    </div>
                    <FormField
                      inputType="checkbox"
                      labelName="staffCharacteristics"
                      labelPrompt="Select ALL that apply:"
                      labelStyles="text-sm"
                      inputStyles="text-sm justify-between gap-2"
                      checkOptionsMap={CHECK_STAFF_CHARACTERISTICS_MAP({
                        is_active: staffData.is_active,
                        has_clinician: staffData.has_clinician,
                        is_from_ucsd: staffData.is_from_ucsd,
                        is_from_adrc: staffData.is_from_adrc,
                        is_promotora: staffData.is_promatora,
                      })}
                      className="gap-7"
                      flipped
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <div className="text-base font-bold">Outreach</div>
                  <div className="flex flex-row flex-wrap gap-7 pt-3">
                    <FormField
                      inputType="date"
                      labelName="outreach_visit_date"
                      labelPrompt="Date outreach visit made"
                      labelStyles="w-[7rem] text-sm"
                      inputStyles="text-sm border shadow-sm"
                      className="flex flex-1"
                      defaultValue={staffData.outreach_visit_date}
                      onChange={handleChange}
                    />
                    <FormField
                      inputType="text"
                      labelName="visit_notes"
                      labelPrompt="Visit notes"
                      labelStyles="w-[7rem] text-sm"
                      inputStyles="text-sm border shadow-sm"
                      className="flex flex-1"
                      defaultValue={staffData.visit_notes}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-2 flex w-full flex-1 flex-col rounded border border-black bg-white p-4 lg:w-1/2">
              <div className="flex flex-col gap-6">
                <div>
                  <div className="text-base font-bold">Contact Info</div>
                  <div className="flex flex-col gap-5 pt-3">
                    <div className="flex flex-row pt-3">
                      <div className="w-[7rem] text-sm">Address</div>
                      <div className="flex flex-1 flex-col flex-wrap gap-2">
                        <div className="flex flex-row gap-2">
                          <FormField
                            inputType="text"
                            labelName="address1_street1"
                            labelPrompt=""
                            placeholder="Street 1"
                            onChange={handleChange}
                            inputStyles="w-12 text-sm border shadow-sm"
                            className="flex flex-1"
                            defaultValue={staffData.address1_street1}
                          />
                          <FormField
                            inputType="text"
                            labelName="address1_street2"
                            labelPrompt=""
                            placeholder="Street 2"
                            inputStyles="w-12 text-sm border shadow-sm"
                            className="flex flex-1"
                            defaultValue={staffData.address1_street2}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="flex flex-row gap-2">
                          <FormField
                            inputType="text"
                            labelName="address1_city"
                            defaultValue={staffData.address1_city}
                            labelPrompt=""
                            placeholder="City"
                            onChange={handleChange}
                            inputStyles="w-12 text-sm border shadow-sm"
                            className="flex flex-1"
                          />
                          <Dropdown
                            labelName="address1_state"
                            labelStyles="w-[6rem] text-sm"
                            datalist={COMBO_STATE_ABBREV_ENUM}
                            defaultValue={staffData.address1_state}
                            onChange={handleChange}
                            labelPrompt={""}
                            inputStyles="w-14 text-clip overflow-hidden text-sm border shadow-sm"
                            className="gap-0"
                            placeholder="State"
                          />
                          <FormField
                            inputType="text"
                            labelName="address1_zip"
                            defaultValue={staffData.address1_zip}
                            labelPrompt=""
                            placeholder="Zip"
                            onChange={handleChange}
                            inputStyles="w-[4rem] text-sm border shadow-sm"
                            labelStyles="w-fit text-sm"
                            className="gap-0"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-row flex-wrap">
                      <div className="w-[7rem] text-sm">Email</div>
                      <div className="flex flex-1 flex-row flex-wrap gap-2">
                        <FormField
                          inputType="email"
                          labelName="email_primary"
                          labelPrompt="Pri"
                          labelStyles="text-sm w-[2rem]"
                          inputStyles="text-sm border shadow-sm"
                          className="flex w-10 flex-1"
                          defaultValue={staffData.email_primary}
                          onChange={handleChange}
                        />
                        <FormField
                          inputType="email"
                          labelName="email_alternate"
                          labelPrompt="Alt"
                          labelStyles="text-sm w-[3rem]"
                          inputStyles="w-10 text-sm border shadow-sm"
                          className="flex flex-1"
                          defaultValue={staffData.email_alternate}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="flex flex-row">
                      <div className="w-[7rem] text-sm">Phone</div>
                      <div className="flex flex-1 flex-col flex-wrap gap-2">
                        <div className="flex flex-1 flex-row gap-2">
                          <div className="flex flex-1 flex-row gap-2">
                            <FormField
                              inputType="tel"
                              labelName="tel_primary"
                              labelPrompt="Tel"
                              labelStyles="text-sm w-[2rem]"
                              inputStyles="w-12 text-sm border shadow-sm"
                              className="flex flex-1"
                              defaultValue={staffData.tel_primary}
                              onChange={handleChange}
                            />
                            <FormField
                              inputType="text"
                              labelName="tel_primary_ext"
                              labelPrompt=""
                              placeholder="Ext."
                              labelStyles="text-sm"
                              inputStyles="w-[4rem] text-sm border shadow-sm"
                              className="flex-2 flex"
                              defaultValue={staffData.tel_primary_ext}
                              onChange={handleChange}
                            />
                          </div>
                          <div className="flex flex-1">
                            <FormField
                              inputType="text"
                              labelName="tel_primary_note"
                              labelPrompt="Note"
                              labelStyles="w-[3rem] text-sm"
                              inputStyles="w-12 text-sm border shadow-sm"
                              className="flex flex-1"
                              defaultValue={staffData.tel_primary_note}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                        <div className="flex flex-1 flex-row flex-wrap gap-2">
                          <FormField
                            inputType="tel"
                            labelName="fax_primary"
                            labelPrompt="Fax"
                            labelStyles="text-sm w-[2rem]"
                            inputStyles="text-sm border shadow-sm"
                            className="flex flex-1"
                            defaultValue={staffData.fax_primary}
                            onChange={handleChange}
                          />
                          <FormField
                            inputType="text"
                            labelName="fax_primary_note"
                            labelPrompt="Note"
                            labelStyles="w-[3rem] text-sm"
                            inputStyles="text-sm border shadow-sm"
                            className="flex flex-1"
                            defaultValue={staffData.fax_primary_note}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-row flex-wrap">
                      <div className="w-[7rem] text-sm">Med Rec</div>
                      <div className="flex flex-1 flex-row flex-wrap gap-2">
                        <FormField
                          inputType="text"
                          labelName="med_record_tel"
                          labelPrompt="Tel"
                          labelStyles="text-sm w-[2rem]"
                          inputStyles="text-sm border shadow-sm"
                          className="flex flex-1"
                          defaultValue={staffData.med_record_tel}
                          onChange={handleChange}
                        />
                        <FormField
                          inputType="text"
                          labelName="med_record_fax"
                          labelPrompt="Fax"
                          labelStyles="text-sm w-[3rem]"
                          inputStyles="text-sm border shadow-sm"
                          className="flex flex-1"
                          defaultValue={staffData.med_record_fax}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="flex flex-1">
                      <FormField
                        inputType="url"
                        labelName="staff_url"
                        labelPrompt="Website"
                        labelStyles="w-[7rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.staff_url}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
                    >
                      Submit
                    </button>
                  </div>
                  <div className="mt-4 space-y-2">
                    {errors.emailPrimary && (
                      <div className="rounded-lg border border-red-300 bg-red-50 p-4 shadow-sm">
                        <p className="font-semibold text-red-600">{errors.emailPrimary}</p>
                      </div>
                    )}
                    {errors.emailAlternate && (
                      <div className="rounded-lg border border-red-300 bg-red-50 p-4 shadow-sm">
                        <p className="font-semibold text-red-600">{errors.emailAlternate}</p>
                      </div>
                    )}
                    {errors.staffUrl && (
                      <div className="rounded-lg border border-red-300 bg-red-50 p-4 shadow-sm">
                        <p className="font-semibold text-red-600">{errors.staffUrl}</p>
                      </div>
                    )}
                    {errors.outreachVisitDate && (
                      <div className="rounded-lg border border-red-300 bg-red-50 p-4 shadow-sm">
                        <p className="font-semibold text-red-600">{errors.outreachVisitDate}</p>
                      </div>
                    )}
                    {errors.inactiveDate && (
                      <div className="rounded-lg border border-red-300 bg-red-50 p-4 shadow-sm">
                        <p className="font-semibold text-red-600">{errors.inactiveDate}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
