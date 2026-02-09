/**
 * Financial Reality Slide Template
 * 
 * Purpose: Salary, ROI, financial timeline
 * Used in: Year 3-4 paths
 */

export interface FinancialRealitySlideContext {
  pathName: string;
  financialPressure: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  familySupport: string; // 'high' | 'medium' | 'low'
  age?: number;
  isMPharmPath?: boolean;
}

export const financialRealitySlideTemplate = {
  type: 'financial_reality' as const,
  heading: 'Financial Reality',
  subheading: 'Salary & ROI Analysis',
  emoji: '💰',
  
  buildPrompt(context: FinancialRealitySlideContext): string {
    const mpharmContext = context.isMPharmPath 
      ? `This path involves M.Pharm (2 years, ₹2-5L total cost). Calculate ROI vs direct job.`
      : `This path involves direct job entry. Show salary progression.`;
    
    return `Provide a brutally honest financial analysis for the ${context.pathName} path for a B.Pharm graduate.

STUDENT CONTEXT:
- Age: ${context.age || 20} years old
- Financial pressure: ${context.financialPressure}
- Income urgency: ${context.incomeUrgency}
- Family support: ${context.familySupport}
${mpharmContext}

CRITICAL RULES:
- Be brutally honest about salaries - NO sugarcoating
- Use real Indian pharma industry numbers (₹ LPA)
- Calculate ROI if M.Pharm is involved
- Show career progression salary timeline
- Compare with alternatives (B.Tech friends, other paths)
- Address their specific financial pressure (${context.financialPressure})
- Use specific numbers, not ranges when possible

COVER (300-350 words):
1. **Starting Salary:** What can you realistically expect? (₹ LPA, be honest)
2. **Career Progression:** Salary at 2 years, 5 years, 8 years
3. **ROI Analysis:** If M.Pharm, calculate: Cost (₹2-5L) vs Salary increase vs Time cost
4. **Financial Timeline:** When will you break even? When will you be comfortable?
5. **Reality Check:** Given YOUR financial pressure (${context.financialPressure}), can you afford this path?

TONE:
- Brutally honest
- Specific with numbers
- No false promises
- Realistic about pharma industry salaries
- Address their financial constraints directly

Use GPT-4o for critical financial analysis.`;
  },
  
  generateStats(context: FinancialRealitySlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Income Urgency', value: context.incomeUrgency.toUpperCase(), icon: '⏰' },
      { label: 'Family Support', value: context.familySupport.toUpperCase(), icon: '👨‍👩‍👧‍👦' },
    ];
  },
  
  generateCallout(context: FinancialRealitySlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialPressure === 'high' && context.isMPharmPath) {
      return {
        type: 'warning',
        text: 'M.Pharm requires 2 years and ₹2-5L investment. With high financial pressure, consider if direct job entry makes more sense.'
      };
    }
    return undefined;
  }
};


