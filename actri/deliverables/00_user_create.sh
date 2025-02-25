#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 <<-EOSQL
CREATE USER $POSTGRES_ADD_USER WITH PASSWORD '$POSTGRES_ADD_PASSWORD';

CREATE ROLE role_admin
NOLOGIN  -- This role is not meant for direct login, but for assignment to users
SUPERUSER  -- Gives full superuser rights
CREATEDB  -- Allows the role to create databases
CREATEROLE  -- Allows the role to create and manage roles
INHERIT  -- Role inherits rights from any roles it is granted
REPLICATION  -- Allows replication and backups
BYPASSRLS;  -- Allows bypassing row-level security policies

CREATE ROLE role_combo_modifier NOLOGIN;

CREATE ROLE role_query_executor NOLOGIN;

CREATE ROLE role_read_only NOLOGIN;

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

-- Create passwordless Postgres accounts for each aduser
CREATE USER l1ong WITH PASSWORD NULL;
CREATE USER sjhargrave WITH PASSWORD NULL;
CREATE USER cgigliotti WITH PASSWORD NULL;
CREATE USER sedland WITH PASSWORD NULL;
CREATE USER bshiffle WITH PASSWORD NULL;
CREATE USER djacobs WITH PASSWORD NULL;

-- Grant each aduser the group 'group_aduser_postgres'
GRANT group_aduser_postgres TO l1ong;
GRANT group_aduser_postgres TO sjhargrave;
GRANT group_aduser_postgres TO cgigliotti;
GRANT group_aduser_postgres TO sedland;
GRANT group_aduser_postgres TO bshiffle;
GRANT group_aduser_postgres TO djacobs;

-- Map each aduser to its corresponding Postgres account
UPDATE adrc.tbl_aduser
SET postgres_username = aduser
WHERE aduser IN ('l1ong', 'sjhargrave', 'cgigliotti', 'sedland', 'bshiffle', 'djacobs');


