#!/bin/bash

# This script is used to populate the current shell's environment variables.
# It reads key-value pairs from a .env file and exports them as environment variables.

# Usage:
# source set-env.sh
# OR
# . ./path/to/set-env.sh

# The script reads the .env file line by line, splits each line on the '=' character, 
# and then exports each key-value pair as an environment variable. 

# Please note that this script should be run with 'source' or '.' to make the exported 
# variables available in the current shell.
# 
# Plese see Usage note above for examples on how to run script.

# Also, be aware that this script doesn't handle values with spaces or special characters perfectly. 
# If your .env file contains such values, you might need a more sophisticated parsing method.

script_dir=$(dirname "${BASH_SOURCE[0]}")
dotenv="$script_dir/.env"

while IFS='=' read -r key value
do
    if [ -n "$line" ]; then
        echo "export $key=$value"
        export $key=$value
    fi
done < $dotenv
