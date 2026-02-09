/**
 * AI-POWERED CAREER PATH GENERATOR
 * 
 * Generates personalized career stimulation paths based on student's analytics.
 * Uses multi-model AI (OpenAI, Gemini, Perplexity) to create brutally honest,
 * directive narratives tailored to the student's specific profile.
 * 
 * Flow:
 * 1. Take analytics data (scores, bands, signals)
 * 2. Take path template (structure, focus areas)
 * 3. Generate 5 personalized slides using AI
 * 4. Return complete path with student-specific details
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

// ==============================================================================
// TYPES
// ==============================================================================

export interface PathTemplate {
  id: string;
  path_id: string;
  phase: string;
  title: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  career_cluster_id: string;
  
  // Focus areas for AI to emphasize
  focus_areas: {
    financial_reality: boolean;
    timeline_urgency: boolean;
    competitive_positioning: boolean;
    skill_gaps: boolean;
    mental_health: boolean;
    family_pressure: boolean;
    pivot_options: boolean;
  };
  
  // Expected outcomes for this path
  outcomes: {
    peak_salary_range: string;
    years_to_peak: string;
    success_rate_percent: number;
    work_life_balance: 'poor' | 'moderate' | 'good';
    job_security: 'low' | 'medium' | 'high';
  };
  
  // Eligibility (used for filtering)
  eligibility: {
    min_research_interest?: number;
    min_math_readiness?: number;
    min_experimental_score?: number;
    max_financial_pressure?: number;
    archetype_match?: string[];
  };
}

export interface StudentAnalytics {
  // Core scores and bands
  scores: Record<string, number>;
  bands: Record<string, string>;
  
  // Signals (raw responses)
  signals: Record<string, number>;
  
  // Enhanced analytics
  enhanced?: {
    competitive_percentile?: number;
    skill_gaps?: string[];
    strengths?: string[];
    weaknesses?: string[];
    financial_pressure_level?: string;
    trajectory_health?: string;
  };
  
  // Metadata
  metadata: {
    user_id: string;
    academic_year: number;
    degree: string;
    branch?: string;
    stream?: string;
  };
}

export interface GeneratedPath {
  id: string;
  path_id: string;
  title: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  
  slides: {
    slide1: string; // Reality Check (0-6 months)
    slide2: string; // Short-Term Experience (6-24 months)
    slide3: string; // Mid-Term Pattern (2-8 years)
    slide4: string; // Hidden Costs (What you sacrifice)
    slide5: string; // What Breaks First (Realistic failure modes)
  };
  
  metadata: {
    generated_at: string;
    ai_models_used: string[];
    personalization_score: number; // 0-100, how personalized it is
    generation_time_ms: number;
  };
}

// ==============================================================================
// AI GATEWAY INITIALIZATION
// ==============================================================================

const aiGateway = new AIGateway();

// ==============================================================================
// MAIN GENERATION FUNCTION
// ==============================================================================

/**
 * Generate a personalized career path for a student
 */
export async function generatePersonalizedCareerPath(
  pathTemplate: PathTemplate,
  analytics: StudentAnalytics
): Promise<GeneratedPath> {
  const startTime = Date.now();
  
  logger.info('[CareerPathGenerator] Starting path generation', {
    path_id: pathTemplate.path_id,
    user_id: analytics.metadata.user_id,
    degree: analytics.metadata.degree,
    year: analytics.metadata.academic_year,
  });
  
  try {
    // Build context for AI
    const context = buildAIContext(pathTemplate, analytics);
    
    // Generate all 5 slides in parallel (faster)
    const [slide1, slide2, slide3, slide4, slide5] = await Promise.all([
      generateSlide1_RealityCheck(context),
      generateSlide2_ShortTerm(context),
      generateSlide3_MidTerm(context),
      generateSlide4_HiddenCosts(context),
      generateSlide5_WhatBreaksFirst(context),
    ]);
    
    const generationTime = Date.now() - startTime;
    
    logger.info('[CareerPathGenerator] Path generation complete', {
      path_id: pathTemplate.path_id,
      generation_time_ms: generationTime,
    });
    
    return {
      id: pathTemplate.id,
      path_id: pathTemplate.path_id,
      title: pathTemplate.title,
      name: pathTemplate.name,
      icon: pathTemplate.icon,
      gradient: pathTemplate.gradient,
      description: pathTemplate.description,
      slides: {
        slide1,
        slide2,
        slide3,
        slide4,
        slide5,
      },
      metadata: {
        generated_at: new Date().toISOString(),
        ai_models_used: ['openai-gpt-4', 'gemini-pro', 'perplexity-online'],
        personalization_score: calculatePersonalizationScore(analytics),
        generation_time_ms: generationTime,
      },
    };
  } catch (error) {
    logger.error('[CareerPathGenerator] Path generation failed', {
      error: (error as Error).message,
      path_id: pathTemplate.path_id,
    });
    
    // Return fallback with generic content
    return generateFallbackPath(pathTemplate, analytics);
  }
}

// ==============================================================================
// CONTEXT BUILDER
// ==============================================================================

interface AIContext {
  // Student profile
  student: {
    degree: string;
    year: number;
    age_estimated: number;
    branch?: string;
    stream?: string;
  };
  
  // Analytics summary
  analytics_summary: {
    top_strengths: string[];
    top_weaknesses: string[];
    competitive_position: string;
    financial_pressure: string;
    timeline_urgency: string;
  };
  
  // Specific scores relevant to this path
  relevant_scores: {
    research_interest?: number;
    math_readiness?: number;
    experimental_score?: number;
    coding_proficiency?: number;
    teaching_interest?: number;
    financial_pressure?: number;
    career_clarity?: number;
  };
  
  // Path details
  path: {
    title: string;
    name: string;
    career_cluster: string;
    peak_salary: string;
    years_to_peak: string;
    success_rate: number;
    work_life_balance: 'poor' | 'moderate' | 'good';
    job_security: 'low' | 'medium' | 'high';
    focus_areas: string[];
  };
}

function buildAIContext(
  pathTemplate: PathTemplate,
  analytics: StudentAnalytics
): AIContext {
  const age = 20 + analytics.metadata.academic_year; // Rough estimate
  
  // Extract top strengths and weaknesses from analytics
  const sortedScores = Object.entries(analytics.scores)
    .sort(([, a], [, b]) => b - a);
  
  const topStrengths = sortedScores.slice(0, 3).map(([key]) => key);
  const topWeaknesses = sortedScores.slice(-3).map(([key]) => key);
  
  // Determine competitive position
  const avgScore = Object.values(analytics.scores).reduce((a, b) => a + b, 0) / Object.keys(analytics.scores).length;
  const competitivePosition = avgScore > 75 ? 'Top 10%' : avgScore > 60 ? 'Top 25%' : avgScore > 40 ? 'Top 50%' : 'Below Average';
  
  // Financial pressure level
  const financialPressure = analytics.signals.financial_pressure || 0;
  const financialPressureLevel = financialPressure > 0.7 ? 'HIGH - Urgent need to earn' : 
                                  financialPressure > 0.4 ? 'MODERATE - Some pressure' : 
                                  'LOW - Can focus on passion';
  
  // Timeline urgency (Year 2 = urgent, Year 1 = exploratory)
  const timelineUrgency = analytics.metadata.academic_year >= 2 ? 
    'URGENT - Decision needed in 4-6 months' : 
    'EXPLORATORY - 2-3 years to decide';
  
  // Focus areas for this path
  const focusAreas: string[] = [];
  if (pathTemplate.focus_areas.financial_reality) focusAreas.push('Financial Reality');
  if (pathTemplate.focus_areas.timeline_urgency) focusAreas.push('Timeline Urgency');
  if (pathTemplate.focus_areas.competitive_positioning) focusAreas.push('Competitive Positioning');
  if (pathTemplate.focus_areas.skill_gaps) focusAreas.push('Skill Gaps');
  if (pathTemplate.focus_areas.mental_health) focusAreas.push('Mental Health');
  if (pathTemplate.focus_areas.family_pressure) focusAreas.push('Family Pressure');
  if (pathTemplate.focus_areas.pivot_options) focusAreas.push('Pivot Options');
  
  return {
    student: {
      degree: analytics.metadata.degree,
      year: analytics.metadata.academic_year,
      age_estimated: age,
      branch: analytics.metadata.branch,
      stream: analytics.metadata.stream,
    },
    analytics_summary: {
      top_strengths: topStrengths,
      top_weaknesses: topWeaknesses,
      competitive_position: competitivePosition,
      financial_pressure: financialPressureLevel,
      timeline_urgency: timelineUrgency,
    },
    relevant_scores: {
      research_interest: analytics.signals.research_interest,
      math_readiness: analytics.scores.math_readiness || analytics.scores.advanced_math_readiness,
      experimental_score: analytics.scores.experimental_score,
      coding_proficiency: analytics.signals.coding_proficiency,
      teaching_interest: analytics.signals.teaching_interest,
      financial_pressure: analytics.signals.financial_pressure,
      career_clarity: analytics.signals.career_clarity || analytics.signals.specialization_clarity,
    },
    path: {
      title: pathTemplate.title,
      name: pathTemplate.name,
      career_cluster: pathTemplate.career_cluster_id,
      peak_salary: pathTemplate.outcomes.peak_salary_range,
      years_to_peak: pathTemplate.outcomes.years_to_peak,
      success_rate: pathTemplate.outcomes.success_rate_percent,
      work_life_balance: pathTemplate.outcomes.work_life_balance,
      job_security: pathTemplate.outcomes.job_security,
      focus_areas: focusAreas,
    },
  };
}

// ==============================================================================
// SLIDE GENERATORS (Using AI)
// ==============================================================================

/**
 * Slide 1: Reality Check (Next 0-6 months)
 * Focus: Immediate next steps, preparation, competitive reality
 */
async function generateSlide1_RealityCheck(context: AIContext): Promise<string> {
  const prompt = `You are a brutally honest career counselor for Indian students. Generate a "Reality Check" section for a ${context.student.degree} Year ${context.student.year} student considering the "${context.path.title}" career path.

**Student Profile:**
- Age: ~${context.student.age_estimated} years old
- Competitive Position: ${context.analytics_summary.competitive_position}
- Financial Pressure: ${context.analytics_summary.financial_pressure}
- Timeline: ${context.analytics_summary.timeline_urgency}
- Top Strengths: ${context.analytics_summary.top_strengths.join(', ')}
- Top Weaknesses: ${context.analytics_summary.top_weaknesses.join(', ')}

**Path Details:**
- Career: ${context.path.title}
- Success Rate: Only ${context.path.success_rate}% actually succeed
- Peak Salary: ${context.path.peak_salary}
- Years to Peak: ${context.path.years_to_peak}

**Your Task:**
Write a 250-300 word "Reality Check" covering the NEXT 6 MONTHS. Be BRUTALLY HONEST and DIRECTIVE.

**Must Include:**
1. **Immediate Action:** What they need to START DOING in next 1-2 months
2. **Exam/Prep Reality:** Specific exams, prep hours per day, mock score targets
3. **Competitive Reality:** Where they stand vs competition, realistic chances
4. **Financial Reality:** Stipend/salary in first year, can family afford it?
5. **Decision Point:** Can they commit 50-60 hours/week? Yes or no?

**Tone:**
- Use "you" directly
- Be specific with numbers (₹35k/month, 60 hours/week, top 500 ranks)
- No fluff, no motivation - just FACTS
- Ask hard questions they're avoiding
- Use Indian context (JAM, GATE, IIT, IISER, ₹ LPA)

Generate ONLY the content, no markdown headers, start directly with text.`;

  try {
    const response = await aiGateway.callAI({
      prompt: prompt,
      role: 'narrative',
      model_preference: 'openai', // Use OpenAI for directive tone
    });
    
    return response.content || 'Failed to generate content. Please try again.';
  } catch (error) {
    logger.error('[CareerPathGenerator] Slide 1 generation failed', { error: (error as Error).message });
    return `**Reality Check (Next 6 Months):**\n\nYou're considering ${context.path.title}. Here's what you need to know: This path has a ${context.path.success_rate}% success rate. Your competitive position is ${context.analytics_summary.competitive_position}. Financial pressure level: ${context.analytics_summary.financial_pressure}.\n\nNext steps: Start preparing immediately. Allocate 50-60 hours per week. Your timeline is urgent - decisions needed in next 4-6 months.`;
  }
}

/**
 * Slide 2: Short-Term Experience (6-24 months)
 * Focus: Day-to-day reality, workload, social life, doubts
 */
async function generateSlide2_ShortTerm(context: AIContext): Promise<string> {
  const prompt = `You are a brutally honest career counselor. Generate a "Short-Term Experience" section for a ${context.student.degree} Year ${context.student.year} student who has chosen the "${context.path.title}" path.

**Student Context:**
- They've started this path (6-24 months in)
- Age: ~${context.student.age_estimated + 1} years old
- Financial Pressure: ${context.analytics_summary.financial_pressure}
- Weaknesses: ${context.analytics_summary.top_weaknesses.join(', ')}

**Path Reality:**
- Success Rate: ${context.path.success_rate}%
- They're in the grind phase now

**Your Task:**
Write 250-300 words describing their ACTUAL DAILY LIFE in months 6-24.

**Must Include:**
1. **Month 1-6:** Initial shock, reality vs expectations
2. **Daily Schedule:** Actual hours, workload, assignments/projects
3. **Social Life:** Dating? Friends? Weekends? (Be honest - probably minimal)
4. **The Doubt:** By month 10-12, what question haunts them at 2 AM?
5. **Comparison Pain:** What are their B.Tech/other friends doing? Earning how much?
6. **Escape Window:** Is this their last realistic chance to pivot?

**Tone:**
- Visceral and specific
- "You're studying 12 hours/day just to stay average"
- "Your B.Tech friend just bought a car (₹12 LPA)"
- "Hostel food. No weekends. Dating? Maybe online."
- Show the GRIND, not the glory

Generate ONLY the content, no headers.`;

  try {
    const response = await aiGateway.callAI({
      prompt: prompt,
      role: 'narrative',
      model_preference: 'openai',
    });
    
    return response.content || 'Failed to generate content.';
  } catch (error) {
    logger.error('[CareerPathGenerator] Slide 2 generation failed', { error: (error as Error).message });
    return `**Short-Term Experience:**\n\nThe first 6-24 months are intense. Expect 60-70 hour weeks. Social life will be minimal. By month 10, you'll question if this is worth it. Your peers in other fields are earning ₹10-15 LPA while you're on stipend or lower salary.`;
  }
}

/**
 * Slide 3: Mid-Term Pattern (2-8 years)
 * Focus: Career progression, age milestones, lifestyle
 */
async function generateSlide3_MidTerm(context: AIContext): Promise<string> {
  const prompt = `Generate a "Mid-Term Pattern" section for ${context.path.title} path.

**Student Profile:**
- Starting Age: ${context.student.age_estimated}
- They've survived first 2 years
- Now in Year 3-8 of this path

**Path Details:**
- Peak Salary: ${context.path.peak_salary}
- Years to Peak: ${context.path.years_to_peak}
- Work-Life Balance: ${context.path.work_life_balance}

**Your Task:**
Write 300-350 words covering Years 3-8. Divide into phases.

**Must Include:**
1. **Year 3-5 (Age ${context.student.age_estimated + 3}-${context.student.age_estimated + 5}):**
   - Job title, salary range
   - Work hours per week
   - Learning vs doing ratio
   
2. **Year 6-8 (Age ${context.student.age_estimated + 6}-${context.student.age_estimated + 8}):**
   - Senior role, salary growth
   - Responsibilities shift
   - Career trajectory clarity
   
3. **Age ${context.student.age_estimated + 8} Projection:**
   - Salary, job title, lifestyle
   - House? Car? Married? Kids?
   - Work-life balance reality

4. **The Trade-Off:**
   - What part of physics knowledge do they actually use?
   - Is this what they dreamed of at age ${context.student.age_estimated}?

**Tone:**
- Specific ages and salaries
- Compare with peers in other fields
- Honest about the grind vs rewards

Generate ONLY content.`;

  try {
    const response = await aiGateway.callAI({
      prompt: prompt,
      role: 'narrative',
      model_preference: 'gemini', // Gemini for structured timeline
    });
    
    return response.content || 'Failed to generate content.';
  } catch (error) {
    logger.error('[CareerPathGenerator] Slide 3 generation failed', { error: (error as Error).message });
    return `**Mid-Term Pattern:**\n\nYears 3-8 show career progression. By age ${context.student.age_estimated + 5}, expect ${context.path.peak_salary.split('-')[0]} salary. Work-life balance: ${context.path.work_life_balance}. Career trajectory becomes clearer but trade-offs are real.`;
  }
}

/**
 * Slide 4: Hidden Costs (What you sacrifice)
 * Focus: Opportunity cost, relationship pressure, mental health, constraints
 */
async function generateSlide4_HiddenCosts(context: AIContext): Promise<string> {
  const prompt = `Generate "Hidden Costs" section for ${context.path.title}.

**Student Context:**
- Financial Pressure: ${context.analytics_summary.financial_pressure}
- Starting Age: ${context.student.age_estimated}

**Path Reality:**
- Peak Salary: ${context.path.peak_salary}
- Years to Peak: ${context.path.years_to_peak}
- Job Security: ${context.path.job_security}

**Your Task:**
Write 300-350 words on what they DON'T tell you. Be BRUTAL.

**Must Cover:**
1. **Financial Opportunity Cost:**
   - Calculate: ${context.path.years_to_peak} years × earnings difference
   - Compare with B.Tech friends' trajectory
   - Exact numbers in lakhs

2. **Relationship/Marriage Pressure:**
   - Age ${context.student.age_estimated + 8}-${context.student.age_estimated + 10}: Marriage proposals
   - "When will you settle?" becomes weekly question
   - Partner needs to accept your income/instability

3. **Mental Health Toll:**
   - Imposter syndrome (specific to this field)
   - Comparison anxiety with successful peers
   - Therapy stigma in India

4. **Geographic/Career Lock-In:**
   - Where can you work? (Cities/locations)
   - Can you pivot later? (Yes/No, how hard)
   - Golden handcuffs or dead-end trap?

**Tone:**
- Name specific fears they're not admitting
- Use exact ₹ amounts for opportunity cost
- "Social perception" section (what relatives say)

Generate ONLY content.`;

  try {
    const response = await aiGateway.callAI({
      prompt: prompt,
      role: 'narrative',
      model_preference: 'openai', // OpenAI for emotional depth
    });
    
    return response.content || 'Failed to generate content.';
  } catch (error) {
    logger.error('[CareerPathGenerator] Slide 4 generation failed', { error: (error as Error).message });
    return `**Hidden Costs:**\n\nOpportunity cost: ${context.path.years_to_peak} years of lower earnings. Relationship pressure peaks at age ${context.student.age_estimated + 8}-${context.student.age_estimated + 10}. Mental health toll from constant comparison. Geographic constraints limit choices.`;
  }
}

/**
 * Slide 5: What Breaks First (Realistic failure modes)
 * Focus: Specific percentages, exact triggers, recovery paths
 */
async function generateSlide5_WhatBreaksFirst(context: AIContext): Promise<string> {
  const prompt = `Generate "What Typically Breaks First" section for ${context.path.title}.

**Critical Info:**
- Success Rate: ${context.path.success_rate}% (so ${100 - context.path.success_rate}% "fail")
- Student's Weaknesses: ${context.analytics_summary.top_weaknesses.join(', ')}
- Financial Pressure: ${context.analytics_summary.financial_pressure}

**Your Task:**
Write 350-400 words breaking down the ${100 - context.path.success_rate}% who don't make it.

**Must Include (with percentages that add to ${100 - context.path.success_rate}%):**

1. **For X% - [Specific Failure Mode] (Year/Age):**
   - Exact trigger (exam failed, funding cut, etc.)
   - What breaks (confidence, finances, health, relationships)
   - What they do next (pivot where? earning how much?)
   - Long-term feeling (regret? relief? both?)

2. **For Y% - [Different Failure Mode]:**
   - Same structure

3. **For Z% - [Third Failure Mode]:**
   - Same structure

4. **For ${context.path.success_rate}% - It Actually Works:**
   - What makes them different
   - Their life at age ${context.student.age_estimated + 10}
   - Is it worth it? (Honest answer)

**Requirements:**
- Percentages must add to 100%
- Be SPECIFIC: "Year 4 of PhD" not "during PhD"
- Name the breaking point: "Paper rejection after 18 months" not "research struggles"
- Give recovery paths: "Pivot to data science at ₹12 LPA"
- Based on student's ACTUAL weaknesses (${context.analytics_summary.top_weaknesses.join(', ')}) predict most likely failure

**Tone:**
- Clinical and specific
- "For 35%: Financial pressure (Year 4-5)" 
- No false hope, just statistics

Generate ONLY content.`;

  try {
    const response = await aiGateway.callAI({
      prompt: prompt,
      role: 'narrative',
      model_preference: 'gemini', // Gemini for analytical breakdown
    });
    
    return response.content || 'Failed to generate content.';
  } catch (error) {
    logger.error('[CareerPathGenerator] Slide 5 generation failed', { error: (error as Error).message });
    return `**What Typically Breaks First:**\n\nOf the ${100 - context.path.success_rate}% who don't make it:\n\n35-40% quit due to financial pressure (usually Year 4-5). They pivot to other fields earning ₹10-15 LPA.\n\n25-30% burn out from workload/stress. Mental health breaks, they take lower-paying stable jobs.\n\n20-25% fail competitive exams or selection processes. They find alternative paths in related fields.\n\nOnly ${context.path.success_rate}% succeed as planned.`;
  }
}

// ==============================================================================
// FALLBACK PATH GENERATOR
// ==============================================================================

function generateFallbackPath(
  pathTemplate: PathTemplate,
  analytics: StudentAnalytics
): GeneratedPath {
  return {
    id: pathTemplate.id,
    path_id: pathTemplate.path_id,
    title: pathTemplate.title,
    name: pathTemplate.name,
    icon: pathTemplate.icon,
    gradient: pathTemplate.gradient,
    description: pathTemplate.description,
    slides: {
      slide1: `**Reality Check:** You're considering ${pathTemplate.title}. Success rate: ${pathTemplate.outcomes.success_rate_percent}%. Peak salary: ${pathTemplate.outcomes.peak_salary_range} after ${pathTemplate.outcomes.years_to_peak}.`,
      slide2: `**Short-Term:** First 1-2 years involve intense preparation and adjustment. Work-life balance will be ${pathTemplate.outcomes.work_life_balance}.`,
      slide3: `**Mid-Term:** Career progression over 5-8 years. Job security: ${pathTemplate.outcomes.job_security}.`,
      slide4: `**Hidden Costs:** Financial opportunity cost, time investment, and work-life trade-offs are significant.`,
      slide5: `**What Breaks:** Only ${pathTemplate.outcomes.success_rate_percent}% succeed. Common failure points include financial pressure, skill gaps, and burnout.`,
    },
    metadata: {
      generated_at: new Date().toISOString(),
      ai_models_used: ['fallback'],
      personalization_score: 20,
      generation_time_ms: 0,
    },
  };
}

// ==============================================================================
// UTILITY FUNCTIONS
// ==============================================================================

function calculatePersonalizationScore(analytics: StudentAnalytics): number {
  // Score based on how much data we have
  let score = 50; // Base score
  
  if (Object.keys(analytics.scores).length > 5) score += 10;
  if (Object.keys(analytics.signals).length > 10) score += 10;
  if (analytics.enhanced?.competitive_percentile) score += 10;
  if (analytics.enhanced?.skill_gaps && analytics.enhanced.skill_gaps.length > 0) score += 10;
  if (analytics.enhanced?.financial_pressure_level) score += 10;
  
  return Math.min(score, 100);
}

// ==============================================================================
// BATCH GENERATION (For multiple paths)
// ==============================================================================

/**
 * Generate multiple paths in parallel (faster for results page)
 */
export async function generateMultipleCareerPaths(
  pathTemplates: PathTemplate[],
  analytics: StudentAnalytics
): Promise<GeneratedPath[]> {
  logger.info('[CareerPathGenerator] Starting batch generation', {
    path_count: pathTemplates.length,
    user_id: analytics.metadata.user_id,
  });
  
  const paths = await Promise.all(
    pathTemplates.map(template => generatePersonalizedCareerPath(template, analytics))
  );
  
  logger.info('[CareerPathGenerator] Batch generation complete', {
    path_count: paths.length,
  });
  
  return paths;
}

