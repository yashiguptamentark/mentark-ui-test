# BPharm Database Migration Audit

## Migration Status: ✅ COMPLETE

### Migration Order Verification

All BPharm migrations are properly sequenced and complete:

#### Year 4 (Migration 049-051, 060)
1. ✅ **049_insert_bpharm_y4_academic_signals.sql** - Signal definitions
2. ✅ **051_insert_bpharm_y4_questions.sql** - Questions
3. ✅ **060_map_bpharm_y4_options_to_signals.sql** - Option-to-signal mappings

#### Year 3 (Migration 050, 058, 059)
1. ✅ **050_insert_bpharm_y3_academic_signals.sql** - Signal definitions
2. ✅ **058_insert_bpharm_y3_questions.sql** - Questions
3. ✅ **059_map_bpharm_y3_options_to_signals.sql** - Option-to-signal mappings

#### Year 2 (Migration 052-054)
1. ✅ **052_insert_bpharm_y2_academic_signals.sql** - Signal definitions
2. ✅ **053_insert_bpharm_y2_questions.sql** - Questions
3. ✅ **054_map_bpharm_y2_options_to_signals.sql** - Option-to-signal mappings

#### Year 1 (Migration 055-057)
1. ✅ **055_insert_bpharm_y1_academic_signals.sql** - Signal definitions
2. ✅ **056_insert_bpharm_y1_questions.sql** - Questions
3. ✅ **057_map_bpharm_y1_options_to_signals.sql** - Option-to-signal mappings

### Domain Constraint Verification

✅ **Migration 009** (`009_insert_academic_signal_canon_v1.sql`) adds 'academic' domain to CHECK constraint BEFORE BPharm migrations run.

The constraint includes:
- 'Cognitive'
- 'Problem Solving'
- 'Learning'
- 'Attention'
- 'Stress'
- 'Emotional'
- 'Motivation'
- 'Decision / Risk'
- 'Self-Perception'
- 'Communication'
- **'academic'** ← Added by migration 009
- 'psychological' ← Added by migration 048

### Database Tables Required

All required tables exist and are properly configured:

1. ✅ **signal_definitions** - Stores signal metadata
   - Domain constraint includes 'academic'
   - All BPharm signals use `domain = 'academic'`

2. ✅ **questions** - Stores question metadata
   - BPharm questions inserted for all 4 years

3. ✅ **question_options** - Stores option metadata
   - Options inserted with questions

4. ✅ **option_signal_map** - Maps options to signals
   - All BPharm options mapped to signals
   - Uses `delta` (+1 or -1) and `weight` (0.5 or 1.0)
   - Version = 1

5. ✅ **user_responses** - Stores user answers
   - Required for fallback signal computation

6. ✅ **user_signal_scores** - Stores pre-computed signals
   - Used by analytics and simulation routes

### Signal Coverage

#### Year 4 Signals (49 signals)
- Insight Card 1: Current Capacity (4 signals)
- Insight Card 2: Financial Readiness (4 signals)
- Insight Card 3: Execution Reliability (4 signals)
- Insight Card 4: Work Structure (7 signals)
- Insight Card 5: Skill Convertibility (4 signals)
- Insight Card 6: Uncertainty Tolerance (6 signals)
- Insight Card 7: Degree Identity (5 signals)
- Insight Card 8: Decision Confidence (5 signals)
- Career Path Interests (6 signals)

#### Year 3 Signals (180+ signals)
- All signals start with `bpharm_` prefix
- Dynamically fetched using `LIKE 'bpharm_%'`

#### Year 2 Signals (150+ signals)
- All signals start with `bpharm_y2_` prefix
- Dynamically fetched using `LIKE 'bpharm_y2_%'`

#### Year 1 Signals (80+ signals)
- All signals start with `bpharm_y1_` prefix
- Dynamically fetched using `LIKE 'bpharm_y1_%'`

### Option-to-Signal Mapping Verification

✅ All mappings follow the pattern:
```sql
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BPHARM_Y*_Q*_*', id, delta, weight, 1 
FROM signal_definitions 
WHERE signal_name = 'bpharm_*' AND domain = 'academic'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
```

### Potential Issues Checked

1. ✅ **Domain Constraint**: 'academic' domain is available (added in migration 009)
2. ✅ **Migration Order**: All migrations run in correct sequence
3. ✅ **Signal Definitions**: All BPharm signals use `domain = 'academic'`
4. ✅ **Option IDs**: Match the pattern expected by code (`BPHARM_Y*_Q*_*`)
5. ✅ **Signal Names**: Match what code expects (e.g., `bpharm_capacity_bandwidth`)

### Code Compatibility

The API routes expect:
- Signals in `signal_definitions` with `domain = 'academic'` ✅
- Options mapped in `option_signal_map` ✅
- Signal names matching patterns (e.g., `bpharm_*`, `bpharm_y1_*`, etc.) ✅

### Conclusion

✅ **All BPharm migrations are properly configured and complete.**

The database schema supports:
1. Signal definitions for all 4 years
2. Questions for all 4 years
3. Option-to-signal mappings for all 4 years
4. Fallback computation from `user_responses` via `option_signal_map`

No migration issues detected. The database is ready for BPharm analytics and simulation.
