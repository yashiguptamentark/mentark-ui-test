# UI-Only Merge Plan: mentark-frontend-by-abhay → master

## Objective
Merge ONLY UI/frontend visual code from `mentark-frontend-by-abhay` into `master`. No business logic, API, Redis, or profile-manager changes.

---

## File Categories

### Tier 1: PURE UI (take entirely from frontend)
| File | Action |
|------|--------|
| `src/app/globals.css` | Replace with frontend |
| `src/components/layout/Backgrounds.tsx` | Add (new) |
| `src/components/layout/ClientHeaderWrapper.tsx` | Add (new) |
| `src/components/layout/DegreeBackground.tsx` | Add (new) |
| `src/components/layout/Footer.tsx` | Add (new) |
| `src/components/layout/Header.tsx` | Add (new) |
| `src/components/layout/ResultsLayout.tsx` | Add (new) |
| `src/components/layout/TransitionPreloader.tsx` | Add (new) |
| `src/store/modalStore.ts` | Add (new) |
| `src/components/legal/PolicyLayout.tsx` | Replace |
| `src/components/legal/PolicySection.tsx` | Replace |

### Tier 2: UI + Minimal Logic (merge carefully)
| File | Strategy |
|------|----------|
| `src/app/page.tsx` | Take frontend UI; keep master's auth/routing if any |
| `src/app/layout.tsx` | Take frontend structure; preserve PostHogProvider, AuthProvider |
| `src/components/auth/AuthModal.tsx` | Take frontend UI/styling; preserve auth flow |
| `src/hooks/useAuthModal.ts` | Take frontend; ensure modalStore integration |

### Tier 3: Page UI (replace JSX/styling, preserve data logic)
| File | Strategy |
|------|----------|
| `src/app/blog/page.tsx` | Take frontend theme/styling |
| `src/app/blog/[slug]/page.tsx` | Take frontend theme/styling |
| `src/app/legal/*.tsx` | Take frontend styling |
| `src/app/jee/page.tsx` | Take frontend UI |
| `src/app/neet/page.tsx` | Take frontend UI |
| `src/app/exam-selection/page.tsx` | Take frontend UI |
| `src/app/diagnostic/jee-11th/page.tsx` | Take frontend UI |
| `src/app/diagnostic/jee-11th/results/page.tsx` | Take frontend UI |
| `src/app/diagnostic/jee-12th/page.tsx` | Take frontend UI |
| `src/app/diagnostic/jee-12th/results/page.tsx` | Take frontend UI |
| `src/app/diagnostic/jee-repeater/page.tsx` | Take frontend UI |
| `src/app/diagnostic/neet-11th/page.tsx` | Take frontend UI |
| `src/app/diagnostic/neet-12th/page.tsx` | Take frontend UI |
| `src/app/possibility/neet-12th/client.tsx` | Take frontend UI |

### Tier 4: Graduate Analytics (UI structure only)
| File | Strategy |
|------|----------|
| Graduate components (BAGeneralYearScreen, etc.) | Take frontend styling |
| Results pages (bba, commerce, bpharm, etc.) | Take frontend layout/styling; preserve analytics fetch & display logic |

### SKIP (do not touch)
- `src/lib/profile/profile-manager.ts`
- `src/lib/firebase/*`
- `src/lib/redis/*`
- `src/app/api/*`
- `package.json` (deps same)

---

## Dependencies
No new npm packages needed. Frontend uses: framer-motion, lucide-react, zustand (already in master).

---

## Execution Order
1. Create branch `merge-ui-frontend-only`
2. Tier 1: Copy pure UI files
3. Tier 2: Merge layout, page, AuthModal
4. Tier 3: Merge diagnostic/blog/legal pages
5. Tier 4: Merge graduate UI
6. npm install (verify)
7. npm run build
