# Script to add Firebase environment variables to Vercel
# Usage: .\add-firebase-to-vercel.ps1

$VERCEL_TOKEN = "AQZTrLr3ptbwoBgu3nR5AQFO"
$ENVIRONMENTS = @("production", "preview", "development")

$firebaseVars = @{
    "NEXT_PUBLIC_FIREBASE_API_KEY" = "AIzaSyDMKdU4y46OoS98jDj1RNbu1cxnO1pC01w"
    "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN" = "mentark-analytics.firebaseapp.com"
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID" = "mentark-analytics"
    "NEXT_PUBLIC_FIREBASE_APP_ID" = "1:740518664764:web:eb8041888667c690d14139"
    "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET" = "mentark-analytics.firebasestorage.app"
    "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID" = "740518664764"
    "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID" = "G-GC28SBYGG4"
}

Write-Host "`n=== Adding Firebase Variables to Vercel ===`n" -ForegroundColor Cyan

foreach ($varName in $firebaseVars.Keys) {
    $varValue = $firebaseVars[$varName]
    Write-Host "Adding: $varName" -ForegroundColor Yellow
    
    foreach ($env in $ENVIRONMENTS) {
        Write-Host "  → $env" -ForegroundColor Gray
        # Note: Vercel CLI requires interactive input, so this will prompt
        # You'll need to paste the value when prompted
        echo $varValue | npx vercel env add $varName $env --token $VERCEL_TOKEN 2>&1 | Out-Null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "    ✅ Added to $env" -ForegroundColor Green
        } else {
            Write-Host "    ❌ Failed to add to $env" -ForegroundColor Red
        }
        Start-Sleep -Milliseconds 500
    }
    Write-Host ""
}

Write-Host "`n✅ Firebase variables added!`n" -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Add Redis variables (REDIS_URL)" -ForegroundColor Yellow
Write-Host "2. Add PostHog variables (NEXT_PUBLIC_POSTHOG_KEY, NEXT_PUBLIC_POSTHOG_HOST)" -ForegroundColor Yellow
