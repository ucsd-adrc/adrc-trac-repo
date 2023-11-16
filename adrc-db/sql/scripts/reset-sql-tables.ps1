param(
    [switch]$dump,
    [switch]$skipADRC,
    [switch]$skipTransfer,
    [switch]$skipTest
)


$exec = "$PSScriptRoot\run-query.ps1"

if (-not $skipADRC) {
    # Drop entire ADRC database and recreate (fastest way to drop all tables)
    Invoke-Expression "`"drop database adrc; create database adrc;`" | $exec"
}

# Re-initialize the transfers dump
if ($dump) {
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -Match "00_db" `
    | ForEach-Object {
        Invoke-Expression "$exec -file $($_.FullName) -asAdmin";
    }
}

if (-not $skipADRC) {
    # Iterate through init sql files and execute them all
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -NotMatch "00_db|99" `
    | ForEach-Object {
        Invoke-Expression "$exec -file $($_.FullName)";
    }
}

if (-not $skipTransfer) {
    # Iterate through transfer files and execute them all
    Get-ChildItem "$PSScriptRoot\..\queries" | ForEach-Object {
        Invoke-Expression "$exec -file $($_.FullName)";
    }
}

if (-not $skipTest) {
    # Populate the test database afterwards
    Get-ChildItem "$PSScriptRoot\..\init" `
    | Where-Object Name -Match "99" `
    | ForEach-Object {
        Invoke-Expression "$exec -file $($_.FullName) -asAdmin";
    }
}