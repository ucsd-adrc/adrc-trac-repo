#!/bin/bash

# This script migrates the migration schema and any explicit changes specified in ../migration/yyyy-mm-dd if specified to the adrc schema

# Usage:
# ./migration-script.sh -contOnFail : will upsert migration schema to adrc schema, not stopping upon error
# ./migration-script.sh -contOnFail -date=<yyyy-mm-dd> : will run structure and data for corresponding yyyy-mm-dd structure and ta files and upsert migration schema to adrc schema, not stopping upon error
# ./migration-script.sh -date=<yyyy-mm-dd> : will run structure and data for corresponding yyyy-mm-dd structure and ta files and upsert migration schema to adrc schema, stopping upon first error
# ./migration-script.sh : will upsert migration schema to adrc schema, stopping upon first error

# Paramters:
# date <yyyy-mm-dd> : [optional] Will run ../migration/yyyy-mm-dd/structure then data files in alphanumerical order

# Parameters
hasDate=false
date="NO_DATE"
continueOnFail=false

# if [ "$#" -gt 0 ] ; then
#     date_regex="^[0-9]+_[0-9]+_[0-9]+$"
#     if [[ "$1" =~ $date_regex ]]; then
#         hasDate=true
#         date=$1
#     else
#         echo "Invalid Date"
#         exit 1
#     fi
# fi
date_regex="^[0-9]+_[0-9]+_[0-9]+$"

# Parse parameters
while (( "$#" )); do
  case "$1" in
    -contOnFail)
        continueOnFail=true
        shift
        ;;
    -date=*)
        date_pending="$1"
        date_pending="${date_pending#"-date="}"
        if [[ "$date_pending" =~ $date_regex ]]; then
            hasDate=true
            date=$date_pending
        else
            echo "Invalid Date"
            exit 1
        fi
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

script_dir=$(dirname "$0")
exec="$script_dir/run-query.sh -asAdmin"

# run the explicit changes first, then do upserting?
if [ "$hasDate" = true ] ; then
    migration_dir="$script_dir/../migration/$date"

    if [ -d "$migration_dir" ]; then
        # Assumes glob sorts in alphanumerical order
        echo -e "\nDump sql queries started"

        echo "DROP SCHEMA IF EXISTS migration CASCADE;" | $exec

        for file in $migration_dir/*.sql; do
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
        echo -e "\nDump sql queries ended"

        if [ -d "$migration_dir/structure" ]; then
            echo -e "\nStructure sql queries started"
            for file in $migration_dir/structure/*.sql; do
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
            echo -e "\nStructure sql queries ended"
        else
            echo -e "\nmigration/$date/structure does not exist, skipped"
        fi

        if [ -d "$migration_dir/data" ]; then
            echo -e "\nData sql queries started"
            for file in $migration_dir/data/*.sql; do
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
            echo -e "\nData sql queries ended"
        else
            echo -e "\nmigration/$date/data does not exist, skipped"
        fi
    else
        echo -e "\nmigration/$date does not exist"
        if [ "$continueOnFail" = true ]; then
            echo -e "\nmigration/$date skipped"
        else
            exit 1
        fi
    fi
fi

upsert_dir="$script_dir/../migration/migration-scripts"

if [ -d "$upsert_dir" ]; then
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
else
    echo -e "\nmigration/migration-scripts does not exist, skipped"
fi

# $exec -file $script_dir/migration-scripts/combo_upsert.sql
