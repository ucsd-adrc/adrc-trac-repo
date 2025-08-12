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
#       - "adrc"" w/ "test"
#       - "adrc-admin" w/ "adrc_user"
pg_dump --schema="$POSTGRES_SCHEMA" --dbname="$POSTGRES_DB" \
  | sed -E \
        -e "s/\b$POSTGRES_SCHEMA\b/$POSTGRES_TEST_SCHEMA/g" \
        -e "s/\b$POSTGRES_TEST_SCHEMA-admin\b/$POSTGRES_ADD_USER/g" \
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
