-- Generate triggers
DO $$
DECLARE
    table_record RECORD;
    col_name TEXT;
    field_counter INT := 1;
BEGIN
    -- Iterate over tables in the adrc schema
    FOR table_record IN SELECT table_name FROM information_schema.tables WHERE table_schema = 'adrc' AND table_type = 'BASE TABLE' AND table_name <> 'tbl_changelog' LOOP
        EXECUTE format('
            CREATE OR REPLACE TRIGGER tgr_log_changes_%I
            AFTER UPDATE OR INSERT ON adrc.%I
            FOR EACH ROW
            EXECUTE FUNCTION adrc.fn_log_changes()
        ', table_record.table_name, table_record.table_name);
    END LOOP;
END $$;
