/**
 * M.Pharm vs Job Decision Slide Template
 * 
 * Purpose: ROI analysis, decision clarity
 * Used in: Year 3-4 paths that involve M.Pharm decision
 */

export interface MPharmVsJobSlideContext {
  pathName: string;
  financialReadiness: string; // 'high' | 'medium' | 'low'
  familySupport: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  executionReliability: string;
  age: number;
}

export const mpharmVsJobSlideTemplate = {
  type: 'mpharm_vs_job' as const,
  heading: 'M.Pharm vs Direct Job',
  subheading: 'ROI Analysis for You',
  emoji: '⚖️',
  
  buildPrompt(context: MPharmVsJobSlideContext): string {
    return `Provide a detailed ROI analysis comparing M.Pharm vs direct job entry for the ${context.pathName} path.

STUDENT CONTEXT:
- Age: ${context.age}
- Financial readiness: ${context.financialReadiness}
- Family support: ${context.familySupport}
- Income urgency: ${context.incomeUrgency}
- Execution reliability: ${context.executionReliability}

PATH: ${context.pathName}

CRITICAL RULES:
- Calculate actual ROI (cost vs salary increase vs time)
- Use real Indian numbers (M.Pharm cost: ₹2-5L, duration: 2 years)
- Compare salary progression: M.Pharm path vs Direct job path
- Address their specific financial situation (${context.financialReadiness}, ${context.familySupport})
- Show break-even point
- Consider their income urgency (${context.incomeUrgency})
- Be brutally honest about when M.Pharm makes sense vs when it doesn't

COVER (350-400 words):
1. **M.Pharm Path:** Cost (₹2-5L), duration (2 years), starting salary after M.Pharm (₹ LPA)
2. **Direct Job Path:** Starting salary now (₹ LPA), progression over 2 years
3. **ROI Calculation:** When do you break even? (consider lost income + cost)
4. **Financial Fit:** Given YOUR financial readiness (${context.financialReadiness}) and family support (${context.familySupport}), can you afford M.Pharm?
5. **Income Urgency:** Given YOUR income urgency (${context.incomeUrgency}), does 2-year delay make sense?
6. **Decision Framework:** When does M.Pharm make sense? When doesn't it?

TONE:
- Analytical and honest
- Specific with numbers
- Address their financial constraints
- No generic advice - personalize it
- Realistic about ROI

Use GPT-4o for critical financial analysis.`;
  },
  
  generateStats(context: MPharmVsJobSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Readiness', value: context.financialReadiness.toUpperCase(), icon: '💰' },
      { label: 'Income Urgency', value: context.incomeUrgency.toUpperCase(), icon: '⏰' },
      { label: 'Family Support', value: context.familySupport.toUpperCase(), icon: '👨‍👩‍👧‍👦' },
    ];
  },
  
  generateCallout(context: MPharmVsJobSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialReadiness === 'low' && context.incomeUrgency === 'high') {
      return {
        type: 'warning',
        text: 'With low financial readiness and high income urgency, direct job entry may be more practical than M.Pharm.'
      };
    }
    if (context.financialReadiness === 'high' && context.familySupport === 'high') {
      return {
        type: 'info',
        text: 'With strong financial support, M.Pharm can be a good investment if you want deeper specialization.'
      };
    }
    return undefined;
  }
};


