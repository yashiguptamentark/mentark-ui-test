# Direct migration application - reads migration files and outputs clean SQL for Supabase MCP execution
param(
    [Parameter(Mandatory=$true)]
    [string]$MigrationFile
)

$filePath = "database\migrations\$MigrationFile"

if (-not (Test-Path $filePath)) {
    Write-Host "ERROR: Migration file not found: $filePath" -ForegroundColor Red
    exit 1
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Processing: $MigrationFile" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Read and clean the SQL
$content = Get-Content -Path $filePath -Raw

# Remove comments and empty lines, keep only INSERT and related SQL
$lines = $content -split "`n" | Where-Object { 
    $trimmed = $_.Trim()
    $trimmed -and 
    $trimmed -notmatch '^--' -and
    ($trimmed -match '^INSERT INTO' -or $trimmed -match '^SELECT' -or $trimmed -match '^ON CONFLICT')
}

$cleanSQL = $lines -join "`n"
$charCount = $cleanSQL.Length
$lineCount = $lines.Count

Write-Host "Total Lines: $lineCount" -ForegroundColor Yellow
Write-Host "Total Characters: $charCount" -ForegroundColor Yellow
Write-Host ""

# Save to output file
$outputFile = "migration_ready_$([System.IO.Path]::GetFileNameWithoutExtension($MigrationFile)).sql"
$cleanSQL | Out-File -FilePath $outputFile -Encoding UTF8 -NoNewline

Write-Host "Clean SQL saved to: $outputFile" -ForegroundColor Green
Write-Host "Ready for mcp_supabase_execute_sql" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

return $outputFile
