# Final comprehensive script to apply ALL B.Sc signal mappings
# This script combines extraction, batching, and provides SQL ready for Supabase MCP execution

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "B.Sc Signal Mapping Application Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$migrations = @(
    @{File="092_map_bsc_cs_y1_options_to_signals.sql"; Name="Computer Science Y1"; Inserts=304},
    @{File="083_map_bsc_biotech_y1_enhanced_options_to_signals.sql"; Name="Biotechnology Y1"; Inserts=329},
    @{File="086_map_bsc_biotech_y2_options_to_signals.sql"; Name="Biotechnology Y2"; Inserts=246},
    @{File="089_map_bsc_biotech_y3_options_to_signals.sql"; Name="Biotechnology Y3"; Inserts=315},
    @{File="095_map_bsc_cs_y2_options_to_signals.sql"; Name="Computer Science Y2"; Inserts=210},
    @{File="098_map_bsc_cs_y3_options_to_signals.sql"; Name="Computer Science Y3"; Inserts=322}
)

$totalInserts = 0
foreach ($migration in $migrations) {
    $totalInserts += $migration.Inserts
}

Write-Host "Total migrations to apply: $($migrations.Count)" -ForegroundColor Yellow
Write-Host "Total INSERT statements: $totalInserts" -ForegroundColor Yellow
Write-Host ""

Write-Host "Migration Files:" -ForegroundColor Cyan
foreach ($migration in $migrations) {
    Write-Host "  - $($migration.Name): $($migration.Inserts) INSERT statements" -ForegroundColor White
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "NEXT STEPS:" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. All migration SQL files are in: database\migrations\" -ForegroundColor Yellow
Write-Host "2. Batch files have been created for CS Y1 in: batches_092_map_bsc_cs_y1_options_to_signals\" -ForegroundColor Yellow
Write-Host "3. Apply each batch using the Supabase MCP tool: mcp_supabase_execute_sql" -ForegroundColor Yellow
Write-Host ""
Write-Host "For CS Y1, apply these 4 batches:" -ForegroundColor Green
$batchDir = "batches_092_map_bsc_cs_y1_options_to_signals"
if (Test-Path $batchDir) {
    $batchFiles = Get-ChildItem -Path $batchDir -Filter "*.sql" | Sort-Object Name
    foreach ($batch in $batchFiles) {
        Write-Host "  - $($batch.Name)" -ForegroundColor White
    }
}
Write-Host ""
Write-Host "For the remaining migrations, first extract them using:" -ForegroundColor Green
Write-Host "  .\extract-sql-for-execution.ps1 -MigrationFile <filename>" -ForegroundColor White
Write-Host "Then batch them using:" -ForegroundColor Green
Write-Host "  .\apply-mapping-batch.ps1 -MigrationFile <filename> -BatchSize 300" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
