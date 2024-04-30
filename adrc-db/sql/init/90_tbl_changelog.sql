-- changelog table to track changes to data
CREATE TABLE adrc.tbl_changelog (
    log_id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    username VARCHAR(255),
    id INTEGER,
    tablename VARCHAR(255),
    fieldname VARCHAR(255),
    operation CHAR(1) NOT NULL,
    old_value VARCHAR(255),
    new_value VARCHAR(255)
);

ALTER TABLE adrc.tbl_changelog OWNER TO "adrc-admin";

-- Function for logging update operations
CREATE OR REPLACE FUNCTION adrc.fn_log_changes()
RETURNS TRIGGER AS
$$
DECLARE
    old_data JSONB;
    new_data JSONB;
    col_name VARCHAR(255);
BEGIN
    old_data = to_jsonb(OLD);
    new_data = to_jsonb(NEW);

    -- Iterate through each field in the row
    FOR col_name IN SELECT column_name FROM information_schema.columns WHERE table_schema = TG_TABLE_SCHEMA AND table_name = TG_TABLE_NAME LOOP
        -- Insert into log table only if old and new values are different
        IF old_data ->> col_name IS DISTINCT FROM new_data ->> col_name THEN
            INSERT INTO adrc.tbl_changelog (username, id, tablename, fieldname, operation, old_value, new_value)
            VALUES (current_user, NEW.id, TG_TABLE_NAME, col_name, LEFT(TG_OP, 1), old_data ->> col_name, new_data ->> col_name);
        END IF;
    END LOOP;

    RETURN NEW;
END;
$$
LANGUAGE plpgsql;
