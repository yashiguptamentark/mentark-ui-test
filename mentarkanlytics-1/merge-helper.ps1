# Merge Helper Script
# This script will help us merge the branches safely

Write-Host "=== MERGE HELPER SCRIPT ===" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check current status
Write-Host "Step 1: Checking current git status..." -ForegroundColor Yellow
git status --short
Write-Host ""

# Step 2: Create backup branch
Write-Host "Step 2: Creating backup branch..." -ForegroundColor Yellow
$backupBranch = "backup-before-merge-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
git branch $backupBranch
Write-Host "Backup branch created: $backupBranch" -ForegroundColor Green
Write-Host ""

# Step 3: Attempt merge
Write-Host "Step 3: Attempting merge..." -ForegroundColor Yellow
Write-Host "Merging: origin/feature/setup-verification-and-enhancements" -ForegroundColor Cyan
Write-Host ""

$mergeOutput = git merge origin/feature/setup-verification-and-enhancements 2>&1
$mergeExitCode = $LASTEXITCODE

Write-Host "Merge exit code: $mergeExitCode" -ForegroundColor $(if ($mergeExitCode -eq 0) { "Green" } else { "Yellow" })
Write-Host ""

# Step 4: Check for conflicts
Write-Host "Step 4: Checking for conflicts..." -ForegroundColor Yellow
git status --short
Write-Host ""

if ($mergeExitCode -ne 0) {
    Write-Host "=== MERGE HAS CONFLICTS ===" -ForegroundColor Red
    Write-Host "Conflicted files:" -ForegroundColor Yellow
    git diff --name-only --diff-filter=U
} else {
    Write-Host "=== MERGE COMPLETED SUCCESSFULLY ===" -ForegroundColor Green
}

Write-Host ""
Write-Host "Script completed. Check output above." -ForegroundColor Cyan

