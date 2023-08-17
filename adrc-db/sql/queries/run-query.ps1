$queries = Get-ChildItem $PSScriptRoot | Where-Object -Property Name -Match '.sql'
$prompt = "
Available queries
-----------------
`t" + ($queries -join "`n`t") + "

Select Query to run"

while (-not ($query -in $queries.Name)) {
    $query = Read-Host -Prompt $prompt
}

$sql_cmd = "cat | mysql -hadrc-sql -uadrc-user -padrc-pw -Dadrc"

Get-Content "$PSScriptRoot/$query" | docker run --rm --network adrc-net -i mysql:latest /bin/bash -c $sql_cmd