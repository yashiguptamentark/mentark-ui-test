# OpenAI Models Audit

## 📋 Current OpenAI Models in Use

### ✅ Active Models (Currently Available)

1. **gpt-4o** ✅
   - **Status:** Active
   - **Usage:** Career path explanations, complex tasks
   - **Cost:** $2.50/$10 per 1M tokens (input/output)
   - **Locations:**
     - `aiGateway.ts` - Model mapping
     - `modelStrategy.ts` - Complex tasks
     - Multiple AI language layers

2. **gpt-4o-mini** ✅
   - **Status:** Active
   - **Usage:** Dashboard explanations, simple tasks, fallback
   - **Cost:** $0.075/$0.30 per 1M tokens (input/output)
   - **Locations:**
     - `aiGateway.ts` - Default model
     - `aiModelRouter.ts` - Dashboard explanations
     - Multiple routes and language layers

3. **gpt-4-turbo** ⚠️
   - **Status:** Check if still available
   - **Usage:** Fallback in some routes
   - **Cost:** $10.00/$30.00 per 1M tokens (input/output)
   - **Locations:**
     - Model fallback lists
     - Cost calculators

4. **gpt-4** ⚠️
   - **Status:** Legacy model - may be deprecated
   - **Usage:** Default in config, fallback
   - **Cost:** $30.00/$60.00 per 1M tokens (input/output)
   - **Locations:**
     - `constants/config.ts` - Default
     - Model fallback lists

### 🔄 Mapped Models (User Plan → Actual)

These are "planned" models that map to currently available models:

1. **gpt-5-nano** → Maps to `gpt-4o-mini`
   - **Status:** Not available yet, mapped to gpt-4o-mini
   - **Usage:** Simple tasks, UI micro explanations

2. **gpt-5-mini** → Maps to `gpt-4o-mini`
   - **Status:** Not available yet, mapped to gpt-4o-mini
   - **Usage:** Structured insights

3. **gpt-5.2** → Maps to `gpt-4o`
   - **Status:** Not available yet, mapped to gpt-4o
   - **Usage:** Complex explanations, career paths

4. **gpt-5** → Maps to `gpt-4o`
   - **Status:** Not available yet, mapped to gpt-4o

---

## 📊 Model Usage Summary

### Direct Usage (Actual API Calls)
- `gpt-4o` - Most common for complex tasks
- `gpt-4o-mini` - Most common for simple tasks
- `gpt-4-turbo` - Fallback in some routes
- `gpt-4` - Legacy, used as default/fallback

### Mapped Usage (Future Models)
- `gpt-5-nano` → `gpt-4o-mini`
- `gpt-5-mini` → `gpt-4o-mini`
- `gpt-5.2` → `gpt-4o`
- `gpt-5` → `gpt-4o`

---

## ⚠️ Potential Issues

### 1. gpt-4-turbo
- **Status:** Need to verify if still available
- **Action:** Check OpenAI API documentation
- **Recommendation:** May need to replace with `gpt-4o` or `gpt-4o-mini`

### 2. gpt-4 (Legacy)
- **Status:** Very old model, likely deprecated
- **Action:** Replace with `gpt-4o` or `gpt-4o-mini`
- **Recommendation:** Update default in `constants/config.ts`

### 3. GPT-5 Models
- **Status:** Not available yet (future models)
- **Action:** Already mapped correctly to available models
- **Recommendation:** Keep mappings, update when GPT-5 becomes available

---

## 🔍 Files to Review

1. **src/lib/constants/config.ts**
   - Default: `gpt-4` (should be `gpt-4o-mini` or `gpt-4o`)

2. **Model Fallback Lists:**
   - `src/lib/utils/aiLanguageLayer.ts` - Uses `gpt-4-turbo`, `gpt-4`
   - `src/lib/utils/neet12thAILanguageLayer.ts` - Uses `gpt-4-turbo`
   - `src/lib/utils/neet11thAILanguageLayer.ts` - Uses `gpt-4-turbo`
   - `src/lib/utils/jee11thAILanguageLayer.ts` - Uses `gpt-4-turbo`
   - `src/app/api/ai/discover-category/route.ts` - Uses `gpt-4-turbo`
   - `src/app/api/ai/ba-y3/discover-category/route.ts` - Uses `gpt-4-turbo`
   - `src/app/api/ai/bba-y1/discover-path/route.ts` - Uses `gpt-4-turbo`
   - `src/app/api/ai/bba-y2/discover-intention/route.ts` - Uses `gpt-4-turbo`
   - `src/app/api/ai/bba-y3/discover-cluster/route.ts` - Uses `gpt-4-turbo`

---

## ✅ Recommendations

1. **Replace `gpt-4` default** with `gpt-4o-mini` or `gpt-4o`
2. **Replace `gpt-4-turbo`** with `gpt-4o` in fallback lists
3. **Keep GPT-5 mappings** (they're correctly mapped to available models)
4. **Verify model availability** with OpenAI API documentation

---

## 📝 Next Steps

1. Check OpenAI API documentation for deprecated models
2. Update default model in `constants/config.ts`
3. Replace `gpt-4-turbo` with `gpt-4o` in fallback lists
4. Replace `gpt-4` with `gpt-4o` or `gpt-4o-mini` in fallback lists
