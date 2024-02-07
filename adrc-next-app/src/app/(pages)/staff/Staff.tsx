'use client'
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import { ChangeEvent, ChangeEventHandler, Dispatch, HTMLAttributes, HTMLProps, KeyboardEventHandler, SetStateAction, forwardRef, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { CHECK_STAFF_CHARACTERISTICS_MAP, ENUM_STATES_ABBREV, ENUM_COMBO_STAFF_TYPE, ENUM_COMBO_LOCATION, ENDPOINTS } from "@/app/constants";
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon, ChevronLeftIcon, ChevronRightIcon, PlusIcon } from "@heroicons/react/24/solid";
import { DefaultStaffData, DefaultStaffInfoData, getFullName, StaffData, StaffInfoData } from "@/lib/types";
import { getDataByID, useChangeHandler, useIndexState } from "@/lib/functions";

function getStaff(data: StaffData) {
  return data.id + ") " + data.last_name + ", " + data.first_name + " " + data.middle_name + " " + data.credentials;
}

function SearchBar({
  staffList,
  setIndex,
}: {
  staffList: StaffData[];
  setIndex: Dispatch<SetStateAction<number>>;
}
) {
  const staffSearchList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="w-full absolute">
        {staffList.map((staff) => (
          <option key={staff.id} value={getStaff(staff)} />
        ))}
      </datalist>
    ),
    [staffList],
  );

  const handleSearch = (event: React.KeyboardEvent | ChangeEvent) => {
    // index of first match using a case-insensitive substring search
    const ind = staffList.findIndex((staff) =>
      getStaff(staff)
        .toLowerCase()
        .includes((event.target as HTMLInputElement).value.toLowerCase()),
    );

    // require at least one match
    if (ind == -1) {
      return;
    }

    // require "Enter" if KeyboardEvent
    if (
      event.type === "keydown" &&
      (event as React.KeyboardEvent).key !== "Enter"
    ) {
      return;
    }

    // require exact match if ChangeEvent
    if (
      event.type === "change" &&
      (event.target as HTMLInputElement).value !==
        getStaff(staffList.at(ind) ?? DefaultStaffData)
    ) {
      return;
    }

    console.log(ind)
    // perform search if passed all requirements
    setIndex(ind);

    (event.target as HTMLInputElement).value = "";
  };

  return (
    <search className="flex-1">
      <FormField
        labelName="staffQuery"
        labelPrompt="Search"
        labelStyles="font-bold"
        inputType="text"
        datalistID={staffSearchList.props.id}
        onChange={handleSearch as ChangeEventHandler}
        onKeyDown={handleSearch as KeyboardEventHandler}
      />
      {staffSearchList}
    </search>
  );
}

const PrefillAdressButton = forwardRef<
  HTMLButtonElement,
  HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn("btn btn-padding", className)}
    {...props}
  >
    UCSD
    <br />
    Default
  </button>
))
PrefillAdressButton.displayName = "Button"

const ADRCPhoneListButton = forwardRef<
  HTMLButtonElement,
  HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    className={cn("btn btn-padding", className)}
    {...props}
  >
    ADRC Phone List
  </button>
))
ADRCPhoneListButton.displayName = "Button"

const StaffInfo = ({
  staffId
}: {
  staffId: number
}) => {
  const sectionStyles = "border border-blue-700 p-5"
  const staffAffilStyles = "w-28"
  const contactInfoStyles = "w-36"
  const primInfoStyles = "w-16 whitespace-nowrap"

  const [staffData, setStaffData, changeHandler] = useChangeHandler<StaffInfoData>(
    DefaultStaffInfoData,
    ENDPOINTS.staff,
    () => {}
  )

  useEffect(() => {
    (async () => {
      const staffInfo = await getDataByID<StaffInfoData>(
        staffId,
        ENDPOINTS.staff,
        {
          ...DefaultStaffInfoData,
          id: staffId
        }
      )
      setStaffData(staffInfo[0])
    })()
  }, [staffId, setStaffData])

  console.log(staffData)
  
  return (
    <div className="space-y-5">
      <div className="space-y-5 lg:flex lg:space-y-0 gap-3">
        <div className="flex gap-3 grow">
          <div className="self-end w-10">Name</div>
          <FormField
            inputType="text"
            labelName="first_name"
            labelPrompt="First"
            className="grid flex-1"
            defaultValue={staffData.first_name}
            onChange={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="middle_name"
            labelPrompt="Middle"
            className="grid flex-1"
            defaultValue={staffData.middle_name}
            onChange={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="last_name"
            labelPrompt="Last"
            className="grid flex-1"
            defaultValue={staffData.last_name}
            onChange={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="credentials"
            labelPrompt="Credential"
            className="grid"
            defaultValue={staffData.credentials}
            onChange={changeHandler}
          />
        </div>
        <div className="flex gap-3 flex-1 justify-end">
          <FormField
            inputType="number"
            labelName="id"
            labelPrompt="Staff Rec ID"
            labelStyles="whitespace-nowrap"
            className="flex justify-between gap-3 lg:grid lg:gap-0 w-min"
            defaultValue={staffData.id}
            disabled={true}
            onChange={changeHandler}
          />
          <FormField
            inputType="date"
            labelName="create_date"
            labelPrompt="Create Date"
            labelStyles="whitespace-nowrap"
            className="flex justify-between gap-3 lg:grid lg:gap-0"
            defaultValue={staffData.create_date}
            onBlur={changeHandler}
            onChange={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
      </div>
      <div className="space-y-5">
        <div className="space-y-2">
          <h2> Staff Affiliation/Characteristics </h2>
          <div className={sectionStyles + " flex gap-3"}>
            <div className="flex-1 grid gap-3">
              <Dropdown
                labelName="staffType"
                labelPrompt="Staff Type"
                labelStyles={staffAffilStyles}
                datalist={Object.values(ENUM_COMBO_STAFF_TYPE)}
                defaultValue={staffData.staff_type_id}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="organization"
                labelPrompt="Organization"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.organization}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="department"
                labelPrompt="Department"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.department}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="medGrp"
                labelPrompt="Medical Group"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.medical_group}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="spec"
                labelPrompt="Specialty"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.outreach_speciality}
                onChange={changeHandler}
              />
              <div className="flex gap-5">
                <Dropdown
                  labelName="suiterm"
                  labelPrompt="Suite/Rm"
                  labelStyles={staffAffilStyles}
                  datalist={Object.values(ENUM_COMBO_LOCATION).map(locationInfo => `${locationInfo.suite} ${locationInfo.room_no}`)}
                  defaultValue={staffData.staff_location_id}
                  onChange={changeHandler}
                />
                <FormField
                  inputType="number"
                  labelName="mailCode"
                  labelPrompt="Mail Code"
                  labelStyles={staffAffilStyles}
                  defaultValue={staffData.ucsd_mail_code}
                  onChange={changeHandler}
                />
              </div>
            </div>
            <div className="flex-1 grid gap-3">
              <FormField
                inputType="date"
                labelName="inactiveDate"
                labelPrompt="Inactive"
                defaultValue={staffData.inactive_date}
                onBlur={changeHandler}
                onChange={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="checkbox"
                labelName="staffCharacteristics"
                labelPrompt=""
                inputStyles="justify-between"
                checkOptionsMap={CHECK_STAFF_CHARACTERISTICS_MAP({
                  is_active: false,
                  is_physician: false,
                  is_ucsd: false,
                  is_adrc: false,
                  is_promotora: false,
                })}
                className="grid gap-3 w-min -mt-3"
                flipped
                onChange={changeHandler}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h2> Contact Info </h2>
          <div className={sectionStyles}>
            <div className="grid grid-cols-7 gap-3">
              <FormField
                inputType="tel"
                labelName="tel_primary"
                labelPrompt="Primary Tel"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex gap-3 justify-between self-end"
                defaultValue={staffData.tel_primary}
                onChange={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="primExt"
                labelPrompt="Ext"
                className="col-span-1 grid gap-1"
                defaultValue={staffData.tel_primary_ext}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="primTelNote"
                labelPrompt="Note"
                className="col-span-2 grid gap-1"
              />
              <FormField
                inputType="tel"
                labelName="fax_primary"
                labelPrompt="Primary Fax"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex gap-3 justify-between"
                defaultValue={staffData.fax_primary}
                onChange={changeHandler}
              />
              <br />
              <FormField
                inputType="text"
                labelName="primFaxNote"
                labelPrompt=""
                className="flex col-span-2"
                defaultValue={staffData.fax_primary_note}
                onChange={changeHandler}
              />
              <FormField
                inputType="tel"
                labelName="medRecTel"
                labelPrompt="Med Records Tel"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex gap-3 justify-between"
              />
              <FormField
                inputType="tel"
                labelName="medRecFax"
                labelPrompt="Med Records Fax"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex gap-3 justify-between"
              />
              <FormField
                inputType="email"
                labelName="email_alternate"
                labelPrompt="Primary Email"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex gap-3 justify-between"
                defaultValue={staffData.email_primary}
                onChange={changeHandler}
              />
              <FormField
                inputType="email"
                labelName="altEmail"
                labelPrompt="Alternate Email"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex gap-3 justify-between"
                defaultValue={staffData.email_alternate}
                onChange={changeHandler}
              />
              <FormField
                inputType="url"
                labelName="webSite"
                labelPrompt="Web Site"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex gap-3 justify-between"
                defaultValue={staffData.staff_url}
                onChange={changeHandler}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h2> Primary Info </h2>
          <div className={sectionStyles + " space-y-3"}>
            <div className="flex gap-3">
              <div className="flex-1 space-y-3">
                <FormField
                  inputType="text"
                  labelName="street1"
                  labelPrompt="Street 1"
                  labelStyles={primInfoStyles}
                  defaultValue={staffData.address1_street1}
                  onChange={changeHandler}
                />
                <FormField
                  inputType="text"
                  labelName="street2"
                  labelPrompt="Street 2"
                  labelStyles={primInfoStyles}
                  defaultValue={staffData.address1_street2}
                  onChange={changeHandler}
                />
              </div>
              <PrefillAdressButton />
            </div>
            <div className="flex gap-3">
              <FormField
                inputType="text"
                labelName="city"
                labelPrompt="City"
                labelStyles={primInfoStyles}
                className="flex-1 flex gap-3 justify-between"
                defaultValue={staffData.address1_city}
                onChange={changeHandler}
              />
              <Dropdown
                labelName="state"
                labelPrompt="State"
                inputStyles="w-16"
                datalist={ENUM_STATES_ABBREV}
                defaultValue={staffData.address1_state}
                onChange={changeHandler}
              />
              <FormField
                inputType="number"
                labelName="zip"
                labelPrompt="Zip"
                inputStyles="w-24"
                defaultValue={staffData.address1_zip}
                onChange={changeHandler}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h2>Outreach</h2>
          <div className={sectionStyles + " space-y-3"}>
            <FormField
              inputType="date"
              labelName="visitDate"
              labelPrompt="Date outreach visit made"
              defaultValue={staffData.outreach_visit_date}
            />
            <FormField
              inputType="textarea"
              labelName="visitNotes"
              labelPrompt="Visit notes"
              className="grid gap-1"
              defaultValue={staffData.visit_notes}
            />
          </div>
        </div>
      </div>
    </div >);
}

export default function Staff({
  initialIndex, 
  stafflist
} :
{
  initialIndex: number
  stafflist: StaffData[]
}) {
  const [staffList, setStaffList] = useState<StaffData[]>(stafflist);
  const [currIndex, setIndex] = useIndexState(initialIndex, staffList)
  const [data, setStaffData] = useState<StaffData>(staffList[currIndex])

  useEffect(() => {
    console.log(staffList[currIndex]);
    setStaffData(staffList[currIndex]);
  }, [currIndex, staffList]);

  return (
    <main>
      <div className="mx-5 py-5 space-y-5">
        <section id="staffHeader" className="flex gap-5 items-center justify-between">
          <SearchBar 
            key={data.id}
            staffList={staffList}
            setIndex={setIndex}
          />
          <ADRCPhoneListButton className="flex-initial" />
        </section>
        <section id="staffInfo">
          <StaffInfo 
            staffId={data.id}
          />
        </section>
        <section id="staffNavBtn" className="container grid grid-cols-5 gap-1 w-80">
          <button title="first" type="button" className="col btn btn-gray">
            <ChevronDoubleLeftIcon className="h-6 w-6" />
          </button>
          <button title="prev" type="button" className="col btn btn-gray">
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button title="next" type="button" className="col btn btn-gray">
            <ChevronRightIcon className="h-6 w-6" />
          </button>
          <button title="last" type="button" className="col btn btn-gray">
            <ChevronDoubleRightIcon className="h-6 w-6" />
          </button>
          <button title="Add New" type="button" className="col btn btn-gray">
            <PlusIcon className="h-6 w-6" />
          </button>
        </section>
      </div>
    </main>
  );
}
