# 🎯 OpenAI + Gemini Model Optimization Plan
## Comprehensive Strategy for Mixed Provider Usage & Gemini 2.0 Migration

**Deadline:** March 31, 2026 (Gemini 2.0 deprecation)  
**Goal:** Optimize cost, performance, and reliability using best models from both providers

---

## 📊 Current State Analysis

### ✅ Already Migrated (Good!)
- `aiGateway.ts` has proper mappings for Gemini 2.0 → 2.5
- Most references use `gemini-2.5-flash-lite`, `gemini-2.5-flash`, `gemini-2.5-pro`
- Model strategy uses both OpenAI and Gemini with fallback chains

### ⚠️ Issues Found

1. **Direct API Calls Using `gemini-pro`** (needs update):
   - `src/app/api/ai/bba-y1/discover-path/route.ts` - Line 110
   - `src/app/api/ai/bba-y2/discover-intention/route.ts` - Line 98
   - `src/app/api/ai/bba-y3/discover-cluster/route.ts` - Line 98
   - `src/app/api/ai/ba-y1/discover-category/route.ts` - Line 93
   - `src/app/api/ai/ba-y2/discover-category/route.ts` - Line 93

2. **Legacy Model References in Fallback Lists**:
   - `src/lib/utils/neet12thAILanguageLayer.ts` - Uses `gemini-1.5-flash` in fallback
   - `src/lib/utils/neet11thAILanguageLayer.ts` - Uses `gemini-1.5-flash` in fallback
   - `src/lib/utils/jee11thAILanguageLayer.ts` - Uses `gemini-1.5-flash` in fallback
   - `src/lib/utils/jeeRepeaterAILanguageLayer.ts` - Uses `gemini-1.5-flash` in fallback
   - `src/app/api/ai/discover-category/route.ts` - Uses `gemini-1.5-flash` in fallback
   - `src/app/api/ai/ba-y3/discover-category/route.ts` - Uses `gemini-1.5-flash` in fallback

3. **Default Config**:
   - `src/lib/constants/config.ts` - Uses `gemini-pro` as default (should be `gemini-2.5-flash-lite`)

---

## 🎯 Optimal Model Mix Strategy

### **Strategy Principle: Cost-Performance Optimization**

Use **Gemini** for high-volume, cost-sensitive tasks  
Use **OpenAI** for quality-critical, complex reasoning tasks  
Use **Fallback Chains** for reliability and cost optimization

---

## 📋 Recommended Model Assignments

### **1. Ultra-Fast / High-Volume Tasks (60% of requests)**

**Primary:** `gemini-2.5-flash-lite`  
**Fallback 1:** `gpt-4o-mini`  
**Fallback 2:** `gemini-2.5-flash`

**Use Cases:**
- Dashboard explanations
- UI micro explanations
- Simple JSON generation
- High-throughput tasks

**Why:**
- Gemini 2.5 Flash-Lite: $0.075/$0.30 per 1M tokens (cheapest)
- Fastest response times
- Excellent structured output support
- Stable (not preview)

**Cost Impact:** ~$0.075 per 1M input tokens

---

### **2. Balanced Performance Tasks (25% of requests)**

**Primary:** `gemini-2.5-flash`  
**Fallback 1:** `gpt-4o-mini`  
**Fallback 2:** `gpt-4o`

**Use Cases:**
- Structured insights
- Category/path/intention discovery
- Large-scale processing
- Agentic use cases

**Why:**
- Gemini 2.5 Flash: Best price-performance ratio
- Supports thinking, code execution, file search
- 1M token context window
- Google Maps grounding

**Cost Impact:** ~$0.075 per 1M input tokens

---

### **3. Complex Reasoning Tasks (10% of requests)**

**Primary:** `gpt-4o` (or `gpt-5.2` when available)  
**Fallback 1:** `gemini-3-pro-preview`  
**Fallback 2:** `gemini-2.5-pro`

**Use Cases:**
- Complex career path explanations
- Multi-stage narratives
- Critical decision-making content
- High-stakes student interactions

**Why:**
- OpenAI GPT-4o: Superior reasoning for narratives
- Better guardrails for prescriptive language
- More nuanced understanding
- Higher quality for emotional/critical content

**Cost Impact:** ~$2.50 per 1M input tokens (higher, but worth it for quality)

---

### **4. Deep Research Tasks (5% of requests)**

**Primary:** `gemini-3-flash-preview`  
**Fallback 1:** `gemini-2.5-pro`  
**Fallback 2:** `gpt-4o`

**Use Cases:**
- Industry knowledge research
- Job market data
- Real-time information
- Search grounding

**Why:**
- Gemini 3 Flash: Superior search and grounding
- Frontier intelligence
- Better for research tasks
- Cost-effective for research

**Cost Impact:** ~$0.075 per 1M input tokens (preview pricing)

---

## 🔄 Fallback Chain Strategy

### **Smart Fallback Logic:**

1. **Try Primary Model** (optimized for task)
2. **If fails/timeout → Fallback 1** (alternative provider, similar capability)
3. **If fails/timeout → Fallback 2** (alternative provider, higher capability)
4. **If all fail → Emergency fallback** (most reliable, cost-effective)

### **Example Fallback Chain:**

```
Dashboard Explanation:
1. gemini-2.5-flash-lite (primary - cheapest, fastest)
2. gpt-4o-mini (fallback - OpenAI alternative)
3. gemini-2.5-flash (fallback - higher capability Gemini)
4. gpt-4o-mini (emergency - most reliable)
```

---

## 💰 Cost Optimization Strategy

### **Target Cost Distribution:**

| Task Type | % of Requests | Primary Model | Cost per 1M tokens | Monthly Est. Cost* |
|-----------|---------------|---------------|-------------------|-------------------|
| Ultra-fast | 60% | gemini-2.5-flash-lite | $0.075 | $45 |
| Balanced | 25% | gemini-2.5-flash | $0.075 | $19 |
| Complex | 10% | gpt-4o | $2.50 | $250 |
| Research | 5% | gemini-3-flash-preview | $0.075 | $4 |
| **Total** | **100%** | | | **~$318/month** |

*Assuming 1M input tokens per day average

### **Cost Savings Opportunities:**

1. **Use Gemini for 85% of requests** (ultra-fast + balanced + research)
2. **Use OpenAI only for 10%** (complex reasoning)
3. **Smart fallback** prevents expensive model usage unless necessary
4. **Cache frequently used responses** (Redis already implemented)

---

## 🎨 Prompt Strategy by Provider

### **Gemini Prompt Strategy:**

**Strengths:**
- Excellent structured outputs
- Good at JSON generation
- Fast response times
- Multimodal capabilities

**Best For:**
- Structured data extraction
- JSON generation
- Factual content
- High-volume tasks

**Prompt Template:**
```
You are an expert explainer. Provide only structured JSON responses.
Never use prescriptive language, recommendations, rankings, or predictions.
Explain patterns and observations only.

[Task-specific context]

[Structured output requirements]
```

---

### **OpenAI Prompt Strategy:**

**Strengths:**
- Superior reasoning
- Better narrative generation
- Strong guardrails
- Nuanced understanding

**Best For:**
- Complex narratives
- Emotional content
- Critical decision-making
- Multi-stage explanations

**Prompt Template:**
```
You are an expert career counselor. Provide nuanced, empathetic explanations.
Focus on patterns and observations, not prescriptions.
Use clear, structured narratives with proper context.

[Task-specific context]

[Output format requirements]
```

---

## 📝 Implementation Plan

### **Phase 1: Fix Deprecation Issues (Immediate - Before March 31, 2026)**

#### **1.1 Update Direct API Calls**

**Files to Update:**
- `src/app/api/ai/bba-y1/discover-path/route.ts`
- `src/app/api/ai/bba-y2/discover-intention/route.ts`
- `src/app/api/ai/bba-y3/discover-cluster/route.ts`
- `src/app/api/ai/ba-y1/discover-category/route.ts`
- `src/app/api/ai/ba-y2/discover-category/route.ts`

**Change:**
```typescript
// OLD
const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {

// NEW
const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
```

#### **1.2 Update Fallback Lists**

**Files to Update:**
- `src/lib/utils/neet12thAILanguageLayer.ts`
- `src/lib/utils/neet11thAILanguageLayer.ts`
- `src/lib/utils/jee11thAILanguageLayer.ts`
- `src/lib/utils/jeeRepeaterAILanguageLayer.ts`
- `src/app/api/ai/discover-category/route.ts`
- `src/app/api/ai/ba-y3/discover-category/route.ts`

**Change:**
```typescript
// OLD
const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-1.5-flash'];

// NEW
const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.5-flash-lite'];
```

#### **1.3 Update Default Config**

**File:** `src/lib/constants/config.ts`

**Change:**
```typescript
// OLD
GEMINI: 'gemini-pro',

// NEW
GEMINI: 'gemini-2.5-flash-lite', // Updated from gemini-pro (legacy) to gemini-2.5-flash-lite (current, cost-effective)
```

---

### **Phase 2: Optimize Model Selection (Week 1-2)**

#### **2.1 Update Model Strategy**

**File:** `src/lib/ai/modelStrategy.ts`

**Recommended Updates:**
- Keep current strategy (already optimized)
- Add cost tracking per model
- Add performance metrics

#### **2.2 Enhance Fallback Logic**

**File:** `src/lib/orchestration/aiGateway.ts`

**Enhancements:**
- Add timeout-based fallback
- Add cost-aware fallback selection
- Add retry logic with exponential backoff

---

### **Phase 3: Prompt Optimization (Week 3-4)**

#### **3.1 Provider-Specific Prompt Templates**

**Create:**
- `src/lib/prompts/gemini-templates.ts`
- `src/lib/prompts/openai-templates.ts`

**Benefits:**
- Optimized prompts per provider
- Consistent output format
- Better cost/performance

#### **3.2 Task-Specific Prompt Variations**

**Create:**
- Dashboard explanation prompts
- Career path explanation prompts
- Research prompts
- UI micro prompts

---

### **Phase 4: Monitoring & Optimization (Ongoing)**

#### **4.1 Cost Tracking**

**Implement:**
- Per-model cost tracking
- Per-task cost tracking
- Monthly cost reports
- Cost alerts

#### **4.2 Performance Monitoring**

**Track:**
- Response times per model
- Success rates per model
- Fallback frequency
- Quality metrics

#### **4.3 A/B Testing**

**Test:**
- Gemini 3 Pro vs Gemini 2.5 Pro for complex tasks
- GPT-5 models when available
- Different prompt strategies

---

## 🎯 Final Recommended Configuration

### **Model Assignment Matrix:**

| Task Type | Primary | Fallback 1 | Fallback 2 | Emergency |
|-----------|---------|------------|------------|-----------|
| Dashboard | gemini-2.5-flash-lite | gpt-4o-mini | gemini-2.5-flash | gpt-4o-mini |
| UI Micro | gemini-2.5-flash-lite | gpt-4o-mini | gemini-2.5-flash | gpt-4o-mini |
| Structured | gemini-2.5-flash | gpt-4o-mini | gemini-2.5-pro | gpt-4o |
| Complex | gpt-4o | gemini-3-pro-preview | gemini-2.5-pro | gpt-4o |
| Research | gemini-3-flash-preview | gemini-2.5-pro | gpt-4o | gemini-2.5-flash |

### **Cost Breakdown:**

- **85% Gemini** (ultra-fast, balanced, research) = ~$68/month
- **10% OpenAI** (complex reasoning) = ~$250/month
- **5% Fallbacks** = ~$10/month
- **Total: ~$328/month** (for 1M tokens/day average)

---

## ✅ Action Checklist

### **Immediate (Before March 31, 2026):**
- [ ] Update all direct `gemini-pro` API calls to `gemini-2.5-flash`
- [ ] Replace `gemini-1.5-flash` in fallback lists with `gemini-2.5-flash-lite`
- [ ] Update default config from `gemini-pro` to `gemini-2.5-flash-lite`
- [ ] Test all updated endpoints
- [ ] Verify no Gemini 2.0 models are in use

### **Short-term (Week 1-2):**
- [ ] Implement cost tracking per model
- [ ] Add performance metrics
- [ ] Enhance fallback logic with timeouts
- [ ] Create provider-specific prompt templates

### **Medium-term (Week 3-4):**
- [ ] Optimize prompts per provider
- [ ] Implement A/B testing framework
- [ ] Set up cost alerts
- [ ] Create monitoring dashboard

### **Long-term (Ongoing):**
- [ ] Monitor costs and optimize
- [ ] Test new models (GPT-5, Gemini 3 stable)
- [ ] Refine prompt strategies
- [ ] Adjust model assignments based on data

---

## 📊 Success Metrics

### **Cost Metrics:**
- Target: <$350/month for 1M tokens/day
- Track: Cost per request type
- Optimize: Reduce expensive model usage

### **Performance Metrics:**
- Target: <2s average response time
- Track: Response time per model
- Optimize: Faster fallback chains

### **Quality Metrics:**
- Target: >95% success rate
- Track: Fallback frequency
- Optimize: Better primary model selection

### **Reliability Metrics:**
- Target: <1% error rate
- Track: Error rate per model
- Optimize: Better fallback logic

---

## 🚨 Risk Mitigation

### **Gemini 2.0 Deprecation:**
- ✅ Already mapped in `aiGateway.ts`
- ⚠️ Need to update direct API calls
- ⚠️ Need to update fallback lists
- ✅ Deadline: March 31, 2026

### **Cost Overruns:**
- ✅ Use Gemini for 85% of requests
- ✅ Smart fallback prevents expensive usage
- ✅ Redis caching reduces API calls
- ⚠️ Monitor costs weekly

### **Model Availability:**
- ✅ Multiple fallback chains
- ✅ Cross-provider fallbacks
- ⚠️ Monitor API status
- ✅ Retry logic with exponential backoff

---

## 📚 Additional Resources

### **Model Documentation:**
- [Gemini API Docs](https://ai.google.dev/gemini-api/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Model Pricing](https://ai.google.dev/pricing)
- [OpenAI Pricing](https://openai.com/api/pricing/)

### **Best Practices:**
- Use structured outputs for JSON
- Implement proper error handling
- Cache frequently used responses
- Monitor costs and performance
- Test new models before production

---

## 🎉 Summary

**Current State:** ✅ Mostly migrated, some cleanup needed  
**Target State:** Optimized mix of OpenAI + Gemini with smart fallbacks  
**Cost Target:** ~$328/month for 1M tokens/day  
**Performance Target:** <2s average response time  
**Quality Target:** >95% success rate  

**Next Steps:**
1. Fix deprecation issues (immediate)
2. Optimize model selection (week 1-2)
3. Enhance prompts (week 3-4)
4. Monitor and iterate (ongoing)

---

**Last Updated:** January 23, 2026  
**Next Review:** February 1, 2026
