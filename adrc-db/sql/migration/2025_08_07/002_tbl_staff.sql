CREATE OR REPLACE FUNCTION adrc.fn_set_is_active_false()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.is_active = FALSE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_is_active
BEFORE INSERT OR UPDATE OF inactive_date ON adrc.tbl_staff
FOR EACH ROW
WHEN (new.inactive_date IS NOT NULL)
EXECUTE FUNCTION adrc.fn_set_is_active_false();
