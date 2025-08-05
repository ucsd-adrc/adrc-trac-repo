-- needs to happen after subject transfer, otherwise autoassignment might conflict with
-- transfer values
-- for migrations, will have to be disabled before script and re-enabled after script

CREATE OR REPLACE FUNCTION adrc.fn_assign_to_registry_protocol_on_subject_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO adrc.tbl_subject_referred (subject_id, protocol_id, subject_referred_status_combo)
    VALUES (NEW.id, 346, 'PENDING');
    RETURN NULL;
END;
$$;

CREATE TRIGGER tgr_assign_to_registry_protocol_on_subject_insert
AFTER INSERT ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_assign_to_registry_protocol_on_subject_insert();
