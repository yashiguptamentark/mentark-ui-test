# B.Sc Migration Audit Report
**Date:** 2026-01-27  
**Status:** Issues Found - Migrations Required

## Summary

Audited three B.Sc degrees for missing or incomplete question migrations:
1. **B.Sc Biotechnology**
2. **B.Sc Biology** 
3. **B.Sc Computer Science**

---

## 1. B.Sc Biotechnology

### Current Database State:
- **Year 1:** 49 questions (migration expects 45) - ✅ Present but count mismatch
- **Year 2:** 0 questions (migration expects 42) - ❌ **MISSING**
- **Year 3:** 3 questions (migration expects 50) - ❌ **INCOMPLETE**

### Migration Files Available:
- ✅ `081_insert_bsc_biotech_y1_enhanced_questions.sql` (45 questions)
- ✅ `084_insert_bsc_biotech_y2_enhanced_questions.sql` (42 questions) - **NOT APPLIED**
- ✅ `087_insert_bsc_biotech_y3_enhanced_questions.sql` (50 questions) - **NOT APPLIED**

### Signal Mapping Files Available:
- ✅ `083_map_bsc_biotech_y1_enhanced_options_to_signals.sql`
- ✅ `086_map_bsc_biotech_y2_options_to_signals.sql` - **NOT APPLIED**
- ✅ `089_map_bsc_biotech_y3_options_to_signals.sql` - **NOT APPLIED**

### Action Required:
1. Apply Year 2 questions migration (084)
2. Apply Year 2 signal mappings (086)
3. Apply Year 3 questions migration (087)
4. Apply Year 3 signal mappings (089)

---

## 2. B.Sc Biology

### Current Database State:
- **Year 1:** 40 questions - ✅ Complete
- **Year 2:** 20 questions (migration expects 40) - ❌ **INCOMPLETE**
- **Year 3:** 25 questions (migration expects 40) - ❌ **INCOMPLETE**

### Migration Files Available:
- ✅ `082_insert_bsc_biology_y1_questions.sql` (40 questions) - Applied
- ✅ `084_insert_bsc_biology_y2_questions.sql` (40 questions) - **PARTIALLY APPLIED**
- ✅ `086_insert_bsc_biology_y3_questions.sql` (40 questions) - **PARTIALLY APPLIED**
- ✅ `103_add_bsc_biology_y3_questions_41_45.sql` (5 additional questions) - **NOT APPLIED**

### Signal Mapping Files Available:
- ✅ `083_map_bsc_biology_y1_options_to_signals.sql` - Applied
- ✅ `085_map_bsc_biology_y2_options_to_signals.sql` - **PARTIALLY APPLIED**
- ✅ `087_map_bsc_biology_y3_options_to_signals.sql` - **PARTIALLY APPLIED**
- ✅ `104_map_bsc_biology_y3_questions_41_45_to_signals.sql` - **NOT APPLIED**

### Action Required:
1. Re-apply Year 2 questions migration (084) to ensure all 40 questions
2. Re-apply Year 2 signal mappings (085)
3. Re-apply Year 3 questions migration (086) to ensure all 40 questions
4. Apply additional Year 3 questions (103) - Q41-Q45
5. Re-apply Year 3 signal mappings (087)
6. Apply additional Year 3 signal mappings (104)

---

## 3. B.Sc Computer Science

### Current Database State:
- **Year 1:** 40 questions - ✅ Complete
- **Year 2:** 20 questions (migration expects 42) - ❌ **INCOMPLETE**
- **Year 3:** 20 questions (migration expects 50) - ❌ **INCOMPLETE**

### Migration Files Available:
- ✅ `090_insert_bsc_cs_y1_enhanced_questions.sql` (40 questions) - Applied
- ✅ `093_insert_bsc_cs_y2_enhanced_questions.sql` (42 questions) - **PARTIALLY APPLIED**
- ✅ `096_insert_bsc_cs_y3_enhanced_questions.sql` (50 questions) - **PARTIALLY APPLIED**

### Signal Mapping Files Available:
- ✅ `092_map_bsc_cs_y1_options_to_signals.sql` - Applied
- ✅ `095_map_bsc_cs_y2_options_to_signals.sql` - **PARTIALLY APPLIED**
- ✅ `098_map_bsc_cs_y3_options_to_signals.sql` - **PARTIALLY APPLIED**

### Action Required:
1. Re-apply Year 2 questions migration (093) to ensure all 42 questions
2. Re-apply Year 2 signal mappings (095)
3. Re-apply Year 3 questions migration (096) to ensure all 50 questions
4. Re-apply Year 3 signal mappings (098)

---

## Priority Order

1. **B.Sc Biotechnology** - Most critical (Year 2 completely missing, Year 3 almost empty)
2. **B.Sc Computer Science** - High priority (Year 2 and Year 3 significantly incomplete)
3. **B.Sc Biology** - Medium priority (Year 2 and Year 3 partially complete)

---

## Notes

- All migrations include `question_type` column support
- All migrations are idempotent (safe to re-run)
- Signal mappings depend on questions being present first
- Branch naming:
  - Biotechnology: `branch = 'BSC'`, `question_id LIKE 'BSC_BIO_Y%'`
  - Biology: `branch = 'BSC_BIO'`, `question_id LIKE 'BSC_BIO_Y%'`
  - Computer Science: `branch = 'BSC'`, `question_id LIKE 'BSC_CS_Y%'`
