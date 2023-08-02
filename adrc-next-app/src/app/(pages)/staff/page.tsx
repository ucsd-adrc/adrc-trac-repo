'use client'
import FormField from "@/app/(components)/formfield";
import Navigator from "@/app/(components)/navigator";
import Titlebar from "@/app/(components)/titlebar";
import { ProfessionalContactData, columns } from "./columns";
import { faker } from "@faker-js/faker";
import { ComponentProps, HTMLAttributes, HTMLProps, forwardRef, useEffect, useState } from "react";
import DataTable from "@/app/(components)/DataTable";
import { cn } from "@/lib/utils";
import Dropdown from "@/app/(components)/dropdown";
import { CHECK_STAFF_CHARACTERISTICS } from "@/app/constants";

function SearchBar() {
  return (
    <search className="flex-1">
      <FormField
        labelName="staffQuery"
        labelPrompt="Find"
        labelStyles="font-bold"
        inputType="text"
      />
    </search>
  );
}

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
} | & ComponentProps<'section'>) => {

  const borderStyles = "border border-blue-700 p-5"
  const staffAffilStyles = "w-28"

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
          />
          <FormField
            inputType="text"
            labelName="mName"
            labelPrompt="Middle"
            className="grid flex-1"
          />
          <FormField
            inputType="text"
            labelName="lName"
            labelPrompt="Last"
            className="grid flex-1"
          />
          <FormField
            inputType="text"
            labelName="cred"
            labelPrompt="Credential"
            className="grid"
          />
        </div>
        <div className="flex gap-3 flex-1 justify-end">
          <FormField
            inputType="number"
            labelName="recID"
            labelPrompt="Staff Rec ID"
            labelStyles="whitespace-nowrap"
            className="flex justify-between gap-3 lg:grid lg:gap-0 w-min"
          />
          <FormField
            inputType="date"
            labelName="recDate"
            labelPrompt="Create Date"
            labelStyles="whitespace-nowrap"
            className="flex justify-between gap-3 lg:grid lg:gap-0"
          />
        </div>
      </div>
      <div className="space-y-5">
        <h2>Staff Affiliation/Characteristics</h2>
        <div className={borderStyles + " flex gap-3"}>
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
            />
            <FormField
              inputType="text"
              labelName="dept"
              labelPrompt="Department"
              labelStyles={staffAffilStyles}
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
              radioOptions={CHECK_STAFF_CHARACTERISTICS}
              className="grid gap-3 w-min -mt-3"
              flipped
            />
          </div>
        </div>
      </div>
    </div>);
}

async function getData(): Promise<ProfessionalContactData[]> {
  return new Array(5).fill(null).map(() => ({
    name: `${faker.person.lastName()}, ${faker.person.firstName()}`,
    org: faker.company.name(),
    phone: faker.phone.number("+1-123-###-####"),
    email: faker.internet.email()
  }))
}

export default function Staff() {
  const [data, setData] = useState<ProfessionalContactData[]>([]);
  useEffect(() => {
    (async () => {
      const result = await getData()
      console.log(result)
      setData(result)
    })()
  }, [])

  return (
    <main>
      <Titlebar currPage="Professional Contacts" />
      <div className="m-5 space-y-5">
        <section id="staffHeader" className="flex gap-5 items-center justify-between">
          <SearchBar />
          <ADRCPhoneListButton className="flex-initial" />
        </section>
        <section id="staffTable">
          <DataTable columns={columns} data={data} setData={setData} />
        </section>
        <section id="staffInfo">
          <StaffInfo />
        </section>
      </div>
    </main>
  );
}
