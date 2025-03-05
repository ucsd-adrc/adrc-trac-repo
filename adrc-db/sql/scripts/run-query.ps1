param(
    [System.IO.FileInfo]$file,
    [Parameter(ValueFromPipeline = $true)][string]$query,
    [switch]$asAdmin = $false,
    [switch]$asJson = $false
)

$user = if ($asAdmin) { "adrc-admin" } else { "adrc_user" }

# Pipes the contents of the sql query into command (interprets sql query)
# 
# Command:
#   psql                    shell for interacting w/ postgres server
# 
# Command args:
#   -Uadrc-user             (u)ser:     adrc_user   | adrc-admin
#   -dadrc                  (d)atabase: adrc
$sql_cmd = "cat | psql -U$user -dadrc"

# Execute the command on the MySQL container
# 
# Docker command:
#   exec                    execute a command on a running container
# 
# Docker command args:
#   -(i)nteractive:         specify an executable to run (/bin/bash to interpret command)
#   -(c)ommand:             see above. pipes query into psql shell
if ($file) {
    $output = Get-Content $file | docker compose exec -T db /bin/bash -c $sql_cmd 2>&1
    if ($output -Match "ERROR") {
        Write-Output $output
        exit 1
    }
    elseif ($output -Match "NOTICE") {
        Write-Output "$output"
    }
    else {
        Write-Output $output
    }
}
else {
    if ($asJson) {
        $query = "
            SELECT array_to_json(array_agg(row_to_json(t))) 
            FROM ($query) t;
        "
        $sql_cmd += " -t"
    }
    Write-Output $query | docker compose exec -T db /bin/bash -c $sql_cmd
}