export type datestr = string | null;

export const DefaultSubject = {
  id: 1,
  regtry_id: 0,
  first_name: "",
  middle_name: "",
  last_name: "",
  initials: "",
};
export type SubjectData = typeof DefaultSubject

export const DefaultMedRecordData = {
    id: 1,
    first_name: "",
    middle_name: "",
    last_name: "",
    organization: "",
    department: "",
    tel_primary: "",
    fax_primary: "",
    request_sent: false,
    request_date: "",
    response_date: "",
    request_note: "",
}
export type MedRecordData = typeof DefaultMedRecordData

export const DefaultRecruitmentInfoData = {
    id: 0,
    subject_id: 1,
    exclude_all_protocols: false,
    exclude_all_date: "",
    exclude_all_reason: "",
    referral_source_id: 0,
    referral_is_nonprof: false,
    facilitating_program_id: 0,
    initial_contact_date: "",
    referral_comments: "",
    comments: "",
    med_record_packet_mailed_date_1: "",
    med_record_packet_mailed_date_2: "",
    med_record_signed_auth_receive_date: "",
    med_record_permission_receive_date: "",
    med_record_enrollment_status_send_date: "",
}
export type RecruitmentInfoData = typeof DefaultRecruitmentInfoData

export type SubjReferredData = {
  id: number,
  create_date: string,
  create_by: string,
  subject_id: number,
  protocol_id: number,
  protocol_title: string,
  protocol_key: string,
  subject_referred_status_id: number,
  subject_referred_status_date: string,
  subject_referred_status_reason: string,
  subject_referred_status_comment: string,
  first_name: string,
  last_name: string,
  regtry_id: number,
  initial_contact_date: string,
  recruitment_referral_source_id: number,
  recruitment_referring_physician_name: string,
  demographic_hispanic: string,
  demographic_primary_language: string,
  last_dx: string,
  contact_dx: string,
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
