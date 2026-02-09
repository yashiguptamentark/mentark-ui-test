# Extract INSERT statements from migration files for execution
param(
    [Parameter(Mandatory=$true)]
    [string]$MigrationFile
)

$filePath = "database\migrations\$MigrationFile"

if (Test-Path $filePath) {
    # Read the entire file
    $content = Get-Content -Path $filePath -Raw
    
    # Extract only INSERT and ON CONFLICT statements (skip comments and empty lines)
    $lines = $content -split "`n" | Where-Object { 
        $trimmed = $_.Trim()
        $trimmed -match "^INSERT INTO" -or 
        $trimmed -match "^SELECT" -or 
        $trimmed -match "^ON CONFLICT"
    }
    
    # Join the lines back
    $sqlContent = $lines -join "`n"
    
    # Write to a temp file for verification
    $outputFile = "temp_migration_$([System.IO.Path]::GetFileNameWithoutExtension($MigrationFile)).sql"
    $sqlContent | Out-File -FilePath $outputFile -Encoding UTF8
    
    Write-Host "Extracted SQL from: $MigrationFile" -ForegroundColor Green
    Write-Host "Output file: $outputFile" -ForegroundColor Cyan
    Write-Host "Lines extracted: $($lines.Count)" -ForegroundColor Yellow
    Write-Host "File size: $([math]::Round((Get-Item $outputFile).Length / 1KB, 2)) KB" -ForegroundColor Yellow
    
    return $outputFile
} else {
    Write-Host "ERROR: File not found: $filePath" -ForegroundColor Red
    return $null
}
