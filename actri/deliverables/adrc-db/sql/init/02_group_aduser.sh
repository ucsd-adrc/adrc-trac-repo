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

INSERT INTO adrc.tbl_aduser (aduser, auth_level, postgres_username)
VALUES
    ('l1ong', 'admin', 'l1ong'),
    ('sjhargrave', 'admin', 'sjhargrave'),
    ('cgigliotti', 'admin', 'cgigliotti'),
    ('bshiffle', 'admin', 'bshiffle'),
    ('sedland', 'admin', 'sedland'),
    ('djacobs', 'staff', 'djacobs'),
    ('clino', 'staff', 'clino'),
    ('mgp001', 'staff', 'mgp001'),
    ('b1castillo', 'staff', 'b1castillo'),
    ('b1pulido', 'staff', 'b1pulido'),
    ('chikim', 'staff', 'chikim'),
    ('e2little', 'staff', 'e2little'),
    ('jfrascino', 'staff', 'jfrascino'),
    ('j5vargas', 'staff', 'j5vargas'),
    ('lpacheco', 'staff', 'lpacheco'),
    ('angama', 'staff', 'angama'),
    ('ttruscott', 'staff', 'ttruscott'),
    ('bsescobedo', 'staff', 'bsescobedo'),
    ('kportillo', 'staff', 'kportillo'),
    ('isduran', 'staff', 'isduran'),
    ('nferng','staff','nferng'),
    ('anjali','staff','anjali'),
    ('mim080','staff','mim080'),
    ('sar028','staff','sar028'),
    ('haiyer','staff','haiyer'),
    ('jbrewer','staff','jbrewer'),
    ('knissinen','staff','knissinen'),
    ('dsalmon','staff','dsalmon'),
    ('dgalasko','staff','dgalasko'),
    ('eareed','staff','eareed'),
    ('gleger','staff','gleger'),
    ('gpeavy','staff','gpeavy'),
    ('jschlachetzki','staff','jschlachetzki'),
    ('amorlettparedes','staff','amorlettparedes'),
    ('sjerkins','staff','sjerkins'),
    ('nkemmotsu','staff','nkemmotsu'),
    ('kchhugani','staff','kchhugani');
EOSQL
