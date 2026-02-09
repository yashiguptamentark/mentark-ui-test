/**
 * Financial Reality Slide Template
 * 
 * Purpose: Salary, ROI, financial timeline
 * Used in: Year 3 paths
 */

export interface FinancialRealitySlideContext {
  pathName: string;
  financialPressure: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  familySupport: string; // 'high' | 'medium' | 'low'
  age?: number;
  isMastersPath?: boolean;
  degreeType?: 'computer_science' | 'biotechnology' | 'mathematics' | 'physics';
  mastersType?: 'msc' | 'mtech';
}

export const financialRealitySlideTemplate = {
  type: 'financial_reality' as const,
  heading: 'Financial Reality',
  subheading: 'Salary & ROI Analysis',
  emoji: '💰',
  
  buildPrompt(context: FinancialRealitySlideContext): string {
    const degreeName = context.degreeType === 'computer_science' ? 'B.Sc Computer Science' :
                       context.degreeType === 'biotechnology' ? 'B.Sc Biotechnology' :
                       context.degreeType === 'mathematics' ? 'B.Sc Mathematics' :
                       context.degreeType === 'physics' ? 'B.Sc Physics' : 'B.Sc';
    
    const mastersType = context.mastersType || 'msc';
    const mastersName = mastersType === 'mtech' ? 'M.Tech' : 'M.Sc';
    
    const mastersContext = context.isMastersPath 
      ? `This path involves ${mastersName} (2 years, ₹1-4L total cost depending on degree). Calculate ROI vs direct job.`
      : `This path involves direct job entry. Show salary progression.`;
    
    return `Provide a brutally honest financial analysis for the ${context.pathName} path for a ${degreeName} graduate.

STUDENT CONTEXT:
- Age: ${context.age || 19} years old
- Financial pressure: ${context.financialPressure}
- Income urgency: ${context.incomeUrgency}
- Family support: ${context.familySupport}
${mastersContext}

CRITICAL RULES:
- Be brutally honest about salaries - NO sugarcoating
- Use real Indian industry numbers (₹ LPA)
- Calculate ROI if ${mastersName} is involved
- Show career progression salary timeline
- Compare with alternatives (B.Tech friends, other paths)
- Address their specific financial pressure (${context.financialPressure})
- Use specific numbers, not ranges when possible

COVER (300-350 words):
1. **Starting Salary:** What can you realistically expect? (₹ LPA, be honest)
2. **Career Progression:** Salary at 2 years, 5 years, 8 years
3. **ROI Analysis:** If ${mastersName}, calculate: Cost (₹1-4L) vs Salary increase vs Time cost
4. **Financial Timeline:** When will you break even? When will you be comfortable?
5. **Reality Check:** Given YOUR financial pressure (${context.financialPressure}), can you afford this path?

TONE:
- Brutally honest
- Specific with numbers
- No false promises
- Realistic about industry salaries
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
    const mastersName = (context.mastersType || 'msc') === 'mtech' ? 'M.Tech' : 'M.Sc';
    if (context.financialPressure === 'high' && context.isMastersPath) {
      return {
        type: 'warning',
        text: `${mastersName} requires 2 years and ₹1-4L investment. With high financial pressure, consider if direct job entry makes more sense.`
      };
    }
    return undefined;
  }
};

