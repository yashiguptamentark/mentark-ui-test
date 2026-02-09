# 🧪 Perplexity Models Testing Guide

## Quick Start

### 1. **Test All Models**
```bash
# Start your development server
npm run dev

# In another terminal, test all Perplexity models
curl http://localhost:3000/api/test-perplexity
```

Or visit in browser:
```
http://localhost:3000/api/test-perplexity
```

### 2. **Expected Response**
The endpoint will test all 4 Perplexity models:
- `sonar` - Quick factual queries
- `sonar-pro` - Complex queries with grounding
- `sonar-reasoning-pro` - Multi-step reasoning
- `sonar-deep-research` - Comprehensive research

### 3. **Response Format**
```json
{
  "success": true,
  "summary": {
    "totalModels": 4,
    "successful": 4,
    "failed": 0,
    "averageLatency": 2500,
    "bestModel": "sonar-pro",
    "recommendations": {
      "Quick Factual Queries": "sonar",
      "Multi-Step Reasoning": "sonar-reasoning-pro",
      "Comprehensive Research": "sonar-deep-research"
    }
  },
  "results": [
    {
      "model": "sonar",
      "category": "search",
      "useCase": "quickFactual",
      "success": true,
      "latency": 1200,
      "contentLength": 450,
      "tokenUsage": {
        "input": 150,
        "output": 300
      },
      "quality": {
        "hasJson": true,
        "hasCitations": true,
        "hasStructuredOutput": true,
        "responseQuality": "good"
      }
    },
    // ... more results
  ],
  "recommendations": {
    "forQuickQueries": "sonar",
    "forComplexQueries": "sonar-pro",
    "forReasoningTasks": "sonar-reasoning-pro",
    "forDeepResearch": "sonar-deep-research"
  }
}
```

---

## Model Comparison

### **sonar** (Lightweight Search)
- **Speed**: ⚡⚡⚡⚡⚡ (Fastest)
- **Cost**: 💰💰💰💰💰 (Cheapest)
- **Quality**: ⭐⭐⭐ (Good for simple queries)
- **Best For**: Quick lookups, simple facts
- **Example**: "What's the average salary for software engineers in India?"

### **sonar-pro** (Advanced Search)
- **Speed**: ⚡⚡⚡⚡ (Fast)
- **Cost**: 💰💰💰 (Moderate)
- **Quality**: ⭐⭐⭐⭐ (Excellent with citations)
- **Best For**: Complex queries, career research, market data
- **Example**: "Research career progression for CSE graduates in India with current market trends"

### **sonar-reasoning-pro** (Reasoning with CoT)
- **Speed**: ⚡⚡⚡ (Moderate)
- **Cost**: 💰💰 (Higher)
- **Quality**: ⭐⭐⭐⭐⭐ (Excellent for reasoning)
- **Best For**: Multi-step analysis, strategic planning, trade-offs
- **Example**: "Analyze step-by-step career paths for a Year 3 CSE student with high financial pressure"

### **sonar-deep-research** (Comprehensive Research)
- **Speed**: ⚡⚡ (Slower)
- **Cost**: 💰 (Highest)
- **Quality**: ⭐⭐⭐⭐⭐ (Comprehensive reports)
- **Best For**: Detailed reports, exhaustive research, comprehensive analysis
- **Example**: "Generate comprehensive report on Indian tech job market in 2025 with all trends and projections"

---

## Integration Checklist

### ✅ Phase 1: Testing (Current)
- [x] Create test endpoint `/api/test-perplexity`
- [x] Test all 4 models
- [x] Compare performance
- [ ] Review test results
- [ ] Determine best models for each use case

### ⏳ Phase 2: Integration
- [ ] Integrate `sonar-pro` for Year 3-4 career paths
- [ ] Integrate `sonar` for quick salary lookups
- [ ] Integrate `sonar-reasoning-pro` for NEET/JEE 12th and Repeater
- [ ] Integrate `sonar-deep-research` for optional deep research

### ⏳ Phase 3: Optimization
- [ ] Implement caching for Perplexity responses
- [ ] Add cost tracking
- [ ] Monitor usage patterns
- [ ] Optimize model selection

---

## Use Case Recommendations

### **Career Path Explanations (Year 3-4)**
```typescript
// Use sonar-pro for current job market data
const marketData = await aiGateway.callAI({
  role: 'explanation',
  prompt: `Research current job market for ${role} in India in 2025`,
  provider: 'perplexity',
  model: 'sonar-pro',
});
```

### **Simulation Slides (Critical)**
```typescript
// Use sonar for quick salary lookups
const salaryData = await aiGateway.callAI({
  role: 'explanation',
  prompt: `What are current salary ranges for ${role} in ${location}?`,
  provider: 'perplexity',
  model: 'sonar',
});
```

### **NEET/JEE Strategic Planning**
```typescript
// Use sonar-reasoning-pro for multi-step analysis
const strategicPlan = await aiGateway.callAI({
  role: 'explanation',
  prompt: `Analyze step-by-step improvement strategy for ${examType} repeater...`,
  provider: 'perplexity',
  model: 'sonar-reasoning-pro',
});
```

### **Deep Career Research (Optional)**
```typescript
// Use sonar-deep-research for comprehensive reports
const research = await performDeepCareerResearch({
  role_title: 'Software Engineer',
  career_environment: 'Strongly Aligned',
  branch: 'CSE'
});
```

---

## Troubleshooting

### **API Key Not Set**
```
Error: PERPLEXITY_API_KEY environment variable is not set
```
**Solution**: Add `PERPLEXITY_API_KEY` to your `.env.local` file

### **Model Not Found**
```
Error: Model 'sonar-xyz' not found
```
**Solution**: Use one of the supported models:
- `sonar`
- `sonar-pro`
- `sonar-reasoning-pro`
- `sonar-deep-research`

### **Rate Limit Exceeded**
```
Error: Rate limit exceeded
```
**Solution**: 
- Implement caching
- Use fallback to Gemini/OpenAI
- Reduce request frequency

---

## Next Steps

1. **Run the test**: `GET /api/test-perplexity`
2. **Review results**: Check which models work best
3. **Integrate**: Add Perplexity to appropriate use cases
4. **Monitor**: Track usage and costs
5. **Optimize**: Adjust based on real-world performance

---

## Notes

- Perplexity models are **enrichment layers**, not primary outputs
- Always have **fallback** to Gemini/OpenAI
- **Cache** Perplexity responses (research doesn't change frequently)
- Use Perplexity for **current, real-world data**
- Perplexity excels at **grounding with citations**
