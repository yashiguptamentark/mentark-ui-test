# =====================================================
# JEE REPEATER POSSIBILITY MIGRATIONS RUNNER (PowerShell)
# =====================================================
# 
# This script runs JEE Repeater Possibility Layer migrations:
# - Migration 095: Insert JEE Repeater Possibility Questions (50 questions, 200 options)
# - Migration 096: Delete Old Generic JEE Possibility Questions
#
# Usage:
#   .\run-jee-repeater-migrations.ps1
# =====================================================

Write-Host "🎯 JEE REPEATER POSSIBILITY MIGRATIONS RUNNER" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Get the script directory
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$migrationsDir = Join-Path $scriptDir "migrations"
$envPath = Join-Path (Split-Path -Parent $scriptDir) ".env.local"

# Load environment variables from .env.local
if (Test-Path $envPath) {
    Write-Host "📁 Loading environment from .env.local..." -ForegroundColor Yellow
    Get-Content $envPath | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim() -replace '^["\']|["\']$', ''
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
        }
    }
} else {
    Write-Host "⚠️  .env.local not found at: $envPath" -ForegroundColor Yellow
    Write-Host "   Trying parent directory..." -ForegroundColor Yellow
    $envPath = Join-Path (Split-Path -Parent (Split-Path -Parent $scriptDir)) ".env.local"
    if (Test-Path $envPath) {
        Get-Content $envPath | ForEach-Object {
            if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
                $name = $matches[1].Trim()
                $value = $matches[2].Trim() -replace '^["\']|["\']$', ''
                [Environment]::SetEnvironmentVariable($name, $value, "Process")
            }
        }
    }
}

$supabaseUrl = $env:SUPABASE_URL -or $env:NEXT_PUBLIC_SUPABASE_URL
$supabaseKey = $env:SUPABASE_SERVICE_ROLE_KEY

if (-not $supabaseUrl) {
    Write-Host "❌ SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL not found" -ForegroundColor Red
    Write-Host "   Please set it in .env.local" -ForegroundColor Yellow
    exit 1
}

if (-not $supabaseKey) {
    Write-Host "❌ SUPABASE_SERVICE_ROLE_KEY not found" -ForegroundColor Red
    Write-Host "   Please set it in .env.local" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Supabase URL: $supabaseUrl" -ForegroundColor Green
Write-Host "✅ Service Role Key: $($supabaseKey.Substring(0, 20))..." -ForegroundColor Green
Write-Host ""

# Function to execute SQL via Supabase PostgREST (using query endpoint)
function Invoke-SupabaseSQL {
    param(
        [string]$SqlContent,
        [string]$MigrationName
    )
    
    Write-Host "📝 Executing: $MigrationName" -ForegroundColor Cyan
    Write-Host "   This may take a minute due to large SQL file..." -ForegroundColor Yellow
    
    # Note: Supabase doesn't have a direct SQL execution endpoint via REST API
    # For large migrations, manual execution via SQL Editor is recommended
    # But we'll try to provide a helpful message
    
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Large SQL migrations should be run manually in Supabase SQL Editor" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "📋 Manual Execution Steps:" -ForegroundColor Cyan
    Write-Host "   1. Go to: https://supabase.com/dashboard/project/_/sql/new" -ForegroundColor White
    Write-Host "   2. Copy the SQL file content" -ForegroundColor White
    Write-Host "   3. Paste and click RUN" -ForegroundColor White
    Write-Host ""
    
    return $false
}

# Check if migration files exist
$migration095 = Join-Path $migrationsDir "095_insert_jee_repeater_possibility_questions.sql"
$migration096 = Join-Path $migrationsDir "096_delete_old_jee_generic_possibility_questions.sql"

if (-not (Test-Path $migration095)) {
    Write-Host "❌ Migration 095 not found: $migration095" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $migration096)) {
    Write-Host "❌ Migration 096 not found: $migration096" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Migration files found" -ForegroundColor Green
Write-Host ""

# Display migration file info
$migration095Size = (Get-Item $migration095).Length
$migration096Size = (Get-Item $migration096).Length

Write-Host "📊 Migration 095 Size: $([math]::Round($migration095Size / 1KB, 2)) KB" -ForegroundColor Cyan
Write-Host "📊 Migration 096 Size: $([math]::Round($migration096Size / 1KB, 2)) KB" -ForegroundColor Cyan
Write-Host ""

# Since Supabase REST API doesn't support direct SQL execution for large files,
# we'll open the files and provide instructions
Write-Host "🚀 Opening migration files for manual execution..." -ForegroundColor Green
Write-Host ""

Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "MIGRATION 095: Insert JEE Repeater Possibility Questions" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "File: $migration095" -ForegroundColor White
Write-Host "Size: $([math]::Round($migration095Size / 1KB, 2)) KB (50 questions, 200 options)" -ForegroundColor White
Write-Host ""
Write-Host "📋 Steps:" -ForegroundColor Cyan
Write-Host "   1. Open Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql/new" -ForegroundColor White
Write-Host "   2. Open this file: $migration095" -ForegroundColor White
Write-Host "   3. Copy ALL content (Ctrl+A, Ctrl+C)" -ForegroundColor White
Write-Host "   4. Paste in Supabase SQL Editor" -ForegroundColor White
Write-Host "   5. Click RUN (or press Ctrl+Enter)" -ForegroundColor White
Write-Host "   6. ✅ Should see: 'Success. No rows returned' or similar" -ForegroundColor Green
Write-Host ""
Write-Host "Press Enter after completing Migration 095..." -ForegroundColor Yellow
Read-Host

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "MIGRATION 096: Delete Old Generic JEE Possibility Questions" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "File: $migration096" -ForegroundColor White
Write-Host "Size: $([math]::Round($migration096Size / 1KB, 2)) KB" -ForegroundColor White
Write-Host ""
Write-Host "📋 Steps:" -ForegroundColor Cyan
Write-Host "   1. In Supabase SQL Editor (same window or new)" -ForegroundColor White
Write-Host "   2. Open this file: $migration096" -ForegroundColor White
Write-Host "   3. Copy ALL content (Ctrl+A, Ctrl+C)" -ForegroundColor White
Write-Host "   4. Paste in Supabase SQL Editor" -ForegroundColor White
Write-Host "   5. Click RUN (or press Ctrl+Enter)" -ForegroundColor White
Write-Host "   6. ✅ Should see: 'Success. No rows returned' or similar" -ForegroundColor Green
Write-Host ""
Write-Host "Press Enter after completing Migration 096..." -ForegroundColor Yellow
Read-Host

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "VERIFICATION QUERIES" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "Run these queries in Supabase SQL Editor to verify:" -ForegroundColor Cyan
Write-Host ""
Write-Host "-- Check JEE Repeater questions exist (should return 50)" -ForegroundColor White
Write-Host "SELECT COUNT(*) as jee_repeater_questions" -ForegroundColor Gray
Write-Host "FROM possibility_questions" -ForegroundColor Gray
Write-Host "WHERE exam_type = 'jee' AND attempt_type = 'repeater';" -ForegroundColor Gray
Write-Host ""
Write-Host "-- Check JEE Repeater options exist (should return 200)" -ForegroundColor White
Write-Host "SELECT COUNT(*) as jee_repeater_options" -ForegroundColor Gray
Write-Host "FROM possibility_question_options" -ForegroundColor Gray
Write-Host "WHERE exam_type = 'jee' AND attempt_type = 'repeater';" -ForegroundColor Gray
Write-Host ""
Write-Host "-- Check generic JEE questions are deleted (should return 0)" -ForegroundColor White
Write-Host "SELECT COUNT(*) as old_generic_questions" -ForegroundColor Gray
Write-Host "FROM possibility_questions" -ForegroundColor Gray
Write-Host "WHERE exam_type = 'jee' AND attempt_type = 'first_time';" -ForegroundColor Gray
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "✅ Migration Process Complete!" -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan







