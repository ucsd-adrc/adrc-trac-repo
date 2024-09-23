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