CREATE USER user_lawrence WITH PASSWORD 'lawrence'
LOGIN  -- Allows the user to log in
SUPERUSER  -- Gives the user superuser rights (all privileges, overriding GRANTs)
CREATEDB  -- Allows the user to create databases
CREATEROLE  -- Allows the user to create and manage roles
INHERIT  -- User inherits the rights of any roles they are granted
REPLICATION  -- Allows the user to initiate streaming replication and backups
BYPASSRLS;  -- Allows the user to bypass row-level security policies (for superusers)

CREATE USER user_savannah WITH PASSWORD 'savannah'
LOGIN  -- Allows the user to log in
SUPERUSER  -- Gives the user superuser rights (all privileges, overriding GRANTs)
CREATEDB  -- Allows the user to create databases
CREATEROLE  -- Allows the user to create and manage roles
INHERIT  -- User inherits the rights of any roles they are granted
REPLICATION  -- Allows the user to initiate streaming replication and backups
BYPASSRLS;  -- Allows the user to bypass row-level security policies (for superusers)

CREATE USER user_christina WITH PASSWORD 'christina'
LOGIN  -- Allows the user to log in
SUPERUSER  -- Gives the user superuser rights (all privileges, overriding GRANTs)
CREATEDB  -- Allows the user to create databases
CREATEROLE  -- Allows the user to create and manage roles
INHERIT  -- User inherits the rights of any roles they are granted
REPLICATION  -- Allows the user to initiate streaming replication and backups
BYPASSRLS;  -- Allows the user to bypass row-level security policies (for superusers)

CREATE USER user_tim WITH PASSWORD 'tim'
LOGIN  -- Allows the user to log in
SUPERUSER  -- Gives the user superuser rights (all privileges, overriding GRANTs)
CREATEDB  -- Allows the user to create databases
CREATEROLE  -- Allows the user to create and manage roles
INHERIT  -- User inherits the rights of any roles they are granted
REPLICATION  -- Allows the user to initiate streaming replication and backups
BYPASSRLS;  -- Allows the user to bypass row-level security policies (for superusers)

-- Grant the admin role to user_lawrence and user_savannah
GRANT role_admin TO user_lawrence WITH ADMIN OPTION;
GRANT role_admin TO user_savannah WITH ADMIN OPTION;
GRANT role_admin TO user_christina WITH ADMIN OPTION;
GRANT role_admin TO user_tim WITH ADMIN OPTION;

CREATE USER e1flastname;
CREATE USER e2flastname;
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