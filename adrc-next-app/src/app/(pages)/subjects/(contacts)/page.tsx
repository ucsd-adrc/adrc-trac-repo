import { ENDPOINTS, MAIN_PAGES, DefaultContactsData, ContactsData } from "@/app/constants";
import { Subjects } from "../subjects";
import { getSubjectData } from "../page"
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";

type ContactsResponse = {
    data: ContactsData[]
};

export async function getContactsData(index: number) {
    // async fetch on subjects endpoint
    const res = await fetch(`${ENDPOINTS.contacts}/${index}`, {cache: 'no-store'}).catch(err => console.log(err))

    // log unsuccessful requests
    if (!res?.ok) {
        console.log(`Failed to fetch ${ENDPOINTS.contacts}/${index}: ${res?.status}`)
        return [DefaultContactsData]
    }
  
    // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
    const resp: Promise<ContactsResponse> = await res?.json()
  
    // retrieve data from response
    let contactsList = (await resp)?.data

    contactsList = (contactsList && contactsList.length && Object.keys(contactsList[0]).length) ? contactsList : [DefaultContactsData]

    // return serversideprop (data)
    return contactsList
};

export default async function Wrapper({
    searchParams
  } : {
    searchParams: { [key: string]: string | string[] | undefined}
  }) {
    const subjectList = await getSubjectData();
    const id = parseInt(resolveParam('id', searchParams) ?? '1');
    let index = subjectList.findIndex(subject => subject.id === id);
    if (index == -1 && id != 1) {
      redirect(`${MAIN_PAGES.Subjects}?id=1`)
    }
    
    const contactsList = await getContactsData(0);

    return <Subjects
      initialIndex={index}
      subjectlist={subjectList}

      contactsList={contactsList}
    />

  }