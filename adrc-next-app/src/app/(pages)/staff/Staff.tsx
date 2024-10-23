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
import { HeaderComponent } from "@/components/ui/Header";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthContext } from "@/app/contexts";
import { useData } from "@/contexts/DataContext";

function SearchBar({
  setIndex,
  placeholder,
}: {
  setIndex: Dispatch<SetStateAction<number>>;
  placeholder?: string;
}) {

  const { staffList } = useData();
  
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

  const handleSearch = generateSearchHandler({
    searchList: staffList,
    searchNameResolver: getStaffSearchName,
    setIndex: setIndex,
  });

  return (
    <search className="flex-1">
      <FormField
        labelName="staffQuery"
        labelPrompt=""
        inputType="text"
        inputStyles="flex text-sm"
        placeholder="Search by First Name or Last Name"
        className="flex flex-1"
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
                    onChange={changeHandler}
                  />
                  <FormField
                    inputType="text"
                    labelName="organization"
                    labelPrompt="Organization"
                    labelStyles="w-[7rem] text-sm"
                    inputStyles="text-sm border shadow-sm"
                    className="flex flex-1"
                    defaultValue={staffData.organization}
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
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
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                  />
                  <FormField
                    inputType="text"
                    labelName="medical_group"
                    labelPrompt="Medical Group"
                    labelStyles="w-[7rem] text-sm"
                    inputStyles="text-sm border shadow-sm"
                    className="flex flex-1"
                    defaultValue={staffData.medical_group}
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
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
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                  />
                  <Dropdown
                    labelName="staff_location_id"
                    labelPrompt="Suite/Rm"
                    labelStyles="w-[7rem] text-sm"
                    inputStyles="text-sm border shadow-sm"
                    className="flex flex-1"
                    datalist={COMBO_STAFF_LOCATION_ENUM}
                    byID
                    defaultValue={staffData.staff_location_id}
                    onChange={changeHandler}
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
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                  />
                  <FormField
                    inputType="date"
                    labelName="inactive_date"
                    labelPrompt="Inactive"
                    labelStyles="w-[7rem] text-sm"
                    inputStyles="text-sm border shadow-sm"
                    className="flex flex-1"
                    defaultValue={staffData.inactive_date}
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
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
                  onChange={changeHandler}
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
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
                />
                <FormField
                  inputType="textarea"
                  labelName="visit_notes"
                  labelPrompt="Visit notes"
                  labelStyles="w-[7rem] text-sm"
                  inputStyles="text-sm border shadow-sm"
                  className="flex flex-1"
                  defaultValue={staffData.visit_notes}
                  onBlur={changeHandler}
                  onKeyDown={changeHandler}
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
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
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
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                      />
                    </div>
                    <div className="flex flex-row gap-2">
                      <FormField
                        inputType="text"
                        labelName="address1_city"
                        defaultValue={staffData.address1_city}
                        labelPrompt=""
                        placeholder="City"
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                        inputStyles="w-12 text-sm border shadow-sm"
                        className="flex flex-1"
                      />
                      <Dropdown
                        labelName="address1_state"
                        labelStyles="w-[6rem] text-sm"
                        datalist={COMBO_STATE_ABBREV_ENUM}
                        defaultValue={staffData.address1_state}
                        onChange={changeHandler}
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
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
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
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
                    />
                    <FormField
                      inputType="email"
                      labelName="email_alternate"
                      labelPrompt="Alt"
                      labelStyles="text-sm w-[3rem]"
                      inputStyles="w-10 text-sm border shadow-sm"
                      className="flex flex-1"
                      defaultValue={staffData.email_alternate}
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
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
                          onBlur={changeHandler}
                          onKeyDown={changeHandler}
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
                          onBlur={changeHandler}
                          onKeyDown={changeHandler}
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
                          onBlur={changeHandler}
                          onKeyDown={changeHandler}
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
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
                      />
                      <FormField
                        inputType="text"
                        labelName="fax_primary_note"
                        labelPrompt="Note"
                        labelStyles="w-[3rem] text-sm"
                        inputStyles="text-sm border shadow-sm"
                        className="flex flex-1"
                        defaultValue={staffData.fax_primary_note}
                        onBlur={changeHandler}
                        onKeyDown={changeHandler}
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
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
                    />
                    <FormField
                      inputType="text"
                      labelName="med_record_fax"
                      labelPrompt="Fax"
                      labelStyles="text-sm w-[3rem]"
                      inputStyles="text-sm border shadow-sm"
                      className="flex flex-1"
                      defaultValue={staffData.med_record_fax}
                      onBlur={changeHandler}
                      onKeyDown={changeHandler}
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
                    onBlur={changeHandler}
                    onKeyDown={changeHandler}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Staff({ initialIndex }: { initialIndex: number; }) {
  const { staffList, setStaffList } = useData(); 
  const [currIndex, setIndex] = useIndexState(initialIndex, staffList);
  const [data, setData] = useState<StaffData>(staffList[currIndex]);
  const { setIsReadonlyTab } = useAuthContext();

  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  useEffect(() => setIsReadonlyTab(false), [setIsReadonlyTab]);

  // useEffect(() => {
  //   setData(staffList[currIndex]);
  // }, [currIndex, staffList]);
  // useEffect(() => {
  //   if (staffList && staffList.length > 0 && currIndex < staffList.length) {
  //     setData(staffList[currIndex]);
  //   }
  // }, [currIndex, staffList]);

    useEffect(() => {
      if (id && staffList && staffList.length > 0) {
        const index = staffList.findIndex((staff) => staff.id === Number(id));
        if (index !== -1) {
          setIndex(index);
        } else {
          console.error("Staff member not found");
        }
      }
    }, [id, staffList]);


    useEffect(() => {
    if (currIndex !== -1 && staffList && staffList[currIndex]) {
      setData(staffList[currIndex]);
    } else {
    
    }
  }, [currIndex, staffList]);
  
  const [staffData, setStaffData, changeHandler] = useChangeHandler<StaffInfoData>(
    DefaultStaffInfoData,
    ENDPOINTS.staff,
  );

  // useEffect(() => {
  //   (async () => {
  //     const staffInfo = await getDataByID<StaffInfoData>(data.id, ENDPOINTS.staff, {
  //       ...DefaultStaffInfoData,
  //       id: data.id,
  //     });
  //     setStaffData(staffInfo[0]);
  //   })();
  // }, [data.id, setStaffData]);

   useEffect(() => {
     if (data && data.id) {
       (async () => {
         const staffInfo = await getDataByID<StaffInfoData>(data.id, ENDPOINTS.staff, {
           ...DefaultStaffInfoData,
           id: data.id,
         });
         setStaffData(staffInfo[0]);
       })();
     }
   }, [data, data?.id, setStaffData]);

  const router = useRouter();

  const addContactHandler = () => {
    router.push("/staff?page=add-contact");
  };

  const welcomeHeader = (
    <div className="flex flex-col gap-5">
      <div className="text-center text-3xl font-bold text-white">Welcome to Professional Contacts</div>
      <div className="mx-80 flex flex-row items-center gap-8">

        {staffList && staffList.length > 0 && currIndex < staffList.length ? (
        <SearchBar
          key={staffList[currIndex].id} 
          setIndex={setIndex}
          placeholder="Search"
        />
      ) : (
        <div>Loading...</div>  
      )}
        <div>
          <button className="btn btn-padding w-fit text-sm" onClick={addContactHandler}>
            Add New Professional Contact
          </button>
        </div>
      </div>
    </div>
  );

  const leftFields = (
    <div className="space-y-3 lg:col-span-3">
      <div className="flex flex-1 flex-col flex-wrap gap-5">
        <div className="flex flex-1 flex-row gap-2">
          <FormField
            readOnly
            inputType="text"
            labelName="first_name"
            labelPrompt="First"
            labelStyles="text-sm"
            inputStyles="text-sm"
            defaultValue={staffData.first_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
            className="grid flex-1 gap-1"
          />
          <FormField
            readOnly
            inputType="text"
            labelName="middle_name"
            labelPrompt="Middle"
            labelStyles="text-sm"
            inputStyles="text-sm"
            className="grid flex-1 gap-1"
            defaultValue={staffData.middle_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
          <FormField
            readOnly
            inputType="text"
            labelName="last_name"
            labelPrompt="Last"
            labelStyles="text-sm"
            inputStyles="text-sm"
            className="grid flex-1 gap-1"
            defaultValue={staffData.last_name}
            onBlur={changeHandler}
            onKeyDown={changeHandler}
          />
        </div>
      </div>
    </div>
  );

  const rightFields = (
    <div className="flex-1 space-y-3">
      <div className="flex flex-1 flex-row gap-2">
        <FormField
          readOnly
          inputType="text"
          labelName="credentials"
          labelPrompt="Credential"
          labelStyles="text-sm"
          inputStyles="text-sm"
          className="grid flex-1 gap-1"
          defaultValue={staffData.credentials}
          onBlur={changeHandler}
          onKeyDown={changeHandler}
        />
        <FormField
          readOnly
          key={staffData.id}
          inputType="number"
          labelName="id"
          labelPrompt="Prof ID"
          labelStyles="text-sm"
          inputStyles="text-sm"
          className="grid flex-1 gap-1"
          defaultValue={staffData.id}
          disabled
          onChange={changeHandler}
        />
      </div>
    </div>
  );

  return (
    // <main>
    //   <div className="">
    //     <HeaderComponent
    //       leftFields={leftFields}
    //       rightFields={rightFields}
    //       welcomeHeader={welcomeHeader}
    //       dataID={staffList[currIndex].id}
    //       staffHeader
    //     />
    //     <section className={data.id ? "" : "p-5"} id="staffInfo">
    //       {data.id ? <StaffInfo key={staffList[currIndex].id} staffId={staffList[currIndex].id} /> : <DefaultTab />}
    //     </section>
    //   </div>
    // </main>
    <main>
      <div className="">
        {staffList && staffList.length > 0 && staffList[currIndex] ? (
          <>
            <HeaderComponent
              leftFields={leftFields}
              rightFields={rightFields}
              welcomeHeader={welcomeHeader}
              dataID={staffList[currIndex]?.id}
              staffHeader
            />
            <section className={staffList[currIndex]?.id ? "" : "p-5"} id="staffInfo">
              {staffList[currIndex]?.id ? (
                <StaffInfo key={staffList[currIndex]?.id} staffId={staffList[currIndex]?.id} />
              ) : (
                <DefaultTab />
              )}
            </section>
          </>
        ) : (
          <div>Loading staff data...</div>
        )}
      </div>
    </main>
  );
}
