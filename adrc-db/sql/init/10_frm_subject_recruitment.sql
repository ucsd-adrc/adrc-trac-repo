ALTER TABLE adrc.tbl_recruitment
ADD COLUMN exclude_all_protocols   BOOLEAN,
ADD COLUMN exclude_all_date        DATE,
ADD COLUMN exclude_all_reason      TEXT,
ADD COLUMN referral_source_id      INTEGER
    CONSTRAINT tbl_recruitment_referral_source_id_fk
        REFERENCES adrc.combo_referral_src
        ON UPDATE CASCADE,
ADD COLUMN referral_is_nonprof     BOOLEAN,
ADD COLUMN facilitating_program_id INTEGER
    CONSTRAINT tbl_recruitment_facillitating_program_id_fk
        REFERENCES adrc.combo_facilitating_program
        ON UPDATE CASCADE,
ADD COLUMN initial_contact_date    DATE,
ADD COLUMN referral_comments       TEXT,
ADD COLUMN comments                TEXT,
ADD COLUMN med_record_packet_mailed_date_1         DATE,
ADD COLUMN med_record_packet_mailed_date_2         DATE,
ADD COLUMN med_record_signed_auth_receive_date     DATE,
ADD COLUMN med_record_permission_receive_date      DATE,
ADD COLUMN med_record_enrollment_status_send_date  DATE,
ADD COLUMN referring_physician_name                VARCHAR(255);