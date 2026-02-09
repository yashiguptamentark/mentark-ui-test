/**
 * Financial Reality Slide Template (Engineering)
 * 
 * Purpose: Salary, ROI, financial timeline for engineering careers
 * Used in: Year 3-4 paths
 */

export interface FinancialRealitySlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  financialPressure: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  familySupport: string; // 'high' | 'medium' | 'low'
  age?: number;
  isMastersPath?: boolean; // Does this path involve Masters decision?
}

export const financialRealitySlideTemplate = {
  type: 'financial_reality' as const,
  heading: 'Financial Reality',
  subheading: 'Salary & ROI Analysis',
  emoji: '💰',
  
  buildPrompt(context: FinancialRealitySlideContext): string {
    const mastersContext = context.isMastersPath 
      ? `This path involves Masters (MS/M.Tech, 2 years, ₹10-30L total cost including living). Calculate ROI vs direct job.`
      : `This path involves direct job entry. Show salary progression.`;
    
    const branchSalaryContext = context.branch === 'CSE'
      ? 'CSE salaries: FAANG (₹20-40 LPA starting), startups (₹8-15 LPA), product companies (₹12-25 LPA), service companies (₹6-12 LPA)'
      : context.branch === 'Electrical'
      ? 'Electrical salaries: Power systems (₹8-15 LPA starting), control systems (₹10-18 LPA), power electronics (₹12-20 LPA), renewable energy (₹10-16 LPA)'
      : context.branch === 'Electronics'
      ? 'Electronics salaries: Hardware companies (₹8-15 LPA starting), embedded systems (₹10-18 LPA), VLSI (₹12-20 LPA)'
      : context.branch === 'Mechanical'
      ? 'Mechanical salaries: Manufacturing (₹6-12 LPA starting), design (₹8-15 LPA), automotive (₹7-14 LPA)'
      : 'Unknown branch';
    
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Provide ONLY Mechanical Engineering salary information (manufacturing, design, automotive, etc.). NEVER mention CSE/web development salaries like FAANG software engineer salaries, backend engineer salaries, etc.'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Provide ONLY Electrical Engineering salary information (power systems, control systems, etc.). NEVER mention CSE/web development salaries unless in embedded/IoT context.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Provide ONLY Electronics Engineering salary information (VLSI, embedded systems, etc.). NEVER mention CSE/web development salaries unless in embedded systems/IoT context.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Provide CSE salary information. Do NOT mention Mechanical/Electrical/Electronics-specific salaries.'
      : '';
    
    return `Provide a brutally honest financial analysis for the ${context.pathName} path for a ${context.branch} Engineering graduate.

${branchEnforcement}

STUDENT CONTEXT:
- Age: ${context.age || 21} years old
- Branch: ${context.branch} Engineering
- Financial pressure: ${context.financialPressure}
- Income urgency: ${context.incomeUrgency}
- Family support: ${context.familySupport}
${mastersContext}

CRITICAL RULES:
- Be brutally honest about ${context.branch} Engineering salaries - NO sugarcoating
- Use real Indian ${context.branch} Engineering industry numbers (₹ LPA)
- ${branchSalaryContext}
- Calculate ROI if Masters is involved (₹10-30L cost vs salary increase vs time cost) for ${context.branch}
- Show ${context.branch} Engineering career progression salary timeline (2 years, 5 years, 8 years)
- Compare with ${context.branch} alternatives (other ${context.branch} paths)
- Address their specific financial pressure (${context.financialPressure})
- Use specific numbers, not ranges when possible
- Include ${context.branch} Engineering company type salary differences

COVER (300-350 words):
1. **Starting Salary:** What can you realistically expect? (₹ LPA, be honest, vary by company type)
2. **Career Progression:** Salary at 2 years, 5 years, 8 years (realistic progression)
3. **ROI Analysis:** If Masters, calculate: Cost (₹10-30L) vs Salary increase vs Time cost (2 years)
4. **Financial Timeline:** When will you break even? When will you be comfortable?
5. **Reality Check:** Given YOUR financial pressure (${context.financialPressure}), can you afford this path?
6. **Company Type Impact:** How do startup vs FAANG vs product company salaries differ?

TONE:
- Brutally honest
- Specific with numbers
- No false promises
- Realistic about ${context.branch} industry salaries
- Address their financial constraints directly
- India-specific (₹ LPA, Indian companies, cost of living)

Use GPT-4o for critical financial analysis.`;
  },
  
  generateStats(context: FinancialRealitySlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Income Urgency', value: context.incomeUrgency.toUpperCase(), icon: '⏰' },
      { label: 'Family Support', value: context.familySupport.toUpperCase(), icon: '👨‍👩‍👧‍👦' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  },
  
  generateCallout(context: FinancialRealitySlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialPressure === 'high' && context.isMastersPath) {
      return {
        type: 'warning',
        text: 'Masters requires 2 years and ₹10-30L investment. With high financial pressure, consider if direct job entry makes more sense.'
      };
    }
    if (context.financialPressure === 'high' && (context.branch === 'Mechanical' || context.branch === 'Electrical')) {
      return {
        type: 'info',
        text: `${context.branch} engineering salaries are typically lower than CSE. Consider this in your financial planning.`
      };
    }
    return undefined;
  }
};

