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
        B.ExcludeAll                                AS recruitment_exclude_all_protocols,
        B.recruitment_excluded_all_protocols_date   AS recruitment_exclude_all_date,
        B.recruitment_excluded_all_protocols_reason AS recruitment_exclude_all_reason,
        C.id                                        AS recruitment_referral_source_id,
        IF(B.recruitment_referral_nonprof = 'Yes', 1,
            IF(B.recruitment_referral_nonprof = 'No', 0, Null)
        )                                           AS recruitment_referral_is_nonprof,
        D.id                                        AS recruitment_facilitating_program_id ,
        B.date_initial_contact                      AS recruitment_initial_contact_date,
        B.recruitment_referral_comment              AS recruitment_referral_comments,
        B.recruitment_comments                      AS recruitment_comments,
        B.record_packetmailed_1                                 AS recruitment_packet_mailed_date_1,
        B.record_packetmailed_2                                 AS recruitment_packet_mailed_date_2,
        B.record_signedauthrcvd                                 AS recruitment_signed_auth_received,
        B.date_permission_provide_enrollment_status_received    AS recruitment_perm_provide_enrollment_status_receive_date,
        B.date_enrollment_status_sent                           AS recruitment_enrollment_status_send_date,
        B.RefPhysician                                          AS recruitment_referring_physician_name,
        A.subject_demographic_hispanic                          AS demographic_hispanic,
        A.subject_demographic_language_1                        AS demographic_primary_language,
        A.lstdx                                                 AS last_dx,
        E.contact_dx                                            AS contact_dx
    FROM transfers.qry_subject AS A
    LEFT JOIN transfers.tbl_recruitment AS B ON A.subject_rec_id = B.subject_rec_id
    LEFT JOIN adrc.combo_referral_src AS C ON B.recruitment_referral_source = C.enum
    LEFT JOIN adrc.combo_facilitating_program AS D ON B.facilitatingProgram = D.enum
    LEFT JOIN transfers.qry_subject_screen AS E ON A.subject_rec_id = E.subject_rec_id
    ORDER BY subject_rec_id
-- ) AS tmp
;