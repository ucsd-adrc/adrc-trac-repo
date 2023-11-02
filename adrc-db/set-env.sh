#!/bin/bash
set -e

script_dir=$(dirname "${BASH_SOURCE[0]}")
dotenv="$script_dir/.env"

while IFS='=' read -r key value
do
    echo "export $key=$value"
    export $key=$value
done < $dotenv