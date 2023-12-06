
export type SubjectData = {
  first_name: string;
  middle_name: string;
  last_name: string;
  initials: string;
  id: number;
  regtry_id: number;
  recruitment_exclude_all_protocols: boolean;
  recruitment_exclude_all_date: string;
  recruitment_exclude_all_reason: string;
  recruitment_referral_source_id: number;
  recruitment_referral_is_nonprof: boolean;
  recruitment_facilitating_program_id: number;
  recruitment_initial_contact_date: string;
  recruitment_referral_comments: string;
  recruitment_comments: string;
  recruitment_packet_mailed_date_1: string;
  recruitment_packet_mailed_date_2: string;
  recruitment_signed_auth_received: string;
  recruitment_perm_provide_enrollment_status_receive_date: string;
  recruitment_enrollment_status_send_date: string;
};
export type JsonResponse = {
  data: SubjectData[]
  total: number
  offset: number
}

export type NamedData = {
    first_name: string;
    middle_name: string;
    last_name: string;
};
export function getFullName(data: NamedData) {
  return ([
    data.first_name,
    data.middle_name,
    data.last_name
  ] as string[])
    .filter(a => a)
    .join(' ')
}
