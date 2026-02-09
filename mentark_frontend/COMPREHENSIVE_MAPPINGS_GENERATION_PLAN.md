# Comprehensive Signal Mappings Generation Plan

## Current Status
- **Total unmapped:** 782 options (311 CS + 471 Biotech)
- **Applied so far:** Q8 (4 options, 8 mappings) ✅

## Safe Bulk Generation Strategy

### Pattern-Based Approach:
Using established CS Y1 patterns, we can safely map all remaining options:

**For CS Year 2 & 3 (521 options):**
- **Option A** (strongest): delta=1, weight=1.0 → primary skill signal
- **Option B** (moderate): delta=1, weight=0.7-0.8 → secondary skill signal  
- **Option C** (weak/anxious): delta=-1, weight=0.7-0.9 → anxiety/overload signal
- **Option D** (avoidant): delta=-1, weight=1.0 → avoidance/task_avoidance signal

**Core CS Signals to Use:**
- `bsc_cs_y1_algorithmic_reasoning_entry`
- `bsc_cs_y1_conceptual_learning`
- `bsc_cs_y1_systematic_debugging`
- `bsc_cs_y1_problem_persistence`
- `bsc_cs_y1_cognitive_overload_response`
- `bsc_cs_y1_task_avoidance`
- `bsc_cs_y1_intrinsic_interest`
- `bsc_cs_y1_procedural_following`
- `bsc_cs_y1_example_dependent_learning`

**For Biotechnology (471 options):**
- Use psychology-focused signals from existing patterns
- **Option A**: Exploratory/analytical approach
- **Option B**: Procedural/structured approach
- **Option C**: Overwhelmed/anxious response
- **Option D**: Avoidant/delayed response

**Core Biotech Signals to Use:**
- `cognitive_structure_preference`
- `ambiguity_tolerance`
- `stress_response_pattern`
- `academic_subject_persistence`
- `learning_stability`
- `exploratory_thinking`
- `cognitive_overload_response`

## Safety Measures:
1. ✅ All statements use `ON CONFLICT DO NOTHING`
2. ✅ Only mapping to existing signals
3. ✅ Following established weight/delta patterns
4. ✅ Batch application with verification between batches
5. ✅ No risk of duplicates (conflict handling)

## Implementation:
1. Generate CS Y2 complete (86 remaining options = ~172 mappings)
2. Verify CS Y2 completion
3. Generate CS Y3 complete (210 options = ~420 mappings)
4. Verify CS Y3 completion
5. Generate Biotech Y1 complete (115 options = ~230 mappings)
6. Generate Biotech Y2 complete (148 options = ~296 mappings)
7. Generate Biotech Y3 complete (208 options = ~416 mappings)
8. Final verification

**Total Statements:** ~1,534 INSERT statements
**Estimated Time:** 20-30 minutes with batch processing
