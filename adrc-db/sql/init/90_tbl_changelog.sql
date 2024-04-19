-- changelog table to track changes to data
CREATE TABLE adrc.tbl_changelog (
    log_id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    username VARCHAR(100),
    id INTEGER,
    tablename VARCHAR(100),
    fieldname VARCHAR(100),
    operation CHAR(1) NOT NULL,
    old_value TEXT,
    new_value TEXT
);

ALTER TABLE adrc.tbl_changelog OWNER TO "adrc-admin";

-- -- Function for logging insert operations
-- CREATE OR REPLACE FUNCTION adrc.fn_log_insert_changes()
-- RETURNS TRIGGER AS
-- $$
-- BEGIN
--     INSERT INTO adrc.tbl_changelog (username, tablename, fieldname, old_value, new_value, operation)
--     VALUES (current_user, TG_TABLE_NAME, TG_ARGV[0], NULL, NEW.*::TEXT, 'I');
    
--     RETURN NEW;
-- END;
-- $$
-- LANGUAGE plpgsql;

-- -- Function for logging delete operations
-- CREATE OR REPLACE FUNCTION adrc.fn_log_delete_changes()
-- RETURNS TRIGGER AS
-- $$
-- BEGIN
--     INSERT INTO adrc.tbl_changelog (username, tablename, fieldname, old_value, new_value, operation)
--     VALUES (current_user, TG_TABLE_NAME, TG_ARGV[0], OLD.*::TEXT, NULL, 'D');
    
--     RETURN OLD;
-- END;
-- $$
-- LANGUAGE plpgsql;

-- Function for logging update operations
CREATE OR REPLACE FUNCTION adrc.fn_log_update_changes()
RETURNS TRIGGER AS
$$
BEGIN
    old_data = to_jsonb(OLD);
    new_data = to_jsonb(NEW);

    -- Iterate through each field in the row
    FOR col_name IN SELECT column_name FROM information_schema.columns WHERE table_schema = TG_TABLE_SCHEMA AND table_name = TG_TABLE_NAME LOOP
        -- Insert into log table only if old and new values are different
        IF old_data ->> col_name IS DISTINCT FROM new_data ->> col_name THEN
            INSERT INTO adrc.tbl_changelog (username, id, tablename, fieldname, old_value, new_value)
            VALUES (current_user, NEW.id, TG_TABLE_NAME, col_name, old_data ->> col_name, new_data ->> col_name);
        END IF;
    END LOOP;

    RETURN NEW;
END;
$$
LANGUAGE plpgsql;
