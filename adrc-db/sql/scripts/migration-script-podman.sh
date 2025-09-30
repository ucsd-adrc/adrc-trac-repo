#!/bin/bash

# This script migrates the migration schema and any explicit changes specified in ../migration/yyyy-mm-dd if specified to the adrc schema

# Usage:
# ./migration-script.sh -contOnFail : will upsert migration schema to adrc schema, not stopping upon error
# ./migration-script.sh -contOnFail -structAndData : will run structure and data files in migration directory then upsert migration schema to adrc schema, not stopping upon error
# ./migration-script.sh -structAndData : will run structure and data files in migration directory then upsert migration schema to adrc schema, stopping upon first error
# ./migration-script.sh : will upsert migration schema to adrc schema, stopping upon first error

# Paramters:
# structAndData : [optional] Will run ../migration *.sql files in alphanumerical order
# contOnFail : [optional] Will continue running even if a migration *.sql file fails

# Parameters
structAndData=false
upsertData=false
continueOnFail=false

# Parse parameters
while (( "$#" )); do
  case "$1" in
    -contOnFail)
        continueOnFail=true
        shift
        ;;
    -structAndData)
        structAndData=true
        shift
        ;;
    -upsertData)
        upsertData=true
        shift
        ;;
    --) # end argument parsing
        shift
        break
        ;;
    -*|--*=) # unsupported flags
        echo "Error: Unsupported flag $1" >&2
        exit 1
        ;;
    *) # preserve positional arguments
        PARAMS="$PARAMS $1"
        shift
        ;;
  esac
done

# Script setup
OS=$(uname)
case "$OS" in
    "Linux")
        echo "Detected Linux OS"
        path_cmd="realpath"
    ;;
    "Darwin")
        echo "Detected macOS"
        path_cmd="grealpath"
    ;;
    *)
        echo "Error: Unsupported OS - $OS"
        exit 1
    ;;
esac

script_dir=$(dirname "$0")
exec="$script_dir/run-query-podman.sh -asAdmin"
sql_cmd="psql -1 -v ON_ERROR_STOP=1 -U adrc-admin -d adrc"
# container_id="podman ps | grep "adrc-db" | awk '{print $1}'"

# run the explicit changes first, then do upserting?
if [ "$structAndData" = true ] ; then
    echo "Checking if the Migration Log table exists in adrc"

    TABLE_EXISTS=$(podman exec adrc-sql psql -U adrc-admin -d adrc -tAc "SELECT to_regclass('adrc.tbl_migrations_log');")
    echo "$TABLE_EXISTS"

    if [[ "$TABLE_EXISTS" == "adrc.tbl_migrations_log" ]]; then
        echo "Migration Log table already exists. Skipping creation of Migration Log table."
    else
        echo "Migrations Log table not found. Creating Migration Log table..."
        $exec -file $script_dir/../migration/init/01_migration_table_init.sql
    fi

    # Fetch list of applied migrations
    APPLIED_MIGRATIONS=$(podman exec adrc-sql psql -U adrc-admin -d adrc -t -c "SELECT filename FROM adrc.tbl_migrations_log;" | tr -d '[:space:]')

    migration_dir="$script_dir/../migration"
    if [ -d "$migration_dir" ]; then
        # Assumes glob sorts in alphanumerical order
        echo -e "\nData/Structure sql queries started"
        for dir in $migration_dir/*; do
            if [[ -d "$dir" && "$(basename "$dir")" =~ ^[0-9]{4}_[0-9]{2}_[0-9]{2}$ ]]; then
                echo "Processing directory: $dir"
            else
                echo "Skipping non-date directory: $dir"
                continue
            fi
            for file in $dir/*.sql; do
                [ -f "$file" ] || continue
                RELPATHNAME=$("$path_cmd" --relative-to="$migration_dir" "$file")
                if echo "$APPLIED_MIGRATIONS" | grep -q "$RELPATHNAME"; then
                    echo "Skipping already applied migration: $RELPATHNAME"
                else
                    if [[ "$RELPATHNAME" == *"_db_migration_pg.sql" ]]; then
                        echo "Applying data migration: $RELPATHNAME"
                        podman exec adrc-sql psql -c "DROP SCHEMA IF EXISTS migration CASCADE;"
                    else
                        echo "Applying structure migration: $RELPATHNAME"
                    fi
                    
                    # Execute the migration file with error handling
                    output=$(cat $file | podman exec -i adrc-sql /bin/bash -c "$sql_cmd" 2>&1)
                    if [[ "$output" == *"ERROR"* ]]; then
                        echo "$output"
                        echo "Failed to apply migration: $RELPATHNAME"
                        MIGRATION_FAILED=1
                        if [ "$continueOnFail" = true ]; then
                            echo -e "\n$RELPATHNAME failed, skipped"
                        else
                            exit 1
                        fi
                    else
                        echo "$output"

                        # Insert migration record
                        podman exec -i adrc-sql psql -U adrc-admin -d adrc -c "INSERT INTO adrc.tbl_migrations_log (filename) VALUES ('$RELPATHNAME');"
                        echo "Successfully applied migration: $RELPATHNAME"
                    fi
                fi

            done
        done
        echo -e "\nData/Structure sql queries ended"

        file=$sript_dir/../init/90_user_perms.sh
        exec_cmd="podman exec -i adrc-sql /bin/bash /docker-entrypoint-initdb.d/$(basename $file)"
        echo -e "\n$exec_cmd"
        eval $exec_cmd
    fi
fi

upsert_dir="$script_dir/../migration/migration-scripts"

if [ "$upsertData" = true -a -d "$upsert_dir" ]; then
    echo -e "\nUpserting from migration to adrc started"
    for file in $upsert_dir/*.sql; do
        [ -f "$file" ] || continue
        echo -e "\n$(basename $file)"
        $exec -file $file
        if [ $? -eq 1 ]; then
            if [ "$continueOnFail" = true ]; then
                echo -e "\n$(basename $file) failed, skipped"
            else
                exit 1
            fi
        fi
    done
    echo -e "\nUpserting from migration to adrc ended"
fi
