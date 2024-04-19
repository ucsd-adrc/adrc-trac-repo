-- Trigger to capture changes for all tables under the adrc schema
DO
$$
DECLARE
    table_record RECORD;
BEGIN
    FOR table_record IN SELECT table_name FROM information_schema.tables WHERE table_schema = 'adrc' AND table_type = 'BASE TABLE' LOOP
        EXECUTE format('
            CREATE TRIGGER tgr_log_changes_%I
            BEFORE INSERT OR UPDATE OR DELETE ON adrc.%I
            FOR EACH ROW
            EXECUTE FUNCTION adrc.fn_log_changes()
        ', table_record.table_name, table_record.table_name);
    END LOOP;
END;
$$;