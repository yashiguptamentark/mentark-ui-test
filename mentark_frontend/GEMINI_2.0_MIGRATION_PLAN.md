# Gemini 2.0 Model Migration Plan

## 🚨 Discontinuation Notice

**Google is discontinuing Gemini 2.0 models on March 31, 2026:**
- `gemini-2.0-flash` / `gemini-2.0-flash-001`
- `gemini-2.0-flash-lite` / `gemini-2.0-flash-lite-001`

**Migration Target:** Use Gemini 2.5 models instead:
- `gemini-2.0-flash` → `gemini-2.5-flash`
- `gemini-2.0-flash-lite` → `gemini-2.5-flash-lite`
- `gemini-2.0-flash-exp` → `gemini-2.5-flash`

---

## 📋 Files Requiring Updates

### 1. Model Mapping (aiGateway.ts)
- **Location:** `src/lib/orchestration/aiGateway.ts`
- **Issue:** Maps `gemini-2.0-flash` and `gemini-2.0-flash-lite` directly
- **Fix:** Map to 2.5 equivalents

### 2. Model Strategy (modelStrategy.ts)
- **Location:** `src/lib/ai/modelStrategy.ts`
- **Issue:** Uses `gemini-2.0-flash-lite` in UI_MICRO task
- **Fix:** Replace with `gemini-2.5-flash-lite`

### 3. Discover Category Routes
- **Locations:**
  - `src/app/api/ai/ba-y3/discover-category/route.ts`
  - `src/app/api/ai/discover-category/route.ts`
- **Issue:** Uses `gemini-2.0-flash-exp` in model list
- **Fix:** Replace with `gemini-2.5-flash`

### 4. Cost Calculators
- **Locations:**
  - `src/lib/career-stimulation/engineering/cost-calculator.ts`
  - `src/lib/career-stimulation/bpharm/cost-calculator.ts`
  - `src/lib/utils/aiLanguageLayer.ts`
- **Issue:** Has pricing for `gemini-2.0-flash`
- **Fix:** Remove or keep for backward compatibility (will be mapped to 2.5)

### 5. Model Lists (aiLanguageLayer.ts)
- **Location:** `src/lib/utils/aiLanguageLayer.ts`
- **Issue:** Includes `gemini-2.0-flash` in model fallback list
- **Fix:** Replace with `gemini-2.5-flash`

---

## ✅ Migration Strategy

1. **Update model mappings** to redirect 2.0 → 2.5
2. **Update direct model references** to use 2.5
3. **Keep pricing entries** (for backward compatibility, but they'll map to 2.5)
4. **Test all AI endpoints** after migration

---

## 🎯 Priority

**HIGH** - Must complete before March 31, 2026

---

## 📝 Notes

- Gemini 2.5 models have the same pricing as 2.0
- No code logic changes needed, just model name updates
- All existing functionality will continue to work
