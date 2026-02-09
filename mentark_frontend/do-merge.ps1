# Merge script - redirects all output to file
$outputFile = "merge-output.txt"
$errorFile = "merge-errors.txt"

Write-Host "Starting merge..." -ForegroundColor Yellow

# Create backup
Write-Host "Creating backup branch..." -ForegroundColor Yellow
git branch backup-before-merge 2>&1 | Out-File -FilePath $errorFile -Append

# Start merge
Write-Host "Merging origin/feature/setup-verification-and-enhancements..." -ForegroundColor Yellow
git merge origin/feature/setup-verification-and-enhancements --no-edit 2>&1 | Tee-Object -FilePath $outputFile

$exitCode = $LASTEXITCODE
Write-Host "Merge exit code: $exitCode" -ForegroundColor $(if ($exitCode -eq 0) { "Green" } else { "Yellow" })

if ($exitCode -ne 0) {
    Write-Host "Merge has conflicts. Check merge-output.txt for details." -ForegroundColor Red
    git status --short | Out-File -FilePath "merge-status.txt" -Append
} else {
    Write-Host "Merge completed successfully!" -ForegroundColor Green
}

Write-Host "Output saved to merge-output.txt" -ForegroundColor Cyan

