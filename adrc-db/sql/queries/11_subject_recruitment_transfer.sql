INSERT INTO adrc.tbl_recruitment
(
    subject_id,
    exclude_all_protocols,
    exclude_all_date,
    exclude_all_reason,
    referral_source_id,
    referral_is_nonprof,
    facilitating_program_id,
    initial_contact_date,
    referral_comments,
    comments,
    med_record_packet_mailed_date_1,
    med_record_packet_mailed_date_2,
    med_record_signed_auth_receive_date,
    med_record_permission_receive_date,
    med_record_enrollment_status_send_date,
    referring_physician_name
)
SELECT
    subject_rec_id                              AS subject_id,
    "ExcludeAll"                                AS exclude_all_protocols,
    recruitment_excluded_all_protocols_date     AS exclude_all_date,
    recruitment_excluded_all_protocols_reason   AS exclude_all_reason,
    B.id                                        AS referral_source_id,
    CASE
        WHEN recruitment_referral_nonprof = 'Yes' THEN TRUE
        WHEN recruitment_referral_nonprof = 'No'  THEN FALSE
        ELSE Null
    END                                         AS referral_is_nonprof,
    C.id                                        AS facilitating_program_id,
    date_initial_contact                        AS initial_contact_date,
    recruitment_referral_comment                AS referral_comments,
    recruitment_comments                        AS comments,
    record_packetmailed_1                                 AS med_record_packet_mailed_date_1,
    record_packetmailed_2                                 AS med_record_packet_mailed_date_2,
    record_signedauthrcvd                                 AS med_record_signed_auth_receive_date,
    date_permission_provide_enrollment_status_received    AS med_record_permission_receive_date,
    date_enrollment_status_sent                           AS med_record_enrollment_status_send_date,
    "RefPhysician"                                        AS referring_physician_name
FROM transfer.tbl_recruitment AS A
LEFT JOIN adrc.combo_referral_src AS B 
    ON A.recruitment_referral_source = B.enum
LEFT JOIN adrc.combo_facilitating_program AS C 
    ON A."facilitatingProgram" = C.enum;

SELECT setval('adrc.tbl_recruitment_id_seq', (SELECT MAX(id) FROM adrc.tbl_recruitment));