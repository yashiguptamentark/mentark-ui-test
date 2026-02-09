# Force Clear Browser Cache Script
# This helps clear Chrome/Edge cache files

Write-Host "🔥 FORCE CLEARING BROWSER CACHE..." -ForegroundColor Red
Write-Host ""

# Chrome Cache
$chromeCache = "$env:LOCALAPPDATA\Google\Chrome\User Data\Default\Cache"
if (Test-Path $chromeCache) {
    Write-Host "Clearing Chrome cache..." -ForegroundColor Yellow
    try {
        Get-ChildItem $chromeCache -Recurse | Remove-Item -Force -Recurse -ErrorAction SilentlyContinue
        Write-Host "✅ Chrome cache cleared" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Could not clear Chrome cache (browser may be open)" -ForegroundColor Yellow
    }
}

# Edge Cache
$edgeCache = "$env:LOCALAPPDATA\Microsoft\Edge\User Data\Default\Cache"
if (Test-Path $edgeCache) {
    Write-Host "Clearing Edge cache..." -ForegroundColor Yellow
    try {
        Get-ChildItem $edgeCache -Recurse | Remove-Item -Force -Recurse -ErrorAction SilentlyContinue
        Write-Host "✅ Edge cache cleared" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Could not clear Edge cache (browser may be open)" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "📋 NEXT STEPS:" -ForegroundColor Cyan
Write-Host "1. CLOSE ALL browser windows completely" -ForegroundColor White
Write-Host "2. Restart your browser" -ForegroundColor White
Write-Host "3. Open DevTools (F12)" -ForegroundColor White
Write-Host "4. Go to Application tab → Clear site data" -ForegroundColor White
Write-Host "5. Use Incognito mode: Ctrl+Shift+N" -ForegroundColor White
Write-Host "6. Navigate to: http://localhost:3000" -ForegroundColor White
Write-Host ""




