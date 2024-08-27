// "use client";
// import { useRouter, useSearchParams } from "next/navigation";
// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import Dropdown from "@/components/ui/dropdown"; // Adjust the import path as needed
// import FormField from "@/components/ui/formfield";// Adjust the import path as needed
// import { useChangeHandler, useComboData, useCustomComboData, usePostHandler, } from "@/lib/hooks";
// import { ComboStaffLocationData, ComboStateAbbrevData, DefaultComboStaffLocationData, DefaultComboStateAbbrevData, DefaultStaffInfoData, StaffInfoData } from "@/lib/types";
// import { CHECK_STAFF_CHARACTERISTICS_MAP, COMBOS, ENDPOINTS } from "@/app/constants";
// import { HeaderComponent } from "@/components/ui/Header";

// export default function FinalizeContact() {
//   const router = useRouter();

//   const [staffData, setStaffData, postHandler] = usePostHandler<StaffInfoData>(
//     DefaultStaffInfoData,
//     ENDPOINTS.staff,
//   );
  
//   //needed for dropdowns
//   const ComboTablenames = useMemo(() => [COMBOS.staff_type], []);
//   const COMBO_ENUM_MAP = useComboData(ComboTablenames, true);

//   const staffLocationEnumMapper = useCallback(({ suite, room }: ComboStaffLocationData) => `${suite} ${room}`, []);
//   const COMBO_STAFF_LOCATION_ENUM = useCustomComboData<ComboStaffLocationData>({
//     tableName: COMBOS.staff_location,
//     defaultComboData: DefaultComboStaffLocationData,
//     comboMapperCallback: staffLocationEnumMapper,
//   });

//   const stateAbbrevEnumMapper = useCallback(({ abbrev }: ComboStateAbbrevData) => `${abbrev}`, []);
//   const COMBO_STATE_ABBREV_ENUM = useCustomComboData<ComboStateAbbrevData>({
//     tableName: COMBOS.state_abbrev,
//     defaultComboData: DefaultComboStateAbbrevData,
//     comboMapperCallback: stateAbbrevEnumMapper,
//   });

//   const welcomeHeader = (
//     <div className="flex flex-col gap-5">
//       <div className="text-center text-3xl font-bold text-white">Welcome to Professional Contacts</div>
//       <div className="mx-80 flex flex-row items-center gap-8">
//         {/* <SearchBar key={data.id} staffList={staffList} setIndex={setIndex} placeholder={"Search"} /> */}
//         <div>
//           {/* <button className="btn btn-padding w-fit text-sm" onClick={addContactHandler}>
//             Add New Professional Contact
//           </button> */}
//         </div>
//       </div>
//     </div>
//   );
//   //header
  




//   const leftFields = (
//     <div className="space-y-3 lg:col-span-3">
//       <div className="flex flex-1 flex-col flex-wrap gap-5">
//         <div className="flex flex-1 flex-row gap-2">
//           <FormField
//             inputType="text"
//             labelName="first_name"
//             labelPrompt="First"
//             labelStyles="text-sm"
//             inputStyles="text-sm"
//             defaultValue={staffData.first_name}
//             onBlur={postHandler}
//             onKeyDown={postHandler}
//             className="grid flex-1 gap-1"
//           />
//           <FormField
//             inputType="text"
//             labelName="middle_name"
//             labelPrompt="Middle"
//             labelStyles="text-sm"
//             inputStyles="text-sm"
//             className="grid flex-1 gap-1"
//             defaultValue={staffData.middle_name}
//             onBlur={postHandler}
//             onKeyDown={postHandler}
//           />
//           <FormField
//             inputType="text"
//             labelName="last_name"
//             labelPrompt="Last"
//             labelStyles="text-sm"
//             inputStyles="text-sm"
//             className="grid flex-1 gap-1"
//             defaultValue={staffData.last_name}
//             onBlur={postHandler}
//             onKeyDown={postHandler}
//           />
//         </div>
//       </div>
//     </div>
//   );

//   //header
//   const rightFields = (
//     <div className="flex-1 space-y-3">
//       <div className="flex flex-1 flex-row gap-2">
//         <FormField
//           inputType="text"
//           labelName="credentials"
//           labelPrompt="Credential"
//           labelStyles="text-sm"
//           inputStyles="text-sm"
//           className="grid flex-1 gap-1"
//           defaultValue={staffData.credentials}
//           onBlur={postHandler}
//           onKeyDown={postHandler}
 
//         />
//         <FormField
//           readOnly
//           key={staffData.id}
//           inputType="number"
//           labelName="id"
//           labelPrompt="Prof ID"
//           labelStyles="text-sm"
//           inputStyles="text-sm"
//           className="grid flex-1 gap-1"
//           defaultValue={0}
//           disabled
//           onBlur={postHandler}
//           onKeyDown={postHandler}

//         />
//         <FormField
//           inputType="text"
//           labelName="status"
//           labelPrompt="Prof Status"
//           labelStyles="text-sm"
//           inputStyles="text-sm"
//           className="grid flex-1 gap-1"
//           onBlur={postHandler}
//           onKeyDown={postHandler}
//           defaultValue={staffData.status}
//         />
//         <FormField
//           inputType="date"
//           labelName="status_date"
//           labelPrompt="Prof Status Date"
//           labelStyles="text-sm "
//           inputStyles="text-sm"
//           className="grid flex-1 gap-1"
//           onBlur={postHandler}
//           onKeyDown={postHandler}
//           defaultValue={staffData.status_date}
//         />
//       </div>
//     </div>
//   );

//   return (
//     <div>
//     <div className="">
//     <HeaderComponent
//       leftFields={leftFields}
//       rightFields={rightFields}
//       welcomeHeader={welcomeHeader}
//       dataID={1000}
//       staffHeader
//     />
//     </div>
//     <div className="flex-co my-5 flex w-full p-5 ">
//       <div className="mt-[270px] flex w-full flex-row flex-wrap">
//         <div className="mb-2 flex w-full flex-1 flex-col rounded border border-black bg-white p-4 sm:mr-2 lg:w-1/2">
//           <div className="flex flex-col gap-6">
//             <div>
//               <div className="text-base font-bold"> Staff Affiliation/Characteristics</div>
//               <div className="flex flex-col gap-5 pt-3">
//                 <div className="flex flex-row flex-wrap gap-8">
//                   <Dropdown
//                     labelName="staff_type_combo"
//                     labelPrompt="Staff Type"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     datalist={COMBO_ENUM_MAP.combo_staff_type}
//                     // defaultValue={staffData.staff_type_combo}
//                     onChange={postHandler}
             

//                   />
//                   <FormField
//                     inputType="text"
//                     labelName="organization"
//                     labelPrompt="Organization"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     // defaultValue={staffData.organization}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}
//                   />
//                 </div>
//                 <div className="flex flex-row flex-wrap gap-8">
//                   <FormField
//                     inputType="text"
//                     labelName="department"
//                     labelPrompt="Department"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     // defaultValue={staffData.department}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}
//                   />
//                   <FormField
//                     inputType="text"
//                     labelName="medical_group"
//                     labelPrompt="Medical Group"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     // defaultValue={staffData.medical_group}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}
//                   />
//                 </div>
//                 <div className="flex flex-row flex-wrap gap-8">
//                   <FormField
//                     inputType="text"
//                     labelName="outreach_speciality"
//                     labelPrompt="Specialty"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     // defaultValue={staffData.outreach_speciality}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}
//                   />
//                   <Dropdown
//                     labelName="staff_location_id"
//                     labelPrompt="Suite/Rm"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     datalist={COMBO_STAFF_LOCATION_ENUM}
//                     byID
//                     // defaultValue={staffData.staff_location_id}
//                     onChange={postHandler}

//                   />
//                 </div>
//                 <div className="flex flex-row flex-wrap gap-8">
//                   <FormField
//                     inputType="text"
//                     labelName="ucsd_mail_code"
//                     labelPrompt="Mail Code"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     // defaultValue={staffData.ucsd_mail_code}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}

//                   />
//                   <FormField
//                     inputType="date"
//                     labelName="inactive_date"
//                     labelPrompt="Inactive"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     // defaultValue={staffData.inactive_date}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}
//                   />
//                 </div>
//                 <FormField
//                   inputType="checkbox"
//                   labelName="staffCharacteristics"
//                   labelPrompt="Select ALL that apply:"
//                   labelStyles="text-sm"
//                   inputStyles="text-sm justify-between gap-2"
//                   checkOptionsMap={CHECK_STAFF_CHARACTERISTICS_MAP({
//                     is_active: staffData.is_active,
//                     has_clinician: staffData.has_clinician,
//                     is_from_ucsd: staffData.is_from_ucsd,
//                     is_from_adrc: staffData.is_from_adrc,
//                     is_promotora: staffData.is_promatora,
//                   })}
//                   className="gap-7"
//                   flipped
//                   onBlur={postHandler}
//                   onKeyDown={postHandler}
//                 />
//               </div>
//             </div>
//             <div>
//               <div className="text-base font-bold">Outreach</div>
//               <div className="flex flex-row flex-wrap gap-7 pt-3">
//                 <FormField
//                   inputType="date"
//                   labelName="outreach_visit_date"
//                   labelPrompt="Date outreach visit made"
//                   labelStyles="w-[7rem] text-sm"
//                   inputStyles="text-sm border shadow-sm"
//                   className="flex flex-1"
//                   defaultValue={staffData.outreach_visit_date}
//                   onBlur={postHandler}
//                   onKeyDown={postHandler}
//                 />
//                 <FormField
//                   inputType="textarea"
//                   labelName="visit_notes"
//                   labelPrompt="Visit notes"
//                   labelStyles="w-[7rem] text-sm"
//                   inputStyles="text-sm border shadow-sm"
//                   className="flex flex-1"
//                   defaultValue={staffData.visit_notes}
//                   onBlur={postHandler}
//                   onKeyDown={postHandler}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="mb-2 flex w-full flex-1 flex-col rounded border border-black bg-white p-4 lg:w-1/2">
//           <div className="flex flex-col gap-6">
//             <div>
//               <div className="text-base font-bold">Contact Info</div>
//               <div className="flex flex-col gap-5 pt-3">
//                 <div className="flex flex-row pt-3">
//                   <div className="w-[7rem] text-sm">Address</div>
//                   <div className="flex flex-1 flex-col flex-wrap gap-2">
//                     <div className="flex flex-row gap-2">
//                       <FormField
//                         inputType="text"
//                         labelName="address1_street1"
//                         labelPrompt=""
//                         placeholder="Street 1"
//                         onBlur={postHandler}
//                         onKeyDown={postHandler}
       
//                         inputStyles="w-12 text-sm border shadow-sm"
//                         className="flex flex-1"
//                         defaultValue={staffData.address1_street1}
//                       />
//                       <FormField
//                         inputType="text"
//                         labelName="address1_street2"
//                         labelPrompt=""
//                         placeholder="Street 2"
//                         inputStyles="w-12 text-sm border shadow-sm"
//                         className="flex flex-1"
//                         defaultValue={staffData.address1_street2}
//                         onBlur={postHandler}
//                         onKeyDown={postHandler}
//                       />
//                     </div>
//                     <div className="flex flex-row gap-2">
//                       <FormField
//                         inputType="text"
//                         labelName="address1_city"
//                         defaultValue={staffData.address1_city}
//                         labelPrompt=""
//                         placeholder="City"
//                         onBlur={postHandler}
//                         onKeyDown={postHandler}
//                         inputStyles="w-12 text-sm border shadow-sm"
//                         className="flex flex-1"
//                       />
//                       <Dropdown
//                         labelName="address1_state"
//                         labelStyles="w-[6rem] text-sm"
//                         datalist={COMBO_STATE_ABBREV_ENUM}
//                         defaultValue={staffData.address1_state}
//                         onChange={postHandler}
//                         labelPrompt={""}
//                         inputStyles="w-14 text-clip overflow-hidden text-sm border shadow-sm"
//                         className="gap-0"
//                         placeholder="State"
//                       />
//                       <FormField
//                         inputType="text"
//                         labelName="address1_zip"
//                         defaultValue={staffData.address1_zip}
//                         labelPrompt=""
//                         placeholder="Zip"
//                         onBlur={postHandler}
//                         onKeyDown={postHandler}
//                         inputStyles="w-[4rem] text-sm border shadow-sm"
//                         labelStyles="w-fit text-sm"
//                         className="gap-0"
//                       />
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex flex-row flex-wrap">
//                   <div className="w-[7rem] text-sm">Email</div>
//                   <div className="flex flex-1 flex-row flex-wrap gap-2">
//                     <FormField
//                       inputType="email"
//                       labelName="email_primary"
//                       labelPrompt="Pri"
//                       labelStyles="text-sm w-[2rem]"
//                       inputStyles="text-sm border shadow-sm"
//                       className="flex w-10 flex-1"
//                       defaultValue={staffData.email_primary}
//                       onBlur={postHandler}
//                       onKeyDown={postHandler}
//                     />
//                     <FormField
//                       inputType="email"
//                       labelName="email_alternate"
//                       labelPrompt="Alt"
//                       labelStyles="text-sm w-[3rem]"
//                       inputStyles="w-10 text-sm border shadow-sm"
//                       className="flex flex-1"
//                       defaultValue={staffData.email_alternate}
//                       onBlur={postHandler}
//                       onKeyDown={postHandler}
//                     />
//                   </div>
//                 </div>
//                 <div className="flex flex-row">
//                   <div className="w-[7rem] text-sm">Phone</div>
//                   <div className="flex flex-1 flex-col flex-wrap gap-2">
//                     <div className="flex flex-1 flex-row gap-2">
//                       <div className="flex flex-1 flex-row gap-2">
//                         <FormField
//                           inputType="tel"
//                           labelName="tel_primary"
//                           labelPrompt="Tel"
//                           labelStyles="text-sm w-[2rem]"
//                           inputStyles="w-12 text-sm border shadow-sm"
//                           className="flex flex-1"
//                           defaultValue={staffData.tel_primary}
//                           onBlur={postHandler}
//                           onKeyDown={postHandler}
//                         />
//                         <FormField
//                           inputType="text"
//                           labelName="tel_primary_ext"
//                           labelPrompt=""
//                           placeholder="Ext."
//                           labelStyles="text-sm"
//                           inputStyles="w-[4rem] text-sm border shadow-sm"
//                           className="flex-2 flex"
//                           defaultValue={staffData.tel_primary_ext}
//                           onBlur={postHandler}
//                           onKeyDown={postHandler}
//                         />
//                       </div>
//                       <div className="flex flex-1">
//                         <FormField
//                           inputType="text"
//                           labelName="tel_primary_note"
//                           labelPrompt="Note"
//                           labelStyles="w-[3rem] text-sm"
//                           inputStyles="w-12 text-sm border shadow-sm"
//                           className="flex flex-1"
//                           defaultValue={staffData.tel_primary_note}
//                           onBlur={postHandler}
//                           onKeyDown={postHandler}
//                         />
//                       </div>
//                     </div>
//                     <div className="flex flex-1 flex-row flex-wrap gap-2">
//                       <FormField
//                         inputType="tel"
//                         labelName="fax_primary"
//                         labelPrompt="Fax"
//                         labelStyles="text-sm w-[2rem]"
//                         inputStyles="text-sm border shadow-sm"
//                         className="flex flex-1"
//                         defaultValue={staffData.fax_primary}
//                         onBlur={postHandler}
//                         onKeyDown={postHandler}
//                       />
//                       <FormField
//                         inputType="text"
//                         labelName="fax_primary_note"
//                         labelPrompt="Note"
//                         labelStyles="w-[3rem] text-sm"
//                         inputStyles="text-sm border shadow-sm"
//                         className="flex flex-1"
//                         defaultValue={staffData.fax_primary_note}
//                         onBlur={postHandler}
//                         onKeyDown={postHandler}
//                       />
//                     </div>
//                   </div>
//                 </div>
//                 <div className="flex flex-row flex-wrap">
//                   <div className="w-[7rem] text-sm">Med Rec</div>
//                   <div className="flex flex-1 flex-row flex-wrap gap-2">
//                     <FormField
//                       inputType="text"
//                       labelName="med_record_tel"
//                       labelPrompt="Tel"
//                       labelStyles="text-sm w-[2rem]"
//                       inputStyles="text-sm border shadow-sm"
//                       className="flex flex-1"
//                       defaultValue={staffData.med_record_tel}
//                       onBlur={postHandler}
//                       onKeyDown={postHandler}
//                     />
//                     <FormField
//                       inputType="text"
//                       labelName="med_record_fax"
//                       labelPrompt="Fax"
//                       labelStyles="text-sm w-[3rem]"
//                       inputStyles="text-sm border shadow-sm"
//                       className="flex flex-1"
//                       defaultValue={staffData.med_record_fax}
//                       onBlur={postHandler}
//                       onKeyDown={postHandler}
//                     />
//                   </div>
//                 </div>
//                 <div className="flex flex-1">
//                   <FormField
//                     inputType="url"
//                     labelName="staff_url"
//                     labelPrompt="Website"
//                     labelStyles="w-[7rem] text-sm"
//                     inputStyles="text-sm border shadow-sm"
//                     className="flex flex-1"
//                     defaultValue={staffData.staff_url}
//                     onBlur={postHandler}
//                     onKeyDown={postHandler}
//                   />
//                 </div>
//               </div>
//               <button
//       // onClick={saveStaffData}
//       className="btn btn-primary mt-4"
//     > hello
//       </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
  
// };






"use client";
import { useRouter } from "next/navigation";
import React, { useCallback, useMemo, useState } from "react";
import Dropdown from "@/components/ui/dropdown"; 
import FormField from "@/components/ui/formfield"; 
import { useChangeHandler, useComboData, useCustomComboData, usePostHandler } from "@/lib/hooks";
import { ComboStaffLocationData, ComboStateAbbrevData, DefaultComboStaffLocationData, DefaultComboStateAbbrevData, DefaultStaffInfoData, StaffInfoData } from "@/lib/types";
import { CHECK_STAFF_CHARACTERISTICS_MAP, COMBOS, ENDPOINTS } from "@/app/constants";
import { HeaderComponent } from "@/components/ui/Header";

export default function FinalizeContact() {
  const router = useRouter();

  const [staffData, setStaffData, postHandler] = usePostHandler<StaffInfoData>(
    DefaultStaffInfoData,
    ENDPOINTS.staff
  );

  //used for dropdowns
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

  const welcomeHeader = (
    <div className="flex flex-col gap-5">
      <div className="text-center text-3xl font-bold text-white">Welcome to Professional Contacts</div>
      <div className="mx-80 flex flex-row items-center gap-8">
      </div>
    </div>
  );

 
    // New handleChange function

  function isCheckboxInput(element: HTMLInputElement): element is HTMLInputElement & { type: 'checkbox' | 'radio' } {
    return element.type === 'checkbox' || element.type === 'radio';
  }
  
  const handleChange: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement> = (e) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    let newValue: string | boolean = '';
  
    if (target instanceof HTMLInputElement) {
      if (isCheckboxInput(target)) {
        newValue = target.checked;
      } else {
        newValue = target.value;
      }
    } else if (target instanceof HTMLSelectElement) {
      newValue = target.value;
    }
    console.log(`Handling change for: ${target.name}, New value: ${newValue}`); 
  
    //  Use this when not logging

    // setStaffData((prevData) => ({
    //   ...prevData,
    //   [target.name]: newValue,
    // }));

    setStaffData((prevData) => {
      const updatedData = {
        ...prevData,
        [target.name]: newValue,
      };
      console.log('Updated staffData:', updatedData); // Log the updated state
      return updatedData;
    }); 
  };

  const handleSubmit = () => {
    postHandler(); // call postHandler function from hook.tsx
  };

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
          defaultValue={staffData.id || 0}
          disabled
          className="grid flex-1 gap-1"
        />
        <FormField
          inputType="text"
          labelName="status"
          labelPrompt="Prof Status"
          labelStyles="text-sm"
          inputStyles="text-sm"
          defaultValue={staffData.status}
          onChange={handleChange}
          className="grid flex-1 gap-1"
        />
        <FormField
          inputType="date"
          labelName="status_date"
          labelPrompt="Prof Status Date"
          labelStyles="text-sm"
          inputStyles="text-sm"
          defaultValue={staffData.status_date}
          onChange={handleChange}
          className="grid flex-1 gap-1"
        />
      </div>
    </div>
  );

  return (
     
          <div>
          <div className="">
          <HeaderComponent
            leftFields={leftFields}
            rightFields={rightFields}
            welcomeHeader={welcomeHeader}
            dataID={1} // ??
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
                        <Dropdown
                          labelName="staff_location_id"
                          labelPrompt="Suite/Rm"
                          labelStyles="w-[7rem] text-sm"
                          inputStyles="text-sm border shadow-sm"
                          className="flex flex-1"
                          datalist={COMBO_STAFF_LOCATION_ENUM}
                          byID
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
                    <button
                type="button" 
                onClick={handleSubmit}
                className="rounded bg-blue-500 px-4 py-2 text-white"
              >
                Submit
              </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        );

      }







