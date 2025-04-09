#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 <<-EOSQL

-- Grant group_aduser_postgres all permissions for tables in the adrc schema
GRANT USAGE ON SCHEMA adrc TO group_aduser_postgres; -- access to adrc schema
GRANT ALL ON ALL TABLES IN SCHEMA adrc TO group_aduser_postgres; -- access to all tables in adrc schema
GRANT ALL ON ALL SEQUENCES IN SCHEMA adrc TO group_aduser_postgres; -- needed for INSERT (some tables may use sequences to auto-increment columns)
SELECT adrc.grant_select_on_current_adrc_views('group_aduser_postgres'); -- access to all views in adrc schma

-- Grant each aduser the group 'group_aduser_postgres'
GRANT group_aduser_postgres TO e1flastname;
GRANT group_aduser_postgres TO e2flastname;
GRANT group_aduser_postgres TO l1ong;
GRANT group_aduser_postgres TO sjhargrave;
GRANT group_aduser_postgres TO cgigliotti;
GRANT group_aduser_postgres TO sedland;
GRANT group_aduser_postgres TO bshiffle;
GRANT group_aduser_postgres TO djacobs;
GRANT group_aduser_postgres TO clino;
GRANT group_aduser_postgres TO mgp001;
GRANT group_aduser_postgres TO b1castillo;
GRANT group_aduser_postgres TO b1pulido;
GRANT group_aduser_postgres TO chikim;
GRANT group_aduser_postgres TO e2little;
GRANT group_aduser_postgres TO jfrascino;
GRANT group_aduser_postgres TO j5vargas;
GRANT group_aduser_postgres TO lpacheco;
GRANT group_aduser_postgres TO angama;
GRANT group_aduser_postgres TO ttruscott;
GRANT group_aduser_postgres TO bsescobedo;
GRANT group_aduser_postgres TO kportillo;
GRANT group_aduser_postgres TO isduran;

-- Map each aduser to its corresponding Postgres account
UPDATE adrc.tbl_aduser
SET postgres_username = aduser
WHERE aduser IN ('e1flastname', 'e2flastname', 'l1ong', 'sjhargrave', 'cgigliotti', 'sedland', 'bshiffle', 'djacobs');
