# Apply signal mapping migrations in batches
# This script reads extracted SQL files and prepares them for Supabase MCP execution

param(
    [Parameter(Mandatory=$true)]
    [string]$MigrationFile,
    [int]$BatchSize = 150  # Number of lines per batch (each INSERT is ~3 lines)
)

$filePath = "temp_migration_$([System.IO.Path]::GetFileNameWithoutExtension($MigrationFile)).sql"

if (-not (Test-Path $filePath)) {
    Write-Host "ERROR: Extracted SQL file not found: $filePath" -ForegroundColor Red
    Write-Host "Run extract-sql-for-execution.ps1 first" -ForegroundColor Yellow
    exit 1
}

# Read all lines
$allLines = Get-Content -Path $filePath
$totalLines = $allLines.Count

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Batch Migration Application" -ForegroundColor Cyan
Write-Host "File: $MigrationFile" -ForegroundColor Cyan
Write-Host "Total Lines: $totalLines" -ForegroundColor Cyan
Write-Host "Batch Size: $BatchSize lines" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Calculate number of batches
$numBatches = [Math]::Ceiling($totalLines / $BatchSize)

Write-Host "This will create $numBatches batch files" -ForegroundColor Yellow
Write-Host "Each batch file can be applied using mcp_supabase_execute_sql" -ForegroundColor Yellow
Write-Host ""

# Create batch files
$batchDir = "batches_$([System.IO.Path]::GetFileNameWithoutExtension($MigrationFile))"
if (-not (Test-Path $batchDir)) {
    New-Item -ItemType Directory -Path $batchDir | Out-Null
}

for ($i = 0; $i -lt $numBatches; $i++) {
    $startIdx = $i * $BatchSize
    $endIdx = [Math]::Min(($i + 1) * $BatchSize - 1, $totalLines - 1)
    
    $batchLines = $allLines[$startIdx..$endIdx]
    $batchFile = Join-Path $batchDir "batch_$($i+1)_of_$numBatches.sql"
    
    $batchLines | Out-File -FilePath $batchFile -Encoding UTF8
    
    $linesInBatch = $batchLines.Count
    $approxInserts = [Math]::Floor($linesInBatch / 3)
    
    Write-Host "Created: $batchFile" -ForegroundColor Green
    Write-Host "  Lines: $linesInBatch (~$approxInserts INSERT statements)" -ForegroundColor Gray
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Batch files created in: $batchDir" -ForegroundColor Green
Write-Host "Apply each batch using: mcp_supabase_execute_sql" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
