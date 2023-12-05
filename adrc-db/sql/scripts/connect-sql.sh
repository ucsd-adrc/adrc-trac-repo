#!/bin/bash

# This script connects to an interactive PostgreSQL shell session 
#   on the database container using psql.
# 
# It supports executing commands as a regular user or as an admin.
# It also supports starting a bash shell instead of a psql shell.

# Usage:
# ./connect-sql.sh
# ./connect-sql.sh -asAdmin
# ./connect-sql.sh -shell

# Parameters:
# -asAdmin                      : [optional] switch to connect to psql as admin
# -shell                        : [optional] switch to connect to bash instead

# Parameters
asAdmin=false
shell=false

# Parse parameters
while (( "$#" )); do
  case "$1" in
    -asAdmin)
      asAdmin=true
      shift
      ;;
    -shell)
      shell=true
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

# SQL command or shell command
if [ "$shell" = true ] ; then
    exec_cmd="/bin/bash"
else
    exec_cmd="psql -U$user -dadrc"
fi

# Execute the command on the MySQL container
docker exec -it adrc-sql /bin/bash -c "$exec_cmd"