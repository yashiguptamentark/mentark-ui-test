# Unused Files & Cleanup List
**Date:** 2026-01-27  
**Purpose:** Identify unused pages, files, and imports for code cleanup

---

## 🔴 HIGH PRIORITY - Unused/Missing Pages

### 1. **BSC Generic Pages (USED - Redirect Pages)**
✅ **KEEP THESE** - These are redirect pages that route to year-specific pages:
- ✅ `src/app/graduate-analytics/results/bsc-chemistry/page.tsx` - Redirects to year-specific
- ✅ `src/app/graduate-analytics/results/bsc-biology/page.tsx` - Redirects to year-specific
- ⚠️ `src/app/graduate-analytics/results/bsc-physics/page.tsx` - **CHECK:** May be actual page, not redirect

### 2. **BPharm Generic Page (USED - Shows Y4)**
- ✅ `src/app/graduate-analytics/results/bpharm/page.tsx` - **KEEP:** This is a full page showing Y4 analytics
  - **Note:** This appears to be the default/fallback page for BPharm (shows Year 4)

### 3. **BSC Math Pages (MISSING - Remove Directories)**
- ❌ `src/app/graduate-analytics/results/bsc-math-y1/` - **DELETE:** Directory exists but page.tsx is missing
- ❌ `src/app/graduate-analytics/results/bsc-math-y2/` - **DELETE:** Directory exists but page.tsx is missing
- ❌ `src/app/graduate-analytics/results/bsc-math-y3/` - **DELETE:** Directory exists but page.tsx is missing
  - **Action:** Remove these empty directories (no page.tsx files found)

---

## 🟡 MEDIUM PRIORITY - Potentially Unused API Routes

### 1. **Duplicate/Similar API Routes**
- ⚠️ `src/app/api/analytics/bsc-bio/route.ts` vs `src/app/api/analytics/bsc-biology/route.ts`
  - **Note:** These are DIFFERENT (biotechnology vs biology) - both may be needed
  - **Action:** Verify both are used and not duplicates

### 2. **Unused Analytics Routes (Check Usage)**
- ❓ `src/app/api/analytics/academic/route.ts` - Check if used
- ❓ `src/app/api/analytics/suggestions/route.ts` - Check if used
- ❓ `src/app/api/analytics/enhanced-suggestions/route.ts` - Check if used
- ❓ `src/app/api/analytics/comparative/route.ts` - Check if used
- ❓ `src/app/api/analytics/graduate-descriptions/route.ts` - Check if used
- ❓ `src/app/api/analytics/jmc/route.ts` - Check if used (JMC = Journalism & Mass Communication?)

### 3. **BA Complete Routes (May be Redundant)**
- ❓ `src/app/api/analytics/ba-y1/complete/route.ts`
- ❓ `src/app/api/analytics/ba-y2/complete/route.ts`
- ❓ `src/app/api/analytics/ba-y3/complete/route.ts`
  - **Check:** Verify if these are used or if year-specific routes are preferred

---

## 🟢 LOW PRIORITY - Old/Deprecated Files

### 1. **Old Simulation Pages (Check if Replaced)**
These may be old versions replaced by newer simulation structure:

- ❓ `src/app/graduate-analytics/bba-y1/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bba-y2/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bba-y3/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bba-y1/path-selection/page.tsx`
- ❓ `src/app/graduate-analytics/bba-y2/path-selection/page.tsx`
- ❓ `src/app/graduate-analytics/bba-y3/path-selection/page.tsx`
- ❓ `src/app/graduate-analytics/commerce-y1/path-selection/page.tsx`
- ❓ `src/app/graduate-analytics/commerce-y2/path-selection/page.tsx`
- ❓ `src/app/graduate-analytics/commerce-y3/path-selection/page.tsx`
- ❓ `src/app/graduate-analytics/commerce-y1/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/commerce-y2/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/commerce-y3/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bpharm/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bpharm-y1/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bpharm-y2/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/bpharm-y3/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/engineering-y3/path-stimulation/page.tsx`
- ❓ `src/app/graduate-analytics/engineering-y3/path-selection/page.tsx`
  - **Check:** Verify if these are replaced by `/graduate-analytics/simulation/select` and `/graduate-analytics/simulation/path`

### 2. **BA Simulation Pages (Check if Used)**
- ❓ `src/app/graduate-analytics/ba-sociology-y1/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-sociology-y2/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-sociology-y3/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-psychology-y1/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-psychology-y2/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-psychology-y3/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-political-science-y1/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-political-science-y2/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-political-science-y3/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-general-y1/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-general-y2/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/ba-general-y3/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/jmc-y1/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/jmc-y2/simulation/page.tsx`
- ❓ `src/app/graduate-analytics/jmc-y3/simulation/page.tsx`

### 3. **Old Career Simulation Pages**
- ❓ `src/app/career-simulation/tree/page.tsx`
- ❓ `src/app/career-simulation/select/page.tsx`
  - **Check:** May be replaced by `/graduate-analytics/simulation/*` pages

---

## 📋 UNUSED IMPORTS TO CHECK

### Files with Potentially Unused Imports
These files may have unused imports that need cleanup:

1. **All Result Pages** - Check for:
   - Unused icon imports from `lucide-react`
   - Unused component imports
   - Unused utility imports

2. **API Route Files** - Check for:
   - Unused middleware imports
   - Unused utility function imports
   - Duplicate imports

3. **AI Language Layer Files** - Check for:
   - Unused AI model imports
   - Unused helper function imports

---

## 🔍 VERIFICATION NEEDED

### Files That Need Manual Verification:

1. **Generic vs Year-Specific Pages:**
   - Check routing logic to see if generic pages are fallbacks
   - Check if they redirect to year-specific pages
   - Verify if they're linked in navigation

2. **Simulation Pages:**
   - Check if old path-stimulation/path-selection pages are still used
   - Verify if they're replaced by unified simulation pages
   - Check navigation/routing to these pages

3. **API Routes:**
   - Check frontend code for API calls to these routes
   - Verify if routes are documented/used
   - Check for deprecated routes

---

## 📊 SUMMARY BY DEGREE

### BBA
- ✅ Results pages: Clean (1 page for all years)
- ❓ Old simulation pages: Need verification

### BCOM
- ✅ Results pages: Clean (1 page for all years)
- ❓ Old simulation pages: Need verification

### BSC
- ⚠️ **Generic pages:** `bsc-chemistry`, `bsc-physics`, `bsc-biology` (check usage)
- ⚠️ **Math pages:** Directories exist but pages may be missing
- ✅ Year-specific pages: All present

### BPharm
- ✅ Generic page: `bpharm/page.tsx` (USED - shows Y4 analytics)
- ✅ Year-specific pages: All present (y1, y2, y3, y4)

### Engineering
- ✅ Results pages: Clean (all branches and years)
- ❓ Old simulation pages: Need verification

---

## 🎯 RECOMMENDED ACTIONS

1. **Immediate:**
   - ✅ Generic BSC pages (`bsc-chemistry`, `bsc-biology`) are redirects - KEEP
   - ⚠️ Check `bsc-physics/page.tsx` - may be actual page, not redirect
   - ✅ BPharm generic page is used (shows Y4) - KEEP
   - ❌ **DELETE:** Empty BSC Math directories (`bsc-math-y1`, `bsc-math-y2`, `bsc-math-y3`)

2. **Short-term:**
   - Audit old simulation pages vs new unified simulation structure
   - Check unused API routes
   - Remove confirmed unused files

3. **Long-term:**
   - Set up automated unused import detection
   - Add linting rules for unused files
   - Document page routing structure

---

## ⚠️ IMPORTANT NOTES

- **DO NOT DELETE** without verification:
  - Generic pages may be fallbacks/redirects
  - Old simulation pages may still be linked
  - API routes may be used by external systems

- **BEFORE DELETING:**
  1. Search codebase for references
  2. Check routing configuration
  3. Verify in production
  4. Check git history for context
