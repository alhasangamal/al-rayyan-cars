$ErrorActionPreference = 'Stop'

$pgBin = 'C:\Program Files\PostgreSQL\18\bin'
$initdb = Join-Path $pgBin 'initdb.exe'
$pgCtl = Join-Path $pgBin 'pg_ctl.exe'
$psql = Join-Path $pgBin 'psql.exe'
$dataDir = Join-Path $PSScriptRoot 'pgdata'
$logDir = Join-Path $PSScriptRoot 'pglog'
$logFile = Join-Path $logDir 'postgres.log'
$passwordFile = Join-Path $env:TEMP 'car-rental-pgpass.txt'
$port = '55432'

New-Item -ItemType Directory -Force -Path $logDir | Out-Null

if (-not (Test-Path (Join-Path $dataDir 'PG_VERSION'))) {
  Set-Content -LiteralPath $passwordFile -Value 'postgres' -NoNewline -Encoding ASCII
  & $initdb -D $dataDir -U postgres --pwfile=$passwordFile -E UTF8 --locale=C
  Remove-Item -LiteralPath $passwordFile -Force -ErrorAction SilentlyContinue

  $configPath = Join-Path $dataDir 'postgresql.conf'
  $config = Get-Content -LiteralPath $configPath -Raw
  $config = $config -replace '#port = 5432', 'port = 55432'
  Set-Content -LiteralPath $configPath -Value $config -Encoding UTF8
}

$env:PGPASSWORD = 'postgres'
try {
  & $psql -h localhost -p $port -U postgres -d postgres -c 'select 1;' | Out-Null
  Write-Output "PostgreSQL is already running on port $port."
} catch {
  & $pgCtl -D $dataDir -l $logFile start
  Write-Output "PostgreSQL started on port $port."
}
