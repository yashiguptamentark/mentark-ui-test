# Final Execution Plan - B.Sc Signal Mappings

## Current Database Status (Pre-Migration)

| Degree/Year | Questions | Options | Mapped | Unmapped | Status |
|---|---|---|---|---|---|
| CS Y1 | 45 | 183 | 160 | 23 | 🟡 Partial |
| Biotech Y1 | 40 | 160 | 20 | 140 | 🔴 Needs Mapping |

**All other degrees (Biotech Y2/Y3, CS Y2/Y3) require full mapping application.**

## Migration Files Ready for Execution

All 6 migration files have been prepared and are ready:

1. ✅ `migration_ready_092_map_bsc_cs_y1_options_to_signals.sql` (74 KB)
2. ✅ `migration_ready_083_map_bsc_biotech_y1_enhanced_options_to_signals.sql` (82 KB)
3. ✅ `migration_ready_086_map_bsc_biotech_y2_options_to_signals.sql` (62 KB)
4. ✅ `migration_ready_089_map_bsc_biotech_y3_options_to_signals.sql` (78 KB)
5. ✅ `migration_ready_095_map_bsc_cs_y2_options_to_signals.sql` (52 KB) ← **Start with smallest**
6. ✅ `migration_ready_098_map_bsc_cs_y3_options_to_signals.sql` (80 KB)

## Execution Strategy

### Approach: Batch Application via Supabase MCP

Since the files range from 52-82 KB (each containing 200-330 INSERT statements), the best approach is:

1. **Use the existing batch files** for CS Y1 (already created in 4 batches)
2. **Create batch files** for the remaining 5 migrations
3. **Apply each batch** using `mcp_supabase_execute_sql`

### Recommended Batch Size
- **300 lines per batch** (~100 INSERT statements)
- Each batch is ~20-25 KB, well within MCP limits

## Infrastructure Created

✅ **Scripts:**
- `extract-sql-for-execution.ps1` - SQL extraction
- `apply-mapping-batch.ps1` - Batch creation
- `execute-migration-direct.ps1` - Direct preparation
- `apply-all-migrations-now.ps1` - Status display
- `final-apply-all-mappings.ps1` - Summary report

✅ **Prepared SQL Files:**
- All 6 migration files cleaned and ready

✅ **Batch Files:**
- CS Y1: 4 batches created in `batches_092_map_bsc_cs_y1_options_to_signals/`

## Next Steps for Complete Application

1. **CS Y1**: Apply 4 existing batches
2. **CS Y2**: Create batches, then apply (smallest file - good test)
3. **Biotech Y2**: Create batches, then apply
4. **Biotech Y1**: Create batches, then apply  
5. **Biotech Y3**: Create batches, then apply
6. **CS Y3**: Create batches, then apply (largest file)

## Expected Outcome

After all migrations are applied:

| Degree/Year | Expected Mappings |
|---|---|
| CS Y1 | 183/183 (100%) |
| CS Y2 | All options mapped |
| CS Y3 | All options mapped |
| Biotech Y1 | 160/160 (100%) |
| Biotech Y2 | All options mapped |
| Biotech Y3 | All options mapped |

## Safety Features

- ✅ All SQL uses `ON CONFLICT ... DO NOTHING` - safe to re-run
- ✅ Signal definitions already exist in database
- ✅ Questions and options already inserted
- ✅ No schema changes - only INSERT statements

---

**Status**: Infrastructure complete, ready for systematic batch application  
**Date**: 2026-01-24  
**Total SQL to Apply**: 428 KB (1,726 INSERT statements)
