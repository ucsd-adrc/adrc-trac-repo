param(
    [string]$query
)

$sql_cmd = "cat | mysql -hadrc-sql -uadrc-user -padrc-pw -Dadrc"

$query | docker exec -i adrc-sql /bin/bash -c $sql_cmd