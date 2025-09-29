#!/bin/bash

# This script resets SQL tables on a MySQL container using psql.
# 
# It supports resetting tables from a dump
# It supports skipping certain "steps" (init, transfer, test)

# Usage:
# ./reset-sql-tables.sh -dump -skipADRC -skipTransfer -skipTest : does nothing
# ./reset-sql-tables.sh -skipTransfer -skipTest     : only reset init tables
# ./reset-sql-tables.sh -skipADRC -skipTest         : only rerun transfers
# ./reset-sql-tables.sh -skipADRC -skipTransfer     : only reset test schema

# Parameters:
# -dump         : [optional] Reset the transfer schema with the dump file
# -skipADRC     : [optional] Skip ADRC schema reset (init tables)
# -skipTransfer : [optional] Skip transferring data into tables
# -skipTest     : [optional] Skip resetting the test schema.

# Parameters
dump=false
skipADRC=false
skipTransfer=false
skipTest=false
prodRelease=false

# Parse parameters
while (( "$#" )); do
  case "$1" in
    -dump)
      dump=true
      shift
      ;;
    -skipADRC)
      skipADRC=true
      shift
      ;;
    -skipTransfer)
      skipTransfer=true
      shift
      ;;
    -skipTest)
      skipTest=true
      shift
      ;;
    -prodRelease)
      prodRelease=true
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
exec="$script_dir/run-query-podman.sh -asAdmin"

if [ "$skipADRC" = false ] ; then
    echo "DROP SCHEMA adrc CASCADE;" | $exec
    echo "CREATE SCHEMA adrc;" | $exec

    $exec -file $script_dir/drop-users.sql
    $exec -file $script_dir/drop-roles.sql
    $exec -file $script_dir/drop-groups.sql
fi

if [ "$dump" = true ] ; then
    echo "DROP SCHEMA transfer CASCADE;" | $exec

    for file in $script_dir/../init/00_db*; do 
        exec_cmd="podman exec -i adrc-sql psql -dadrc -f /docker-entrypoint-initdb.d/$(basename $file)"
        echo -e "\n$exec_cmd"
        eval $exec_cmd 
    done 
fi

if [ "$skipADRC" = false ] ; then 
    for file in $script_dir/../{init,queries}/*; do 
        if [[ ! $(basename $file) =~ db|\.sh$ ]]; then 
            echo -e "\n$(basename $file)"
            $exec -file $file 
            if [ $? -eq 1 ]; then
                exit 1
            fi
        fi 
    done 
fi 

if [ "$skipTransfer" = false ] ; then 
    for file in $script_dir/../transfers/*; do 
        echo -e "\n$(basename $file)"
        $exec -file $file 
        if [ $? -eq 1 ]; then
            exit 1
        fi
    done 
fi 

if [ "$prodRelease" = false ] && [ "$skipTransfer" = false ] ; then 
    echo -e "\nRunning mock-data inserts..."
    for file in $script_dir/../mock-data/*.sql; do 
        echo -e "\n$(basename $file)"
        $exec -file $file 
        if [ $? -eq 1 ]; then
            exit 1
        fi
    done 
else
    echo -e "\nSkipping mock-data inserts (-prodRelease is set)."
fi

if [ "$skipTest" = false ] ; then 
    # for file in $script_dir/../init/99_db*; do 
    #     echo -e "\n$(basename $file)"
    #     $exec -file $file 
    # done 
    file=$sript_dir/../init/99_db_test.sh
    exec_cmd="podman exec -i adrc-sql /bin/bash /docker-entrypoint-initdb.d/$(basename $file)"
    echo -e "\n$exec_cmd"
    eval $exec_cmd 
fi 

file=$sript_dir/../init/90_user_perms.sh
exec_cmd="podman exec -i adrc-sql /bin/bash /docker-entrypoint-initdb.d/$(basename $file)"
echo -e "\n$exec_cmd"
eval $exec_cmd 
