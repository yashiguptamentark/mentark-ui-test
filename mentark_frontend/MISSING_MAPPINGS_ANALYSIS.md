# Missing Signal Mappings Analysis
**Date:** January 24, 2026  
**Status:** 1,726 mappings applied, but 782 options still unmapped

---

## Summary

| Degree | Year 1 | Year 2 | Year 3 | Total Missing |
|--------|--------|--------|--------|---------------|
| **Computer Science** | ✅ 0 | ⚠️ 101 | ⚠️ 210 | **311** |
| **Biotechnology** | ⚠️ 115 | ⚠️ 148 | ⚠️ 208 | **471** |
| **TOTAL** | **115** | **249** | **418** | **782** |

---

## Computer Science - Detailed Breakdown

### ✅ Year 1: COMPLETE (160/160 mapped)
All Year 1 Computer Science options have signal mappings.

### ⚠️ Year 2: 71/172 mapped (101 missing)
**Missing Questions:**
- Q8, Q9, Q11, Q12 (complete questions)
- Q15 (option C only)
- Q16, Q17, Q18, Q19, Q20 (complete questions)
- Q21 (options D, E)
- Q23 (option B)
- Q24 (options A, C)
- Q26-Q38, Q40-Q42 (complete questions)

**Estimated:** ~27 questions need signal mappings

### ⚠️ Year 3: 30/240 mapped (210 missing)
**Status:** Only Q1-Q10 partially mapped, Q11-Q50 mostly unmapped

---

## Biotechnology - Detailed Breakdown

### ⚠️ Year 1: 68/183 mapped (115 missing)
**Missing Questions:**
- Q6, Q8, Q13-Q24 (complete questions)
- Q7, Q9 (partial)
- Q25, Q26 (partial - missing B, C, D)
- Q27-Q30, Q33-Q39 (complete questions)
- Q43 (options E, F, G)

**Estimated:** ~26 questions need signal mappings

### ⚠️ Year 2: 25/173 mapped (148 missing)
**Missing Questions:** Q2-Q7, Q9-Q20, Q22-Q27, Q29-Q40 (36 complete questions)
- Only Q1, Q8, Q21, Q28, Q41, Q42 have mappings

### ⚠️ Year 3: 9/217 mapped (208 missing)
**Missing Questions:** Q2-Q50 (49 questions, almost all completely unmapped)
- Q18 (only option C missing)
- Q25, Q29 (6 options each), Q39 (8 options), Q42 (6 options)
- Only Q1 has some mappings

---

## Complete List of Missing Questions

### Computer Science Year 2 (101 missing):
Q8, Q9, Q11, Q12, Q15(C), Q16-Q21, Q23(B), Q24(A,C), Q26-Q38, Q40-Q42

### Computer Science Year 3 (210 missing):
Q1-Q50 (most questions partially or completely unmapped)

### Biotechnology Year 1 (115 missing):
Q6-Q9, Q13-Q24, Q25(B-D), Q26(B-D), Q27-Q30, Q33-Q39, Q43(E-G)

### Biotechnology Year 2 (148 missing):
**36 complete questions:** Q2-Q7, Q9-Q20, Q22-Q27, Q29-Q40  
**Mapped questions:** Q1, Q8, Q21, Q28, Q41, Q42 only

### Biotechnology Year 3 (208 missing):
**49 questions:** Q2-Q50 (all completely unmapped except Q1 and Q18)

---

## Root Cause

The migration files (092, 095, 098 for CS; 083, 086, 089 for Biotech) were **incomplete**:
- They only contained mappings for a subset of questions
- Many questions in the database don't have corresponding entries in the migration files
- This suggests the migration files were created before all questions were added to the database

---

## Next Steps

1. **Identify all unmapped questions** by year and degree
2. **Check if migration files exist** for these questions
3. **Create new migration statements** for missing mappings
4. **Apply missing mappings** systematically

---

## Migration Files Status

### Computer Science:
- ✅ `092_map_bsc_cs_y1_options_to_signals.sql` - COMPLETE (304 statements applied)
- ⚠️ `095_map_bsc_cs_y2_options_to_signals.sql` - PARTIAL (210 statements applied, 101 missing)
- ⚠️ `098_map_bsc_cs_y3_options_to_signals.sql` - PARTIAL (322 statements applied, 210 missing)

### Biotechnology:
- ⚠️ `083_map_bsc_biotech_y1_enhanced_options_to_signals.sql` - PARTIAL (329 statements applied, 115 missing)
- ⚠️ `086_map_bsc_biotech_y2_options_to_signals.sql` - PARTIAL (246 statements applied, 148 missing)
- ⚠️ `089_map_bsc_biotech_y3_options_to_signals.sql` - PARTIAL (315 statements applied, 208 missing)
