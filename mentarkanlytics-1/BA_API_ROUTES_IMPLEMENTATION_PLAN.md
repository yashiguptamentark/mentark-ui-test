# BA API Routes Implementation Plan

## 📋 Overview

Update all 12 BA API routes (General, Psychology, Sociology, Political Science × Y1, Y2, Y3) to integrate:
1. **FallbackManager** - Graceful AI failure handling
2. **AIHealthMonitor** - Track AI success/failure rates
3. **AIBlock Structure** - Consistent AI response format
4. **Profile Data** - Optional (not currently used by BA AI layer, can add later)

## 🎯 Reference Implementation

**Commerce Route** (`src/app/api/analytics/commerce/route.ts`) is the reference:
- ✅ Uses `FallbackManager.handleAIFailure`
- ✅ Uses `AIHealthMonitor.recordSuccess`
- ✅ Uses `createAISuccessBlock` to create `AIBlock`
- ✅ Returns `ai: ai` in response (AIBlock structure)
- ✅ Removes old `aiEnabled` and `aiError` fields

## 📝 Changes Required

### 1. **Add Imports**
```typescript
import { FallbackManager } from "@/lib/ai/fallbackManager";
import { AIBlock, createAISuccessBlock } from "@/lib/ai/contracts/AIBlock";
import { AIHealthMonitor } from "@/lib/monitoring/aiHealth";
```

### 2. **Update AI Generation Pattern**

**Before:**
```typescript
let aiDescriptions = null;
let aiErrorMsg: string | undefined = undefined;
try {
  aiDescriptions = await generateBAY1AIDescriptions(analytics, signals, 'GENERAL');
  logger.info("[analytics/ba-general-y1] Year 1 AI descriptions generated successfully", {...});
} catch (aiError) {
  aiErrorMsg = aiError instanceof Error ? aiError.message : String(aiError);
  logger.error("[analytics/ba-general-y1] Year 1 AI description generation failed", aiError);
  aiDescriptions = null;
}
```

**After:**
```typescript
let ai: AIBlock<any>;
try {
  const aiData = await generateBAY1AIDescriptions(analytics, signals, 'GENERAL');
  ai = createAISuccessBlock(aiData, 'openai+gemini');
  AIHealthMonitor.recordSuccess('/api/analytics/ba-general-y1');
} catch (aiError) {
  const signalsRecord: Record<string, number> = Object.fromEntries(
    Object.entries(signals).filter(([, v]) => typeof v === 'number').map(([k, v]) => [k, v as number])
  );
  ai = await FallbackManager.handleAIFailure(aiError, {
    route: '/api/analytics/ba-general-y1',
    degree: 'BA General',
    branch: 'BA General',
    year: 1,
    userId,
    analytics,
    signals: signalsRecord,
  });
}
```

### 3. **Update Response Structure**

**Before:**
```typescript
return {
  success: true,
  data: {
    ...analytics,
    aiDescriptions: aiDescriptions,
    metadata: {
      generatedAt: new Date().toISOString(),
      userId,
      dataVersion: '1.0.0',
      aiEnabled: aiDescriptions !== null,
      aiError: aiDescriptions === null ? (aiErrorMsg || 'AI generation failed') : undefined,
    },
  },
  performance: {
    totalTimeMs: Date.now() - startTime,
  },
};
```

**After:**
```typescript
return {
  success: true,
  data: {
    ...analytics,
    ai: ai, // AIBlock - never null, always has status
    metadata: {
      generatedAt: new Date().toISOString(),
      userId,
      dataVersion: '1.0.0',
      // Legacy field for backward compatibility (deprecated - use ai.status)
      aiEnabled: ai.status === 'success',
    },
  },
  performance: {
    totalTimeMs: Date.now() - startTime,
  },
};
```

## 📂 Files to Update

### **BA General** (3 routes)
1. `src/app/api/analytics/ba-general-y1/route.ts`
2. `src/app/api/analytics/ba-general-y2/route.ts`
3. `src/app/api/analytics/ba-general-y3/route.ts`

### **BA Psychology** (3 routes)
4. `src/app/api/analytics/ba-psychology-y1/route.ts`
5. `src/app/api/analytics/ba-psychology-y2/route.ts`
6. `src/app/api/analytics/ba-psychology-y3/route.ts`

### **BA Sociology** (3 routes)
7. `src/app/api/analytics/ba-sociology-y1/route.ts`
8. `src/app/api/analytics/ba-sociology-y2/route.ts`
9. `src/app/api/analytics/ba-sociology-y3/route.ts`

### **BA Political Science** (3 routes)
10. `src/app/api/analytics/ba-political-science-y1/route.ts`
11. `src/app/api/analytics/ba-political-science-y2/route.ts`
12. `src/app/api/analytics/ba-political-science-y3/route.ts`

## ✅ Implementation Checklist

- [ ] Update all 12 routes with imports
- [ ] Replace try-catch pattern with FallbackManager
- [ ] Replace aiDescriptions with ai (AIBlock)
- [ ] Update response structure
- [ ] Test each route
- [ ] Verify AIBlock structure in responses
- [ ] Check error handling

## 🎯 Expected Outcome

All 12 BA routes will:
- ✅ Return consistent `AIBlock` structure
- ✅ Handle AI failures gracefully with FallbackManager
- ✅ Track AI health with AIHealthMonitor
- ✅ Maintain backward compatibility with `aiEnabled` field
- ✅ Provide better error messages and fallback data
