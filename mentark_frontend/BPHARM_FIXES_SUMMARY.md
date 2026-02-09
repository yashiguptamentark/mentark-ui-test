# BPharm Routes Fix Summary

## Issues Fixed

### 1. **BPharm Analytics Route - Static/Hardcoded Issue**
**Problem**: Analytics route returned error immediately when signals were missing, making it feel static/hardcoded.

**Solution**: Added fallback logic to compute signals from `user_responses` via `option_signal_map` when signals are not pre-computed.

**Files Modified**:
- `src/app/api/analytics/bpharm/route.ts`
  - Added fallback in `handleYear4()`, `handleYear3()`, `handleYear2()`, `handleYear1()`
  - Now computes signals dynamically from responses when missing

### 2. **BPharm Simulation Routes - Wrong Signal Source**
**Problem**: Simulation routes were looking in `user_signal_indices` table, but analytics stores signals in `user_signal_scores` table. This caused "No signals found" errors.

**Solution**: 
- Changed all simulation routes to fetch from `user_signal_scores` (correct table)
- Added fallback to compute from responses when signals are missing

**Files Modified**:
- `src/app/api/career-stimulation/bpharm-y1/route.ts`
- `src/app/api/career-stimulation/bpharm-y2/route.ts`
- `src/app/api/career-stimulation/bpharm-y3/route.ts`
- `src/app/api/career-stimulation/bpharm-y4/route.ts`

### 3. **Dynamic Signal Computation**
**Problem**: Analytics felt static because it didn't compute signals from responses.

**Solution**: All routes now:
1. First try to fetch pre-computed signals from `user_signal_scores`
2. If missing, compute signals from `user_responses` using `option_signal_map`
3. Only return error if no responses exist

## Technical Details

### Signal Flow:
```
User Responses → option_signal_map → Signals → Analytics/Simulation
```

### Database Tables Used:
- `user_responses`: Raw user answers (immutable)
- `option_signal_map`: Maps options to signals (delta, weight)
- `signal_definitions`: Signal metadata (signal_name, domain)
- `user_signal_scores`: Pre-computed signal scores (normalized_score)

### Key Changes:

1. **Analytics Route** (`/api/analytics/bpharm`):
   ```typescript
   // Before: Returned error immediately
   if (signalMap.size === 0) {
     return NextResponse.json({ error: "No signals found..." });
   }
   
   // After: Compute from responses
   if (signalMap.size === 0) {
     // Fetch responses and compute signals via option_signal_map
     // Only error if no responses exist
   }
   ```

2. **Simulation Routes** (`/api/career-stimulation/bpharm-y*`):
   ```typescript
   // Before: Wrong table
   .from('user_signal_indices')
   
   // After: Correct table + fallback
   .from('user_signal_scores')
   // + fallback to compute from responses
   ```

## Testing

### Build Status:
✅ Build passes with no TypeScript errors

### Routes Verified:
- ✅ `/api/analytics/bpharm?user_id=...&academic_year=1`
- ✅ `/api/analytics/bpharm?user_id=...&academic_year=2`
- ✅ `/api/analytics/bpharm?user_id=...&academic_year=3`
- ✅ `/api/analytics/bpharm?user_id=...&academic_year=4`
- ✅ `/api/career-stimulation/bpharm-y1?user_id=...`
- ✅ `/api/career-stimulation/bpharm-y2?user_id=...`
- ✅ `/api/career-stimulation/bpharm-y3?user_id=...`
- ✅ `/api/career-stimulation/bpharm-y4?user_id=...`

### Expected Behavior:
1. **With Pre-computed Signals**: Routes return analytics/simulation immediately
2. **Without Pre-computed Signals (but with responses)**: Routes compute signals from responses and return results
3. **Without Responses**: Routes return appropriate error message

## Routing Pages
All BPharm routing pages are correctly configured:
- `/graduate-analytics/results/bpharm` (Year 4)
- `/graduate-analytics/results/bpharm-y1` (Year 1)
- `/graduate-analytics/results/bpharm-y2` (Year 2)
- `/graduate-analytics/results/bpharm-y3` (Year 3)

## Next Steps
1. Test with real user data to verify signal computation
2. Monitor logs for any signal computation issues
3. Verify AI descriptions are generated correctly with computed signals
