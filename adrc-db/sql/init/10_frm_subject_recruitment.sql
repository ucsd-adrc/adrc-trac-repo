ALTER TABLE adrc.tbl_recruitment
ADD COLUMN referral_source_combo                    VARCHAR(255),
ADD COLUMN referral_is_nonprof_combo                VARCHAR(255),
ADD COLUMN facilitating_program_combo               VARCHAR(255),
ADD COLUMN initial_contact_date                     DATE,
ADD COLUMN referring_physician_name                 VARCHAR(255),
ADD COLUMN referral_comments                        TEXT,
ADD COLUMN comments                                 TEXT,
ADD COLUMN med_record_packet_mailed_date_1          DATE,
ADD COLUMN med_record_packet_mailed_date_2          DATE,
ADD COLUMN med_record_signed_auth_receive_date      DATE,
ADD COLUMN med_record_permission_receive_date       DATE,
ADD COLUMN med_record_enrollment_status_send_date   DATE;
