"use client";
import FormField from "@/components/ui/formfield";
import Dropdown from "@/components/ui/dropdown";
import {
  ChangeEventHandler,
  Dispatch,
  HTMLAttributes,
  KeyboardEventHandler,
  SetStateAction,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { CHECK_STAFF_CHARACTERISTICS_MAP, COMBOS, ENDPOINTS } from "@/app/constants";
import {
  ComboStaffLocationData,
  ComboStateAbbrevData,
  DefaultComboStaffLocationData,
  DefaultComboStateAbbrevData,
  DefaultStaffInfoData,
  StaffData,
  StaffInfoData,
} from "@/lib/types";
import { generateSearchHandler, getDataByID, getStaffSearchName } from "@/lib/functions";
import { useChangeHandler, useIndexState, useComboData, useCustomComboData } from "@/lib/hooks";
import { DefaultTab } from "@/components/ui/DefaultTab";
import { NumericFormat } from "react-number-format";
import { PatternFormat } from "react-number-format";

function SearchBar({ staffList, setIndex }: { staffList: StaffData[]; setIndex: Dispatch<SetStateAction<number>> }) {
  const staffDataList = useMemo(
    () => (
      <datalist id="subjectSearchList" className="absolute w-full">
        {staffList.map((staff) => (
          <option key={staff.id} value={getStaffSearchName(staff)} />
        ))}
      </datalist>
    ),
    [staffList],
  );

  // handle search for staff name
  const handleSearch = generateSearchHandler({
    searchList: staffList,
    searchNameResolver: getStaffSearchName,
    setIndex: setIndex,
  });

  return (
    <search className="flex-1">
      <FormField
        labelName="staffQuery"
        labelPrompt="Search"
        labelStyles="font-bold"
        inputType="text"
        datalistID={staffDataList.props.id}
        onChange={handleSearch as ChangeEventHandler}
        onKeyDown={handleSearch as KeyboardEventHandler}
      />
      {staffDataList}
    </search>
  );
}

const ADRCPhoneListButton = forwardRef<HTMLButtonElement, HTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => (
    <div className="ml-3 space-y-3">
      <button ref={ref} type="button" className={cn("btn btn-padding self-end", className)} {...props}>
        ADRC Phone List
      </button>
      <button title="Add New" type="button" className="btn btn-padding w-full">
        Add Contact
      </button>
    </div>
  ),
);
ADRCPhoneListButton.displayName = "Button";

const StaffInfo = ({ staffId }: { staffId: number }) => {
  const sectionStyles = "border border-blue-700 p-5";
  const staffAffilStyles = "w-28";
  const contactInfoStyles = "w-36";
  const primInfoStyles = "w-16 whitespace-nowrap";

  const [staffData, setStaffData, changeHandler] = useChangeHandler<StaffInfoData>(
    DefaultStaffInfoData,
    ENDPOINTS.staff,
  );

  useEffect(() => {
    (async () => {
      const staffInfo = await getDataByID<StaffInfoData>(staffId, ENDPOINTS.staff, {
        ...DefaultStaffInfoData,
        id: staffId,
      });
      setStaffData(staffInfo[0]);
    })();
  }, [staffId, setStaffData]);

  console.log(staffData);

  const ComboTablenames = useMemo(() => [COMBOS.staff_type], []);
  const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);

  const staffLocationEnumMapper = useCallback(({ suite, room }: ComboStaffLocationData) => `${suite} ${room}`, []);
  const COMBO_STAFF_LOCATION_ENUM = useCustomComboData<ComboStaffLocationData>({
    tableName: COMBOS.staff_location,
    defaultComboData: DefaultComboStaffLocationData,
    comboMapperCallback: staffLocationEnumMapper,
  });

  const stateAbbrevEnumMapper = useCallback(({ abbrev }: ComboStateAbbrevData) => `${abbrev}`, []);
  const COMBO_STATE_ABBREV_ENUM = useCustomComboData<ComboStateAbbrevData>({
    tableName: COMBOS.state_abbrev,
    defaultComboData: DefaultComboStateAbbrevData,
    comboMapperCallback: stateAbbrevEnumMapper,
  });

  return (
    <div className="space-y-5">
      <div className="gap-3 space-y-5 lg:flex lg:space-y-0">
        <div className="flex grow gap-3">
          <div className="w-10 self-end">Name</div>
          <FormField
            inputType="text"
            labelName="first_name"
            labelPrompt="First"
            className="grid flex-1"
            defaultValue={staffData.first_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="middle_name"
            labelPrompt="Middle"
            className="grid flex-1"
            defaultValue={staffData.middle_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="last_name"
            labelPrompt="Last"
            className="grid flex-1"
            defaultValue={staffData.last_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            inputType="text"
            labelName="credentials"
            labelPrompt="Credential"
            className="grid"
            defaultValue={staffData.credentials}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
        <div className="flex flex-1 justify-end gap-3">
          <FormField
            key={staffData.id}
            inputType="number"
            labelName="id"
            labelPrompt="Staff Rec ID"
            labelStyles="whitespace-nowrap"
            className="flex w-min justify-between gap-3 lg:grid lg:gap-0"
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
            onKeyDown={changeHandler}
          />
        </div>
      </div>
      <div className="space-y-5">
        <div className="space-y-2">
          <h2> Staff Affiliation/Characteristics </h2>
          <div className={sectionStyles + " flex gap-3"}>
            <div className="grid flex-1 gap-3">
              <Dropdown
                labelName="staff_type_combo"
                labelPrompt="Staff Type"
                labelStyles={staffAffilStyles}
                datalist={COMBO_ENUM_MAP.combo_staff_type}
                defaultValue={staffData.staff_type_combo}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="organization"
                labelPrompt="Organization"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.organization}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="department"
                labelPrompt="Department"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.department}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="medical_group"
                labelPrompt="Medical Group"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.medical_group}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="outreach_speciality"
                labelPrompt="Specialty"
                labelStyles={staffAffilStyles}
                defaultValue={staffData.outreach_speciality}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <div className="flex gap-5">
                <Dropdown
                  labelName="staff_location_id"
                  labelPrompt="Suite/Rm"
                  labelStyles={staffAffilStyles}
                  //datalist={Object.values(ENUM_COMBO_LOCATION).map(locationInfo => `${locationInfo.suite} ${locationInfo.room_no}`)}
                  datalist={COMBO_STAFF_LOCATION_ENUM}
                  byID
                  defaultValue={staffData.staff_location_id}
                  onChange={changeHandler}
                />
                <FormField
                  inputType="text"
                  labelName="ucsd_mail_code"
                  labelPrompt="Mail Code"
                  labelStyles={staffAffilStyles}
                  defaultValue={staffData.ucsd_mail_code}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
            <div className="grid flex-1 gap-3">
              <FormField
                inputType="date"
                labelName="inactive_date"
                labelPrompt="Inactive"
                defaultValue={staffData.inactive_date}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="checkbox"
                labelName="staffCharacteristics"
                labelPrompt="Select ALL that apply"
                inputStyles="justify-between"
                checkOptionsMap={CHECK_STAFF_CHARACTERISTICS_MAP({
                  is_active: staffData.is_active,
                  has_physician: staffData.has_physician,
                  is_from_ucsd: staffData.is_from_ucsd,
                  is_from_adrc: staffData.is_from_adrc,
                  is_promotora: staffData.is_promatora,
                })}
                className="-mt-3 grid w-auto gap-3"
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
              {/* Original & NumberFormat text fields. NOT WORKING */}
              <FormField
                inputType="tel"
                labelName="tel_primary"
                labelPrompt="Primary Tel"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex justify-between gap-3 self-end"
                defaultValue={staffData.tel_primary}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <PatternFormat
                value={staffData.tel_primary}
                format="(###) ###-####"
                displayType="text"
                allowEmptyFormatting
                mask="_"
                renderText={(value) => (
                  <FormField
                    inputType="tel"
                    labelName="tel_primary"
                    labelPrompt="Primary Tel"
                    labelStyles={contactInfoStyles}
                    className="col-span-4 flex justify-between gap-3 self-end"
                    defaultValue={value}
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                  />
                )}
              />
              <FormField
                inputType="text"
                labelName="tel_primary_ext"
                labelPrompt="Ext"
                className="col-span-1 grid gap-1"
                defaultValue={staffData.tel_primary_ext}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="tel_primary_note"
                labelPrompt="Note"
                className="col-span-2 grid gap-1"
                defaultValue={staffData.tel_primary_note}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="tel"
                labelName="fax_primary"
                labelPrompt="Primary Fax"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex justify-between gap-3"
                defaultValue={staffData.fax_primary}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <br />
              <FormField
                inputType="text"
                labelName="fax_primary_note"
                labelPrompt=""
                className="col-span-2 flex"
                defaultValue={staffData.fax_primary_note}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="med_record_tel"
                labelPrompt="Med Records Tel"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex justify-between gap-3"
                defaultValue={staffData.med_record_tel}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="med_record_fax"
                labelPrompt="Med Records Fax"
                labelStyles={contactInfoStyles}
                className="col-span-4 flex justify-between gap-3"
                defaultValue={staffData.med_record_fax}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="email"
                labelName="email_primary"
                labelPrompt="Primary Email"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex justify-between gap-3"
                defaultValue={staffData.email_primary}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="email"
                labelName="email_alternate"
                labelPrompt="Alternate Email"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex justify-between gap-3"
                defaultValue={staffData.email_alternate}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <FormField
                inputType="url"
                labelName="staff_url"
                labelPrompt="Website"
                labelStyles={contactInfoStyles}
                className="col-span-7 flex justify-between gap-3"
                defaultValue={staffData.staff_url}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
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
                  labelName="address1_street1"
                  labelPrompt="Street 1"
                  labelStyles={primInfoStyles}
                  defaultValue={staffData.address1_street1}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="text"
                  labelName="address1_street2"
                  labelPrompt="Street 2"
                  labelStyles={primInfoStyles}
                  defaultValue={staffData.address1_street2}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <FormField
                inputType="text"
                labelName="address1_city"
                labelPrompt="City"
                labelStyles={primInfoStyles}
                className="flex flex-1 justify-between gap-3"
                defaultValue={staffData.address1_city}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
              <Dropdown
                labelName="address1_state"
                labelPrompt="State"
                inputStyles="w-16"
                datalist={COMBO_STATE_ABBREV_ENUM}
                defaultValue={staffData.address1_state}
                onChange={changeHandler}
              />
              <FormField
                inputType="text"
                labelName="address1_zip"
                labelPrompt="Zip"
                inputStyles="w-24"
                defaultValue={staffData.address1_zip}
                onBlur={changeHandler}
                onKeyDown={changeHandler}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h2>Outreach</h2>
          <div className={sectionStyles + " space-y-3"}>
            <FormField
              inputType="date"
              labelName="outreach_visit_date"
              labelPrompt="Date outreach visit made"
              defaultValue={staffData.outreach_visit_date}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
            <FormField
              inputType="textarea"
              labelName="visit_notes"
              labelPrompt="Visit notes"
              className="grid gap-1"
              defaultValue={staffData.visit_notes}
              onBlur={changeHandler}
              onKeyDown={changeHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Staff({ initialIndex, stafflist }: { initialIndex: number; stafflist: StaffData[] }) {
  const [staffList, setStaffList] = useState<StaffData[]>(stafflist);
  const [currIndex, setIndex] = useIndexState(initialIndex, staffList);
  const [data, setStaffData] = useState<StaffData>(staffList[currIndex]);

  useEffect(() => {
    console.log(staffList[currIndex]);
    setStaffData(staffList[currIndex]);
  }, [currIndex, staffList]);

  return (
    <main>
      <div className="mx-5 space-y-5 py-5">
        <section id="staffHeader" className="flex items-center justify-between gap-5">
          <SearchBar key={data.id} staffList={staffList} setIndex={setIndex} />
          <ADRCPhoneListButton className="flex-initial" />
        </section>
        <section id="staffInfo">{data.id ? <StaffInfo key={data.id} staffId={data.id} /> : <DefaultTab />}</section>
      </div>
    </main>
  );
}
