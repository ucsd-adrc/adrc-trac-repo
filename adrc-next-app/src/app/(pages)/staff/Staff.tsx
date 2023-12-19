'use client'
import FormField from "@/components/ui/formfield";
import DataTable from "@/components/ui/DataTable";
import Dropdown from "@/components/ui/dropdown";
import { ComponentProps, HTMLAttributes, HTMLProps, forwardRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ProfessionalContactData, columns } from "./columns";
import { CHECK_STAFF_CHARACTERISTICS_MAP, StaffData, ENUM_STATES_ABBREV } from "@/app/constants";
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon, ChevronLeftIcon, ChevronRightIcon, PlusIcon } from "@heroicons/react/24/solid";
import { getFullName } from "../subjects/page";
//import { getDataByID } from "@/lib/functions"

function SearchBar() {
  return (
    <search className="flex-1">
      <FormField
        labelName="staffQuery"
        labelPrompt="Search"
        labelStyles="font-bold"
        inputType="text"
      />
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

const StaffInfo = ({ className, ...props }: {
  className?: HTMLProps<HTMLElement>["className"],  
  props?: StaffData
} | & ComponentProps<'section'>) => {

  const sectionStyles = "border border-blue-700 p-5"
  const staffAffilStyles = "w-28"
  const contactInfoStyles = "w-36"
  const primInfoStyles = "w-16 whitespace-nowrap"

  const prop = props && 'props' in props && props.props ? props.props: {}
  const id = 'id' in prop && typeof(prop.id) === 'number'  ? prop.id: 0
  console.log(prop, id)
  const firstName = 'first_name' in prop && typeof(prop.first_name) === 'string' ? prop.first_name: ""
  const middleName = 'middle_name' in prop && typeof(prop.middle_name) === 'string' ? prop.middle_name: ""
  const lastName = 'last_name' in prop && typeof(prop.last_name) === 'string' ? prop.last_name: ""
  const cred = 'cred' in prop && typeof(prop.cred) === 'string' ? prop.cred: ""
  const org = 'organization' in prop && typeof(prop.organization)  === 'string' ? prop.organization: ""
  const dept = 'department' in prop && typeof(prop.department) === 'string' ? prop.department: ""
  const tel = 'tel_primary' in prop && typeof(prop.tel_primary) === 'string' ? prop.tel_primary: ""
  const email = 'email' in prop && typeof(prop.email) === 'string' ? prop.email: ""
  const fax = 'fax_primary' in prop && typeof(prop.fax_primary) === 'string' ? prop.fax_primary: ""
  const createDate = 'create_date' in prop && typeof(prop.create_date) === 'string' ? prop.create_date.substring(0, 10): ""
  
  return (
    <div className="space-y-5">
      <div className="space-y-5 lg:flex lg:space-y-0 gap-3">
        <div className="flex gap-3 grow">
          <div className="self-end w-10">Name</div>
          <FormField
            inputType="text"
            labelName="fName"
            labelPrompt="First"
            className="grid flex-1"
            defaultValue={firstName}
          />
          <FormField
            inputType="text"
            labelName="mName"
            labelPrompt="Middle"
            className="grid flex-1"
            defaultValue={middleName}
          />
          <FormField
            inputType="text"
            labelName="lName"
            labelPrompt="Last"
            className="grid flex-1"
            defaultValue={lastName}
          />
          <FormField
            inputType="text"
            labelName="cred"
            labelPrompt="Credential"
            className="grid"
            defaultValue={cred}
          />
        </div>
        <div className="flex gap-3 flex-1 justify-end">
          <FormField
            inputType="number"
            labelName="recID"
            labelPrompt="Staff Rec ID"
            labelStyles="whitespace-nowrap"
            className="flex justify-between gap-3 lg:grid lg:gap-0 w-min"
            defaultValue={id}
            disabled={true}
          />
          <FormField
            inputType="date"
            labelName="recDate"
            labelPrompt="Create Date"
            labelStyles="whitespace-nowrap"
            className="flex justify-between gap-3 lg:grid lg:gap-0"
            defaultValue={createDate}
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
              />
              <FormField
                inputType="text"
                labelName="org"
                labelPrompt="Organization"
                labelStyles={staffAffilStyles}
                defaultValue={org}
              />
              <FormField
                inputType="text"
                labelName="dept"
                labelPrompt="Department"
                labelStyles={staffAffilStyles}
                defaultValue={dept}
              />
              <FormField
                inputType="text"
                labelName="medGrp"
                labelPrompt="Medical Group"
                labelStyles={staffAffilStyles}
              />
              <FormField
                inputType="text"
                labelName="spec"
                labelPrompt="Specialty"
                labelStyles={staffAffilStyles}
              />
              <div className="flex gap-5">
                <Dropdown
                  labelName="suiterm"
                  labelPrompt="Suite/Rm"
                  labelStyles={staffAffilStyles}
                />
                <FormField
                  inputType="number"
                  labelName="mailCode"
                  labelPrompt="Mail Code"
                  labelStyles={staffAffilStyles}
                />
              </div>
            </div>
            <div className="flex-1 grid gap-3">
              <FormField
                inputType="date"
                labelName="inactiveDate"
                labelPrompt="Inactive"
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
                  is_promatora: false,
                })}
                className="grid gap-3 w-min -mt-3"
                flipped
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
                labelName="primTel"
                labelPrompt="Primary Tel"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex gap-3 justify-between self-end"
                defaultValue={tel}
              />
              <FormField
                inputType="number"
                labelName="primExt"
                labelPrompt="Ext"
                className="col-span-1 grid gap-1"
              />
              <FormField
                inputType="text"
                labelName="primTelNote"
                labelPrompt="Note"
                className="col-span-2 grid gap-1"
              />
              <FormField
                inputType="tel"
                labelName="primFax"
                labelPrompt="Primary Fax"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex gap-3 justify-between"
                defaultValue={fax}
              />
              <br />
              <FormField
                inputType="text"
                labelName="primFaxNote"
                labelPrompt=""
                className="flex col-span-2"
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
                labelName="primEmail"
                labelPrompt="Primary Email"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex gap-3 justify-between"
                defaultValue={email}
              />
              <FormField
                inputType="email"
                labelName="altEmail"
                labelPrompt="Alternate Email"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex gap-3 justify-between"
              />
              <FormField
                inputType="url"
                labelName="webSite"
                labelPrompt="Web Site"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex gap-3 justify-between"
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
                />
                <FormField
                  inputType="text"
                  labelName="street2"
                  labelPrompt="Street 2"
                  labelStyles={primInfoStyles}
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
              />
              <Dropdown
                labelName="state"
                labelPrompt="State"
                inputStyles="w-16"
                datalist={ENUM_STATES_ABBREV}
              />
              <FormField
                inputType="number"
                labelName="zip"
                labelPrompt="Zip"
                inputStyles="w-24"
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
            />
            <FormField
              inputType="textarea"
              labelName="visitNotes"
              labelPrompt="Visit notes"
              className="grid gap-1"
            />
          </div>
        </div>
      </div>
    </div >);
}

export default function Staff({
  staffData
} :
{
  staffData: StaffData[]
}) {
  // const [data, setData] = useState<ProfessionalContactData[]>(professionalContactList);
  const [staffList, setStaffList] = useState<StaffData[]>(staffData);
  const [currIndex, setIndex] = useState(0)
  const [tableData, setTableData] = useState<ProfessionalContactData[]>([]);
  const [data, setStaffData] = useState<StaffData>(staffList[0])

  useEffect(() => {
    const table_data: ProfessionalContactData[] = staffList.map((staff) => ({
      name: `${getFullName(staff)}`,
      org: staff.organization,
      email: staff.email_alternate,
      phone: staff.tel_primary
    }));

    setTableData(table_data);
    setStaffData(staffList[currIndex])
  })

  const goToFirst = () => {
    setIndex(0);
  };

  const goToPrev = () => {
    if (currIndex > 0) {
      setIndex(currIndex - 1);
    }
  };

  const goToNext = () => {
    if (currIndex < tableData.length - 1) {
      setIndex(currIndex + 1);
    }
  };

  const goToLast = () => {
    setIndex(tableData.length - 1);
  };

  return (
    <main>
      <div className="mx-5 py-5 space-y-5">
        <section id="staffHeader" className="flex gap-5 items-center justify-between">
          <SearchBar />
          <ADRCPhoneListButton className="flex-initial" />
        </section>
        <section id="staffTable" style={{ maxHeight: '500px', overflowY: 'auto' }}>
          <DataTable columns={columns} data={tableData} setData={setTableData} />
        </section>
        <section id="staffInfo">
          <StaffInfo props={data}/>
        </section>
        <section id="staffNavBtn" className="container grid grid-cols-5 gap-1 w-80">
          <button title="first" type="button" className="col btn btn-gray" onClick={goToFirst}>
            <ChevronDoubleLeftIcon className="h-6 w-6" />
          </button>
          <button title="prev" type="button" className="col btn btn-gray" onClick={goToPrev}>
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button title="next" type="button" className="col btn btn-gray" onClick={goToNext}>
            <ChevronRightIcon className="h-6 w-6" />
          </button>
          <button title="last" type="button" className="col btn btn-gray" onClick={goToLast}>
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
