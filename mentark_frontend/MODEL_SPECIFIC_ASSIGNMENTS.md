# 🎯 Model-Specific Assignments for Mentark

## Quick Reference: Which Model for What?

### **Gemini Models**

#### **gemini-2.5-flash-lite** ⚡
**Best For:**
- Analytics dashboard explanations (Year 1-2)
- UI micro explanations (tooltips)
- JSON repair agent (fix malformed responses)
- High-volume, simple tasks
- Cost: $0.075/$0.30 per 1M tokens

**Use In:**
- Year 1-2 analytics
- Quick factual queries
- Repair agent for schema fixes
- Fallback for simple tasks

**Don't Use For:**
- Complex reasoning
- Multi-step analysis
- Critical decisions

---

#### **gemini-2.5-flash** ⚡⚡
**Best For:**
- Analytics dashboard explanations (Year 3-4)
- Career path explanations (Year 1-2)
- Factual simulation slides
- Structured insights
- Discovery and category generation
- Cost: $0.075/$0.30 per 1M tokens

**Use In:**
- Year 3-4 analytics
- Year 1-2 career paths
- Factual slides (`what_learn`, `career_progression`)
- BA/BBA/Engineering discovery
- Non-critical content

**Don't Use For:**
- Critical decisions
- Complex reasoning
- Multi-step analysis

---

#### **gemini-2.5-pro** 🧠
**Best For:**
- Complex reasoning tasks
- Career path explanations (Year 3-4)
- Critical simulation slides (parallel)
- Multi-step analysis
- Long context analysis
- Cost: $1.25/$5.00 per 1M tokens

**Use In:**
- Year 3-4 career paths (parallel with gpt-4o)
- Critical slides (consensus)
- NEET/JEE 12th and Repeater (parallel)
- ARK generation (parallel)
- Complex structured insights

**Don't Use For:**
- Simple tasks (overkill)
- Quick queries (too slow/expensive)

---

#### **gemini-3-flash-preview** 🚀
**Best For:**
- Research tasks (backup)
- Search and grounding
- Frontier intelligence tasks
- Cost: $0.075/$0.30 per 1M tokens

**Use In:**
- Research fallback (after Perplexity)
- Search-intensive tasks
- Backup for research

**Don't Use For:**
- Primary tasks (preview model)
- Critical decisions (unstable)

---

#### **gemini-3-pro-preview** 🎯
**Best For:**
- Multimodal understanding
- Agentic tasks
- Complex reasoning (backup)
- Cost: $1.25/$5.00 per 1M tokens

**Use In:**
- Year 3-4 career paths (fallback)
- Critical slides (fallback)
- Complex reasoning (backup)

**Don't Use For:**
- Primary tasks (preview model)
- Simple tasks (overkill)

---

### **OpenAI Models**

#### **gpt-5-nano** (maps to `gpt-4o-mini`) ⚡
**Best For:**
- Simple JSON generation
- Dashboard explanations (backup)
- UI micro explanations
- Quick tasks
- Cost: $0.15/$0.60 per 1M tokens

**Use In:**
- Analytics backup (Year 1-2)
- Factual slides backup
- Simple tasks
- Fast fallback

**Don't Use For:**
- Complex reasoning
- Critical decisions
- Multi-step analysis

---

#### **gpt-5-mini** (maps to `gpt-4o-mini`) ⚡⚡
**Best For:**
- Structured insights
- Well-defined tasks
- Cost-efficient complex tasks
- Cost: $0.15/$0.60 per 1M tokens

**Use In:**
- Analytics backup (Year 3-4)
- Structured insights
- Discovery backup
- Fallback for complex tasks

**Don't Use For:**
- Critical decisions
- Maximum quality needed

---

#### **gpt-5.2** (maps to `gpt-4o`) 🎯
**Best For:**
- Complex explanations
- Career path narratives
- Critical simulation slides
- Empathetic content
- ARK generation
- NEET/JEE strategic planning
- Cost: $2.50/$10.00 per 1M tokens

**Use In:**
- Year 3-4 career paths (primary)
- Critical slides (primary)
- NEET/JEE 12th and Repeater (primary)
- ARK generation (primary)
- Complex reasoning

**Don't Use For:**
- Simple tasks (too expensive)
- Quick queries (overkill)

---

### **Perplexity Models**

#### **sonar** 🔍
**Best For:**
- Quick factual queries
- Simple lookups
- Current events
- Cost: ~$0.20/$0.20 per 1M tokens

**Use In:**
- Quick salary lookups
- Simple market data
- Fast research queries

**Don't Use For:**
- Complex analysis
- Multi-step reasoning
- Comprehensive research

---

#### **sonar-pro** 🔍🔍
**Best For:**
- Complex queries with citations
- Career progression research
- Industry trends
- Job market analysis
- Cost: ~$1.00/$1.00 per 1M tokens

**Use In:**
- Year 3-4 career paths (research layer)
- Complex research queries
- Backup for deep research
- Location-specific queries

**Don't Use For:**
- General wisdom (use Gemini/OpenAI)
- Simple queries (use sonar)

---

#### **sonar-reasoning-pro** 🧠🔍
**Best For:**
- Multi-step reasoning
- Strategic planning
- Trade-off analysis
- Complex decision support
- Cost: ~$1.00/$1.00 per 1M tokens

**Use In:**
- NEET/JEE 12th and Repeater (consensus)
- Critical slides (consensus)
- Year 3-4 career paths (consensus)
- Multi-step analysis

**Don't Use For:**
- Simple queries
- Quick lookups
- General research

---

#### **sonar-deep-research** 🔬
**Best For:**
- Comprehensive research
- Exhaustive searches
- Detailed reports
- Market analyses
- Cost: ~$1.00/$1.00 per 1M tokens

**Use In:**
- Layer 0 for real-time data
- Comprehensive job market research
- Location-specific deep research
- Industry analysis

**Don't Use For:**
- Simple queries
- Quick lookups
- General knowledge

---

## 📊 Complete Assignment Matrix

### **By Use Case**

| Use Case | Year | Primary | Parallel | Consensus | Repair | Fallback 1 | Fallback 2 | Final |
|----------|------|---------|----------|-----------|--------|------------|------------|-------|
| **Analytics Dashboard** | 1-2 | `gemini-2.5-flash-lite` | `gpt-5-nano` | - | `gemini-2.5-flash-lite` | `gemini-2.5-flash` | `gpt-4o-mini` | Cohort |
| **Analytics Dashboard** | 3-4 | `gemini-2.5-flash` | `gpt-5-mini` | - | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o` | Cohort |
| **Career Path** | 1 | `gemini-2.5-flash` | `gpt-5-mini` | - | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o` | Cohort |
| **Career Path** | 2 | `gemini-2.5-flash` + `gpt-4o` | Both | - | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-5-mini` | Cohort |
| **Career Path** | 3 | `gpt-4o` + `gemini-2.5-pro` | Both | `sonar-reasoning-pro` | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Cohort |
| **Career Path** | 4 | `gpt-4o` + `gemini-2.5-pro` | Both | `sonar-reasoning-pro` | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Cohort |
| **Simulation (Critical)** | All | `gpt-4o` | `gemini-2.5-pro` | `sonar-reasoning-pro` | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Cohort |
| **Simulation (Factual)** | All | `gemini-2.5-flash` | `gpt-5-nano` | - | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o-mini` | Cohort |
| **Research** | All | `sonar-deep-research` | `sonar-pro` | - | - | `gemini-3-flash` | `gemini-2.5-pro` | Location |
| **NEET/JEE 11th** | - | `gemini-2.5-flash` | `gpt-5-nano` | - | `gemini-2.5-flash-lite` | `gemini-2.5-pro` | `gpt-4o` | Cohort |
| **NEET/JEE 12th** | - | `gpt-4o` + `gemini-2.5-pro` | Both | `sonar-reasoning-pro` | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Cohort |
| **NEET/JEE Repeater** | - | `gpt-4o` + `gemini-2.5-pro` | Both | `sonar-reasoning-pro` | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Cohort |
| **ARK Generation** | - | `gpt-4o` | `gemini-2.5-pro` | - | `gemini-2.5-flash-lite` | `gemini-3-pro` | `gpt-5-mini` | Personalized |

---

## 🎯 Decision Tree: Which Model to Use?

### **Step 1: Identify Task Type**
- Analytics Dashboard → Go to Analytics Models
- Career Path → Go to Career Path Models
- Simulation Slide → Go to Simulation Models
- Research → Go to Research Models
- NEET/JEE → Go to Diagnostic Models
- ARK → Go to ARK Models

### **Step 2: Identify Year/Complexity**
- Year 1-2 → Use cheaper models (Gemini flash-lite/flash)
- Year 3-4 → Use quality models (gpt-4o + gemini-2.5-pro)
- Critical content → Use consensus (2/3 agreement)
- Non-critical → Use race strategy (first valid)

### **Step 3: Check State Requirements**
- Multi-turn simulation → Include state container
- ARK generation → Include full journey history
- Research → Include location context

### **Step 4: Select Models**
- Primary: Task-optimized model
- Parallel: Backup model
- Consensus: Only for critical content
- Repair: Always gemini-2.5-flash-lite
- Fallback: 3-5 models in sequence

---

## 💡 Key Principles

### **1. Cost Optimization**
- Use cheapest model that meets quality requirements
- Year 1-2: 90% Gemini (cheap)
- Year 3-4: 50% OpenAI (quality)
- Research: Perplexity only for real-time data

### **2. Quality Assurance**
- Schema validation for all outputs
- Math injection (never calculate in AI)
- Consensus for critical content
- State container for continuity

### **3. Reliability**
- 7-layer redundancy
- Repair agent for JSON fixes
- Pre-generated fallbacks
- Never return empty/null

### **4. Performance**
- Skeleton UI (instant)
- Streaming responses
- Parallel execution
- Cached fallbacks

---

## 📝 Implementation Checklist

### **Phase 1: Core Models**
- [ ] Map all future models to current models
- [ ] Implement gemini-2.5-flash-lite for Year 1-2
- [ ] Implement gemini-2.5-flash for Year 3-4
- [ ] Implement gpt-4o for critical content
- [ ] Implement sonar-deep-research for research

### **Phase 2: Advanced Features**
- [ ] Add repair agent (gemini-2.5-flash-lite)
- [ ] Implement consensus mechanism
- [ ] Add state container
- [ ] Implement parallel execution

### **Phase 3: Optimization**
- [ ] Pre-generate cohort fallbacks
- [ ] Add location-aware routing
- [ ] Implement skeleton UI
- [ ] Add streaming responses

---

**This matrix ensures the right model is used for the right task at the right time.**
