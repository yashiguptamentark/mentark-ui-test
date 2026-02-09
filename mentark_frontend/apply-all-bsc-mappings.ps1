# Apply all B.Sc signal mappings to Supabase
# This script reads the migration SQL files and applies them via Supabase CLI

$migrations = @(
    "092_map_bsc_cs_y1_options_to_signals.sql",
    "083_map_bsc_biotech_y1_enhanced_options_to_signals.sql",
    "086_map_bsc_biotech_y2_options_to_signals.sql",
    "089_map_bsc_biotech_y3_options_to_signals.sql",
    "095_map_bsc_cs_y2_options_to_signals.sql",
    "098_map_bsc_cs_y3_options_to_signals.sql"
)

$migrationsPath = "database\migrations"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "B.Sc Signal Mapping Application Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

foreach ($migration in $migrations) {
    $filePath = Join-Path $migrationsPath $migration
    
    if (Test-Path $filePath) {
        Write-Host "Processing: $migration" -ForegroundColor Yellow
        
        # Read the SQL file
        $sqlContent = Get-Content -Path $filePath -Raw
        
        # Filter out comments and empty lines for cleaner output
        $insertStatements = $sqlContent -split "`n" | Where-Object { 
            $_ -match "^INSERT INTO" 
        }
        
        Write-Host "  Found $($insertStatements.Count) INSERT statements" -ForegroundColor Green
        Write-Host "  File size: $([math]::Round((Get-Item $filePath).Length / 1KB, 2)) KB" -ForegroundColor Green
        Write-Host ""
    } else {
        Write-Host "  ERROR: File not found: $filePath" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Note: To apply these migrations, use the Supabase MCP tools" -ForegroundColor Cyan
Write-Host "The files are ready to be executed via execute_sql in chunks" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
