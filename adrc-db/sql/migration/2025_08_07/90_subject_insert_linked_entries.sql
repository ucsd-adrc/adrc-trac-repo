CREATE OR REPLACE FUNCTION adrc.fn_create_linked_entries_on_subject_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO adrc.tbl_subject_screen (subject_id)
    VALUES (NEW.id);
    INSERT INTO adrc.tbl_recruitment (subject_id)
    VALUES (NEW.id);
    RETURN NULL;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_create_linked_entries_on_subject_insert
AFTER INSERT ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_create_linked_entries_on_subject_insert();
