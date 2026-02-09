/**
 * Startup vs FAANG Slide Template (Engineering)
 * 
 * Purpose: Startup vs FAANG vs Product company decision for engineering
 * Used in: Year 4 paths (critical decisions)
 */

export interface StartupVsFaangSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  financialPressure: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  age?: number;
}

export const startupVsFaangSlideTemplate = {
  type: 'startup_vs_faang' as const,
  heading: 'Startup vs FAANG vs Product',
  subheading: 'Company Type Decision',
  emoji: '🏢',
  
  buildPrompt(context: StartupVsFaangSlideContext): string {
    const branchSalaryContext = context.branch === 'CSE'
      ? 'CSE salaries: FAANG (₹20-40 LPA starting), startups (₹8-15 LPA), product companies (₹12-25 LPA), service companies (₹6-12 LPA)'
      : context.branch === 'Electrical'
      ? 'Electrical salaries: Power utilities (₹8-15 LPA starting), control systems companies (₹10-18 LPA), renewable energy (₹10-16 LPA), startups (₹6-12 LPA)'
      : context.branch === 'Electronics'
      ? 'Electronics salaries: FAANG hardware (₹15-30 LPA), startups (₹8-12 LPA), established companies (₹10-18 LPA)'
      : context.branch === 'Mechanical'
      ? 'Mechanical salaries: FAANG (limited roles, ₹12-20 LPA), startups (₹6-10 LPA), manufacturing (₹7-14 LPA)'
      : 'Unknown salaries';
    
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Compare ONLY Mechanical Engineering company options (manufacturing companies, design firms, automotive, etc.). NEVER mention CSE/web development companies like FAANG software companies, web startups, etc. Note: FAANG has LIMITED roles for Mechanical (mostly hardware/manufacturing).'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Compare ONLY Electrical Engineering company options (power utilities, control systems companies, renewable energy, etc.). NEVER mention CSE/web development companies unless in embedded/IoT context.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Compare ONLY Electronics Engineering company options (hardware companies, VLSI companies, embedded systems, etc.). Note: FAANG hardware roles are relevant. NEVER mention CSE/web development companies unless in embedded systems/IoT context.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Compare CSE company options (FAANG software, web startups, product companies, etc.). Do NOT mention Mechanical/Electrical/Electronics-specific companies.'
      : '';
    
    return `Provide a brutally honest comparison of Startup vs FAANG vs Product company options for the ${context.pathName} path in ${context.branch} Engineering.

${branchEnforcement}

STUDENT CONTEXT:
- Age: ${context.age || 21} years old
- Branch: ${context.branch} Engineering
- Financial pressure: ${context.financialPressure}
- Income urgency: ${context.incomeUrgency}

PATH: ${context.pathName}
${branchSalaryContext}

CRITICAL RULES:
- Be brutally honest about ${context.branch} Engineering trade-offs
- Compare: Salary, growth, learning, risk, work-life balance for ${context.branch} roles
- Use specific numbers (₹ LPA, hours/week, equity) for ${context.branch} Engineering
- Address their specific financial pressure (${context.financialPressure})
- India-specific context (Indian ${context.branch} Engineering startups, FAANG India, Indian ${context.branch} product companies)
- No sugarcoating

COVER (350-400 words):
1. **FAANG Option:** What does FAANG offer? (salary, brand, learning, work-life, growth)
2. **Startup Option:** What do startups offer? (equity, learning, risk, growth potential, work-life)
3. **Product Company Option:** What do product companies offer? (balance, growth, learning)
4. **Salary Comparison:** ${branchSalaryContext}
5. **Growth Comparison:** Which offers faster growth? Which offers better learning?
6. **Risk Analysis:** What are the risks of each? (startup failure, FAANG stagnation, product company limitations)
7. **Your Fit:** Given YOUR financial pressure (${context.financialPressure}) and income urgency (${context.incomeUrgency}), which makes more sense?
8. **Career Trajectory:** How does each option affect your long-term career in ${context.branch}?

TONE:
- Brutally honest
- Specific with numbers
- No false promises
- Realistic about trade-offs
- Address their financial constraints directly
- India-specific (Indian companies, salary ranges, work culture)

Use GPT-4o for critical career decision analysis.`;
  },
  
  generateStats(context: StartupVsFaangSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Income Urgency', value: context.incomeUrgency.toUpperCase(), icon: '⏰' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  },
  
  generateCallout(context: StartupVsFaangSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialPressure === 'high') {
      return {
        type: 'warning',
        text: `With ${context.financialPressure} financial pressure, FAANG or established product companies may be safer than startups (higher salary, more stability).`
      };
    }
    if (context.incomeUrgency === 'high') {
      return {
        type: 'info',
        text: `With ${context.incomeUrgency} income urgency, prioritize companies with higher starting salaries (FAANG, product companies) over startups.`
      };
    }
    return undefined;
  }
};

