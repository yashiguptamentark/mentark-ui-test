# 🎯 Mentark Multimodal Strategy - Complete Model Assignment Plan

## Executive Summary

**Goal**: Zero-failure, high-quality AI-powered career guidance for Indian students  
**Providers**: Gemini, OpenAI, Perplexity  
**Total Models**: 20+ active models  
**Strategy**: 7-layer redundancy with task-specific optimization

---

## 📊 Complete Model Inventory

### **Gemini Models (6 Active)**

| Model | Status | Cost (1M tokens) | Speed | Best For | Reliability |
|-------|--------|------------------|-------|----------|-------------|
| **gemini-3-pro** | ⚠️ Preview | $1.25/$5.00 | Moderate | Multimodal, agentic, complex reasoning | ⭐⭐⭐⭐ |
| **gemini-3-flash** | ⚠️ Preview | $0.075/$0.30 | Very Fast | Speed + scale + frontier intelligence | ⭐⭐⭐⭐ |
| **gemini-2.5-pro** | ✅ Stable | $1.25/$5.00 | Moderate | Complex reasoning, STEM, long context | ⭐⭐⭐⭐⭐ |
| **gemini-2.5-flash** | ✅ Stable | $0.075/$0.30 | Very Fast | Price-performance, thinking, agentic | ⭐⭐⭐⭐⭐ |
| **gemini-2.5-flash-lite** | ✅ Stable | $0.075/$0.30 | Ultra Fast | High throughput, cost-efficient | ⭐⭐⭐⭐⭐ |

### **OpenAI Models (Active - Mapped)**

| Model | Maps To | Cost (1M tokens) | Speed | Best For | Reliability |
|-------|---------|------------------|-------|----------|-------------|
| **gpt-5.2** | `gpt-4o` | $2.50/$10.00 | Fast | Coding, agentic, superior reasoning | ⭐⭐⭐⭐⭐ |
| **gpt-5-mini** | `gpt-4o-mini` | $0.15/$0.60 | Very Fast | Well-defined tasks, cost-efficient | ⭐⭐⭐⭐⭐ |
| **gpt-5-nano** | `gpt-4o-mini` | $0.15/$0.60 | Very Fast | Fastest, cheapest, JSON compliance | ⭐⭐⭐⭐⭐ |
| **gpt-4o** | Active | $2.50/$10.00 | Fast | Complex reasoning, narratives, empathy | ⭐⭐⭐⭐⭐ |
| **gpt-4o-mini** | Active | $0.15/$0.60 | Very Fast | Simple tasks, dashboards, fallback | ⭐⭐⭐⭐⭐ |
| **o4-mini-deep-research** | `gpt-4o-mini` | $0.15/$0.60 | Fast | Deep research (alternative) | ⭐⭐⭐⭐ |

### **Perplexity Models (4 Active)**

| Model | Status | Cost | Speed | Best For | Reliability |
|-------|--------|------|-------|----------|-------------|
| **sonar** | ✅ Active | ~$0.20/$0.20 | Fastest | Quick factual queries | ⭐⭐⭐⭐ |
| **sonar-pro** | ✅ Active | ~$1.00/$1.00 | Fast | Complex queries, citations | ⭐⭐⭐⭐ |
| **sonar-reasoning-pro** | ✅ Active | ~$1.00/$1.00 | Moderate | Multi-step reasoning, CoT | ⭐⭐⭐⭐ |
| **sonar-deep-research** | ✅ Active | ~$1.00/$1.00 | Slowest | Comprehensive research | ⭐⭐⭐⭐ |

**Total**: 15 active models across 3 providers

---

## 🎯 Task-Specific Model Assignment

### **1. Analytics Dashboard Explanations**

**Use Case**: Explain analytics indices, signals, patterns to students  
**Output**: Structured JSON with 5-section format  
**Quality**: Clear, accurate, non-prescriptive  
**Critical**: Schema validation required

#### Year 1-2 (All Degrees)
```
Primary: gemini-2.5-flash-lite
  → Fastest, cheapest, excellent for structured outputs
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-nano (gpt-4o-mini)
  → Backup, excellent JSON compliance
  → Cost: ~$0.15 per 1M tokens

Repair Agent: gemini-2.5-flash-lite
  → Fix malformed JSON (500ms repair)
  → Only if schema validation fails

Fallback Chain:
  1. gemini-2.5-flash-lite (primary)
  2. gpt-5-nano (parallel backup)
  3. gemini-2.5-flash (Gemini backup)
  4. gpt-4o-mini (OpenAI backup)
  5. Pre-generated cohort fallback (instant)
```

#### Year 3-4 (All Degrees)
```
Primary: gemini-2.5-flash
  → Balanced, better quality for complex indices
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-mini (gpt-4o-mini)
  → Backup, structured outputs
  → Cost: ~$0.15 per 1M tokens

Repair Agent: gemini-2.5-flash-lite
  → Fix malformed JSON

Fallback Chain:
  1. gemini-2.5-flash (primary)
  2. gpt-5-mini (parallel backup)
  3. gemini-2.5-pro (quality upgrade)
  4. gpt-4o (quality backup)
  5. Pre-generated cohort fallback
```

**Schema Enforcement**: Zod validation + Repair Agent  
**Math Injection**: All calculations done in backend, injected as immutable facts

---

### **2. Career Path Explanations**

**Use Case**: Explain career paths, stages, progression  
**Output**: Narrative explanations with structured sections  
**Quality**: Nuanced, empathetic, contextual  
**Critical**: State container required for continuity

#### Year 1 (All Degrees)
```
Primary: gemini-2.5-flash
  → Cost-effective, good quality
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-mini (gpt-4o-mini)
  → Backup, structured narratives
  → Cost: ~$0.15 per 1M tokens

State Container: Redis/DB
  → Externalized state for hot-swapping
  → Includes: user_context, previous_paths, emotional_state

Fallback Chain:
  1. gemini-2.5-flash (primary)
  2. gpt-5-mini (parallel backup)
  3. gemini-2.5-pro (quality upgrade)
  4. gpt-4o (quality backup)
  5. Pre-generated cohort fallback
```

#### Year 2 (All Degrees)
```
Primary: gemini-2.5-flash (80%) + gpt-4o (20% for high pressure)
  → Parallel execution, race to first valid
  → Cost: ~$0.10 per 1M tokens average

State Container: Redis/DB
  → Full context preservation

Fallback Chain:
  1. gemini-2.5-flash / gpt-4o (parallel)
  2. gemini-2.5-pro
  3. gpt-5-mini
  4. Pre-generated cohort fallback
```

#### Year 3 (All Degrees)
```
Primary: gpt-5.2 (gpt-4o) (60%) + gemini-2.5-pro (40%)
  → Parallel execution, merge results
  → Cost: ~$1.50 per 1M tokens average

Consensus: 2/3 agreement required
  → gpt-4o, gemini-2.5-pro, sonar-reasoning-pro
  → Only for critical elements

State Container: Redis/DB
  → Full context + emotional state

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel)
  2. gemini-3-pro-preview (quality upgrade)
  3. sonar-reasoning-pro (reasoning backup)
  4. gpt-5-mini
  5. Pre-generated cohort fallback
```

#### Year 4 (Engineering, B.Pharm)
```
Primary: gpt-5.2 (gpt-4o) (80%) + gemini-2.5-pro (20%)
  → Maximum quality for critical decisions
  → Cost: ~$2.00 per 1M tokens average

Consensus: 2/3 agreement required
  → All critical elements validated

State Container: Redis/DB
  → Full context + placement data

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel)
  2. gemini-3-pro-preview
  3. sonar-reasoning-pro
  4. gpt-5-mini
  5. Pre-generated cohort fallback
```

---

### **3. Career Simulation Slides**

**Use Case**: Generate narrative slides for career paths  
**Output**: Empathetic, personalized narratives  
**Quality**: Context-aware, emotionally intelligent  
**Critical**: State container + consensus for critical slides

#### Critical Slides (All Years)
`reality_check`, `financial_reality`, `challenges_tradeoffs`, `how_better`

```
Primary: gpt-5.2 (gpt-4o)
  → Maximum empathy, quality
  → Cost: ~$2.50 per 1M tokens

Parallel: gemini-2.5-pro
  → Backup, cultural context
  → Cost: ~$1.25 per 1M tokens

Consensus: 2/3 agreement
  → gpt-4o, gemini-2.5-pro, sonar-reasoning-pro
  → Validate empathetic elements
  → Merge via rule-based fusion

State Container: Redis/DB
  → Full simulation state

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel + consensus)
  2. sonar-reasoning-pro (reasoning validation)
  3. gemini-3-pro-preview
  4. gpt-5-mini
  5. Pre-generated cohort fallback
```

#### Factual Slides (All Years)
`what_learn`, `career_progression`, `tech_stack`, `project_portfolio`

```
Primary: gemini-2.5-flash
  → Cost-effective, factual content
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-nano (gpt-4o-mini)
  → Backup, fast
  → Cost: ~$0.15 per 1M tokens

Race Strategy: First valid response wins
  → No consensus needed (factual content)

State Container: Redis/DB
  → Include for context

Fallback Chain:
  1. gemini-2.5-flash (primary)
  2. gpt-5-nano (parallel backup)
  3. gemini-2.5-pro
  4. gpt-4o-mini
  5. Pre-generated cohort fallback
```

#### Comparison Slides (Year 3-4)
`masters_vs_job`, `startup_vs_faang`, `mpharm_vs_job`

```
Primary: gpt-5.2 (gpt-4o)
  → Complex reasoning, trade-offs
  → Cost: ~$2.50 per 1M tokens

Parallel: gemini-2.5-pro
  → Alternative perspective
  → Cost: ~$1.25 per 1M tokens

Consensus: 2/3 agreement
  → Validate reasoning quality

State Container: Redis/DB
  → Full context

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel)
  2. sonar-reasoning-pro (reasoning backup)
  3. gemini-3-pro-preview
  4. gpt-5-mini
  5. Pre-generated cohort fallback
```

---

### **4. Discovery & Category Generation**

**Use Case**: Discover career categories, paths, intentions, clusters  
**Output**: Structured insights with arrays  
**Quality**: Accurate, relevant, contextual

#### BA/BBA Discovery
```
Primary: gemini-2.5-flash
  → Structured outputs, cost-effective
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-mini (gpt-4o-mini)
  → Backup, JSON compliance
  → Cost: ~$0.15 per 1M tokens

Repair Agent: gemini-2.5-flash-lite
  → Fix malformed JSON

Fallback Chain:
  1. gemini-2.5-flash
  2. gpt-5-mini
  3. gemini-2.5-pro
  4. gpt-4o
  5. Pre-generated fallback
```

#### Engineering Discovery
```
Primary: gemini-2.5-flash
  → Technical accuracy, structured
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-mini
  → Backup

Repair Agent: gemini-2.5-flash-lite

Fallback Chain:
  1. gemini-2.5-flash
  2. gpt-5-mini
  3. gemini-2.5-pro
  4. gpt-4o
  5. Pre-generated fallback
```

---

### **5. Research Tasks (Real-Time Data)**

**Use Case**: Industry knowledge, job market data, real-time information  
**Output**: Comprehensive reports with citations  
**Quality**: Accurate, up-to-date, location-specific  
**Critical**: Perplexity Layer 0 for real-time data

#### All Degrees, All Years
```
Layer 0: sonar-deep-research (Perplexity)
  → Comprehensive research, exhaustive searches
  → Location-aware (Pune, Mumbai, Bangalore, etc.)
  → 24h TTL cache
  → Cost: ~$1.00 per query

Layer 1: sonar-pro (Perplexity)
  → Backup research, complex queries
  → Cost: ~$1.00 per query

Layer 2: gemini-3-flash-preview
  → Search and grounding, frontier intelligence
  → Cost: ~$0.075 per 1M tokens

Layer 3: gemini-2.5-pro
  → Comprehensive research, long context
  → Cost: ~$1.25 per 1M tokens

Layer 4: gpt-4o
  → High-quality research, reasoning
  → Cost: ~$2.50 per 1M tokens

Layer 5: Pre-generated location-specific fallback
  → Cached for major cities
  → Instant response
```

**Location-Aware Routing**:
- Extract location from user profile
- Add to Perplexity queries: "Research job market in [Pune, Maharashtra]"
- Cache key: `research:{location}:{query}:{date}`
- TTL: 24 hours for job market data

---

### **6. NEET/JEE Diagnostic Insights**

**Use Case**: Generate insights for diagnostic results  
**Output**: Strategic, empathetic, actionable  
**Quality**: High-stakes, trust-critical

#### NEET/JEE 11th
```
Primary: gemini-2.5-flash
  → Foundation phase, cost-effective
  → Cost: ~$0.075 per 1M tokens

Parallel: gpt-5-nano (gpt-4o-mini)
  → Backup
  → Cost: ~$0.15 per 1M tokens

Emotional State: Included in prompt
  → Extract from user responses
  → Adjust tone accordingly

Fallback Chain:
  1. gemini-2.5-flash
  2. gpt-5-nano
  3. gemini-2.5-pro
  4. gpt-4o
  5. Pre-generated fallback
```

#### NEET/JEE 12th
```
Primary: gpt-5.2 (gpt-4o) (60%) + gemini-2.5-pro (40%)
  → Critical preparation phase
  → Cost: ~$1.50 per 1M tokens average

Parallel: Both called, merge results

Consensus: 2/3 agreement for strategic elements
  → gpt-4o, gemini-2.5-pro, sonar-reasoning-pro

Emotional State: Included in prompt
  → High anxiety → more empathetic tone

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel)
  2. sonar-reasoning-pro (reasoning backup)
  3. gemini-3-pro-preview
  4. gpt-5-mini
  5. Pre-generated fallback
```

#### NEET/JEE Repeater
```
Primary: gpt-5.2 (gpt-4o) (70%) + gemini-2.5-pro (30%)
  → Emotional recovery + strategic planning
  → Cost: ~$2.00 per 1M tokens average

Parallel: Both called, merge results

Consensus: 2/3 agreement required
  → All strategic elements validated

Emotional State: Critical
  → Extract: anxious, demotivated, determined, etc.
  → Adjust tone: empathetic, encouraging, realistic

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel)
  2. sonar-reasoning-pro (multi-step analysis)
  3. gemini-3-pro-preview
  4. gpt-5-mini
  5. Pre-generated fallback
```

---

### **7. ARK (Adaptive Roadmap) Generation**

**Use Case**: Daily personalized mentorship roadmaps  
**Output**: Actionable, empathetic, context-aware  
**Quality**: Hyper-personalized, emotionally intelligent  
**Critical**: State container + emotional awareness

#### Daily ARK Updates
```
Primary: gpt-5.2 (gpt-4o)
  → Empathy, personalization
  → Cost: ~$2.50 per 1M tokens

Parallel: gemini-2.5-pro
  → Cultural context, alternative perspectives
  → Cost: ~$1.25 per 1M tokens

State Container: Redis/DB
  → Full user journey history
  → Previous ARKs, progress, emotional state
  → Academic, career, emotional, financial context

Emotional State: Critical
  → Real-time emotional state detection
  → Burnout detection
  → Adjust tone and recommendations

Fallback Chain:
  1. gpt-4o + gemini-2.5-pro (parallel)
  2. gemini-3-pro-preview
  3. sonar-reasoning-pro
  4. gpt-5-mini
  5. Pre-generated personalized fallback
```

---

## 🏗️ Enhanced 7-Layer Architecture

### **Layer 0: Perplexity Real-Time Grounding**
```
Purpose: Real-time, location-specific data
Models: sonar-deep-research → sonar-pro
Use: Indian job market, cutoffs, placements
Cache: 24h TTL, location-specific
```

### **Layer 1: Primary Model (Task-Optimized)**
```
Purpose: Best model for specific task
Models: Varies by task/year
Strategy: Math injection, state container
```

### **Layer 2: Repair Agent (Schema Fix)**
```
Purpose: Fix malformed JSON (faster than regeneration)
Model: gemini-2.5-flash-lite
Speed: 500ms repair vs 3s regeneration
Cost: Minimal
```

### **Layer 3: Parallel Execution**
```
Purpose: Primary + Backup simultaneously
Strategy: Race to first valid (non-critical) OR Consensus (critical)
Models: Varies by task
```

### **Layer 4: Fallback Chain**
```
Purpose: Sequential fallback if parallel fails
Models: 3-5 models in sequence
Strategy: Provider rotation
```

### **Layer 5: Pre-Generated Cohort Fallbacks**
```
Purpose: Instant response, zero latency
Content: Location-specific, context-aware
Refresh: Weekly batch jobs
Storage: Redis with long TTL
```

### **Layer 6: Generic Cached Fallback**
```
Purpose: Never fail
Content: Context-aware static content
Strategy: Personalized but safe
```

---

## 📋 Complete Model Assignment Matrix

### **By Task Type**

| Task Type | Year | Primary | Parallel | Consensus | Repair | Fallback 1 | Fallback 2 | Final |
|-----------|------|---------|---------|-----------|--------|------------|------------|-------|
| **Analytics Dashboard** | 1-2 | `gemini-2.5-flash-lite` | `gpt-5-nano` | No | `gemini-2.5-flash-lite` | `gemini-2.5-flash` | `gpt-4o-mini` | Cohort |
| **Analytics Dashboard** | 3-4 | `gemini-2.5-flash` | `gpt-5-mini` | No | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o` | Cohort |
| **Career Path** | 1 | `gemini-2.5-flash` | `gpt-5-mini` | No | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o` | Cohort |
| **Career Path** | 2 | `gemini-2.5-flash` + `gpt-4o` | Both | No | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-5-mini` | Cohort |
| **Career Path** | 3 | `gpt-4o` + `gemini-2.5-pro` | Both | Yes (2/3) | `gemini-2.5-flash-lite` | `gemini-3-pro` | `sonar-reasoning-pro` | Cohort |
| **Career Path** | 4 | `gpt-4o` + `gemini-2.5-pro` | Both | Yes (2/3) | `gemini-2.5-flash-lite` | `gemini-3-pro` | `sonar-reasoning-pro` | Cohort |
| **Simulation (Critical)** | All | `gpt-4o` | `gemini-2.5-pro` | Yes (2/3) | `gemini-2.5-flash-lite` | `sonar-reasoning-pro` | `gemini-3-pro` | Cohort |
| **Simulation (Factual)** | All | `gemini-2.5-flash` | `gpt-5-nano` | No | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o-mini` | Cohort |
| **Research** | All | `sonar-deep-research` | `sonar-pro` | No | N/A | `gemini-3-flash` | `gemini-2.5-pro` | Location |
| **NEET/JEE 11th** | - | `gemini-2.5-flash` | `gpt-5-nano` | No | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o` | Cohort |
| **NEET/JEE 12th** | - | `gpt-4o` + `gemini-2.5-pro` | Both | Yes (2/3) | `gemini-2.5-flash-lite` | `sonar-reasoning-pro` | `gemini-3-pro` | Cohort |
| **NEET/JEE Repeater** | - | `gpt-4o` + `gemini-2.5-pro` | Both | Yes (2/3) | `gemini-2.5-flash-lite` | `sonar-reasoning-pro` | `gemini-3-pro` | Cohort |
| **ARK Generation** | - | `gpt-4o` | `gemini-2.5-pro` | No | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Personalized |

---

## 🔧 Implementation Architecture

### **1. Schema Enforcement Layer**

```typescript
// Universal JSON Schema for Analytics
interface AnalyticsOutputSchema {
  // 5-section structured format
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
  
  // Metadata
  generated_at: string;
  model_used: string;
  confidence_score?: number;
}

// Validation + Repair Flow
1. Primary model generates response
2. Validate against Zod schema
3. If invalid → Repair Agent (gemini-2.5-flash-lite) fixes JSON
4. Re-validate
5. If still invalid → Fallback to backup model
```

### **2. Math-Logic Separation**

```typescript
// Backend calculates ALL numbers
const calculatedData = {
  subject_scores: computeSubjectScores(responses),
  percentile: computePercentile(scores),
  improvement_potential: computeImprovement(scores),
  // ... all calculations done in code
};

// Inject as immutable facts in prompt
const prompt = `
You are explaining these ANALYZED results. 
CRITICAL: You are FORBIDDEN from recalculating any numbers.
You must ONLY explain the provided data:

${JSON.stringify(calculatedData)}

Do not calculate, do not estimate, do not recalculate.
Only explain what these numbers mean.
`;
```

### **3. State Container Pattern**

```typescript
// Externalized State (Redis/DB)
interface SimulationState {
  user_id: string;
  current_path: string;
  previous_choices: Choice[];
  relationship_scores: Record<string, number>;
  stress_level: number;
  last_choice: string;
  emotional_state: 'anxious' | 'confident' | 'overwhelmed' | 'motivated';
  academic_context: AcademicContext;
  career_context: CareerContext;
  financial_context: FinancialContext;
  timestamp: string;
}

// Every prompt includes full state
const prompt = `
Continue the simulation with this context:

State: ${JSON.stringify(state)}
Previous: ${state.previous_choices}
Current: ${state.current_path}

Generate next slide based on this complete state.
`;
```

### **4. Parallel Execution Strategy**

```typescript
// Non-Critical: Race to First Valid
const [primaryResult, backupResult] = await Promise.allSettled([
  primaryModel.generate(),
  backupModel.generate(),
]);

// Use first valid response
const result = primaryResult.success ? primaryResult : backupResult;

// Critical: Consensus (2/3 Agreement)
const [result1, result2, result3] = await Promise.allSettled([
  model1.generate(),
  model2.generate(),
  model3.generate(),
]);

// Extract key elements
const keyElements = extractKeyElements([result1, result2, result3]);

// Check 2/3 agreement
if (hasConsensus(keyElements, 2/3)) {
  return mergeWithConsensus([result1, result2, result3]);
} else {
  return useMajorityVote([result1, result2, result3]);
}
```

### **5. Skeleton UI + Streaming**

```typescript
// Frontend: Immediate Skeleton
1. User clicks "Analyze"
2. Show skeleton UI immediately (0ms)
3. Load hard data (charts, scores) instantly
4. Stream LLM text as it generates
5. Show "stall" message if fallback triggered

// Backend: Streaming Response
const stream = await model.generateStream();
for await (const chunk of stream) {
  yield chunk; // Stream to frontend
}
```

---

## 💰 Cost Optimization Strategy

### **Year-Based Cost Distribution**

| Year | Gemini % | OpenAI % | Perplexity % | Avg Cost/Session |
|------|----------|----------|--------------|------------------|
| **Year 1** | 90% | 10% | 0% | ~$0.08 |
| **Year 2** | 70% | 25% | 5% | ~$0.12 |
| **Year 3** | 50% | 40% | 10% | ~$0.20 |
| **Year 4** | 30% | 60% | 10% | ~$0.28 |

### **Task-Based Cost Optimization**

| Task | Primary Model | Cost/1M tokens | Volume | Monthly Cost* |
|------|---------------|-----------------|--------|---------------|
| **Analytics (Y1-2)** | `gemini-2.5-flash-lite` | $0.075 | 60% | ~$30 |
| **Analytics (Y3-4)** | `gemini-2.5-flash` | $0.075 | 20% | ~$10 |
| **Career Paths (Y1-2)** | `gemini-2.5-flash` | $0.075 | 10% | ~$5 |
| **Career Paths (Y3-4)** | `gpt-4o` + `gemini-2.5-pro` | $1.50 avg | 5% | ~$50 |
| **Simulations (Critical)** | `gpt-4o` + consensus | $2.50 | 3% | ~$50 |
| **Simulations (Factual)** | `gemini-2.5-flash` | $0.075 | 1% | ~$5 |
| **Research** | `sonar-deep-research` | ~$1.00/query | 0.5% | ~$30 |
| **ARK** | `gpt-4o` | $2.50 | 0.5% | ~$100 |

**Total Estimated**: ~$280/month for 1000 active users

*Assumes Redis caching reduces API calls by 60%

---

## 🚀 Implementation Phases

### **Phase 1: Foundation (Week 1-2)**
- [ ] Implement Zod schemas for all outputs
- [ ] Add Repair Agent (gemini-2.5-flash-lite)
- [ ] Externalize state to Redis
- [ ] Add math injection pattern
- [ ] Implement Perplexity Layer 0

### **Phase 2: Quality (Week 3-4)**
- [ ] Implement parallel execution
- [ ] Add consensus mechanism (critical content)
- [ ] Pre-generate cohort fallbacks
- [ ] Add location-aware routing
- [ ] Implement skeleton UI

### **Phase 3: Optimization (Week 5-6)**
- [ ] Add emotional state detection
- [ ] Implement per-user auto-tuning
- [ ] Add streaming responses
- [ ] Enhance monitoring
- [ ] Optimize caching

---

## ✅ Success Metrics

### **Reliability**
- Target: 99.99%+ success rate
- Zero invalid data (schema enforcement)
- Zero context loss (state container)
- Zero empty responses (pre-generated fallbacks)

### **Quality**
- Schema compliance: 100%
- Math accuracy: 100% (injection pattern)
- Consensus agreement: 85%+ for critical content
- User satisfaction: 4.5+ stars

### **Performance**
- P50 latency: < 1s (skeleton UI)
- P95 latency: < 2s (with fallbacks)
- P99 latency: < 3s (with cached fallback)
- Zero perceived failures (skeleton + streaming)

### **Cost**
- Year 1: ~$0.08/session
- Year 2: ~$0.12/session
- Year 3: ~$0.20/session
- Year 4: ~$0.28/session
- Monthly: ~$280 for 1000 users

---

## 🎯 Final Model Recommendations Summary

### **For Analytics (Data/JSON)**
- **Primary**: `gemini-2.5-flash-lite` (Y1-2), `gemini-2.5-flash` (Y3-4)
- **Repair**: `gemini-2.5-flash-lite` (fix JSON)
- **Backup**: `gpt-5-nano` (gpt-4o-mini)
- **Critical**: Schema validation + Math injection

### **For Simulations (State/Narrative)**
- **Primary**: `gpt-4o` (critical), `gemini-2.5-flash` (factual)
- **Consensus**: `gpt-4o` + `gemini-2.5-pro` + `sonar-reasoning-pro` (critical)
- **State**: Externalized to Redis
- **Critical**: State container + Consensus

### **For Research (Real-Time)**
- **Primary**: `sonar-deep-research` (comprehensive)
- **Backup**: `sonar-pro` (complex queries)
- **Location**: Aware routing
- **Cache**: 24h TTL, location-specific

### **For ARK (Personalized)**
- **Primary**: `gpt-4o` (empathy)
- **Parallel**: `gemini-2.5-pro` (cultural context)
- **State**: Full journey history
- **Emotional**: Real-time state detection

---

**This strategy ensures zero failures while maintaining the highest quality for Mentark's Indian student audience.**
