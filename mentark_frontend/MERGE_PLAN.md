# Detailed Merge Plan: formpdf ← firebase-setup

## Analysis Summary

### Current Branch (formpdf) - KEEP THESE:
✅ **Better Dependencies**:
- Next.js 16.1.3 (vs 16.0.10)
- jsPDF 4.0.0 (security fix, vs 3.0.4)
- React 18.2.0 (stable, vs 19.2.1 which may have issues)
- Additional packages: @sparticuz/chromium, puppeteer-core, posthog-js, redis, razorpay

✅ **Better Configuration**:
- Enhanced next.config.ts with Docker support, standalone output
- Better vercel.json with function configs, rewrites
- Node engines specification
- More complete build configuration

✅ **Recent Work**:
- B.Sc implementations
- User profile system
- Share functionality
- Recent bug fixes

### firebase-setup Branch - KEEP THESE:
✅ **Directory Structure**: Root-level (better for deployment)
✅ **Firebase Authentication**: Complete implementation
✅ **New Features**: PostHog, Redis integration
✅ **Code Quality**: Logger refactoring, better error handling

## Merge Strategy

### Phase 1: Pre-Merge Preparation
1. Create backup branch
2. Stash any uncommitted changes
3. Ensure clean working directory

### Phase 2: Execute Merge
1. Merge firebase-setup into formpdf
2. Git will handle directory moves automatically
3. Expect conflicts in config files only

### Phase 3: Resolve Conflicts (Priority Order)

#### 1. package.json (HIGH PRIORITY)
**Keep from formpdf**:
- All existing dependencies
- Node engines specification
- All scripts
- dev:webpack script

**Add from firebase-setup**:
- `firebase: "^12.8.0"` (add to dependencies)

**Result**: Merge both, add Firebase package

#### 2. vercel.json (HIGH PRIORITY)
**Keep from formpdf**:
- All build.env settings
- Functions configuration
- Rewrites configuration

**Update from firebase-setup**:
- Remove `cd mentark-analytics-app` from build/install commands
- Update outputDirectory to `.next` (not `mentark-analytics-app/.next`)

**Result**: Keep formpdf config, update paths for root structure

#### 3. next.config.ts (HIGH PRIORITY)
**Keep from formpdf** (it's more complete):
- Docker/standalone output
- All experimental settings
- Webpack configuration
- TypeScript ignore for Docker builds
- All Sentry configuration

**Result**: Keep formpdf version entirely (it's better)

#### 4. tsconfig.json (MEDIUM PRIORITY)
**Keep from formpdf** if paths are configured
**Update**: Verify paths work with root structure

#### 5. .gitignore (LOW PRIORITY)
**Merge**: Combine ignore patterns from both

### Phase 4: Post-Merge Fixes

#### 1. Update Import Paths
- Search for: `from "mentark-analytics-app/`
- Replace with: `from "@/` or relative paths
- Use find/replace across codebase

#### 2. Verify Directory Structure
- Ensure all files are at root level
- Remove any remaining `mentark-analytics-app/` directories
- Verify src/ structure is correct

#### 3. Environment Variables
- Add Firebase env vars to .env.example
- Document required variables

#### 4. Test Build
- Run `npm install` to sync dependencies
- Run `npm run build` to test
- Fix any TypeScript errors
- Fix any import path errors

## Execution Steps

### Step 1: Backup
```bash
git checkout formpdf
git branch formpdf-backup-$(Get-Date -Format "yyyyMMdd-HHmmss")
```

### Step 2: Clean Working Directory
```bash
git status  # Check for uncommitted changes
git stash  # If needed
```

### Step 3: Merge
```bash
git merge origin/firebase-setup --no-commit --no-ff
```

### Step 4: Resolve Conflicts
- package.json: Manual merge (keep formpdf, add firebase)
- vercel.json: Manual merge (keep formpdf config, update paths)
- next.config.ts: Keep formpdf version
- tsconfig.json: Keep formpdf, verify paths
- .gitignore: Merge both

### Step 5: Complete Merge
```bash
git add .
git commit -m "Merge firebase-setup: Add Firebase auth, restructure to root, keep formpdf improvements"
```

### Step 6: Post-Merge Cleanup
```bash
npm install  # Sync dependencies
# Fix import paths (automated script)
npm run build  # Test build
```

## Risk Assessment

**Low Risk**:
- Directory moves (Git handles automatically)
- Most config files (clear which to keep)

**Medium Risk**:
- Import path updates (can be automated)
- Build script paths (vercel.json handles)

**High Risk**:
- None identified - merge is straightforward

## Success Criteria

✅ Merge completes without errors
✅ package.json has Firebase + all formpdf dependencies
✅ vercel.json configured for root structure
✅ next.config.ts keeps formpdf enhancements
✅ Build succeeds
✅ No broken imports
✅ Firebase auth files present

## Rollback Plan

If merge fails:
```bash
git merge --abort
git checkout formpdf-backup-*
```
