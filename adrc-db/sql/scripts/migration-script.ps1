param(
    [string]$Date
)

$exec = "$PSScriptRoot\run-query.ps1 -asAdmin"
$hasDate = $false
$dateRegex = "^[0-9]+_[0-9]+_[0-9]+$"

if ($PSBoundParameters.ContainsKey('Date')) {
    if ($Date -match $dateRegex) {
        $hasDate = $true
    } else {
        Write-Output "Invalid Date"
        exit 1
    }
} else {
    Write-Output "No Date provided"
    exit 1
}

if ( $hasDate ) {
    $migration_dir = "$PSScriptRoot\..\migration\$Date"

    if (Test-Path -Path $migration_dir) {
        Write-Output "`nDump sql queries started"
            
        # Iterate through dumped files and execute them all
        Get-ChildItem -Path "$migration_dir\*.sql" | ForEach-Object {
            Write-Output "`n$($_.Name)"
            Invoke-Expression "$exec -file $($_.FullName)"
            if ($LASTEXITCODE -eq 1) {
                exit 1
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
                    exit 1
                } 
            }            

            Write-Output "`nStructure sql queries ended"   
        } else {
            Write-Output "`nmigration\$Date\structure does not exist, skipped"
        }
        
        if (Test-Path -Path "$migration_dir\data") {
            Write-Output "`nData sql queries started"
            
            # Iterate through dumped files and execute them all
            Get-ChildItem -Path "$migration_dir\data\*.sql" | ForEach-Object {
                Write-Output "`n$($_.Name)"
                Invoke-Expression "$exec -file $($_.FullName)"
                if ($LASTEXITCODE -eq 1) {
                    exit 1
                } 
            }
            
            Write-Output "`nData sql queries ended"
        } else {
            Write-Output "`nmigration\$Date\data does not exist, skipped"
        }

    } else {
        Write-Output "`nmigration\$Date does not exist"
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
            exit 1
        } 
    }
    
    Write-Output "`nUpserting from migration to adrc ended"
} else {
    Write-Output "`nmigration/migration-scripts does not exist, skipped"
} 