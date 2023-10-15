param(
    [System.IO.FileInfo]$file,
    [Parameter(ValueFromPipeline = $true)][string]$query,
    [switch]$asAdmin = $false,
    [ValidateSet("adrc", "test")]$database = "adrc"
)

$user = if ($asAdmin) { "root" } else { "adrc-user" }
$pass = if ($asAdmin) { "admin-secret" } else { "adrc-pw" }

# Pipes the contents of the sql query into command (interprets sql query)
# 
# Command:
#   mysql                   mysql shell for interacting w/ mysql server
# 
# Command args:
#   -hadrc-sql              (h)ostname: adrc-sql
#   -uadrc-user             (u)ser:     adrc-user
#   -padrc-pw               (p)assword: adrc-pw
#   -D$db                   (D)atabase: $db (adrc | test)
$sql_cmd = "cat | mysql -hadrc-sql -u$user -p$pass -D$database"

# Execute the command on the MySQL container
# 
# Docker command:
#   exec                    execute a command on a running container
# 
# Docker command args:
#   -(i)nteractive:         specify an executable to run (/bin/bash to interpret command)
#   -(c)ommand:             see above. pipes query into mysql shell
if ($file) {
    Get-Content $file | docker exec -i adrc-sql /bin/bash -c $sql_cmd
}
else {
    Write-Output $query | docker exec -i adrc-sql /bin/bash -c $sql_cmd
}