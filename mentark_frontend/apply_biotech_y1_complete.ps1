# Comprehensive script to apply ALL Biotechnology Y1 questions
# Splits the file into manageable chunks and applies them

$migrationFile = "database/migrations/081_insert_bsc_biotech_y1_enhanced_questions.sql"

# Read the entire file
$allLines = Get-Content $migrationFile

# Skip DELETEs (already done) and extract question sections
# Chunk 1: Q6-Q15 (lines 200-350)
$chunk1 = $allLines[199..349] -join "`n"
$chunk1 | Out-File -FilePath "temp_chunk1_q6_q15.sql" -Encoding utf8

# Chunk 2: Q16-Q25 (lines 350-400)
$chunk2 = $allLines[349..449] -join "`n"
$chunk2 | Out-File -FilePath "temp_chunk2_q16_q25.sql" -Encoding utf8

# Chunk 3: Q26-Q35 (lines 450-500)
$chunk3 = $allLines[449..549] -join "`n"
$chunk3 | Out-File -FilePath "temp_chunk3_q26_q35.sql" -Encoding utf8

# Chunk 4: Q36-Q45 (lines 550-end)
$chunk4 = $allLines[549..$($allLines.Count-1)] -join "`n"
$chunk4 | Out-File -FilePath "temp_chunk4_q36_q45.sql" -Encoding utf8

Write-Output "✅ Split into 4 chunks:"
Write-Output "  - Chunk 1 (Q6-Q15): $(($chunk1 -split "`n").Count) lines"
Write-Output "  - Chunk 2 (Q16-Q25): $(($chunk2 -split "`n").Count) lines"
Write-Output "  - Chunk 3 (Q26-Q35): $(($chunk3 -split "`n").Count) lines"
Write-Output "  - Chunk 4 (Q36-Q45): $(($chunk4 -split "`n").Count) lines"
Write-Output ""
Write-Output "Ready to apply via Supabase MCP!"
