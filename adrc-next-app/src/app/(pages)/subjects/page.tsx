import { ENDPOINTS, MAIN_PAGES } from "@/app/constants";
import { Subjects } from "./subjects";
import { redirect } from "next/navigation";
import { resolveParam } from "@/lib/utils";
import { JsonResponse } from "./types";

async function getSubjectData() {
  // async fetch on subjects endpoint
  const res = await fetch(`${ENDPOINTS.subjects}`, { cache: "no-store" }).catch(
    (err) => console.log(err),
  );

  // log unsuccessful requests
  if (!res?.ok) {
    console.log(`Failed to fetch ${ENDPOINTS.subjects}: ${res?.status}`);
  }

  // retrieve entire JSON resonse (might elaborate on what to do w/ total+offset info later)
  const resp: Promise<JsonResponse> = await res?.json();

  // retrieve data from response
  const subjectList = (await resp)?.data;

  // return serversideprop (data)
  return subjectList;
}

// server-side component wrapper for the Subject page
// - uses server caching and prerending for faster page loadup
export default async function Wrapper({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const subjectList = await getSubjectData();
  const id = parseInt(resolveParam("id", searchParams) ?? "1");
  let index = subjectList.findIndex((subject) => subject.id === id);
  if (index == -1 && id != 1) {
    redirect(`${MAIN_PAGES.Subjects}?id=1`);
  }

  return (
    <Subjects
      initialIndex={index}
      subjectlist={
        subjectList && subjectList.length && Object.keys(subjectList[0]).length
          ? subjectList
          : [
              {
                id: 0,
                first_name: "",
                middle_name: "",
                last_name: "",
                initials: "",
                regtry_id: 0,
                recruitment_exclude_all_protocols: false,
                recruitment_exclude_all_date: "",
                recruitment_exclude_all_reason: "",
                recruitment_referral_source_id: 0,
                recruitment_referral_is_nonprof: false,
                recruitment_facilitating_program_id: 0,
                recruitment_initial_contact_date: "",
                recruitment_referral_comments: "",
                recruitment_comments: "",
                recruitment_packet_mailed_date_1: "",
                recruitment_packet_mailed_date_2: "",
                recruitment_signed_auth_received: "",
                recruitment_perm_provide_enrollment_status_receive_date: "",
                recruitment_enrollment_status_send_date: "",
              },
            ]
      }
    />
  );
}
