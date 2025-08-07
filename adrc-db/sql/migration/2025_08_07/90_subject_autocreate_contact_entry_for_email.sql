CREATE OR REPLACE TRIGGER tgr_demographic_race_hispanic
BEFORE INSERT OR UPDATE OF demographic_race ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_demographic_race_hispanic();

CREATE OR REPLACE FUNCTION adrc.fn_insert_email_to_contact()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO adrc.tbl_subject_contacts (subject_id, contact_type, email_primary)
    VALUES (NEW.id, 'Subject', NEW.email_primary);

    RETURN NULL;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_insert_email_to_contact
AFTER INSERT ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_insert_email_to_contact();
