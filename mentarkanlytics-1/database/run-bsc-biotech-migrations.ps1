# =====================================================
# B.Sc. BIOTECHNOLOGY MIGRATION RUNNER
# =====================================================
# 
# This script runs all B.Sc. Biotechnology migrations in order.
# Make sure you have Supabase credentials configured.
#
# Usage:
#   .\run-bsc-biotech-migrations.ps1
# =====================================================

Write-Host ""
Write-Host "🧬 B.Sc. BIOTECHNOLOGY MIGRATION RUNNER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check for .env.local
$envPath = Join-Path (Split-Path $PSScriptRoot) ".env.local"
if (Test-Path $envPath) {
    Write-Host "📄 Reading environment variables from .env.local..." -ForegroundColor Yellow
    Get-Content $envPath | ForEach-Object {
        if ($_ -match '^([^#][^=]+)=(.*)$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
        }
    }
}

# Get Supabase connection
$supabaseUrl = $env:SUPABASE_URL
$supabaseKey = $env:SUPABASE_SERVICE_ROLE_KEY

if (-not $supabaseUrl) {
    Write-Host "⚠️  SUPABASE_URL not set. Please set it in .env.local or environment variables" -ForegroundColor Yellow
    Write-Host "   Format: SUPABASE_URL=postgresql://postgres:[PASSWORD]@[PROJECT-REF].supabase.co:5432/postgres" -ForegroundColor White
    exit 1
}

Write-Host "✅ Supabase URL configured" -ForegroundColor Green
Write-Host ""

$migrationsPath = Join-Path $PSScriptRoot "migrations"

# Migration 1: Signals
Write-Host "📝 Running Migration 065: B.Sc. Biotechnology Signals..." -ForegroundColor Cyan
$result = & psql $supabaseUrl -f (Join-Path $migrationsPath "065_add_bsc_biotechnology_signals.sql") 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migration 065 complete" -ForegroundColor Green
} else {
    Write-Host "❌ Migration 065 failed" -ForegroundColor Red
    Write-Host $result
    exit 1
}
Write-Host ""

# Migration 2: Year 1 Questions
Write-Host "📝 Running Migration 066: B.Sc. Biotechnology Year 1 Questions..." -ForegroundColor Cyan
$result = & psql $supabaseUrl -f (Join-Path $migrationsPath "066_insert_bsc_biotech_y1_questions.sql") 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migration 066 complete" -ForegroundColor Green
} else {
    Write-Host "❌ Migration 066 failed" -ForegroundColor Red
    Write-Host $result
    exit 1
}
Write-Host ""

# Migration 3: Year 2 Questions
Write-Host "📝 Running Migration 067: B.Sc. Biotechnology Year 2 Questions..." -ForegroundColor Cyan
$result = & psql $supabaseUrl -f (Join-Path $migrationsPath "067_insert_bsc_biotech_y2_questions.sql") 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migration 067 complete" -ForegroundColor Green
} else {
    Write-Host "❌ Migration 067 failed" -ForegroundColor Red
    Write-Host $result
    exit 1
}
Write-Host ""

# Migration 4: Year 3 Questions
Write-Host "📝 Running Migration 068: B.Sc. Biotechnology Year 3 Questions..." -ForegroundColor Cyan
$result = & psql $supabaseUrl -f (Join-Path $migrationsPath "068_insert_bsc_biotech_y3_questions.sql") 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migration 068 complete" -ForegroundColor Green
} else {
    Write-Host "❌ Migration 068 failed" -ForegroundColor Red
    Write-Host $result
    exit 1
}
Write-Host ""

# Migration 5: Signal Mappings
Write-Host "📝 Running Migration 069: B.Sc. Biotechnology Signal Mappings..." -ForegroundColor Cyan
$result = & psql $supabaseUrl -f (Join-Path $migrationsPath "069_map_bsc_biotech_all_options_to_signals.sql") 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migration 069 complete" -ForegroundColor Green
} else {
    Write-Host "❌ Migration 069 failed" -ForegroundColor Red
    Write-Host $result
    exit 1
}
Write-Host ""

Write-Host "🎉 ALL MIGRATIONS COMPLETE!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Test stream selection: http://localhost:3000/graduate-analytics" -ForegroundColor White
Write-Host "2. Select: Science → B.Sc. Biotechnology / Life Sciences → Year 1/2/3" -ForegroundColor White
Write-Host "3. Complete questions and verify analytics" -ForegroundColor White
Write-Host ""

