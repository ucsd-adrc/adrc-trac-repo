param(
    [System.IO.FileInfo]$file,
    [switch]$asAdmin = $false
)

$user = if ($asAdmin) { "root" } else { "adrc-user" }
$pass = if ($asAdmin) { "admin-secret" } else { "adrc-pw" }
$sql_cmd = "cat | mysql -hadrc-sql -u$user -p$pass -Dadrc"

Get-Content $file | docker run --rm --network adrc-net -i mysql:latest /bin/bash -c $sql_cmd