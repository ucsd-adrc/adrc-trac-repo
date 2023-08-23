param(
    [ValidateSet("tbl_subject", "tbl_staff")]$table,
    [System.IO.FileInfo]$jsonPayload
)

$payload = (Get-Content $jsonPayload | ConvertFrom-Json)

$fields = $payload[0].PSObject.Properties.Name -join ','
$query = @"
INSERT INTO $table
    ($fields)
VALUES

"@

$query += ($payload | ForEach-Object { @"
    ($(
        ($_.PSObject.Properties | ForEach-Object {
            if ($_.TypeNameOfValue -eq 'System.String') {
                $_.Value -replace '^|$', '"'
            } else {
                $_.Value
            }
        }) -join ','
    ))
"@ }) -join ",`n"

$query