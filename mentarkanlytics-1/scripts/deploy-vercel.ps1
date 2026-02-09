# Vercel Deployment Script
# Usage: .\scripts\deploy-vercel.ps1 -VercelToken "your-token"

param(
    [Parameter(Mandatory=$true)]
    [string]$VercelToken,
    
    [string]$ProjectId = "prj_LL4dHDx9RFVxqHucmr9v6l4PEFrO",
    [string]$ProjectName = "mentarkanlytics-i8hu"
)

Write-Host "🚀 Triggering Vercel deployment..." -ForegroundColor Cyan
Write-Host "   Project: $ProjectName" -ForegroundColor Gray
Write-Host "   Project ID: $ProjectId" -ForegroundColor Gray

# Get current git info
$gitRef = "master"
$gitCommitSha = ""
try {
    $gitRef = (git rev-parse --abbrev-ref HEAD).Trim()
    $gitCommitSha = (git rev-parse HEAD).Trim()
    Write-Host "   Branch: $gitRef" -ForegroundColor Gray
    Write-Host "   Commit: $($gitCommitSha.Substring(0, 7))" -ForegroundColor Gray
} catch {
    Write-Warning "Could not get git info, using defaults"
}

# Prepare deployment payload
$body = @{
    name = $ProjectName
    gitSource = @{
        type = "github"
        repo = "mentarkai-glitch/mentarkanlytics"
        ref = $gitRef
        sha = $gitCommitSha
    }
    target = "production"
    projectSettings = @{
        framework = "nextjs"
    }
} | ConvertTo-Json -Depth 10

# Headers
$headers = @{
    "Authorization" = "Bearer $VercelToken"
    "Content-Type" = "application/json"
}

try {
    Write-Host "`n📤 Sending deployment request to Vercel API..." -ForegroundColor Yellow
    
    $response = Invoke-RestMethod -Uri "https://api.vercel.com/v13/deployments" `
        -Method Post `
        -Headers $headers `
        -Body $body `
        -ErrorAction Stop
    
    Write-Host "`n✅ Deployment triggered successfully!" -ForegroundColor Green
    Write-Host "   Deployment ID: $($response.id)" -ForegroundColor Gray
    Write-Host "   Status: $($response.readyState)" -ForegroundColor Gray
    
    if ($response.url) {
        Write-Host "   Preview URL: https://$($response.url)" -ForegroundColor Cyan
    }
    
    Write-Host "`n🔗 View deployment: https://vercel.com/deployments/$($response.id)" -ForegroundColor Cyan
    
} catch {
    Write-Host "`n❌ Deployment failed!" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
    exit 1
}
