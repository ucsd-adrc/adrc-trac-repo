$exec = "$PSScriptRoot\run-query.ps1"

# Drop entire ADRC database and recreate (fastest way to drop all tables)
Invoke-Expression "`"drop database adrc; create database adrc;`" | $exec"

# Iterate through init sql files and execute them all
Get-ChildItem "$PSScriptRoot\..\init" `
| Where-Object Name -NotMatch "00|99" `
| ForEach-Object {
    Invoke-Expression "$exec -file $($_.FullName)";
}

# Iterate through transfer files and execute them all
Get-ChildItem "$PSScriptRoot\..\queries" | ForEach-Object {
    Invoke-Expression "$exec -file $($_.FullName)";
}

# Populate the test database afterwards
Get-ChildItem "$PSScriptRoot\..\init" `
| Where-Object Name -Match "test" `
| ForEach-Object {
    Invoke-Expression "$exec -file $($_.FullName) -asAdmin";
}