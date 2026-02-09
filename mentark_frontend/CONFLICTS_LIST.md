# Merge Conflicts List: formpdf → firebase-setup

## ✅ GOOD NEWS: No Traditional Merge Conflicts

Git analysis shows **ZERO files modified in both branches**, meaning no traditional merge conflicts are expected.

## ⚠️ Directory Restructure Conflicts (411 files)

### Summary
- **411 files** exist in both old location (`mentark-analytics-app/`) and new location (root)
- Git should handle these as moves, but manual verification needed

### Critical Configuration Files (Require Manual Review)

#### 1. **package.json**
- **formpdf**: `mentark-analytics-app/package.json`
- **firebase-setup**: `package.json` (root)
- **Action**: Merge dependencies, especially Firebase packages

#### 2. **package-lock.json**
- **formpdf**: `mentark-analytics-app/package-lock.json`
- **firebase-setup**: `package-lock.json` (root)
- **Action**: Regenerate after merging package.json

#### 3. **next.config.ts**
- **formpdf**: `mentark-analytics-app/next.config.ts`
- **firebase-setup**: `next.config.ts` (root)
- **Action**: Verify Next.js configuration compatibility

#### 4. **tsconfig.json**
- **formpdf**: `mentark-analytics-app/tsconfig.json`
- **firebase-setup**: `tsconfig.json` (root)
- **Action**: Check TypeScript path mappings

#### 5. **vercel.json**
- **formpdf**: `mentark-analytics-app/vercel.json` AND `vercel.json` (root)
- **firebase-setup**: `vercel.json` (root) - **MODIFIED**
- **Action**: ⚠️ **HIGH PRIORITY** - This file was modified, needs careful merge

#### 6. **.gitignore**
- **formpdf**: Multiple locations (root, `mentark-analytics-app/`, `database/`)
- **firebase-setup**: Root location
- **Action**: Merge ignore patterns

### Other Files with Path Conflicts (270+ source files)

All files in `mentark-analytics-app/src/*` moved to `src/*`:

#### API Routes (Examples)
- `mentark-analytics-app/src/app/api/*` → `src/app/api/*`
- All API route files (100+ files)

#### Components
- `mentark-analytics-app/src/components/*` → `src/components/*`
- All component files

#### Library Files
- `mentark-analytics-app/src/lib/*` → `src/lib/*`
- All library/utility files

#### Database Migrations
- `mentark-analytics-app/database/migrations/*` → `database/migrations/*`
- All migration files (100+ files)

### Files Deleted in formpdf (Check if needed)

These files were deleted in formpdf but may exist in firebase-setup:
- `mentark-analytics-app/src/app/possibility/neet/client.tsx`
- `mentark-analytics-app/src/app/possibility/neet/page.tsx`
- `mentark-analytics-app/src/app/possibility/neet/results/client.tsx`
- `mentark-analytics-app/src/app/possibility/neet/results/loading.tsx`
- `mentark-analytics-app/src/app/possibility/neet/results/page.tsx`

**Action**: Verify if these exist in firebase-setup at new location or were intentionally removed.

## Post-Merge Issues to Fix

### 1. Import Path Updates (HIGH PRIORITY)
**Problem**: Files importing from `mentark-analytics-app/` will break

**Search for**:
- `from "mentark-analytics-app/`
- `import "../mentark-analytics-app/`
- `require("mentark-analytics-app/`

**Action**: Update all imports to use root-relative paths

### 2. Build Script Paths (HIGH PRIORITY)
**Problem**: Build scripts may reference old paths

**Files to check**:
- `package.json` scripts section
- `vercel.json` build commands
- Any deployment scripts

### 3. Environment Variables (MEDIUM PRIORITY)
**New variables needed** (from firebase-setup):
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` (optional)
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` (optional)
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` (optional)

**Action**: Add to `.env.local` and Vercel environment variables

### 4. TypeScript Path Mappings (MEDIUM PRIORITY)
**Problem**: `tsconfig.json` paths may need updating

**Action**: Verify path aliases work with new directory structure

## Conflict Resolution Priority

### 🔴 CRITICAL (Must resolve before merge works)
1. `vercel.json` - Modified in both branches
2. `package.json` - Dependency conflicts
3. Import path updates - Code won't compile

### 🟡 HIGH (Resolve before deployment)
4. `next.config.ts` - Build configuration
5. `package-lock.json` - Dependency lock
6. Build script paths - Deployment will fail

### 🟢 MEDIUM (Can fix after merge)
7. `.gitignore` - Won't break functionality
8. `tsconfig.json` - TypeScript paths
9. Environment variables - App will work but auth won't

### ⚪ LOW (Nice to have)
10. Documentation files
11. Migration file organization

## Quick Reference: File Counts

- **Total files with path conflicts**: 411
- **Source files moved**: 270
- **Config files needing merge**: 6
- **Files deleted in formpdf**: 5 (NEET possibility files)
- **Traditional merge conflicts**: 0 ✅

## Recommended Action Plan

1. **Before Merge**: Backup current branch
2. **Merge**: Use standard merge (Git handles moves automatically)
3. **After Merge**: 
   - Fix `vercel.json` manually
   - Merge `package.json` dependencies
   - Update all import paths
   - Test build
   - Add Firebase env vars
   - Test authentication

## Estimated Resolution Time

- **Merge**: 5-10 minutes (should be automatic)
- **Config file fixes**: 30-60 minutes
- **Import path updates**: 1-2 hours (can use find/replace)
- **Testing**: 30-60 minutes
- **Total**: 2-4 hours
