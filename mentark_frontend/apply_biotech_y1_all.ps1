# PowerShell script to apply Biotechnology Y1 questions in chunks
# This script reads the migration file and applies it section by section

$migrationFile = "database/migrations/081_insert_bsc_biotech_y1_enhanced_questions.sql"
$content = Get-Content $migrationFile -Raw

# Split by question markers and get individual questions
$questions = $content -split '(?=-- Q\d+:)'

Write-Output "Total sections found: $($questions.Count)"
Write-Output "Applying Q6-Q15..."

# Extract Q6-Q15 section (lines 200-350 approximately)
$q6to15 = Get-Content $migrationFile -TotalCount 350 | Select-Object -Skip 199 | Out-String

# Save to temp file for inspection
$q6to15 | Out-File -FilePath "temp_biotech_y1_q6_q15.sql" -Encoding utf8

Write-Output "Extracted Q6-Q15 to temp_biotech_y1_q6_q15.sql"
Write-Output "Total lines: $(($q6to15 -split "`n").Count)"
