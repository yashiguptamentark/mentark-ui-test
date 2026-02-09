/**
 * M.Sc/M.Tech vs Job Decision Slide Template
 * 
 * Purpose: ROI analysis, decision clarity
 * Used in: Year 3 paths that involve M.Sc/M.Tech decision
 */

export interface MastersVsJobSlideContext {
  pathName: string;
  financialReadiness: string; // 'high' | 'medium' | 'low'
  familySupport: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  executionReliability: string;
  age: number;
  degreeType?: 'computer_science' | 'biotechnology' | 'mathematics' | 'physics';
  mastersType?: 'msc' | 'mtech'; // M.Sc or M.Tech
}

export const mastersVsJobSlideTemplate = {
  type: 'masters_vs_job' as const,
  heading: 'M.Sc/M.Tech vs Direct Job',
  subheading: 'ROI Analysis for You',
  emoji: '⚖️',
  
  buildPrompt(context: MastersVsJobSlideContext): string {
    const mastersType = context.mastersType || 'msc';
    const mastersName = mastersType === 'mtech' ? 'M.Tech' : 'M.Sc';
    const degreeName = context.degreeType === 'computer_science' ? 'B.Sc Computer Science' :
                       context.degreeType === 'biotechnology' ? 'B.Sc Biotechnology' :
                       context.degreeType === 'mathematics' ? 'B.Sc Mathematics' :
                       context.degreeType === 'physics' ? 'B.Sc Physics' : 'B.Sc';
    
    // Cost varies by degree type
    const costRange = context.degreeType === 'computer_science' ? '₹1-3L' :
                     context.degreeType === 'biotechnology' ? '₹1.5-4L' :
                     context.degreeType === 'mathematics' ? '₹1-2.5L' :
                     context.degreeType === 'physics' ? '₹1-3L' : '₹1-3L';
    
    return `Provide a detailed ROI analysis comparing ${mastersName} vs direct job entry for the ${context.pathName} path.

STUDENT CONTEXT:
- Degree: ${degreeName}
- Age: ${context.age}
- Financial readiness: ${context.financialReadiness}
- Family support: ${context.familySupport}
- Income urgency: ${context.incomeUrgency}
- Execution reliability: ${context.executionReliability}

PATH: ${context.pathName}

CRITICAL RULES:
- Calculate actual ROI (cost vs salary increase vs time)
- Use real Indian numbers (${mastersName} cost: ${costRange}, duration: 2 years)
- Compare salary progression: ${mastersName} path vs Direct job path
- Address their specific financial situation (${context.financialReadiness}, ${context.familySupport})
- Show break-even point
- Consider their income urgency (${context.incomeUrgency})
- Be brutally honest about when ${mastersName} makes sense vs when it doesn't
- Include GATE/JAM prep costs and time if relevant

COVER (350-400 words):
1. **${mastersName} Path:** Cost (${costRange}), duration (2 years), starting salary after ${mastersName} (₹ LPA)
2. **Direct Job Path:** Starting salary now (₹ LPA), progression over 2 years
3. **ROI Calculation:** When do you break even? (consider lost income + cost)
4. **Financial Fit:** Given YOUR financial readiness (${context.financialReadiness}) and family support (${context.familySupport}), can you afford ${mastersName}?
5. **Income Urgency:** Given YOUR income urgency (${context.incomeUrgency}), does 2-year delay make sense?
6. **Decision Framework:** When does ${mastersName} make sense? When doesn't it?

TONE:
- Analytical and honest
- Specific with numbers
- Address their financial constraints
- No generic advice - personalize it
- Realistic about ROI

Use GPT-4o for critical financial analysis.`;
  },
  
  generateStats(context: MastersVsJobSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Readiness', value: context.financialReadiness.toUpperCase(), icon: '💰' },
      { label: 'Income Urgency', value: context.incomeUrgency.toUpperCase(), icon: '⏰' },
      { label: 'Family Support', value: context.familySupport.toUpperCase(), icon: '👨‍👩‍👧‍👦' },
    ];
  },
  
  generateCallout(context: MastersVsJobSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    const mastersName = (context.mastersType || 'msc') === 'mtech' ? 'M.Tech' : 'M.Sc';
    if (context.financialReadiness === 'low' && context.incomeUrgency === 'high') {
      return {
        type: 'warning',
        text: `With low financial readiness and high income urgency, direct job entry may be more practical than ${mastersName}.`
      };
    }
    if (context.financialReadiness === 'high' && context.familySupport === 'high') {
      return {
        type: 'info',
        text: `With strong financial support, ${mastersName} can be a good investment if you want deeper specialization.`
      };
    }
    return undefined;
  }
};

