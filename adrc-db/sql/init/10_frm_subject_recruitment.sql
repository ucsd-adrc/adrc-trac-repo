ALTER TABLE adrc.tbl_recruitment
ADD COLUMN exclude_all_protocols   boolean,
ADD COLUMN exclude_all_date        timestamp with time zone,
ADD COLUMN exclude_all_reason      text,
ADD COLUMN referral_source_id      integer
    constraint tbl_recruitment_referral_source_id_fk
        references adrc.combo_referral_src
        on update cascade,
ADD COLUMN referral_is_nonprof     boolean,
ADD COLUMN facilitating_program_id integer
    constraint tbl_recruitment_facillitating_program_id_fk
        references adrc.combo_facilitating_program
        on update cascade,
ADD COLUMN initial_contact_date    timestamp with time zone,
ADD COLUMN referral_comments       text,
ADD COLUMN comments                text,
ADD COLUMN med_record_packet_mailed_date_1         timestamp with time zone,
ADD COLUMN med_record_packet_mailed_date_2         timestamp with time zone,
ADD COLUMN med_record_signed_auth_receive_date     timestamp with time zone,
ADD COLUMN med_record_permission_receive_date      timestamp with time zone,
ADD COLUMN med_record_enrollment_status_send_date  timestamp with time zone,
ADD COLUMN referring_physician_name                varchar(255);