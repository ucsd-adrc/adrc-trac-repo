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
CREATE USER e1flastname WITH PASSWORD NULL;
CREATE USER e2flastname WITH PASSWORD NULL;
CREATE USER adrc_user WITH PASSWORD NULL;
CREATE USER l1ong WITH PASSWORD NULL;
CREATE USER sjhargrave WITH PASSWORD NULL;
CREATE USER cgigliotti WITH PASSWORD NULL;
CREATE USER sedland WITH PASSWORD NULL;
CREATE USER bshiffle WITH PASSWORD NULL;
CREATE USER djacobs WITH PASSWORD NULL;
CREATE USER clino WITH PASSWORD NULL;
CREATE USER mgp001 WITH PASSWORD NULL;
CREATE USER b1castillo WITH PASSWORD NULL;
CREATE USER b1pulido WITH PASSWORD NULL;
CREATE USER chikim WITH PASSWORD NULL;
CREATE USER e2little WITH PASSWORD NULL;
CREATE USER jfrascino WITH PASSWORD NULL;
CREATE USER j5vargas WITH PASSWORD NULL;
CREATE USER lpacheco WITH PASSWORD NULL;
CREATE USER angama WITH PASSWORD NULL;
CREATE USER ttruscott WITH PASSWORD NULL;
CREATE USER bsescobedo WITH PASSWORD NULL;
CREATE USER kportillo WITH PASSWORD NULL;
CREATE USER isduran WITH PASSWORD NULL;
CREATE USER nferng WITH PASSWORD NULL;
CREATE USER anjali WITH PASSWORD NULL;
CREATE USER mim080 WITH PASSWORD NULL;
CREATE USER sar028 WITH PASSWORD NULL;
CREATE USER haiyer WITH PASSWORD NULL;
CREATE USER jbrewer WITH PASSWORD NULL;
CREATE USER knissinen WITH PASSWORD NULL;
CREATE USER dsalmon WITH PASSWORD NULL;
CREATE USER dgalasko WITH PASSWORD NULL;
CREATE USER eareed WITH PASSWORD NULL;
CREATE USER gleger WITH PASSWORD NULL;
CREATE USER gpeavy WITH PASSWORD NULL;
CREATE USER jschlachetzki WITH PASSWORD NULL;
CREATE USER amorlettparedes WITH PASSWORD NULL;
CREATE USER sjerkins WITH PASSWORD NULL;
CREATE USER nkemmotsu WITH PASSWORD NULL;
CREATE USER kchhugani WITH PASSWORD NULL;
-- Create new group
CREATE GROUP group_aduser_postgres; -- noqa: PRS
EOSQL
