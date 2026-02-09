# Final Unused Files Analysis - Verified
**Date:** 2026-01-27  
**Status:** Complete verification with codebase search

---

## 🔴 CRITICAL - Missing Files (NOT Unused - Need to Create!)

### BSC Math Result Pages - MISSING (Bug, Not Unused)
**Status:** ❌ **MISSING FILES - NEED TO CREATE**

These pages are **REFERENCED** but **DO NOT EXIST**:

- ❌ `src/app/graduate-analytics/results/bsc-math-y1/page.tsx` - **MISSING**
- ❌ `src/app/graduate-analytics/results/bsc-math-y2/page.tsx` - **MISSING**
- ❌ `src/app/graduate-analytics/results/bsc-math-y3/page.tsx` - **MISSING**

**Evidence they're needed:**
1. ✅ Referenced in `src/app/graduate-analytics/results/page.tsx` (lines 231-241)
2. ✅ Referenced in `src/app/graduate-analytics/questions/page.tsx` (lines 293-297)
3. ✅ API route exists: `src/app/api/analytics/bsc-math/route.ts` (fully functional)
4. ✅ Career stimulation routes exist for all years
5. ✅ All backend modules exist and work

**Action Required:** 
- **CREATE** these pages (similar to `bsc-physics-y1/page.tsx` or `bsc-chemistry-y1/page.tsx`)
- **DO NOT DELETE** the directories - they're needed
- This is a **BUG** that needs fixing, not cleanup

---

## ✅ VERIFIED AS USED - Keep These

### 1. Old Simulation Pages - STILL ACTIVE
**Status:** ✅ **IN USE - DO NOT DELETE**

These old `path-selection` and `path-stimulation` pages are **STILL ACTIVELY USED**:

#### BBA Pages (Used):
- ✅ `src/app/graduate-analytics/bba-y1/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/bba-y1/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/bba-y2/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/bba-y2/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/bba-y3/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/bba-y3/path-stimulation/page.tsx`

**Evidence:**
- Referenced in routing logic
- Used for BBA career stimulation flow
- Linked from BBA results pages

#### Commerce Pages (Used):
- ✅ `src/app/graduate-analytics/commerce-y1/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/commerce-y1/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/commerce-y2/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/commerce-y2/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/commerce-y3/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/commerce-y3/path-stimulation/page.tsx`

#### BPharm Pages (Used):
- ✅ `src/app/graduate-analytics/bpharm/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/bpharm-y1/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/bpharm-y2/path-stimulation/page.tsx`
- ✅ `src/app/graduate-analytics/bpharm-y3/path-stimulation/page.tsx`

#### Engineering Pages (Used):
- ✅ `src/app/graduate-analytics/engineering-y3/path-selection/page.tsx`
- ✅ `src/app/graduate-analytics/engineering-y3/path-stimulation/page.tsx`

**Note:** The unified `/graduate-analytics/simulation/select` page is used for **BSC streams only**. The old pages are still the primary system for BBA, Commerce, BPharm, and Engineering.

### 2. API Routes - VERIFIED AS USED

#### ✅ Used API Routes:
- ✅ `src/app/api/analytics/academic/route.ts` - **USED**
  - Called from: `src/app/graduate-analytics/results/page.tsx` (lines 84, 570)
  - Called from: `src/app/api/career-paths/generate-personalized/route.ts` (line 197)

- ✅ `src/app/api/analytics/suggestions/route.ts` - **USED**
  - Called from: `src/app/graduate-analytics/results/page.tsx` (line 421)

- ✅ `src/app/api/analytics/enhanced-suggestions/route.ts` - **USED**
  - Called from: `src/app/graduate-analytics/results/page.tsx` (line 405)

- ✅ `src/app/api/analytics/graduate-descriptions/route.ts` - **USED**
  - Called from: `src/app/graduate-analytics/results/page.tsx` (line 471)

#### ❓ Need Verification:
- ❓ `src/app/api/analytics/jmc/route.ts` - **CHECK**
  - JMC = Journalism & Mass Communication
  - Has results page: `src/app/graduate-analytics/results/jmc/page.tsx`
  - May be used but need to verify frontend calls

- ❓ `src/app/api/analytics/comparative/route.ts` - **CHECK**
  - No direct references found in frontend
  - May be used by external systems or future features

- ❓ `src/app/api/analytics/ba-y1/complete/route.ts` - **CHECK**
- ❓ `src/app/api/analytics/ba-y2/complete/route.ts` - **CHECK**
- ❓ `src/app/api/analytics/ba-y3/complete/route.ts` - **CHECK**
  - BA General has separate result pages in `ba-general-y1/results/page.tsx`
  - These "complete" routes may be alternative endpoints
  - Need to verify if they're used

### 3. Generic Result Pages - VERIFIED AS USED

- ✅ `src/app/graduate-analytics/results/bsc-chemistry/page.tsx` - **USED** (redirect page)
- ✅ `src/app/graduate-analytics/results/bsc-biology/page.tsx` - **USED** (redirect page)
- ✅ `src/app/graduate-analytics/results/bsc-physics/page.tsx` - **USED** (actual page, not redirect)
- ✅ `src/app/graduate-analytics/results/bpharm/page.tsx` - **USED** (shows Y4 analytics)

---

## 🟡 POTENTIALLY UNUSED - Need Manual Verification

### 1. BA Simulation Pages
These may be unused if BA streams use a different flow:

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

**Action:** Search for navigation/routing to these pages

### 2. Old Career Simulation Pages
- ❓ `src/app/career-simulation/tree/page.tsx`
- ❓ `src/app/career-simulation/select/page.tsx`

**Note:** There's a reference to `/career-simulation/select` in `results/page.tsx` (line 836), so `select/page.tsx` may be used as fallback.

---

## 📊 SUMMARY

### ✅ Keep (Verified as Used):
1. **All old simulation pages** for BBA, Commerce, BPharm, Engineering
2. **API routes:** `academic`, `suggestions`, `enhanced-suggestions`, `graduate-descriptions`
3. **Generic redirect pages** for BSC streams
4. **BPharm generic page**

### ❌ Create (Missing Files - Bug):
1. **BSC Math result pages** (3 files) - **CRITICAL BUG**

### ❓ Verify Manually:
1. **BA simulation pages** (15 files)
2. **API routes:** `jmc`, `comparative`, `ba-y*/complete` (5 routes)
3. **Old career-simulation pages** (2 files)

### 🗑️ Safe to Delete:
**NONE** - All directories/files checked are either:
- Used and needed
- Missing (need to be created)
- Need manual verification before deletion

---

## 🎯 ACTION ITEMS

### Priority 1 (Critical Bug):
1. **CREATE** BSC Math result pages:
   - Copy structure from `bsc-physics-y1/page.tsx` or `bsc-chemistry-y1/page.tsx`
   - Update imports to use BSC Math analytics types
   - Test routing from questions page

### Priority 2 (Verification):
1. **Verify** BA simulation pages are linked/referenced
2. **Verify** JMC API route is called from frontend
3. **Verify** comparative API route usage
4. **Verify** BA complete routes vs regular routes

### Priority 3 (Cleanup):
1. After verification, remove any confirmed unused files
2. Document which simulation system is used for which degree

---

## ⚠️ IMPORTANT NOTES

1. **DO NOT DELETE** empty BSC Math directories - they need page.tsx files created
2. **DO NOT DELETE** old simulation pages - they're actively used for most degrees
3. **BOTH** simulation systems coexist:
   - Old: `path-selection` + `path-stimulation` (BBA, Commerce, BPharm, Engineering)
   - New: `/graduate-analytics/simulation/select` (BSC streams)
4. This is **NOT** a cleanup task - it's a **bug fix** for missing Math pages
