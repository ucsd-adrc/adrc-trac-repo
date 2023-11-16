import { ProfessionalContactData, columns } from "./columns";
import { ENDPOINTS } from "@/app/constants";
import { getFullName } from "../subjects/page";
import Staff from "./Staff";

export type StaffData = {
    id: number;
    create_date: Date;
    create_by: string;
    is_active: boolean;
    inactive_date: Date;
    has_physician: boolean;
    is_from_ucsd: boolean;
    is_from_adrc: boolean;
    is_promatora: boolean;
    staff_type_id: number;
    staff_location_id: number;
    staff_url: string;
    first_name: string;
    middle_name: string;
    last_name: string;
    credentials: string;
    organization: string;
    department: string;
    medical_group: string;
    outreach_speciality: string;
    ucsd_mail_code: string;
    email_alternate: string;
    tel_primary: string;
    tel_primary_ext: string;
    fax_primary: string;
    fax_primary_note: string;
    address1_street1: string;
    address1_street2: string;
    address1_city: string;
    address1_state: string;
    address1_zip: string;
    outreach_visit_date: Date;
    visit_notes: string;
  };
  
type StaffJsonResponse = {
    data: StaffData[]
import { ENDPOINTS } from "@/app/constants";
import { getFullName } from "../subjects/page";
import Staff from "./Staff";

export type StaffData = {
    id: number;
    create_date: Date;
    create_by: string;
    is_active: boolean;
    inactive_date: Date;
    has_physician: boolean;
    is_from_ucsd: boolean;
    is_from_adrc: boolean;
    is_promatora: boolean;
    staff_type_id: number;
    staff_location_id: number;
    staff_url: string;
    first_name: string;
    middle_name: string;
    last_name: string;
    credentials: string;
    organization: string;
    department: string;
    medical_group: string;
    outreach_speciality: string;
    ucsd_mail_code: string;
    email_alternate: string;
    tel_primary: string;
    tel_primary_ext: string;
    fax_primary: string;
    fax_primary_note: string;
    address1_street1: string;
    address1_street2: string;
    address1_city: string;
    address1_state: string;
    address1_zip: string;
    outreach_visit_date: Date;
    visit_notes: string;
  };
  
type StaffJsonResponse = {
    data: StaffData[]
}
  
async function getData(): Promise<ProfessionalContactData[]> {
    // async fetch on protocols endpoint
    const res = await fetch(`${ENDPOINTS.staff}`).catch(err => console.log(err))
  
    // log unsuccessful requests
    if (!res?.ok) {
      console.log(`Failed to fetch ${ENDPOINTS.staff}: ${res?.status}`)
    }
  
    // retrieve entire JSON resonse
    const resp: Promise<StaffJsonResponse> = await res?.json()
  
    // retrieve data from response
    const staffList = (await resp)?.data
  
    // maps staff list to professional contact data
    const professionalContactData = staffList.map((staffData) => {
      const fullName = getFullName(staffData)
      const email = staffData.email_alternate;
      const phone = staffData.tel_primary
      const organization = staffData.organization
  
      const professionalContact: ProfessionalContactData = {
        name: fullName,
        org: organization,
        phone: phone,
        email: email,
      };
  
      return professionalContact
    })
  
    // return serversideprop (data)
    return professionalContactData
}

export default async function Wrapper() {
    const professionalContactList = await getData()
    return <Staff
      professionalContactList={professionalContactList}
    />
  }
