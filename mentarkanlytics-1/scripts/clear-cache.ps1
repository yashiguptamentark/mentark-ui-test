# Clear Next.js and TypeScript build caches
# Run this if you see old/cached content appearing

Write-Host "🧹 Clearing Next.js build caches..." -ForegroundColor Cyan

# Clear .next build cache
if (Test-Path ".next") {
    Remove-Item -Recurse -Force ".next"
    Write-Host "✅ Deleted .next cache" -ForegroundColor Green
} else {
    Write-Host "⚠️  No .next folder found" -ForegroundColor Yellow
}

# Clear TypeScript build info
if (Test-Path "tsconfig.tsbuildinfo") {
    Remove-Item -Force "tsconfig.tsbuildinfo"
    Write-Host "✅ Deleted TypeScript build cache" -ForegroundColor Green
}

# Clear node_modules cache if it exists
if (Test-Path "node_modules\.cache") {
    Remove-Item -Recurse -Force "node_modules\.cache"
    Write-Host "✅ Deleted node_modules cache" -ForegroundColor Green
}

Write-Host ""
Write-Host "✨ Cache cleared! Now restart your dev server:" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "💡 Also clear your browser cache:" -ForegroundColor Yellow
Write-Host "   Chrome/Edge: Ctrl+Shift+Delete → Clear cached images and files" -ForegroundColor White
Write-Host "   Or: Open DevTools (F12) → Right-click refresh button → Empty Cache and Hard Reload" -ForegroundColor White
Write-Host ""




