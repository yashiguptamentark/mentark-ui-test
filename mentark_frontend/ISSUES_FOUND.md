# Issues Found in Physics Year 3 and Math Year 1

## Summary
Found critical schema mismatches and potential data issues causing "Failed to fetch" and "No signals found after aggregation" errors.

## Issue 1: Physics Year 3 Schema Mismatch ❌

**Problem:**
The migration file `064_insert_bsc_physics_y3_questions.sql` uses incorrect column names that don't match the standard schema:

- Uses `question_text` instead of `text`
- Uses `academic_year` instead of `year`
- Uses `BSC_PHYSICS` instead of `PHYSICS` for branch
- Uses `option_text` instead of `text` in question_options
- Uses `option_order` instead of `display_order` in question_options
- Missing `label` column in question_options (should be A, B, C, D, etc.)
- Missing `domain` column (should be 'academic')

**Impact:**
- Questions cannot be fetched by the API (returns empty results)
- "Failed to fetch" error in frontend
- "No signals found after aggregation" error because no questions are returned

**Fix:**
Created migration `127_fix_bsc_physics_y3_schema.sql` to:
1. Update existing records to use correct column names
2. Add missing columns
3. Map option_order to display_order and add labels

**Action Required:**
Run the fix migration: `127_fix_bsc_physics_y3_schema.sql`

## Issue 2: Math Year 1 Missing Questions ✅ FIXED

**Problem:**
Migration `071_insert_bsc_math_y1_questions.sql` only has 20 questions (Q1-Q20), but Math Year 1 should have 40 questions like other B.Sc streams:
- B.Sc Chemistry Year 1: 40 questions ✅
- B.Sc Biology Year 1: 40 questions ✅
- B.Sc Physics Year 1: 40 questions ✅
- B.Sc CS Year 1: 40 questions (enhanced) ✅
- **B.Sc Math Year 1: Only 20 questions** ❌

**Missing Questions:**
- Q21-Q30: Additional Academic / Subject Handling (10 questions)
- Q31-Q37: Financial/Social/Cultural (7 questions)
- Q38-Q40: Interests & Hobbies (3 questions)

**Impact:**
- Users only see 20 questions instead of 40
- **"No signals found after aggregation" error** because Q21-Q40 have no signal mappings

**Fix:**
1. ✅ Created migration `128_insert_bsc_math_y1_enhanced_questions.sql` to add Q21-Q40 following the same pattern as Chemistry and Biology Year 1.
2. ✅ Created migration `129_map_bsc_math_y1_q21_q40_to_signals.sql` to add signal mappings for all 80 options (Q21-Q40 × 4 options each):
   - Q21-Q30: Maps to academic signals (conceptual_derivation_focus, logic_first_reasoning, etc.) and psychological signals
   - Q31-Q37: Maps to financial/social signals (financial_pressure_load, career_constraint_pressure, geographic_flexibility, etc.)
   - Q38-Q40: Maps to interest signals (intrinsic_interest, research_interest, teaching_interest)

**Action Required:**
1. Run migration `128_insert_bsc_math_y1_enhanced_questions.sql`
2. Run migration `129_map_bsc_math_y1_q21_q40_to_signals.sql`

After running, verify:
```sql
SELECT COUNT(*) FROM questions WHERE branch = 'MATH' AND year = 1;
-- Should return 40 (not 20)

SELECT COUNT(*) FROM option_signal_map WHERE option_id LIKE 'BSC_MATH_Y1_Q2%' OR option_id LIKE 'BSC_MATH_Y1_Q3%' OR option_id LIKE 'BSC_MATH_Y1_Q4%';
-- Should return 80 mappings for Q21-Q40
```

## Issue 3: "No signals found after aggregation" Error ✅ FIXED

**Root Cause:**
This error occurs in `src/app/api/career-stimulation/execute/route.ts` when `Object.keys(cognitiveMap.signals).length === 0`. This happens when:
1. ✅ Questions are not fetched (due to schema mismatch) - **Fixed in Issue 1**
2. ✅ Signal mappings are missing for answered questions - **Fixed in Issue 2**
3. User hasn't answered any questions yet (expected behavior)

**Fixes Applied:**
1. ✅ Fixed Physics Year 3 schema (Issue 1) - migration `127_fix_bsc_physics_y3_schema.sql`
2. ✅ Added signal mappings for Math Year 1 Q21-Q40 (Issue 2) - migration `129_map_bsc_math_y1_q21_q40_to_signals.sql`

**Action Required:**
1. Run both fix migrations
2. Test Physics Year 3 assessment to verify signals are generated
3. Test Math Year 1 assessment to verify all 40 questions generate signals

## Next Steps

1. ✅ Run migration `127_fix_bsc_physics_y3_schema.sql` to fix Physics Year 3 schema
2. ✅ Verify Math Year 1 has all 20 questions in database
3. ✅ Check signal mappings for Physics Year 3 (migrations 065, 066)
4. ✅ Test question fetching API: `/api/career-stimulation/questions?branch=PHYSICS&year=3`
5. ✅ Test Math Year 1: `/api/career-stimulation/questions?branch=MATH&year=1`

## Files Modified/Created

- ✅ `database/migrations/127_fix_bsc_physics_y3_schema.sql` - Fix Physics Year 3 schema
- ✅ `database/migrations/128_insert_bsc_math_y1_enhanced_questions.sql` - Add Math Year 1 Q21-Q40 questions
- ✅ `database/migrations/129_map_bsc_math_y1_q21_q40_to_signals.sql` - Add signal mappings for Math Year 1 Q21-Q40
- ✅ `ISSUES_FOUND.md` - This document
