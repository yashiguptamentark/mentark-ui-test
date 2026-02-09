# Docker Build Script for Mentark Analytics
# This script builds the Docker image with environment variables from .env.local

Write-Host "🐳 Building Mentark Analytics Docker Image..." -ForegroundColor Cyan
Write-Host ""

# Check if .env.local exists
if (-Not (Test-Path ".env.local")) {
    Write-Host "⚠️  Warning: .env.local file not found!" -ForegroundColor Yellow
    Write-Host "Building without build-time environment variables." -ForegroundColor Yellow
    Write-Host "The app will use runtime environment variables instead." -ForegroundColor Yellow
    Write-Host ""
    
    # Build without env vars
    docker build -t mentark-analytics:latest .
    exit $LASTEXITCODE
}

Write-Host "✓ Found .env.local file" -ForegroundColor Green

# Read environment variables from .env.local
$envVars = @{}
Get-Content .env.local | ForEach-Object {
    $line = $_.Trim()
    # Skip comments and empty lines
    if ($line -and -not $line.StartsWith("#")) {
        $parts = $line.Split("=", 2)
        if ($parts.Length -eq 2) {
            $key = $parts[0].Trim()
            $value = $parts[1].Trim()
            $envVars[$key] = $value
        }
    }
}

# Extract NEXT_PUBLIC_ variables for build args
$buildArgs = @()
$publicVars = @(
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_SENTRY_DSN"
)

foreach ($var in $publicVars) {
    if ($envVars.ContainsKey($var)) {
        $buildArgs += "--build-arg"
        $buildArgs += "$var=$($envVars[$var])"
        Write-Host "✓ Using build arg: $var" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "🔨 Building Docker image..." -ForegroundColor Cyan
Write-Host ""

# Build the Docker image
$buildCommand = "docker build -t mentark-analytics:latest"
foreach ($arg in $buildArgs) {
    $buildCommand += " $arg"
}
$buildCommand += " ."

Write-Host "Running: $buildCommand" -ForegroundColor Gray
Write-Host ""

Invoke-Expression $buildCommand

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Docker image built successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "  1. Run with Docker Compose:  docker-compose up -d" -ForegroundColor White
    Write-Host "  2. Or run directly:          docker run -d --name mentark-analytics -p 3000:3000 --env-file .env.local mentark-analytics:latest" -ForegroundColor White
    Write-Host "  3. View logs:                docker logs -f mentark-analytics" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ Docker build failed!" -ForegroundColor Red
    Write-Host "Check the error messages above for details." -ForegroundColor Red
    Write-Host ""
    exit $LASTEXITCODE
}
