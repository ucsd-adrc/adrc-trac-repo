INSERT INTO adrc.tbl_subject
(
    id,
    first_name,
    middle_name,
    last_name,
    create_date,
    create_by,
    regtry_id,
    -- initials,
    recruitment_exclude_all_protocols,
    recruitment_exclude_all_date,
    recruitment_exclude_all_reason,
    recruitment_referral_source_id,
    recruitment_referral_is_nonprof,
    recruitment_facilitating_program_id,
    recruitment_initial_contact_date,
    recruitment_referral_comments,
    recruitment_comments,
    recruitment_packet_mailed_date_1,
    recruitment_packet_mailed_date_2,
    recruitment_signed_auth_received,
    recruitment_perm_provide_enrollment_status_receive_date,
    recruitment_enrollment_status_send_date,
    recruitment_referring_physician_name,
    demographic_hispanic,
    demographic_primary_language,
    last_dx,
    contact_dx
)
-- SELECT * FROM (
    SELECT
        A.subject_rec_id,
        A.subject_fname                             AS first_name,
        COALESCE(A.subject_mname, "")               AS middle_name,
        A.subject_lname                             AS last_name,
        COALESCE(A.create_date, CURRENT_TIMESTAMP)  AS create_date,
        COALESCE(A.create_by, "")                   AS create_by,
        A.Regtryid                                  AS regtry_id,
        -- A.subject_Initials  AS initials,
        A.ExcludeAll                                AS recruitment_exclude_all_protocols,
        A.recruitment_excluded_all_protocols_date   AS recruitment_exclude_all_date,
        A.recruitment_excluded_all_protocols_reason AS recruitment_exclude_all_reason,
        B.id                                        AS recruitment_referral_source_id,
        IF(A.recruitment_referral_nonprof = 'Yes', 1,
            IF(A.recruitment_referral_nonprof = 'No', 0, Null)
        )                                           AS recruitment_referral_is_nonprof,
        C.id                                        AS recruitment_facilitating_program_id ,
        A.date_initial_contact                      AS recruitment_initial_contact_date,
        A.recruitment_referral_comment              AS recruitment_referral_comments,
        A.recruitment_comments                      AS recruitment_comments,
        A.record_packetmailed_1                                 AS recruitment_packet_mailed_date_1,
        A.record_packetmailed_2                                 AS recruitment_packet_mailed_date_2,
        A.record_signedauthrcvd                                 AS recruitment_signed_auth_received,
        A.date_permission_provide_enrollment_status_received    AS recruitment_perm_provide_enrollment_status_receive_date,
        A.date_enrollment_status_sent                           AS recruitment_enrollment_status_send_date,
        D.RefPhysician                                          AS recruitment_referring_physician_name,
        A.subject_demographic_hispanic                          AS demographic_hispanic,
        A.subject_demographic_language_1                        AS demographic_primary_language,
        A.lstdx                                                 AS last_dx,
        A.contact_dx                                            AS contact_dx
    FROM transfers.transfer_subject AS A
    LEFT JOIN adrc.combo_referral_src AS B ON A.recruitment_referral_source = B.enum
    LEFT JOIN adrc.combo_facilitating_program AS C ON A.facilitatingProgram = C.enum
    LEFT JOIN transfers.tbl_recruitment AS D ON A.subject_rec_id = D.subject_rec_id
    ORDER BY subject_rec_id
-- ) AS tmp
;