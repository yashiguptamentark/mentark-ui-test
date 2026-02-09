# PowerShell script to help deploy to Vercel with Firebase environment variables

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Vercel Deployment Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Vercel CLI is installed
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue

if (-not $vercelInstalled) {
    Write-Host "Vercel CLI not found. Installing..." -ForegroundColor Yellow
    npm install -g vercel
    Write-Host "Vercel CLI installed!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Step 1: Environment Variables" -ForegroundColor Yellow
Write-Host "----------------------------------------" -ForegroundColor Yellow
Write-Host "Make sure you've added these to Vercel Dashboard:" -ForegroundColor White
Write-Host "  - NEXT_PUBLIC_FIREBASE_API_KEY" -ForegroundColor Gray
Write-Host "  - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN" -ForegroundColor Gray
Write-Host "  - NEXT_PUBLIC_FIREBASE_PROJECT_ID" -ForegroundColor Gray
Write-Host "  - NEXT_PUBLIC_FIREBASE_APP_ID" -ForegroundColor Gray
Write-Host "  - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET (optional)" -ForegroundColor Gray
Write-Host "  - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID (optional)" -ForegroundColor Gray
Write-Host "  - NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID (optional)" -ForegroundColor Gray
Write-Host ""

$continue = Read-Host "Have you added environment variables to Vercel? (y/n)"
if ($continue -ne "y" -and $continue -ne "Y") {
    Write-Host "Please add environment variables first:" -ForegroundColor Red
    Write-Host "1. Go to https://vercel.com/dashboard" -ForegroundColor Yellow
    Write-Host "2. Select your project" -ForegroundColor Yellow
    Write-Host "3. Go to Settings → Environment Variables" -ForegroundColor Yellow
    Write-Host "4. Add all Firebase variables" -ForegroundColor Yellow
    Write-Host ""
    exit
}

Write-Host ""
Write-Host "Step 2: Git Status" -ForegroundColor Yellow
Write-Host "----------------------------------------" -ForegroundColor Yellow
git status --short
Write-Host ""

$commit = Read-Host "Do you want to commit changes before deploying? (y/n)"
if ($commit -eq "y" -or $commit -eq "Y") {
    $message = Read-Host "Enter commit message (or press Enter for default)"
    if ([string]::IsNullOrWhiteSpace($message)) {
        $message = "Deploy to Vercel with Firebase authentication"
    }
    git add .
    git commit -m $message
    Write-Host "Changes committed!" -ForegroundColor Green
    Write-Host ""
    
    $push = Read-Host "Push to remote? (y/n)"
    if ($push -eq "y" -or $push -eq "Y") {
        git push
        Write-Host "Pushed to remote! Vercel will auto-deploy." -ForegroundColor Green
        Write-Host ""
        Write-Host "Check deployment status at: https://vercel.com/dashboard" -ForegroundColor Cyan
        exit
    }
}

Write-Host ""
Write-Host "Step 3: Deploy to Vercel" -ForegroundColor Yellow
Write-Host "----------------------------------------" -ForegroundColor Yellow
Write-Host "Options:" -ForegroundColor White
Write-Host "  1. Deploy to production (--prod)" -ForegroundColor Gray
Write-Host "  2. Deploy to preview" -ForegroundColor Gray
Write-Host "  3. Cancel" -ForegroundColor Gray
Write-Host ""

$deployOption = Read-Host "Choose option (1-3)"

switch ($deployOption) {
    "1" {
        Write-Host "Deploying to production..." -ForegroundColor Cyan
        vercel --prod
    }
    "2" {
        Write-Host "Deploying to preview..." -ForegroundColor Cyan
        vercel
    }
    "3" {
        Write-Host "Deployment cancelled." -ForegroundColor Yellow
        exit
    }
    default {
        Write-Host "Invalid option. Deployment cancelled." -ForegroundColor Red
        exit
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Deployment Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Check deployment logs in Vercel dashboard" -ForegroundColor White
Write-Host "2. Test Firebase authentication on production" -ForegroundColor White
Write-Host "3. Verify login/signup buttons work correctly" -ForegroundColor White
Write-Host ""
