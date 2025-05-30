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
BEFORE UPDATE OF email_primary ON adrc.tbl_subject_contacts
FOR EACH ROW
WHEN (new.contact_type = 'Subject')
EXECUTE FUNCTION adrc.fn_update_email_primary();
