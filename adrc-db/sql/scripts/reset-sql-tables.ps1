param(
    [switch]$dump,
    [switch]$skipADRC,
    [switch]$skipTransfer,
    [switch]$skipTest,
    [switch]$prodRelease
)

$exec = "$PSScriptRoot\run-query.ps1 -asAdmin"

if (-not $skipADRC) {
    # Drop entire ADRC schema and recreate (fastest way to drop all tables)
    Invoke-Expression "`"DROP SCHEMA adrc CASCADE;`" | $exec"
    Invoke-Expression "`"CREATE SCHEMA adrc;`" | $exec"

    # Also drop any users and roles created so they can properly be recreated if needed
    Invoke-Expression "$exec -file $PSScriptRoot\drop-users.sql"
    Invoke-Expression "$exec -file $PSScriptRoot\drop-roles.sql"
    Invoke-Expression "$exec -file $PSScriptRoot\drop-groups.sql"
}

# Re-initialize the transfers dump
if ($dump) {
    Invoke-Expression "`"DROP SCHEMA transfer CASCADE;`" | $exec"
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -Match "00_db" `
    | ForEach-Object {
        $exec_cmd = "docker compose exec -T db psql -dadrc -f /docker-entrypoint-initdb.d/$($_.Name)"
        Write-Output "`n$exec_cmd"
        Invoke-Expression $exec_cmd
    }
}

if (-not $skipADRC) {
    # Iterate through init sql files and execute them all
    Get-ChildItem "$PSScriptRoot\..\init","$PSScriptRoot\..\queries" `
    | Where-Object Name -NotMatch "db|\.sh$" `
    | ForEach-Object {
        Write-Output "`n$($_.Name)"
        Invoke-Expression "$exec -file $($_.FullName)"
        if ($LASTEXITCODE -eq 1) {
            exit 1
        } 
    }
}

if (-not $skipTransfer) {
    # Iterate through transfer files and execute them all
    Get-ChildItem "$PSScriptRoot\..\transfers" | ForEach-Object {
        Write-Output "`n$($_.Name)"
        Invoke-Expression "$exec -file $($_.FullName)"
        if ($LASTEXITCODE -eq 1) {
            exit 1
        } 
    }
}

if (-not $prodRelease -and -not $skipTransfer) {
    Write-Output "`nRunning mock-data inserts..."

    Get-ChildItem "$PSScriptRoot\..\mock-data" -Filter *.sql | Sort-Object Name | ForEach-Object {
        Write-Output "`n$($_.Name)"
        Invoke-Expression "$exec -file $($_.FullName)"
        if ($LASTEXITCODE -eq 1) {
            exit 1
        }
    }
} else {
    Write-Output "`nSkipping mock-data inserts (--prodRelease is set)."
}

if (-not $skipTest) {
    # Reset test schema afterwards using script
    $file = Get-ChildItem "$PSScriptRoot\..\init\99_db_test.sh"
    $exec_cmd = "docker compose exec -T db /bin/bash /docker-entrypoint-initdb.d/$($file.Name)"
    Write-Output "`n$($file.Name)"
    Invoke-Expression "$exec_cmd -file $($_.FullName)"
}

# Grant permissions to standard user afterwards
# -- need to each time the ADRC schema gets recreated
$file = Get-ChildItem "$PSScriptRoot\..\init\90_user_perms.sh"
$exec_cmd = "docker compose exec -T db /bin/bash /docker-entrypoint-initdb.d/$($file.Name)"
Write-Output "`n$($file.Name)"
Invoke-Expression "$exec_cmd -file $($_.FullName)"
