# =====================================================
# B.SC BIOLOGY YEAR 1 MIGRATION RUNNER (PowerShell)
# =====================================================
# 
# This script runs migrations 097 and 098 for B.Sc Biology Year 1
# Make sure you have SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
#
# Usage:
#   cd mentark-analytics-app/database
#   .\run-biology-migrations.ps1
# =====================================================

Write-Host ""
Write-Host "🎓 B.SC BIOLOGY YEAR 1 - MIGRATION RUNNER" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Read environment variables from .env.local
$envPath = Join-Path $PSScriptRoot "..\..env.local"
if (-not (Test-Path $envPath)) {
    $envPath = Join-Path $PSScriptRoot "..\..env.local"
}

$supabaseUrl = $env:SUPABASE_URL
$supabaseKey = $env:SUPABASE_SERVICE_ROLE_KEY

# Try reading from .env.local if not in environment
if (-not $supabaseUrl -or -not $supabaseKey) {
    if (Test-Path $envPath) {
        Write-Host "📝 Reading from .env.local..." -ForegroundColor Yellow
        Get-Content $envPath | ForEach-Object {
            if ($_ -match '^\s*([^#][^=]+)\s*=\s*(.+)$') {
                $key = $matches[1].Trim()
                $value = $matches[2].Trim()
                if ($key -eq 'SUPABASE_URL') { $supabaseUrl = $value }
                if ($key -eq 'SUPABASE_SERVICE_ROLE_KEY') { $supabaseKey = $value }
            }
        }
    }
}

if (-not $supabaseUrl -or -not $supabaseKey) {
    Write-Host "❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please set these in .env.local:" -ForegroundColor Yellow
    Write-Host "  SUPABASE_URL=https://your-project.supabase.co" -ForegroundColor White
    Write-Host "  SUPABASE_SERVICE_ROLE_KEY=your-service-role-key" -ForegroundColor White
    Write-Host ""
    Write-Host "Or run migrations manually in Supabase SQL Editor:" -ForegroundColor Yellow
    Write-Host "  1. Open: https://supabase.com/dashboard" -ForegroundColor White
    Write-Host "  2. Go to SQL Editor" -ForegroundColor White
    Write-Host "  3. Copy-paste migration files 097 and 098" -ForegroundColor White
    exit 1
}

Write-Host "✅ Supabase URL: $($supabaseUrl.Substring(0, [Math]::Min(40, $supabaseUrl.Length)))..." -ForegroundColor Green
Write-Host ""

# Function to run SQL file via Supabase REST API (exec_sql RPC)
function Invoke-SupabaseMigration {
    param(
        [string]$FilePath,
        [string]$MigrationName
    )
    
    Write-Host "📝 Running $MigrationName..." -ForegroundColor Cyan
    
    if (-not (Test-Path $FilePath)) {
        Write-Host "❌ File not found: $FilePath" -ForegroundColor Red
        return $false
    }
    
    $sqlContent = Get-Content $FilePath -Raw -Encoding UTF8
    
    $headers = @{
        "apikey" = $supabaseKey
        "Authorization" = "Bearer $supabaseKey"
        "Content-Type" = "application/json"
        "Prefer" = "return=minimal"
    }
    
    $body = @{
        query = $sqlContent
    } | ConvertTo-Json -Depth 10
    
    try {
        $response = Invoke-RestMethod -Uri "$supabaseUrl/rest/v1/rpc/exec_sql" -Method Post -Headers $headers -Body $body -ErrorAction Stop
        Write-Host "✅ $MigrationName complete" -ForegroundColor Green
        return $true
    } catch {
        $errorMessage = $_.Exception.Message
        if ($_.ErrorDetails.Message) {
            try {
                $errorJson = $_.ErrorDetails.Message | ConvertFrom-Json
                $errorMessage = $errorJson.message -or $errorMessage
            } catch {
                $errorMessage = $_.ErrorDetails.Message
            }
        }
        Write-Host "❌ $MigrationName failed: $errorMessage" -ForegroundColor Red
        Write-Host ""
        Write-Host "⚠️  If exec_sql RPC function doesn't exist, you can run migrations manually:" -ForegroundColor Yellow
        Write-Host "  1. Go to: https://supabase.com/dashboard" -ForegroundColor White
        Write-Host "  2. Open SQL Editor" -ForegroundColor White
        Write-Host "  3. Copy-paste the migration file: $FilePath" -ForegroundColor White
        Write-Host "  4. Click RUN" -ForegroundColor White
        return $false
    }
}

# Run migrations in order
$migrationsPath = Join-Path $PSScriptRoot "migrations"

# Migration 097: Biology Identity Questions
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
$success = Invoke-SupabaseMigration `
    -FilePath (Join-Path $migrationsPath "097_replace_bsc_biology_y1_identity_questions.sql") `
    -MigrationName "Migration 097: Biology Identity Questions (Q1-Q8)"

if (-not $success) {
    Write-Host ""
    Write-Host "⚠️  Migration 097 failed. You can run it manually in Supabase SQL Editor." -ForegroundColor Yellow
    Write-Host "   File: migrations\097_replace_bsc_biology_y1_identity_questions.sql" -ForegroundColor White
    exit 1
}

Write-Host ""

# Migration 098: Signal Mappings
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
$success = Invoke-SupabaseMigration `
    -FilePath (Join-Path $migrationsPath "098_map_bsc_biology_y1_identity_options_to_signals.sql") `
    -MigrationName "Migration 098: Signal Mappings for Identity Questions"

if (-not $success) {
    Write-Host ""
    Write-Host "⚠️  Migration 098 failed. You can run it manually in Supabase SQL Editor." -ForegroundColor Yellow
    Write-Host "   File: migrations\098_map_bsc_biology_y1_identity_options_to_signals.sql" -ForegroundColor White
    exit 1
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "🎉 ALL MIGRATIONS COMPLETE!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Verify questions were created (Q1-Q8 with Biology-specific identity questions)" -ForegroundColor White
Write-Host "  2. Verify signal mappings were created (50-60 mappings for Q1-Q8)" -ForegroundColor White
Write-Host "  3. Test end-to-end flow: Questions → Signals → Analytics → AI → Frontend" -ForegroundColor White
Write-Host ""
Write-Host "Verification query (run in Supabase SQL Editor):" -ForegroundColor Yellow
Write-Host "  SELECT question_id, text, question_type FROM questions WHERE question_id LIKE 'BSC_BIO_Y1_Q[1-8]' AND branch = 'BSC_BIO' AND year = 1 ORDER BY display_order;" -ForegroundColor Gray
Write-Host ""







