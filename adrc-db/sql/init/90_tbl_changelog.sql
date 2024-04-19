-- changelog table to track changes to data
CREATE TABLE adrc.tbl_changelog (
    log_id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    username VARCHAR(100),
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
    IF (OLD.* IS DISTINCT FROM NEW.*) THEN
        INSERT INTO adrc.tbl_changelog (username, tablename, fieldname, old_value, new_value, operation)
        VALUES (current_user, TG_TABLE_NAME, TG_ARGV[0], OLD.*::TEXT, NEW.*::TEXT, 'U');
    END IF;
    
    RETURN NEW;
END;
$$
LANGUAGE plpgsql;
