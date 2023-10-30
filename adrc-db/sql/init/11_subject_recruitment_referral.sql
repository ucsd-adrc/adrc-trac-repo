create table adrc.tbl_recruitment_referral
(
    id                      serial
        primary key,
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
    subject_id              integer
        constraint tbl_recruitment_referral_subject_id_fk
            references adrc.tbl_subject
            on update cascade
);

alter table adrc.tbl_recruitment_referral
    owner to "adrc-admin";


