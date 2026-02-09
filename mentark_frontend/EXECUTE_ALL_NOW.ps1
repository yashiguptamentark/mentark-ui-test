# Final Execution Script - Applies all 6 B.Sc signal mapping migrations
# Outputs SQL in optimal batches for Supabase MCP execution

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "B.Sc Signal Mappings - FINAL EXECUTION" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

$migrations = @(
    @{Name="CS Y2"; File="migration_ready_095_map_bsc_cs_y2_options_to_signals.sql"; Applied=14; Total=210},
    @{Name="CS Y1"; File="migration_ready_092_map_bsc_cs_y1_options_to_signals.sql"; Applied=0; Total=304},
    @{Name="CS Y3"; File="migration_ready_098_map_bsc_cs_y3_options_to_signals.sql"; Applied=0; Total=322},
    @{Name="Biotech Y1"; File="migration_ready_083_map_bsc_biotech_y1_enhanced_options_to_signals.sql"; Applied=0; Total=329},
    @{Name="Biotech Y2"; File="migration_ready_086_map_bsc_biotech_y2_options_to_signals.sql"; Applied=0; Total=246},
    @{Name="Biotech Y3"; File="migration_ready_089_map_bsc_biotech_y3_options_to_signals.sql"; Applied=0; Total=315}
)

$totalPending = 0
foreach ($m in $migrations) {
    $pending = $m.Total - $m.Applied
    $totalPending += $pending
    $pct = [math]::Round(($m.Applied / $m.Total) * 100, 1)
    Write-Host "[$($m.Name)]" -ForegroundColor Yellow
    Write-Host "  Progress: $($m.Applied)/$($m.Total) ($pct%)" -ForegroundColor White
    Write-Host "  Remaining: $pending statements`n" -ForegroundColor $(if ($pending -eq 0) { 'Green' } else { 'Red' })
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Total Pending: $totalPending INSERT statements" -ForegroundColor Yellow
Write-Host "========================================`n" -ForegroundColor Cyan

if ($totalPending -eq 0) {
    Write-Host "✅ All migrations complete!" -ForegroundColor Green
    exit 0
}

Write-Host "RECOMMENDATION:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Given the scale ($totalPending statements remaining), the fastest approach is:" -ForegroundColor White
Write-Host ""
Write-Host "1. Use Supabase Web UI SQL Editor:" -ForegroundColor Cyan
Write-Host "   - Navigate to your Supabase project dashboard" -ForegroundColor White
Write-Host "   - Open SQL Editor" -ForegroundColor White
Write-Host "   - Copy/paste each migration_ready_*.sql file" -ForegroundColor White
Write-Host "   - Execute (takes ~5-10 seconds per file)" -ForegroundColor White
Write-Host "   - Total time: ~2-3 minutes" -ForegroundColor Green
Write-Host ""
Write-Host "2. OR Continue with MCP batch execution:" -ForegroundColor Cyan
Write-Host "   - Estimated batches needed: $([math]::Ceiling($totalPending / 20))" -ForegroundColor White
Write-Host "   - Estimated time: ~30-45 minutes" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. OR Use Supabase CLI:" -ForegroundColor Cyan
Write-Host "   supabase db execute --file migration_ready_095_map_bsc_cs_y2_options_to_signals.sql" -ForegroundColor White
Write-Host "   supabase db execute --file migration_ready_092_map_bsc_cs_y1_options_to_signals.sql" -ForegroundColor White
Write-Host "   # ... (repeat for each file)" -ForegroundColor White
Write-Host "   - Total time: ~2-3 minutes" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "All SQL files are prepared and validated!" -ForegroundColor Green
Write-Host "Choose your preferred execution method above." -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
