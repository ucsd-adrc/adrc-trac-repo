-- Generate triggers
DO $$
DECLARE
    table_record RECORD;
    col_name TEXT;
    field_counter INT := 1;
BEGIN
    -- Iterate over tables in the adrc schema
    FOR table_record IN SELECT table_name FROM information_schema.tables WHERE table_schema = 'adrc' AND table_type = 'BASE TABLE' LOOP
        -- Iterate over columns in each table
        FOR col_name IN SELECT column_name FROM information_schema.columns WHERE table_schema = 'adrc' AND table_name = table_record.table_name LOOP
            -- -- Create insert trigger for each column
            -- EXECUTE format('
            --     CREATE TRIGGER tgr_log_insert_%1$s_%2$s
            --     BEFORE INSERT OF %3$I ON adrc.%1$I
            --     FOR EACH ROW
            --     EXECUTE FUNCTION adrc.fn_log_insert_changes(%3$L);
            -- ', table_record.table_name, field_counter, col_name);
            
            -- -- Create delete trigger for each column
            -- EXECUTE format('
            --     CREATE TRIGGER tgr_log_delete_%1$s_%2$s
            --     BEFORE DELETE OF %3$I ON adrc.%1$I
            --     FOR EACH ROW
            --     EXECUTE FUNCTION adrc.fn_log_delete_changes(%3$L);
            -- ', table_record.table_name, field_counter, col_name);
            
            -- Create update trigger for each column
            EXECUTE format('
                CREATE TRIGGER tgr_log_update_%1$s_%2$s
                BEFORE UPDATE OF %3$I ON adrc.%1$I
                FOR EACH ROW
                EXECUTE FUNCTION adrc.fn_log_update_changes(%3$L);
            ', table_record.table_name, field_counter, col_name);

            -- Increment the field/column counter
            field_counter := field_counter + 1;
        END LOOP;
    END LOOP;
END $$;
