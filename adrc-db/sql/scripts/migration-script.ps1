param(
    [switch]$contOnFail,
    [string]$date=''
)

# This script migrates the migration schema and any explicit changes specified in ../migration/yyyy-mm-dd if specified to the adrc schema

# Usage:
# .\migration-script.ps1 -contOnFail : will upsert migration schema to adrc schema, not stopping upon error
# .\migration-script.ps1 -contOnFail -date <yyyy-mm-dd> : will run structure and data for corresponding yyyy-mm-dd structure and ta files and upsert migration schema to adrc schema, not stopping upon error
# .\migration-script.ps1 -date <yyyy-mm-dd> : will run structure and data for corresponding yyyy-mm-dd structure and ta files and upsert migration schema to adrc schema, stopping upon first error
# .\migration-script.ps1 : will upsert migration schema to adrc schema, stopping upon first error

$exec = "$PSScriptRoot\run-query.ps1 -asAdmin"
$hasDate = $false
$dateRegex = "^[0-9]+_[0-9]+_[0-9]+$"

if ($PSBoundParameters.ContainsKey('date')) {
    Write-Output "$date"
    if ($date -match $dateRegex) {
        $hasDate = $true
    } else {
        Write-Output "Invalid Date"
        exit 1
    }
}

if ( $hasDate ) {
    $migration_dir = "$PSScriptRoot\..\migration\$date"

    if (Test-Path -Path $migration_dir) {
        Write-Output "`nDump sql queries started"

        Invoke-Expression "`"DROP SCHEMA IF EXISTS migration CASCADE;`" | $exec"
            
        # Iterate through dumped files and execute them all
        Get-ChildItem -Path "$migration_dir\*.sql" | ForEach-Object {
            Write-Output "`n$($_.Name)"
            Invoke-Expression "$exec -file $($_.FullName)"
            if ($LASTEXITCODE -eq 1) {
                if ($contOnFail) {
                    Write-Output "`n$($_.Name) failed, skipped"
                } else {
                    exit 1
                }
            } 
        }
        
        Write-Output "`nDump sql queries ended"

        if (Test-Path -Path "$migration_dir\structure") {
            Write-Output "`nStructure sql queries started"
            
            # Iterate through dumped files and execute them all
            Get-ChildItem -Path "$migration_dir\structure\*.sql" | ForEach-Object {
                Write-Output "`n$($_.Name)"
                Invoke-Expression "$exec -file $($_.FullName)"
                if ($LASTEXITCODE -eq 1) {
                    if ($contOnFail) {
                        Write-Output "`n$($_.Name) failed, skipped"
                    } else {
                        exit 1
                    }
                } 
            }            

            Write-Output "`nStructure sql queries ended"   
        } else {
            Write-Output "`nmigration\$date\structure does not exist, skipped"
        }
        
        if (Test-Path -Path "$migration_dir\data") {
            Write-Output "`nData sql queries started"
            
            # Iterate through dumped files and execute them all
            Get-ChildItem -Path "$migration_dir\data\*.sql" | ForEach-Object {
                Write-Output "`n$($_.Name)"
                Invoke-Expression "$exec -file $($_.FullName)"
                if ($LASTEXITCODE -eq 1) {
                    if ($contOnFail) {
                        Write-Output "`n$($_.Name) failed, skipped"
                    } else {
                        exit 1
                    }
                } 
            }
            
            Write-Output "`nData sql queries ended"
        } else {
            Write-Output "`nmigration\$date\data does not exist, skipped"
        }

    } else {
        Write-Output "`nmigration\$date does not exist"
        if ($contOnFail) {
            Write-Output "`nmigration\$date skipped"
        } else {
            exit 1
        }
    }
}

$upsert_dir = "$PSScriptRoot\..\migration\migration-scripts"

if (Test-Path -Path "$upsert_dir") {
    Write-Output "`nUpserting from migration to adrc started"
    
    # Iterate through dumped files and execute them all
    Get-ChildItem "$upsert_dir\*.sql" | ForEach-Object {
        Write-Output "`n$($_.Name)"
        Invoke-Expression "$exec -file $($_.FullName)"
        if ($LASTEXITCODE -eq 1) {
            if ($contOnFail) {
                Write-Output "`n$($_.Name) failed, skipped"
            } else {
                exit 1
            }
        } 
    }
    
    Write-Output "`nUpserting from migration to adrc ended"
} else {
    Write-Output "`nmigration/migration-scripts does not exist, skipped"
} 