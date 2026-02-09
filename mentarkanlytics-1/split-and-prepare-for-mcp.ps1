# Split large SQL files into chunks suitable for MCP execution
param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile,
    [int]$ChunkSize = 50  # Number of INSERT statements per chunk
)

if (-not (Test-Path $InputFile)) {
    Write-Host "ERROR: File not found: $InputFile" -ForegroundColor Red
    exit 1
}

Write-Host "Processing: $InputFile" -ForegroundColor Cyan

# Read all content
$content = Get-Content -Path $InputFile -Raw

# Split into individual INSERT statements
$inserts = $content -split 'INSERT INTO' | Where-Object { $_.Trim() }

$totalInserts = $inserts.Count
$numChunks = [Math]::Ceiling($totalInserts / $ChunkSize)

Write-Host "Total INSERT statements: $totalInserts" -ForegroundColor Yellow
Write-Host "Creating $numChunks chunks of max $ChunkSize statements each`n" -ForegroundColor Yellow

$outputDir = "mcp_chunks_$(Split-Path $InputFile -LeafBase)"
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

for ($i = 0; $i -lt $numChunks; $i++) {
    $start = $i * $ChunkSize
    $end = [Math]::Min(($i + 1) * $ChunkSize - 1, $totalInserts - 1)
    
    $chunkInserts = $inserts[$start..$end]
    $chunkSQL = ($chunkInserts | ForEach-Object { "INSERT INTO" + $_ }) -join ""
    
    $outputFile = Join-Path $outputDir "chunk_$($i + 1)_of_$numChunks.sql"
    $chunkSQL | Out-File -FilePath $outputFile -Encoding UTF8 -NoNewline
    
    $sizeKB = [math]::Round((Get-Item $outputFile).Length / 1024, 2)
    Write-Host "Created: chunk_$($i + 1)_of_$numChunks.sql ($sizeKB KB)" -ForegroundColor Green
}

Write-Host "`nAll chunks created in: $outputDir" -ForegroundColor Cyan
Write-Host "Ready for sequential MCP execution!" -ForegroundColor Green
