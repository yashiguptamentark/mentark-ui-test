# Mentark Diagnostics - Database Setup Script (PowerShell)
# This script creates the database and runs all migrations

param(
    [string]$DB_NAME = "mentark_diagnostics",
    [string]$DB_USER = "postgres",
    [string]$DB_HOST = "localhost",
    [int]$DB_PORT = 5432
)

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Green
Write-Host "Mentark Diagnostics - Database Setup" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check if psql is available
$psqlPath = Get-Command psql -ErrorAction SilentlyContinue
if (-not $psqlPath) {
    Write-Host "Error: psql command not found. Please install PostgreSQL client." -ForegroundColor Red
    exit 1
}

# Prompt for database password
$securePassword = Read-Host "Enter PostgreSQL password for user '$DB_USER'" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
$DB_PASSWORD = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)
$env:PGPASSWORD = $DB_PASSWORD

Write-Host "Creating database '$DB_NAME' if it doesn't exist..." -ForegroundColor Yellow
$createDbQuery = "CREATE DATABASE $DB_NAME;"
try {
    & psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d postgres -c $createDbQuery 2>&1 | Out-Null
    Write-Host "Database created or already exists" -ForegroundColor Green
} catch {
    Write-Host "Database may already exist (this is OK)" -ForegroundColor Yellow
}

$schemaPath = Join-Path $PSScriptRoot "schema.sql"
Write-Host "Running schema migration..." -ForegroundColor Yellow

try {
    & psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f $schemaPath
    
    Write-Host "✓ Database schema created successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Tables created:" -ForegroundColor Green
    & psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -c "\dt" | Select-String -Pattern "users|diagnostic"
    
    Write-Host ""
    Write-Host "Setup complete!" -ForegroundColor Green
} catch {
    Write-Host "✗ Error creating database schema" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}

