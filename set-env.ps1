$dotenv = "$PSScriptRoot/.env"

Get-Content $dotenv | ForEach-Object {
    $key, $value = $_.split("=")
    [System.Environment]::SetEnvironmentVariable($key, $value)
}