# B.Pharm Migration Status Report

## Overview
This document provides a comprehensive status of B.Pharm (B.Pharmacy) questions, migrations, and signal mappings across all 4 years.

---

## Question Counts by Year

| Year | Expected Questions | Migration File | Status | Notes |
|------|-------------------|----------------|--------|-------|
| **Year 1** | **30** | `056_insert_bpharm_y1_questions.sql` | ✅ Complete | Q1-Q30 |
| **Year 2** | **40** | `053_insert_bpharm_y2_questions.sql` | ✅ Complete | Q1-Q40 |
| **Year 3** | **50** | `058_insert_bpharm_y3_questions.sql` | ✅ Complete | Q1-Q50 |
| **Year 4** | **50** | `051_insert_bpharm_y4_questions.sql` | ⚠️ **Schema Issue** | Q1-Q50 |

---

## Signal Mapping Status

| Year | Signal Mapping File | Status | Notes |
|------|---------------------|--------|-------|
| **Year 1** | `057_map_bpharm_y1_options_to_signals.sql` | ✅ Exists | Maps all 30 questions |
| **Year 2** | `054_map_bpharm_y2_options_to_signals.sql` | ✅ Exists | Maps all 40 questions |
| **Year 3** | `059_map_bpharm_y3_options_to_signals.sql` | ✅ Exists | Maps all 50 questions |
| **Year 4** | `060_map_bpharm_y4_options_to_signals.sql` | ✅ Exists | Maps all 50 questions |

---

## Signal Definitions Status

| Year | Signal Definitions File | Status | Notes |
|------|-------------------------|--------|-------|
| **Year 1** | `055_insert_bpharm_y1_academic_signals.sql` | ✅ Exists | Defines Year 1 signals |
| **Year 2** | `052_insert_bpharm_y2_academic_signals.sql` | ✅ Exists | Defines Year 2 signals |
| **Year 3** | `050_insert_bpharm_y3_academic_signals.sql` | ✅ Exists | Defines Year 3 signals |
| **Year 4** | `049_insert_bpharm_y4_academic_signals.sql` | ✅ Exists | Defines Year 4 signals |

---

## Issues Found

### 1. API Route Question Count Mismatch
**Location:** `src/app/api/career-stimulation/questions/route.ts` (Line 228)

**Issue:** The API route expects **40 questions for ALL B.Pharm years**, but the actual counts are:
- Year 1: **30 questions**
- Year 2: **40 questions** ✅
- Year 3: **50 questions**
- Year 4: **50 questions**

**Current Code:**
```typescript
(isPharmacy ? 40 : ...)
```

**Required Fix:**
```typescript
(isPharmacy ? (year === 1 ? 30 : year === 2 ? 40 : year === 3 ? 50 : year === 4 ? 50 : 40) : ...)
```

---

### 2. Year 4 Migration Schema Mismatch
**Location:** `database/migrations/051_insert_bpharm_y4_questions.sql`

**Issue:** Year 4 migration uses **old schema columns** that don't exist in the current database:
- `subject` (should be removed)
- `question_text` (should be removed - use `text` instead)
- `options` (should be removed - options are in separate table)
- `correct_option` (should be removed - not used for career stimulation)

**Current Schema (used in Y1, Y2, Y3):**
```sql
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, version) VALUES
('BPHARM_Y1_Q1', 'academic', 'PHARMACY', 1, 'College Adjustment', 'How did your first few months of college feel?', 'ACADEMIC', 1)
```

**Year 4 Schema (INCORRECT):**
```sql
INSERT INTO questions (question_id, domain, branch, year, category, text, exam, subject, question_text, options, correct_option, version) VALUES
('BPHARM_Y4_Q1', 'academic', 'PHARMACY', 4, 'Capacity & Bandwidth', 'Right now, your mental energy for new commitments feels:', 'ACADEMIC', 'Pharmacy', 'Right now, your mental energy for new commitments feels:', '[]'::jsonb, 'A', 1)
```

**Impact:** Year 4 migration will **FAIL** when applied to the database.

**Required Fix:** Update `051_insert_bpharm_y4_questions.sql` to match the correct schema used in Y1, Y2, Y3.

---

## Migration Files Summary

### Question Insertions
1. ✅ `056_insert_bpharm_y1_questions.sql` - 30 questions (Q1-Q30)
2. ✅ `053_insert_bpharm_y2_questions.sql` - 40 questions (Q1-Q40)
3. ✅ `058_insert_bpharm_y3_questions.sql` - 50 questions (Q1-Q50)
4. ⚠️ `051_insert_bpharm_y4_questions.sql` - 50 questions (Q1-Q50) - **Schema issue**

### Signal Definitions
1. ✅ `055_insert_bpharm_y1_academic_signals.sql` - Year 1 signals
2. ✅ `052_insert_bpharm_y2_academic_signals.sql` - Year 2 signals
3. ✅ `050_insert_bpharm_y3_academic_signals.sql` - Year 3 signals
4. ✅ `049_insert_bpharm_y4_academic_signals.sql` - Year 4 signals

### Signal Mappings
1. ✅ `057_map_bpharm_y1_options_to_signals.sql` - Year 1 mappings
2. ✅ `054_map_bpharm_y2_options_to_signals.sql` - Year 2 mappings
3. ✅ `059_map_bpharm_y3_options_to_signals.sql` - Year 3 mappings
4. ✅ `060_map_bpharm_y4_options_to_signals.sql` - Year 4 mappings

---

## Action Items

### Priority 1: Fix API Route
- [ ] Update `src/app/api/career-stimulation/questions/route.ts` to use correct question counts per year
- [ ] Add validation warnings for question count mismatches (similar to Math/Physics)

### Priority 2: Fix Year 4 Migration Schema
- [ ] Update `051_insert_bpharm_y4_questions.sql` to remove invalid columns:
  - Remove `subject` column
  - Remove `question_text` column (use `text` instead)
  - Remove `options` column (options are in separate table)
  - Remove `correct_option` column (not used)
- [ ] Test the migration after fix

### Priority 3: Database Verification
- [ ] Verify all migrations have been applied to the database
- [ ] Check actual question counts in database vs. expected counts
- [ ] Verify signal mappings are complete for all years

---

## Summary

| Component | Status | Notes |
|-----------|--------|-------|
| **Year 1 Questions** | ✅ Complete | 30 questions, correct schema |
| **Year 2 Questions** | ✅ Complete | 40 questions, correct schema |
| **Year 3 Questions** | ✅ Complete | 50 questions, correct schema |
| **Year 4 Questions** | ⚠️ Schema Issue | 50 questions, but wrong schema |
| **Signal Definitions** | ✅ Complete | All 4 years have signal definitions |
| **Signal Mappings** | ✅ Complete | All 4 years have signal mappings |
| **API Route** | ⚠️ Needs Fix | Expects 40 for all years, should be year-specific |

---

## Next Steps

1. **Fix API Route** - Update question count logic to handle year-specific counts
2. **Fix Year 4 Migration** - Correct schema to match Y1, Y2, Y3
3. **Verify Database** - Check if migrations have been applied and question counts match
4. **Test End-to-End** - Verify questions load correctly in frontend for all years

---

*Report Generated: $(date)*
