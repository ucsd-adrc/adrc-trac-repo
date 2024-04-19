-- Generate triggers
DO $$
DECLARE
    table_record RECORD;
    col_name TEXT;
BEGIN
    -- Iterate over tables in the adrc schema
    FOR table_record IN SELECT table_name FROM information_schema.tables WHERE table_schema = 'adrc' AND table_type = 'BASE TABLE' LOOP
        -- Iterate over columns in each table
        FOR col_name IN SELECT column_name FROM information_schema.columns WHERE table_schema = 'adrc' AND table_name = table_record.table_name LOOP
            -- Create insert trigger for each column
            EXECUTE format('
                CREATE TRIGGER tgr_log_insert_%1$s_%2$s
                BEFORE INSERT ON adrc.%1$s
                FOR EACH ROW
                EXECUTE FUNCTION adrc.fn_log_insert_changes(%3$L);
            ', table_record.table_name, col_name, col_name);
            
            -- Create delete trigger for each column
            EXECUTE format('
                CREATE TRIGGER tgr_log_delete_%1$s_%2$s
                BEFORE DELETE ON adrc.%1$s
                FOR EACH ROW
                EXECUTE FUNCTION adrc.fn_log_delete_changes(%3$L);
            ', table_record.table_name, col_name, col_name);
            
            -- Create update trigger for each column
            EXECUTE format('
                CREATE TRIGGER tgr_log_update_%1$s_%2$s
                BEFORE UPDATE ON adrc.%1$s
                FOR EACH ROW
                EXECUTE FUNCTION adrc.fn_log_update_changes(%3$L);
            ', table_record.table_name, col_name, col_name);
        END LOOP;
    END LOOP;
END $$;
