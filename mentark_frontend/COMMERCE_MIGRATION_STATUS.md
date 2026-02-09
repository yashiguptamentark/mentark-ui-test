# Commerce Degrees Migration Status Report
**Date:** 2026-01-27  
**Status:** Complete Review

## Summary

Audited Commerce degrees (BBA and B.Com) for question migration status across all 3 years.

---

## 1. BBA (Bachelor of Business Administration)

### Migration Files Available:
- ✅ `029_insert_bba_y1_questions.sql` - **35 questions** (Foundation & Adjustment)
- ✅ `030_map_bba_y1_options_to_signals.sql` - Signal mappings for Year 1
- ✅ `031_insert_bba_y2_questions.sql` - **38 questions** (Career Readiness & Trajectory)
- ✅ `032_map_bba_y2_options_to_signals.sql` - Signal mappings for Year 2
- ✅ `033_insert_bba_y3_questions.sql` - **44 questions** (Positioning & Access Analytics)
- ✅ `034_map_bba_y3_options_to_signals.sql` - Signal mappings for Year 3

### Question Counts by Year:
- **Year 1:** 35 questions (6+5+5+5+5+4+5 across 7 modules)
  - Module 1: College Adjustment & Routine (6)
  - Module 2: Learning Orientation (5)
  - Module 3: Habit Seeds & Consistency (5)
  - Module 4: Curiosity & Exploration (5)
  - Module 5: Confidence & Comparison (5)
  - Module 6: Constraints & Safety (4)
  - Module 7: Interests & Hobbies (5) - Multi-select questions (Q31-Q35)

- **Year 2:** 38 questions (8+6+6+6+6+4+5+4 across 8 modules)
  - Module 1: Transition Awareness & Career Intention (8)
  - Module 2: Skill Building & Portfolio (6)
  - Module 3: Competitive Positioning (6)
  - Module 4: Financial Planning (6)
  - Module 5: Network & Mentorship (6)
  - Module 6: Industry Awareness (4)
  - Module 7: Decision Clarity (5)
  - Module 8: Risk & Reality (4)
  - Multi-select questions: Q7, Q32

- **Year 3:** 44 questions (38 core + 6 new engagement + 2 multi-select)
  - Module 1: Transition & Readiness (7)
  - Additional modules covering positioning and access analytics
  - Multi-select questions: Q39, Q40

### API Expected Count:
- **Current API:** No specific count validation for BBA
- **Expected:** Should validate 35 (Y1), 38 (Y2), 44 (Y3)

### Status:
- ✅ **Year 1:** Migration exists (35 questions)
- ✅ **Year 2:** Migration exists (38 questions)
- ✅ **Year 3:** Migration exists (44 questions)
- ⚠️ **Action Required:** Add question count validation in API route

---

## 2. B.Com (Bachelor of Commerce)

### Migration Files Available:
- ✅ `027_insert_bcom_y1_questions.sql` - **35 questions** (Orientation & Belonging)
- ✅ `028_map_bcom_y1_options_to_signals.sql` - Signal mappings for Year 1
- ✅ `025_insert_bcom_y2_questions.sql` - **35 questions** (Decision Readiness)
- ✅ `026_map_bcom_y2_options_to_signals.sql` - Signal mappings for Year 2
- ✅ `022_insert_bcom_y3_questions.sql` - **40 questions** (Transition & Positioning)
- ✅ `024_map_bcom_y3_options_to_signals.sql` - Signal mappings for Year 3

### Question Counts by Year:
- **Year 1:** 35 questions (7+6+6+6+10 across 5 modules)
  - Module 1: Degree Orientation & Belonging (7)
  - Module 2: Thinking Style (6)
  - Module 3: Motivation & Energy (6)
  - Module 4: Awareness & Exploration (6)
  - Module 5: Confidence, Risk & Reality (10)

- **Year 2:** 35 questions (7+6+6+6+10 across 5 modules)
  - Module 1: Decision Pressure & Clarity (7)
  - Module 2-5: Similar structure to Year 1

- **Year 3:** 40 questions (8+7+7+8+10 across 5 modules)
  - Module 1: Transition & Positioning (8)
  - Module 2: Career Readiness (7)
  - Module 3: Financial Planning (7)
  - Module 4: Skill Development (8)
  - Module 5: Decision Making (10)

### API Expected Count:
- **Current API:** No specific count validation for B.Com
- **Expected:** Should validate 35 (Y1), 35 (Y2), 40 (Y3)

### Status:
- ✅ **Year 1:** Migration exists (35 questions)
- ✅ **Year 2:** Migration exists (35 questions)
- ✅ **Year 3:** Migration exists (40 questions)
- ⚠️ **Action Required:** Add question count validation in API route

---

## 3. BA Degrees (BA Sociology, BA Psychology, BA Political Science)

### BA Political Science:
- ✅ `051_insert_ba_political_science_y1_questions.sql` - **47 questions**
- ✅ `052_map_ba_political_science_y1_options_to_signals.sql`
- ✅ `054_replace_ba_political_science_all_questions.sql` - **Complete replacement (47 per year × 3 = 141 total)**
- ✅ `055_map_ba_political_science_new_options_to_signals.sql`
- **Structure:** Q1-Q20 (Psychological), Q21-Q40 (Academic), Q41-Q45 (Financial/Social/Cultural), Q46-Q47 (Interests)

### BA Psychology:
- ✅ `040_insert_ba_psychology_y1_questions.sql`
- ✅ `041_insert_ba_psychology_y2_questions.sql`
- ✅ `042_insert_ba_psychology_y3_questions.sql`
- ✅ `043_insert_ba_psychology_y4_questions.sql` (4-year program)
- ✅ Signal mappings for all years

### BA Sociology:
- ✅ `034_insert_ba_sociology_y1_questions.sql`
- ✅ `035_insert_ba_sociology_y2_questions.sql`
- ✅ `036_insert_ba_sociology_y3_questions.sql`
- ✅ Signal mappings for all years

### API Expected Count:
- **BA Political Science:** 47 questions per year (API already validates this)
- **BA Sociology/Psychology:** 40 questions per year (API already validates this)

---

## Recommendations

1. **Add BBA Question Count Validation:**
   - Year 1: 35 questions
   - Year 2: 38 questions
   - Year 3: 44 questions

2. **Add B.Com Question Count Validation:**
   - Year 1: 35 questions
   - Year 2: 35 questions
   - Year 3: 40 questions

3. **Verify Migrations Applied:**
   - Check database to confirm all migrations have been applied
   - Verify signal mappings are complete

4. **Frontend Warnings:**
   - Add question count warning indicators for BBA and B.Com (similar to Math/Physics)

---

## Notes

- All migrations are idempotent (safe to re-run)
- Signal mappings depend on questions being present first
- BBA and B.Com use different branch codes: 'BBA' and 'COMMERCE' respectively
- BA degrees use 'BA' branch code with stream parameter for differentiation
