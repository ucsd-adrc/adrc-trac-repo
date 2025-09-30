#!/bin/bash

# This script executes SQL queries on a MySQL container using psql.
# 
# It supports executing queries from a file or from the pipeline.
# It also supports executing queries as a regular user or as an admin.
# It also supports returning query results as JSON.

# Usage:
# ./run-query.sh -file your_file.sql
# ./run-query.sh -file your_file.sql -asAdmin
# echo "SELECT count(*) FROM adrc.tbl_subject" | ./run-query.sh
# echo "SELECT count(*) FROM adrc.tbl_subject" | ./run-query.sh -asAdmin
# echo "SELECT count(*) FROM adrc.tbl_subject" | ./run-query.sh -asJson

# Parameters:
# -file <./path/to/file.sql>    : [optional] reads query from filepath passed in
# -asAdmin                      : [optional] switch to execute query as Admin
# -asJson                       : [optional] switch to return query results as JSON

file=""
asAdmin=false
asJson=false
while (( "$#" )); do
  case "$1" in
    -file)
      file=$2
      shift 2
      ;;
    -asAdmin)
      asAdmin=true
      shift
      ;;
    -asJson)
      asJson=true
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

# User selection
if [ "$asAdmin" = true ] ; then
    user="adrc-admin"
else
    user="adrc_user"
fi

# Pipes the contents of the sql query into command (interprets sql query)
# 
# Command:
#   psql                    shell for interacting w/ postgres server
# 
# Command args:
#   -Uadrc-user             (u)ser:     adrc_user   | adrc-admin
#   -dadrc                  (d)atabase: adrc
sql_cmd="psql -U$user -dadrc"

# If asJson flag is set, modify the sql command to return result as JSON
if [ "$asJson" = true ] ; then
    sql_cmd+=" -t"
fi

# Execute the command on the MySQL container
# 
# Docker command:
#   exec                    execute a command on a running container
# 
# Docker command args:
#   -(i)nteractive:         specify an executable to run (/bin/bash to interpret command)
#   -(c)ommand:             see above. pipes query into psql shell
if [ -n "$file" ] ; then
    output=$(cat $file | podman exec -i adrc-sql /bin/bash -c "$sql_cmd" 2>&1)
    if [[ "$output" == *"ERROR"* ]]; then
        echo "$output"
        exit 1
    else
        echo "$output"
    fi
else
    while IFS= read -r query || [ -n "$query" ]; do
        if [ "$asJson" = true ] ; then
            query="SELECT array_to_json(array_agg(row_to_json(t))) FROM ($query) t;"
        fi
        echo "$query" | podman exec -i adrc-sql /bin/bash -c "$sql_cmd"
    done
fi
