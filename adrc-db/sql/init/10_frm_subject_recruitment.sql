ALTER TABLE adrc.tbl_recruitment
ADD COLUMN referral_source_combo VARCHAR(255),
ADD COLUMN referral_is_nonprof_combo VARCHAR(255),
ADD COLUMN facilitating_program_combo VARCHAR(255),
ADD COLUMN initial_contact_date DATE,
ADD COLUMN referring_clinician_name VARCHAR(255),
ADD COLUMN referral_comments TEXT,
ADD COLUMN comments TEXT,
ADD COLUMN med_record_packet_mailed_date_1 DATE,
ADD COLUMN med_record_packet_mailed_date_2 DATE,
ADD COLUMN med_record_signed_auth_receive_date DATE,
ADD COLUMN med_record_permission_receive_date DATE,
ADD COLUMN med_record_enrollment_status_send_date DATE;

CREATE OR REPLACE FUNCTION adrc.fn_set_initial_contact_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.initial_contact_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_initial_contact_date
BEFORE INSERT ON adrc.tbl_recruitment
FOR EACH ROW
WHEN (new.initial_contact_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_initial_contact_date();
