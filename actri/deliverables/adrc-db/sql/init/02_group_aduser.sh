#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 <<-EOSQL

-- Create new group
CREATE GROUP group_aduser_postgres; -- noqa: PRS
-- Grant group_new all permissions for tables in the adrc schema
GRANT USAGE ON SCHEMA adrc TO group_aduser_postgres; -- access to adrc schema
GRANT ALL ON ALL TABLES IN SCHEMA adrc TO group_aduser_postgres; -- access to all tables in adrc schema
GRANT ALL ON ALL SEQUENCES IN SCHEMA adrc TO group_aduser_postgres; -- needed for INSERT (some tables may use sequences to auto-increment columns)
SELECT grant_select_on_current_adrc_views('group_aduser_postgres'); -- access to all views in adrc schma

-- Grant each aduser the group 'group_aduser_postgres'
GRANT group_aduser_postgres TO e1flastname;
GRANT group_aduser_postgres TO e2flastname;
GRANT group_aduser_postgres TO l1ong;
GRANT group_aduser_postgres TO sjhargrave;
GRANT group_aduser_postgres TO cgigliotti;
GRANT group_aduser_postgres TO sedland;
GRANT group_aduser_postgres TO bshiffle;
GRANT group_aduser_postgres TO djacobs;

-- Map each aduser to its corresponding Postgres account
UPDATE adrc.tbl_aduser
SET postgres_username = aduser
WHERE aduser IN ('e1flastname', 'e2flastname', 'l1ong', 'sjhargrave', 'cgigliotti', 'sedland', 'bshiffle', 'djacobs');
