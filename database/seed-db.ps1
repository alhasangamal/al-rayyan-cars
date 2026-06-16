$ErrorActionPreference = 'Stop'

$pgBin = 'C:\Program Files\PostgreSQL\18\bin'
$psql = Join-Path $pgBin 'psql.exe'
$createdb = Join-Path $pgBin 'createdb.exe'
$port = '55432'

& "$PSScriptRoot\start-db.ps1"

$env:PGPASSWORD = 'postgres'
$dbExists = & $psql -h localhost -p $port -U postgres -d postgres -t -A -c "SELECT 1 FROM pg_database WHERE datname = 'car_rental';"
if ($dbExists.Trim() -ne '1') {
  & $createdb -h localhost -p $port -U postgres car_rental
}
& $psql -h localhost -p $port -U postgres -d car_rental -f (Join-Path $PSScriptRoot 'schema.sql')
& $psql -h localhost -p $port -U postgres -d car_rental -c 'TRUNCATE TABLE cars RESTART IDENTITY CASCADE;'
& $psql -h localhost -p $port -U postgres -d car_rental -f (Join-Path $PSScriptRoot 'seed.sql')
& $psql -h localhost -p $port -U postgres -d car_rental -c "SELECT COUNT(*) AS cars_count FROM cars;"
