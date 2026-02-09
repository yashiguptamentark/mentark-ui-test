# NEET & JEE ANALYTICS ENHANCEMENT - PHASE 2
## AI Integration + Export + Dashboards

## 🎯 IMPLEMENTATION PLAN

### **PHASE 2A: AI Integration (Priority 1)**
**Goal:** Connect `neetAnalyticsAIDescriptions.ts` and create `jeeAnalyticsAIDescriptions.ts` with multi-modal AI

#### **Architecture (Based on BBA Implementation):**
```
Multi-Model AI Strategy:
├── Primary: gpt-4o-mini (OpenAI) - Fast, cost-effective
├── Secondary: gemini-2.5-flash (Gemini) - Enrichment, India-specific context
├── Research: sonar-deep-research (Perplexity) - Real-world market data
└── Execution: Race Strategy (Year 1) / Consensus Strategy (Year 2-3)
```

#### **Files to Create:**
1. **`src/lib/ai/neetAnalyticsAILanguageLayer.ts`** (NEW)
   - Multi-model AI generation for all 6 analytics dimensions
   - Race strategy: gpt-4o-mini + gemini-2.5-flash
   - Perplexity integration for medical market data
   - Tone transformation: Reassuring + Honest (NEET-specific)
   - Validation layers + post-processing filters

2. **`src/lib/ai/jeeAnalyticsAILanguageLayer.ts`** (NEW)
   - Multi-model AI generation for all 6 analytics dimensions
   - Race strategy: gpt-4o-mini + gemini-2.5-flash
   - Perplexity integration for engineering market data
   - Tone transformation: Motivational + Practical (JEE-specific)
   - Validation layers + post-processing filters

3. **`src/lib/ai/neetPerplexityResearch.ts`** (NEW)
   - Real-time NEET/medical market data
   - Salary ranges for doctors (MBBS, MD, MS)
   - Medical college placement data
   - Specialization trends
   - Location-specific opportunities (AIIMS, JIPMER, state colleges)

4. **`src/lib/ai/jeePerplexityResearch.ts`** (NEW)
   - Real-time JEE/engineering market data
   - Salary ranges for engineers (B.Tech, M.Tech)
   - IIT/NIT placement data
   - Branch-specific trends (CSE, ECE, Mechanical, etc.)
   - Location-specific opportunities

#### **Prompts Structure (Based on BBA):**

**NEET Medical Learning Style Prompt:**
```
You are helping a NEET student understand their medical learning style.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Use REASSURING + HONEST tone (normalize uncertainty)
- NO urgency language (avoid "must", "should", "act now")
- NO comparison language (avoid "better than", "worse than")
- Explain what this pattern typically means, who shows it, what it indicates
- Focus on NEET-specific context in India

STUDENT CONTEXT:
- Learning Style: {style}
- Strengths: {strengths}
- Study Approach: {approach}
- Subject Engagement: PCB scores
- Confidence Score: {score}%
- Attempt: {repeater/12th}

MEDICAL CONTEXT:
- NEET is highly competitive (18 lakh+ students, 90k seats)
- Biology = 50% of exam (360/720 marks)
- Requires both memorization AND conceptual understanding
- Clinical medicine requires application skills

TASK:
Generate structured 5-section explanation in JSON:
{
  "summary": "2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, neutral, reassuring. No motivational language, no promises.
```

**JEE Engineering Learning Style Prompt:**
```
You are helping a JEE student understand their engineering learning style.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Use MOTIVATIONAL + PRACTICAL tone (problem-solving focus)
- NO urgency language but encourage systematic approach
- Explain what this pattern typically means, who shows it, what it indicates
- Focus on JEE-specific context in India

STUDENT CONTEXT:
- Learning Style: {style}
- Strengths: {strengths}
- Study Approach: {approach}
- Subject Engagement: PCM scores
- Confidence Score: {score}%
- Attempt: {repeater/12th}

ENGINEERING CONTEXT:
- JEE is highly competitive (12 lakh+ students, 16k IIT seats)
- Mathematics = Critical (problem-solving foundation)
- Requires strong conceptual clarity + speed
- Engineering requires analytical thinking

TASK:
Generate structured 5-section explanation in JSON:
{
  "summary": "2-3 sentence summary",
  "structured": {
    "what_this_means": ["point 1", "point 2", "point 3"],
    "who_typically_shows_this": ["point 1", "point 2", "point 3"],
    "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
    "what_to_be_mindful_of": ["point 1", "point 2", "point 3"],
    "how_it_can_evolve": ["point 1", "point 2", "point 3"]
  }
}

Be factual, motivational, practical. Focus on problem-solving approach.
```

**Perplexity Medical Market Data Prompt:**
```
Research CURRENT (2024-2025) medical career data in India.

Return JSON:
{
  "salary_ranges": {
    "mbbs_fresher": { "min": X, "max": Y, "average": Z, "currency": "INR" },
    "md_ms": { "min": X, "max": Y, "average": Z, "currency": "INR" },
    "specialist": { "min": X, "max": Y, "average": Z, "currency": "INR" }
  },
  "college_placement_data": {
    "aiims": { "average_package": X, "placement_rate": Y },
    "top_government": { "average_package": X, "placement_rate": Y },
    "private": { "average_package": X, "placement_rate": Y }
  },
  "in_demand_specializations": ["Cardiology", "Neurology", ...],
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["Telemedicine", "Healthcare IT", ...],
  "location_opportunities": {
    "metros": { "opportunities": [...], "average_salary": X },
    "tier2": { "opportunities": [...], "average_salary": X }
  }
}

Use CURRENT data only. Be realistic, not aspirational.
```

---

### **PHASE 2B: PDF Export (Priority 2)**
**Goal:** Allow students to download comprehensive analytics reports

#### **Files to Create:**
1. **`src/lib/export/analyticsExporter.ts`** (NEW)
   - PDF generation using `jsPDF` + `html2canvas`
   - Export all 6 analytics cards + domain scores
   - Include charts (radar chart, progress bars)
   - Branded template with Mentark logo
   - Watermark with student name + date

2. **`src/components/export/ExportButton.tsx`** (NEW)
   - Export button component
   - Loading state during PDF generation
   - Download trigger
   - Success/error notifications

#### **Export Features:**
- **Page 1:** Cover page with student name, overall score, date
- **Page 2:** Domain analysis with radar chart
- **Page 3-8:** Each of 6 detailed analytics cards (1 per page)
- **Page 9:** Career categories overview
- **Page 10:** Recommended next steps

---

### **PHASE 2C: Comparison View (Priority 3)**
**Goal:** Show before/after analytics for repeaters

#### **Files to Create:**
1. **`src/components/possibility/ComparisonView.tsx`** (NEW)
   - Side-by-side comparison of previous vs current attempt
   - Delta indicators (↑ improved, ↓ declined, → stable)
   - Visual diff for each dimension
   - Progress narrative

2. **`src/lib/analytics/comparisonEngine.ts`** (NEW)
   - Calculate deltas between attempts
   - Generate improvement insights
   - Identify regression areas
   - Create progress narrative

#### **Comparison Metrics:**
- Domain scores: Previous vs Current
- Analytics dimensions: Previous vs Current
- Subject engagement: PCB/PCM comparison
- Execution patterns: Consistency improvement
- Pressure management: Stress reduction

---

### **PHASE 2D: Parent Dashboard (Priority 4)**
**Goal:** Share analytics with parents (read-only, simplified)

#### **Files to Create:**
1. **`src/app/possibility/parent-view/[studentId]/page.tsx`** (NEW)
   - Simplified analytics view for parents
   - Focus on actionable insights
   - Remove technical jargon
   - Add "What Parents Can Do" section

2. **`src/components/possibility/ParentShareButton.tsx`** (NEW)
   - Generate shareable link
   - Set expiry (7 days default)
   - Copy to clipboard
   - WhatsApp/Email share options

#### **Parent View Features:**
- **Summary:** Overall readiness score + timeline
- **Strengths:** Top 3 strengths highlighted
- **Areas of Focus:** Top 3 areas needing attention
- **Recommended Support:** How parents can help
- **Progress Tracking:** If repeater, show improvement

---

### **PHASE 2E: Mentor Insights (Priority 5)**
**Goal:** Mentor-specific analytics view with coaching recommendations

#### **Files to Create:**
1. **`src/app/possibility/mentor-view/[studentId]/page.tsx`** (NEW)
   - Detailed analytics for mentors/coaches
   - Coaching recommendations
   - Risk flags (burnout, low motivation, etc.)
   - Intervention suggestions

2. **`src/lib/analytics/mentorInsights.ts`** (NEW)
   - Generate mentor-specific insights
   - Identify intervention points
   - Create coaching action plan
   - Risk assessment

#### **Mentor View Features:**
- **Student Profile:** Complete analytics breakdown
- **Risk Assessment:** Burnout, motivation, consistency flags
- **Coaching Recommendations:** Specific interventions
- **Progress Tracking:** Historical data + trends
- **Action Plan:** Week-by-week coaching strategy

---

## 📊 IMPLEMENTATION PRIORITY

### **Week 1: AI Integration (CRITICAL)**
- [ ] Create `neetAnalyticsAILanguageLayer.ts`
- [ ] Create `jeeAnalyticsAILanguageLayer.ts`
- [ ] Create `neetPerplexityResearch.ts`
- [ ] Create `jeePerplexityResearch.ts`
- [ ] Update `neetAnalyticsAIDescriptions.ts` to use AI
- [ ] Create `jeeAnalyticsAIDescriptions.ts` (new file)
- [ ] Test multi-model race strategy
- [ ] Validate JSON parsing + fallbacks

### **Week 2: PDF Export**
- [ ] Create `analyticsExporter.ts`
- [ ] Create `ExportButton.tsx`
- [ ] Design PDF template
- [ ] Test PDF generation
- [ ] Add to all 4 analytics pages

### **Week 3: Comparison View**
- [ ] Create `ComparisonView.tsx`
- [ ] Create `comparisonEngine.ts`
- [ ] Add to repeater analytics pages
- [ ] Test delta calculations

### **Week 4: Parent Dashboard**
- [ ] Create parent view page
- [ ] Create share button
- [ ] Test shareable links
- [ ] Add expiry logic

### **Week 5: Mentor Insights**
- [ ] Create mentor view page
- [ ] Create mentor insights engine
- [ ] Add risk assessment
- [ ] Test coaching recommendations

---

## 🔧 TECHNICAL SPECIFICATIONS

### **AI Models Used:**
- **OpenAI:** `gpt-4o-mini` (primary, fast, cost-effective)
- **Gemini:** `gemini-2.5-flash` (secondary, India-specific enrichment)
- **Perplexity:** `sonar-deep-research` (market data, real-time)

### **Execution Strategy:**
- **Race Strategy:** First successful response wins (Year 1, non-critical)
- **Consensus Strategy:** 2/3 agreement required (Year 2-3, critical)

### **Tone Transformation:**
- **NEET:** Reassuring + Honest (normalize uncertainty, no urgency)
- **JEE:** Motivational + Practical (problem-solving focus, systematic)

### **Validation Layers:**
- JSON parsing with fallbacks
- Structured description validation
- Post-processing filters (remove urgency, comparison language)
- Confidence-based filtering (low confidence = more supportive tone)

### **Caching:**
- Perplexity market data: 24h TTL
- AI descriptions: Session-based (regenerate on new attempt)

---

## 🎨 UI/UX ENHANCEMENTS

### **Export Button:**
```tsx
<button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2">
  <Download className="h-5 w-5" />
  Export Analytics (PDF)
</button>
```

### **Comparison Toggle:**
```tsx
<div className="flex items-center gap-4 mb-6">
  <button className={`px-4 py-2 rounded-lg ${view === 'current' ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>
    Current Attempt
  </button>
  <button className={`px-4 py-2 rounded-lg ${view === 'comparison' ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>
    Compare with Previous
  </button>
</div>
```

### **Share Button:**
```tsx
<button className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all flex items-center gap-2">
  <Share2 className="h-5 w-5" />
  Share with Parents
</button>
```

---

## 📝 NEXT STEPS

1. **Review this plan** - Confirm priorities and approach
2. **Start with AI Integration** - Most impactful, foundational
3. **Test thoroughly** - Ensure multi-model strategy works
4. **Iterate based on feedback** - Refine prompts and tone
5. **Roll out features incrementally** - AI → Export → Comparison → Dashboards

---

**Ready to begin implementation? Let's start with AI Integration (Week 1)!** 🚀
