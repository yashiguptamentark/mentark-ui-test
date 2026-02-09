# =====================================================
# B.COM YEAR-3 MIGRATION RUNNER (PowerShell)
# =====================================================
# 
# This script runs all three B.Com Year-3 migrations in order.
# Make sure you have Supabase credentials configured.
#
# Usage:
#   .\run-bcom-migrations.ps1
# =====================================================

Write-Host "🎓 B.COM YEAR-3 MIGRATION RUNNER" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Load environment variables from .env.local
$envPath = Join-Path $PSScriptRoot "..\env.local"
if (Test-Path $envPath) {
    Write-Host "📁 Loading environment from env.local..." -ForegroundColor Yellow
    Get-Content $envPath | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
        }
    }
} else {
    Write-Host "❌ env.local not found at: $envPath" -ForegroundColor Red
    exit 1
}

$supabaseUrl = $env:SUPABASE_URL
$supabaseKey = $env:SUPABASE_SERVICE_ROLE_KEY

if (-not $supabaseUrl) {
    Write-Host "❌ SUPABASE_URL not found in env.local" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Supabase URL: $supabaseUrl" -ForegroundColor Green
Write-Host ""

# Function to run SQL file via Supabase REST API
function Invoke-SupabaseMigration {
    param(
        [string]$FilePath,
        [string]$MigrationName
    )
    
    Write-Host "📝 Running $MigrationName..." -ForegroundColor Cyan
    
    $sqlContent = Get-Content $FilePath -Raw
    
    $headers = @{
        "apikey" = $supabaseKey
        "Authorization" = "Bearer $supabaseKey"
        "Content-Type" = "application/json"
    }
    
    $body = @{
        query = $sqlContent
    } | ConvertTo-Json
    
    try {
        $response = Invoke-RestMethod -Uri "$supabaseUrl/rest/v1/rpc/exec_sql" -Method Post -Headers $headers -Body $body
        Write-Host "✅ $MigrationName complete" -ForegroundColor Green
        return $true
    } catch {
        Write-Host "❌ $MigrationName failed: $_" -ForegroundColor Red
        return $false
    }
}

# Run migrations in order
$migrationsPath = Join-Path $PSScriptRoot "migrations"

# Migration 1
$success = Invoke-SupabaseMigration `
    -FilePath (Join-Path $migrationsPath "022_insert_bcom_y3_questions.sql") `
    -MigrationName "Migration 022: B.Com Year-3 Questions + Options"

if (-not $success) {
    Write-Host ""
    Write-Host "⚠️  Migration failed. You can also run migrations manually:" -ForegroundColor Yellow
    Write-Host "1. Go to https://supabase.com/dashboard" -ForegroundColor White
    Write-Host "2. Open SQL Editor" -ForegroundColor White
    Write-Host "3. Copy-paste each migration file and run" -ForegroundColor White
    exit 1
}

Write-Host ""

# Migration 2
$success = Invoke-SupabaseMigration `
    -FilePath (Join-Path $migrationsPath "023_insert_commerce_academic_signals.sql") `
    -MigrationName "Migration 023: Commerce Academic Signals"

if (-not $success) { exit 1 }
Write-Host ""

# Migration 3
$success = Invoke-SupabaseMigration `
    -FilePath (Join-Path $migrationsPath "024_map_bcom_y3_options_to_signals.sql") `
    -MigrationName "Migration 024: Option-Signal Mappings"

if (-not $success) { exit 1 }
Write-Host ""

Write-Host "🎉 ALL MIGRATIONS COMPLETE!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Test context flow: http://localhost:3000/graduate-analytics" -ForegroundColor White
Write-Host "2. Complete context: Commerce → B.Com → Year 3" -ForegroundColor White
Write-Host "3. Answer 70 questions (30 psychological + 40 academic)" -ForegroundColor White
Write-Host "4. Submit and verify results" -ForegroundColor White
Write-Host ""
Write-Host "To verify migrations in Supabase SQL Editor:" -ForegroundColor Cyan
Write-Host "  SELECT COUNT(*) FROM questions WHERE branch = 'COMMERCE' AND year = 3;" -ForegroundColor White
Write-Host "  -- Expected: 40" -ForegroundColor Gray
Write-Host ""



