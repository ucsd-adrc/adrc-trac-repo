param(
    [switch]$dump,
    [switch]$skipADRC,
    [switch]$skipTransfer,
    [switch]$skipTest
)

$exec = "$PSScriptRoot\run-query.ps1 -asAdmin"

if (-not $skipADRC) {
    # Drop entire ADRC schema and recreate (fastest way to drop all tables)
    Invoke-Expression "`"DROP SCHEMA adrc CASCADE;`" | $exec"
    Invoke-Expression "`"CREATE SCHEMA adrc;`" | $exec"
}

# Re-initialize the transfers dump
if ($dump) {
    Invoke-Expression "`"DROP SCHEMA transfer CASCADE;`" | $exec"
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -Match "00_db" `
    | ForEach-Object {
        $exec_cmd = "docker exec -i adrc-sql psql -dadrc -f /docker-entrypoint-initdb.d/$($_.Name)"
        Write-Output "`n$exec_cmd"
        Invoke-Expression $exec_cmd
    }
}

if (-not $skipADRC) {
    # Iterate through init sql files and execute them all
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -NotMatch "00_db|99_db|\.sh$" `
    | ForEach-Object {
<<<<<<< HEAD
        Write-Output "`n$_.Name"
=======
        Write-Output "`n$($_.Name)"
>>>>>>> origin/postgres-refactor
        Invoke-Expression "$exec -file $($_.FullName)"
    }
}

if (-not $skipTransfer) {
    # Iterate through transfer files and execute them all
    Get-ChildItem "$PSScriptRoot\..\queries" | ForEach-Object {
<<<<<<< HEAD
        Write-Output "`n$_.Name"
=======
        Write-Output "`n$($_.Name)"
>>>>>>> origin/postgres-refactor
        Invoke-Expression "$exec -file $($_.FullName)"
    }
}

if (-not $skipTest) {
    # Populate the test schema afterwards
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -Match "99_db" `
    | ForEach-Object {
<<<<<<< HEAD
        Write-Output "`n$_.Name"
        Invoke-Expression "$exec -file $($_.FullName)"
    }
}
=======
        Write-Output "`n$($_.Name)"
        Invoke-Expression "$exec -file $($_.FullName)"
    }
}

# Grant permissions to standard user afterwards
# -- need to each time the ADRC schema gets recreated
$file = Get-ChildItem "$PSScriptRoot\..\init\99_user_perms.sh"
$exec_cmd = "docker exec -i adrc-sql /bin/bash /docker-entrypoint-initdb.d/$($file.Name)"
Write-Output "`n$($file.Name)"
Invoke-Expression "$exec_cmd -file $($_.FullName)"
>>>>>>> origin/postgres-refactor
