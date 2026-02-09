# Apply all 6 B.Sc signal mapping migrations directly to Supabase
# This script reads the prepared SQL files and displays them for MCP execution

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "B.Sc Signal Mappings - Direct Application" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

$migrations = @(
    @{Name="CS Y1"; File="migration_ready_092_map_bsc_cs_y1_options_to_signals.sql"},
    @{Name="Biotechnology Y1"; File="migration_ready_083_map_bsc_biotech_y1_enhanced_options_to_signals.sql"},
    @{Name="Biotechnology Y2"; File="migration_ready_086_map_bsc_biotech_y2_options_to_signals.sql"},
    @{Name="Biotechnology Y3"; File="migration_ready_089_map_bsc_biotech_y3_options_to_signals.sql"},
    @{Name="CS Y2"; File="migration_ready_095_map_bsc_cs_y2_options_to_signals.sql"},
    @{Name="CS Y3"; File="migration_ready_098_map_bsc_cs_y3_options_to_signals.sql"}
)

$totalSize = 0

foreach ($migration in $migrations) {
    if (Test-Path $migration.File) {
        $size = (Get-Item $migration.File).Length
        $totalSize += $size
        $sizeKB = [math]::Round($size / 1024, 2)
        
        Write-Host "[$($migration.Name)]" -ForegroundColor Yellow
        Write-Host "  File: $($migration.File)" -ForegroundColor White
        Write-Host "  Size: $sizeKB KB" -ForegroundColor White
        Write-Host "  Status: ✅ Ready for application`n" -ForegroundColor Green
    } else {
        Write-Host "[$($migration.Name)]" -ForegroundColor Red
        Write-Host "  File: $($migration.File)" -ForegroundColor White
        Write-Host "  Status: ❌ File not found`n" -ForegroundColor Red
    }
}

$totalSizeKB = [math]::Round($totalSize / 1024, 2)
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Total SQL Size: $totalSizeKB KB" -ForegroundColor Yellow
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "All migration files are prepared and ready!" -ForegroundColor Green
Write-Host "Use the Supabase MCP mcp_supabase_apply_migration tool to execute each one." -ForegroundColor Yellow
Write-Host ""
Write-Host "The SQL content from each file needs to be passed to the MCP tool." -ForegroundColor Cyan
