#!/bin/bash

# This script migrates the migration schema and any explicit changes specified in ../migration/yyyy-mm-dd if specified to the adrc schema

# Usage:
# ./migration-script.sh <yyyy-mm-dd> : will run structure and data for corresponding yyyy-mm-dd structure and ta files and upsert migration schema to adrc schema
# ./migration-script.sh : will upsert migration schema to adrc schema

# Paramters:
# date <yyyy-mm-dd> : [optional] Will run ../migration/yyyy-mm-dd/structure then data files in alphanumerical order

# Parameters
hasDate=false
date="NO_DATE"

# Ask how we want this to be done, should the user feed in just the date, or the relative location?
if [ "$#" -gt 0 ] ; then
    date_regex="^[0-9]+_[0-9]+_[0-9]+$"
    if [[ "$1" =~ $date_regex ]]; then
        hasDate=true
        date=$1
    else
        echo "Invalid Date"
        exit 1
    fi
fi

script_dir=$(dirname "$0")
exec="$script_dir/run-query.sh -asAdmin"

# run the explicit changes first, then do upserting?
if [ "$hasDate" = true ] ; then
    migration_dir = "$script_dir/../migration/$date"

    # Assumes glob sorts in order and only .sql files are in directory
    for file in $migration_dir/structure/*; do
        echo -e "\n$(basename $file)"
        $exec -file $file
        if [ $? -eq 1 ]; then
            exit 1
        fi
    done

    for file in $migration_dir/data/*; do
        echo -e "\n$(basename $file)"
        $exec -file $file
        if [ $? -eq 1 ]; then
            exit 1
        fi
    done
fi

# $exec -file $script_dir/migration-scripts/upsert-combo_staff_location.sql
