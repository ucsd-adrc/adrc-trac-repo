#!/bin/bash
set -e

# Drop and recreate the test SCHEMA
psql -v ON_ERROR_STOP=1 <<-EOSQL
DROP SCHEMA IF EXISTS test CASCADE;
CREATE SCHEMA test;
GRANT USAGE ON SCHEMA test TO $POSTGRES_ADD_USER;
EOSQL

# 1. dump the adrc SCHEMA
# 2. sed replace all 
#       - "adrc."" w/ "test."
#       - "adrc-admin" w/ "adrc_user"
pg_dump --table="$POSTGRES_SCHEMA.*" --dbname="$POSTGRES_DB" \
    | sed   -e "s/$POSTGRES_SCHEMA.\(tbl\|combo\|qry\)/$POSTGRES_TEST_SCHEMA.\1/" \
            -e "s/$POSTGRES_SCHEMA.\(tbl\|combo\|seq\)/$POSTGRES_TEST_SCHEMA.\1/" \
            -e "s/$POSTGRES_SUPER_USER/$POSTGRES_ADD_USER/" \
    | psql --dbname="$POSTGRES_DB"

# Grant access to mock adusers 
psql -v ON_ERROR_STOP=1 <<-EOSQL
GRANT USAGE ON SCHEMA test TO e1flastname;
GRANT ALL ON ALL TABLES IN SCHEMA test TO e1flastname;
GRANT ALL ON ALL SEQUENCES IN SCHEMA test TO e1flastname;

GRANT USAGE ON SCHEMA test TO e2flastname;
GRANT ALL ON ALL TABLES IN SCHEMA test TO e2flastname;
GRANT ALL ON ALL SEQUENCES IN SCHEMA test TO e2flastname;
EOSQL

# Copy changelog fn defs
psql -v ON_ERROR_STOP=1 <<-EOSQL
  DO \$\$
  DECLARE
    function_def TEXT;
    function_name TEXT;
    function_oid OID;
    new_function_def TEXT;
  BEGIN
    -- Find fn_log functions 
    FOR function_oid IN
        SELECT oid
        FROM pg_proc
        WHERE proname LIKE 'fn_log%'
    LOOP
        -- Copy function def over to test schema (replace "adrc" with "test")
        function_def := pg_catalog.pg_get_functiondef(function_oid);
        new_function_def := REPLACE(function_def, 'adrc.', 'test.');
        EXECUTE new_function_def;

        -- Log for tracking
        RAISE NOTICE 'Function copied: %', function_def;
    END LOOP;
  END
  \$\$;
EOSQL

# Set up changelogs on all tables
psql -v ON_ERROR_STOP=1 <<-EOSQL
DO \$\$
DECLARE
    table_record RECORD;
    col_name TEXT;
    field_counter INT := 1;
BEGIN
    -- Iterate over tables in the test schema
    FOR table_record IN SELECT table_name FROM information_schema.tables WHERE table_schema = 'test' AND table_type = 'BASE TABLE' AND table_name <> 'tbl_changelog' LOOP
        EXECUTE format('
            CREATE OR REPLACE TRIGGER tgr_log_changes_%I
            AFTER UPDATE OR INSERT ON test.%I
            FOR EACH ROW
            EXECUTE FUNCTION test.fn_log_changes()
        ', table_record.table_name, table_record.table_name);
    END LOOP;
END \$\$;
EOSQL