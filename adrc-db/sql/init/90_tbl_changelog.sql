CREATE TABLE adrc.tbl_changelog (
    log_id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    username VARCHAR(100),
    tablename VARCHAR(100),
    fieldname VARCHAR(100),
    old_value TEXT,
    new_value TEXT
);

ALTER TABLE adrc.tbl_changelog
    OWNER TO "adrc-admin";

CREATE OR REPLACE FUNCTION adrc.fn_log_changes_adrc()
RETURNS TRIGGER AS
$$
DECLARE
    old_data JSONB;
    new_data JSONB;
    col_name TEXT;
BEGIN
    IF (TG_OP = 'DELETE') THEN
        old_data = to_jsonb(OLD);
        new_data = NULL;
    ELSE
        old_data = to_jsonb(OLD);
        new_data = to_jsonb(NEW);
    END IF;

    -- Iterate through each field in the row
    FOR col_name IN SELECT column_name FROM information_schema.columns WHERE table_schema = TG_TABLE_SCHEMA AND table_name = TG_TABLE_NAME LOOP
        -- Insert into log table only if old and new values are different
        IF old_data ->> col_name != new_data ->> col_name THEN
            INSERT INTO adrc.tbl_changelog (username, tablename, fieldname, old_value, new_value)
            VALUES (current_user, TG_TABLE_NAME, col_name, old_data ->> col_name, new_data ->> col_name);
        END IF;
    END LOOP;

    RETURN NEW;
END;
$$
LANGUAGE plpgsql;
