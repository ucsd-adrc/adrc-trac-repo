ALTER TABLE adrc.tbl_subject_contacts
ADD COLUMN contact_type VARCHAR(255),
ADD COLUMN relationship_with_subject VARCHAR(255),
ADD COLUMN live_with_subject BOOLEAN,
ADD COLUMN is_mailing_address_combo VARCHAR(255), -- refer TO combo_yes_no
ADD COLUMN agree_contact_for_scheduling_combo VARCHAR(255), -- refer TO combo_yes_no_unknown
ADD COLUMN autopsy_contact BOOLEAN,
ADD COLUMN first_name VARCHAR(255),
ADD COLUMN middle_name VARCHAR(255),
ADD COLUMN last_name VARCHAR(255),
ADD COLUMN salutation VARCHAR(255),
ADD COLUMN include_in_email_blasts BOOLEAN DEFAULT true,
ADD COLUMN address_street1 VARCHAR(255),
ADD COLUMN address_street2 VARCHAR(255),
ADD COLUMN address_city VARCHAR(255),
ADD COLUMN address_state VARCHAR(255),
ADD COLUMN address_zip VARCHAR(255),
ADD COLUMN has_different_mailing_address BOOLEAN,
ADD COLUMN mailing_address_street1 VARCHAR(255),
ADD COLUMN mailing_address_street2 VARCHAR(255),
ADD COLUMN mailing_address_city VARCHAR(255),
ADD COLUMN mailing_address_state VARCHAR(255),
ADD COLUMN mailing_address_zip VARCHAR(255),
ADD COLUMN comment VARCHAR(255),
ADD COLUMN email_primary VARCHAR(255),
ADD COLUMN email_secondary VARCHAR(255),
ADD COLUMN phone_primary VARCHAR(255),
ADD COLUMN phone_primary_mobile BOOLEAN,
ADD COLUMN phone_alt VARCHAR(255),
ADD COLUMN phone_alt_mobile BOOLEAN;

CREATE OR REPLACE FUNCTION adrc.fn_live_with_subject()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    subj_addr RECORD;
BEGIN
    IF (NEW.live_with_subject IS DISTINCT FROM OLD.live_with_subject) THEN
        IF (NEW.live_with_subject = TRUE AND NEW.contact_type IN ('Informant', 'Next of Kin')) THEN
            SELECT
                id,
                address_street1,
                address_street2,
                address_city,
                address_state,
                address_zip
            INTO subj_addr
            FROM adrc.tbl_subject_contacts
            WHERE subject_id = NEW.subject_id AND contact_type = 'Subject'
            ORDER BY id DESC
            LIMIT 1;

            NEW.address_street1 = subj_addr.address_street1;
            NEW.address_street2 = subj_addr.address_street2;
            NEW.address_city = subj_addr.address_city;
            NEW.address_state = subj_addr.address_state;
            NEW.address_zip = subj_addr.address_zip;
        ELSEIF (NEW.live_with_subject = FALSE AND NEW.contact_type IN ('Informant', 'Next of Kin')) THEN
            NEW.address_street1 = '';
            NEW.address_street2 = '';
            NEW.address_city = '';
            NEW.address_state = '';
            NEW.address_zip = '';
        END IF;
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_live_with_subject
BEFORE INSERT OR UPDATE OF live_with_subject ON adrc.tbl_subject_contacts
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_live_with_subject();

CREATE OR REPLACE FUNCTION adrc.fn_update_email_primary()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE adrc.tbl_subject
    SET email_primary = NEW.email_primary
    WHERE id = NEW.subject_id;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_update_email_primary
BEFORE INSERT OR UPDATE OF email_primary ON adrc.tbl_subject_contacts
FOR EACH ROW
WHEN (new.contact_type = 'Subject')
EXECUTE FUNCTION adrc.fn_update_email_primary();
