# This script is used to populate the current shell's environment variables from a .env file.
# It reads key-value pairs from the .env file and sets them as environment variables.

# Usage:
# .\set-env.ps1

# The script reads the .env file line by line, splits each line on the '=' character, 
# and then sets each key-value pair as an environment variable using [System.Environment]::SetEnvironmentVariable.

# Please note that this script should be run in the same shell where you want the variables to be available. 

# Also, be aware that this script doesn't handle values with spaces or special characters perfectly. 
# If your .env file contains such values, you might need a more sophisticated parsing method.

$dotenv = "$PSScriptRoot/../.env"

Get-Content $dotenv | ForEach-Object {
    $key, $value = $_.split("=")
    [System.Environment]::SetEnvironmentVariable($key, $value)
}
