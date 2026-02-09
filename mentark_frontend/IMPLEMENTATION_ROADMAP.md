# 🗺️ Mentark Multimodal Implementation Roadmap

## Overview

**Timeline**: 6 weeks  
**Goal**: Zero-failure, high-quality AI system  
**Approach**: Phased implementation with testing at each stage

---

## 📅 Phase 1: Foundation (Week 1-2)

### **Week 1: Schema & Validation**

#### Day 1-2: Schema Enforcement
- [ ] Install Zod library
- [ ] Define universal schemas for:
  - Analytics dashboard outputs
  - Career path explanations
  - Simulation slides
  - Discovery outputs
- [ ] Create schema validation middleware
- [ ] Test with all existing outputs

#### Day 3-4: Repair Agent
- [ ] Implement repair agent using `gemini-2.5-flash-lite`
- [ ] Create `fix_json` prompt template
- [ ] Add repair logic to AI Gateway
- [ ] Test repair on malformed JSON samples

#### Day 5: Math-Logic Separation
- [ ] Audit all prompts for calculation instructions
- [ ] Add "FORBIDDEN from recalculating" constraint
- [ ] Ensure all calculations done in backend
- [ ] Inject calculated data as immutable facts
- [ ] Test with sample analytics

**Deliverables:**
- ✅ Zod schemas for all outputs
- ✅ Repair agent functional
- ✅ Math injection pattern implemented

---

### **Week 2: State & Research**

#### Day 1-2: State Container
- [ ] Design state object structure
- [ ] Implement Redis state storage
- [ ] Add state retrieval to all simulation prompts
- [ ] Test state preservation across model switches

#### Day 3-4: Perplexity Layer 0
- [ ] Implement location-aware routing
- [ ] Add location extraction from user profile
- [ ] Create location-specific cache keys
- [ ] Test with major cities (Pune, Mumbai, Bangalore)

#### Day 5: Pre-Generated Fallbacks
- [ ] Identify all cohorts (degree × year × location)
- [ ] Generate fallback content for top 20 cohorts
- [ ] Store in Redis with long TTL
- [ ] Test fallback retrieval

**Deliverables:**
- ✅ State container functional
- ✅ Perplexity Layer 0 operational
- ✅ Pre-generated fallbacks ready

---

## 📅 Phase 2: Quality & UX (Week 3-4)

### **Week 3: Parallel Execution & Consensus**

#### Day 1-2: Parallel Execution
- [ ] Implement Promise.allSettled pattern
- [ ] Add race strategy (first valid wins)
- [ ] Test with analytics dashboard
- [ ] Measure latency improvements

#### Day 3-4: Consensus Mechanism
- [ ] Implement 2/3 agreement logic
- [ ] Add key element extraction
- [ ] Create rule-based fusion
- [ ] Test with critical slides

#### Day 5: Model Mapping Updates
- [ ] Update aiGateway.ts with all new models
- [ ] Map future models to current models
- [ ] Test model routing
- [ ] Verify fallback chains

**Deliverables:**
- ✅ Parallel execution working
- ✅ Consensus mechanism functional
- ✅ All models mapped correctly

---

### **Week 4: UX Enhancements**

#### Day 1-2: Skeleton UI
- [ ] Design skeleton components
- [ ] Implement for analytics pages
- [ ] Implement for simulation pages
- [ ] Test loading states

#### Day 3-4: Streaming Responses
- [ ] Implement streaming in AI Gateway
- [ ] Add streaming to frontend
- [ ] Test with long responses
- [ ] Add "stall" messages

#### Day 5: Location-Aware UI
- [ ] Add location display in UI
- [ ] Show location-specific data
- [ ] Test with different locations
- [ ] Verify cache behavior

**Deliverables:**
- ✅ Skeleton UI implemented
- ✅ Streaming functional
- ✅ Location-aware UI working

---

## 📅 Phase 3: Optimization (Week 5-6)

### **Week 5: Emotional Intelligence**

#### Day 1-2: Emotional State Detection
- [ ] Implement emotional state extraction
- [ ] Add to user profile
- [ ] Include in ARK prompts
- [ ] Test tone adjustments

#### Day 3-4: ARK Enhancement
- [ ] Add full journey history to ARK
- [ ] Include emotional context
- [ ] Test personalized ARKs
- [ ] Verify state container integration

#### Day 5: Per-User Auto-Tuning
- [ ] Implement failure tracking per user
- [ ] Add success rate tracking
- [ ] Create auto-tuning logic
- [ ] Test with sample users

**Deliverables:**
- ✅ Emotional state detection working
- ✅ ARK enhanced with context
- ✅ Auto-tuning functional

---

### **Week 6: Monitoring & Polish**

#### Day 1-2: Enhanced Monitoring
- [ ] Add model usage tracking
- [ ] Implement cost tracking
- [ ] Create health dashboards
- [ ] Set up alerts

#### Day 3-4: Performance Optimization
- [ ] Optimize cache TTLs
- [ ] Fine-tune timeouts
- [ ] Optimize parallel execution
- [ ] Test under load

#### Day 5: Documentation & Testing
- [ ] Document all model assignments
- [ ] Create testing checklist
- [ ] Run end-to-end tests
- [ ] Prepare deployment

**Deliverables:**
- ✅ Monitoring operational
- ✅ Performance optimized
- ✅ Documentation complete

---

## 🎯 Success Criteria

### **Reliability**
- [ ] 99.99%+ success rate
- [ ] Zero invalid data (schema validation)
- [ ] Zero context loss (state container)
- [ ] Zero empty responses (fallbacks)

### **Quality**
- [ ] Schema compliance: 100%
- [ ] Math accuracy: 100%
- [ ] Consensus agreement: 85%+
- [ ] User satisfaction: 4.5+ stars

### **Performance**
- [ ] P50 latency: < 1s
- [ ] P95 latency: < 2s
- [ ] P99 latency: < 3s
- [ ] Zero perceived failures

### **Cost**
- [ ] Year 1: ~$0.08/session
- [ ] Year 2: ~$0.12/session
- [ ] Year 3: ~$0.20/session
- [ ] Year 4: ~$0.28/session

---

## 📊 Testing Plan

### **Unit Tests**
- Schema validation
- Repair agent
- State container
- Model routing

### **Integration Tests**
- End-to-end analytics flow
- End-to-end simulation flow
- Fallback chain testing
- Consensus mechanism testing

### **Load Tests**
- Concurrent user testing
- Rate limit testing
- Cache performance
- Cost tracking

### **User Acceptance Tests**
- Quality assessment
- Latency perception
- Error handling
- Fallback experience

---

## 🚨 Risk Mitigation

### **Risk 1: Model Availability**
- **Mitigation**: Multiple fallback models
- **Monitoring**: Track model availability
- **Action**: Auto-disable failing models

### **Risk 2: Cost Overruns**
- **Mitigation**: Aggressive caching
- **Monitoring**: Real-time cost tracking
- **Action**: Auto-throttle expensive models

### **Risk 3: Quality Degradation**
- **Mitigation**: Consensus for critical content
- **Monitoring**: Quality metrics
- **Action**: Auto-adjust model selection

### **Risk 4: Latency Spikes**
- **Mitigation**: Skeleton UI + streaming
- **Monitoring**: P95/P99 latency
- **Action**: Auto-fallback to cached

---

## 📈 Expected Outcomes

### **Week 2 (Foundation)**
- Schema validation working
- Repair agent functional
- State container operational
- Basic fallbacks ready

### **Week 4 (Quality)**
- Parallel execution working
- Consensus mechanism functional
- Skeleton UI implemented
- Streaming operational

### **Week 6 (Optimization)**
- Full system operational
- Monitoring in place
- Performance optimized
- Ready for production

---

**This roadmap ensures systematic, tested implementation of the zero-failure multimodal strategy.**
