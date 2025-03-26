-- Generate triggers
DO $$
DECLARE
    table_record RECORD;
    col_name TEXT;
    field_counter INT := 1;
    has_id BOOLEAN;
BEGIN
    -- Iterate over tables in the adrc schema
    FOR table_record IN SELECT table_name FROM information_schema.tables WHERE table_schema = 'adrc' AND table_type = 'BASE TABLE' AND table_name <> 'tbl_changelog' LOOP

        -- Skip any tables that do not have an "id" field
        SELECT EXISTS (
            SELECT 1 
            FROM information_schema.columns AS A
            WHERE A.table_schema = 'adrc' 
              AND A.table_name = table_record.table_name 
              AND A.column_name = 'id'
        ) INTO has_id;

        IF NOT has_id THEN
            CONTINUE;
        END IF;
        
        EXECUTE format('
            CREATE OR REPLACE TRIGGER tgr_log_changes_%I
            AFTER UPDATE OR INSERT ON adrc.%I
            FOR EACH ROW
            EXECUTE FUNCTION adrc.fn_log_changes()
        ', table_record.table_name, table_record.table_name);
    END LOOP;
END $$;
