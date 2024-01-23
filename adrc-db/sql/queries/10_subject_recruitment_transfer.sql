UPDATE adrc.tbl_recruitment AS src
SET
    exclude_all_protocols                   = "ExcludeAll",
    exclude_all_date                        = recruitment_excluded_all_protocols_date,
    exclude_all_reason                      = recruitment_excluded_all_protocols_reason,
    referral_source_id                      = B.id,
    referral_is_nonprof                     = CASE
                                                WHEN recruitment_referral_nonprof = 'Yes' THEN TRUE
                                                WHEN recruitment_referral_nonprof = 'No'  THEN FALSE
                                              END,
    facilitating_program_id                 = C.id,
    initial_contact_date                    = date_initial_contact,
    referral_comments                       = recruitment_referral_comment,
    comments                                = recruitment_comments,
    med_record_packet_mailed_date_1         = record_packetmailed_1,
    med_record_packet_mailed_date_2         = record_packetmailed_2,
    med_record_signed_auth_receive_date     = record_signedauthrcvd,
    med_record_permission_receive_date      = date_permission_provide_enrollment_status_received,
    med_record_enrollment_status_send_date  = date_enrollment_status_sent,
    referring_physician_name                = "RefPhysician"
FROM transfer.tbl_recruitment AS A
LEFT JOIN adrc.combo_referral_src AS B 
    ON A.recruitment_referral_source = B.enum
LEFT JOIN adrc.combo_facilitating_program AS C 
    ON A."facilitatingProgram" = C.enum
WHERE src.subject_id = A.subject_rec_id;