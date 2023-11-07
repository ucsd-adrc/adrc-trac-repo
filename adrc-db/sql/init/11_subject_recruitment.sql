create table adrc.tbl_recruitment
(
    id                      serial
        primary key,
    subject_id              integer,
        constraint tbl_recruitment_referral_subject_id_fk
            references adrc.tbl_subject
            on update cascade
    exclude_all_protocols   boolean,
    exclude_all_date        timestamp with time zone,
    exclude_all_reason      text,
    referral_source_id      integer
        constraint tbl_recruitment_referral_referral_source_id_fk
            references adrc.combo_referral_src
            on update cascade,
    referral_is_nonprof     boolean,
    facilitating_program_id integer
        constraint tbl_recruitment_referral_facillitating_program_id_fk
            references adrc.combo_facilitating_program
            on update cascade,
    initial_contact_date    timestamp with time zone,
    referral_comments       text,
    comments                text,
    med_record_packet_mailed_date_1         timestamp with time zone,
    med_record_packet_mailed_date_2         timestamp with time zone,
    med_record_signed_auth_receive_date     timestamp with time zone,
    med_record_permission_receive_date      timestamp with time zone,
    med_record_enrollment_status_send_date  timestamp with time zone,
);

alter table adrc.tbl_recruitment
    owner to "adrc-admin";


