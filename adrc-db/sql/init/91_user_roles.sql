-- Create new group
CREATE GROUP group_aduser_postgres; -- noqa: PRS

-- Grant group_new all permissions for tables in the adrc schema
GRANT USAGE ON SCHEMA adrc TO group_aduser_postgres; -- access to adrc schema
GRANT ALL ON ALL TABLES IN SCHEMA adrc TO group_aduser_postgres; -- access to all tables in adrc schema
GRANT ALL ON ALL SEQUENCES IN SCHEMA adrc TO group_aduser_postgres; -- needed for INSERT (some tables may use sequences to auto-increment columns)

-- Assign all AD user Postgres account to group_aduser_postgres
GRANT group_aduser_postgres TO e1flastname;
GRANT group_aduser_postgres TO e2flastname;

-- Step 1: Add the new column for the Postgres username to tbl_aduser
ALTER TABLE adrc.tbl_aduser
ADD COLUMN postgres_username VARCHAR(255);

-- Step 2: Update the table to map AD usernames to Postgres usernames
UPDATE adrc.tbl_aduser
SET postgres_username = CASE 
    WHEN aduser = 'e1flastname' THEN 'e1flastname'
    WHEN aduser = 'e2flastname' THEN 'e2flastname'
    ELSE NULL  -- For any other usernames that do not match
END;

-- Create the admin role with full privileges
CREATE ROLE role_admin
NOLOGIN  -- This role is not meant for direct login, but for assignment to users
SUPERUSER  -- Gives full superuser rights
CREATEDB  -- Allows the role to create databases
CREATEROLE  -- Allows the role to create and manage roles
INHERIT  -- Role inherits rights from any roles it is granted
REPLICATION  -- Allows replication and backups
BYPASSRLS;  -- Allows bypassing row-level security policies

-- Step 1: Create the combo table modifier role with NOLOGIN
CREATE ROLE role_combo_modifier NOLOGIN;

-- Step 2: Grant access to the adrc database and the adrc schema only
GRANT CONNECT ON DATABASE adrc TO role_combo_modifier;
GRANT USAGE ON SCHEMA adrc TO role_combo_modifier;

-- Step 3: Dynamically grant SELECT, INSERT, UPDATE, DELETE on all combo tables in the adrc schema
DO
$$
DECLARE
    tbl_name text;
BEGIN
    -- Loop through all tables that match the pattern 'combo_%' in the adrc schema
    FOR tbl_name IN
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'adrc' AND tablename LIKE 'combo_%'
    LOOP
        -- Dynamically grant privileges to the role_combo_modifier for each matching table in the adrc schema
        EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE adrc.%I TO role_combo_modifier;', tbl_name);
    END LOOP;
END;
$$;

-- Ensure that this role can insert into the tbl_changelog table after modifying a combo table
GRANT INSERT ON adrc.tbl_changelog TO role_combo_modifier;

-- Step 1: Create the query executor role with NOLOGIN
CREATE ROLE role_query_executor NOLOGIN;

-- Step 2: Grant access to the database and the schema where views exist
GRANT CONNECT ON DATABASE adrc TO role_query_executor;
GRANT USAGE ON SCHEMA adrc TO role_query_executor;

-- Step 3: Dynamically grant SELECT on all existing views in the adrc schema
DO
$$
DECLARE
    view_name text;
BEGIN
    -- Loop through all views in the adrc schema
    FOR view_name IN
        SELECT table_name
        FROM information_schema.views
        WHERE table_schema = 'adrc'
    LOOP
        -- Dynamically grant SELECT privilege on each view in the adrc schema
        EXECUTE format('GRANT SELECT ON adrc.%I TO role_query_executor;', view_name);
    END LOOP;
END;
$$;

-- Step 1: Create read only role with NOLOGIN
CREATE ROLE role_read_only NOLOGIN;

-- Step 2: Grant access to the adrc database and the adrc schema only
GRANT CONNECT ON DATABASE adrc TO role_read_only;
GRANT USAGE ON SCHEMA adrc TO role_read_only;
GRANT SELECT ON ALL TABLES IN SCHEMA adrc TO role_read_only;

-- Step 3: Ensure future tables created in the schema also allow read-only access
ALTER DEFAULT PRIVILEGES IN SCHEMA adrc GRANT SELECT ON TABLES TO role_read_only;

-- Creating trigger functions and event triggers to auto-update role_combo_modifier 
-- and role_query_executor with new combo tables and new queries respectively

-- Creating the Trigger Function for role_combo_modifier
CREATE OR REPLACE FUNCTION adrc.fn_grant_privileges_on_new_combo_table()
RETURNS event_trigger
LANGUAGE plpgsql
AS $$
DECLARE
    obj record;
BEGIN
    FOR obj IN
        SELECT * FROM pg_event_trigger_ddl_commands()
        WHERE command_tag = 'CREATE TABLE'
    LOOP
        IF obj.object_identity LIKE 'adrc.combo_%' THEN
            EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE %s TO role_combo_modifier;', obj.object_identity);
        END IF;
    END LOOP;
END;
$$;

-- Creating the Trigger Function for role_query_executor
CREATE OR REPLACE FUNCTION adrc.fn_grant_select_on_new_view()
RETURNS event_trigger
LANGUAGE plpgsql
AS $$
DECLARE
    obj record;
BEGIN
    FOR obj IN
        SELECT * FROM pg_event_trigger_ddl_commands()
        WHERE command_tag = 'CREATE VIEW'
    LOOP
        IF obj.object_identity LIKE 'adrc.%' THEN
            EXECUTE format('GRANT SELECT ON %s TO role_query_executor;', obj.object_identity);
        END IF;
    END LOOP;
END;
$$;

-- Creating the Event Trigger for role_combo_modifier
CREATE EVENT TRIGGER trg_grant_privileges_on_new_combo_table -- noqa: PRS
ON ddl_command_end
WHEN TAG IN ('CREATE TABLE')
EXECUTE FUNCTION adrc.fn_grant_privileges_on_new_combo_table();

-- Creating the Event Trigger for role_query_executor
CREATE EVENT TRIGGER trg_grant_select_on_new_view -- noqa: PRS
ON ddl_command_end
WHEN TAG IN ('CREATE VIEW')
EXECUTE FUNCTION adrc.fn_grant_select_on_new_view();
