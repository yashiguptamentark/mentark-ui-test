/**
 * Masters vs Job Slide Template (Engineering)
 * 
 * Purpose: Masters (MS/M.Tech) vs Job decision for engineering
 * Used in: Year 3-4 paths that involve Masters decision
 */

export interface MastersVsJobSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  financialPressure: string; // 'high' | 'medium' | 'low'
  incomeUrgency: string; // 'high' | 'medium' | 'low'
  familySupport: string; // 'high' | 'medium' | 'low'
  age?: number;
}

export const mastersVsJobSlideTemplate = {
  type: 'masters_vs_job' as const,
  heading: 'Masters vs Job',
  subheading: 'The Critical Decision',
  emoji: '🎓',
  
  buildPrompt(context: MastersVsJobSlideContext): string {
    const branchMastersContext = context.branch === 'CSE'
      ? 'CSE Masters: MS in CS/Data Science (US/Europe, ₹20-50L cost), M.Tech in India (₹2-5L cost), specializations (ML, Systems, etc.)'
      : context.branch === 'Electrical'
      ? 'Electrical Masters: MS in EE/Power Systems (US/Europe, ₹20-50L cost), M.Tech in India (₹2-5L cost), specializations (Power Systems, Control Systems, Power Electronics, etc.)'
      : context.branch === 'Electronics'
      ? 'Electronics Masters: MS in ECE/VLSI (US/Europe, ₹20-50L cost), M.Tech in India (₹2-5L cost), specializations (VLSI, Embedded, etc.)'
      : context.branch === 'Mechanical'
      ? 'Mechanical Masters: MS in ME (US/Europe, ₹20-50L cost), M.Tech in India (₹2-5L cost), specializations (Design, Manufacturing, etc.)'
      : 'Unknown Masters';
    
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Discuss ONLY Mechanical Engineering Masters options (MS in ME, M.Tech in Design/Manufacturing, etc.) and Mechanical Engineering job options. NEVER mention CSE/web development Masters or jobs.'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Discuss ONLY Electrical Engineering Masters options (MS in EE/Power Systems, M.Tech, etc.) and Electrical Engineering job options. NEVER mention CSE/web development Masters or jobs unless in embedded/IoT context.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Discuss ONLY Electronics Engineering Masters options (MS in ECE/VLSI, M.Tech, etc.) and Electronics Engineering job options. NEVER mention CSE/web development Masters or jobs unless in embedded systems/IoT context.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Discuss CSE Masters options (MS in CS/Data Science, M.Tech, etc.) and CSE job options. Do NOT mention Mechanical/Electrical/Electronics-specific Masters or jobs.'
      : '';
    
    return `Provide a brutally honest analysis of Masters vs Job decision for the ${context.pathName} path in ${context.branch} Engineering.

${branchEnforcement}

STUDENT CONTEXT:
- Age: ${context.age || 21} years old
- Branch: ${context.branch} Engineering
- Financial pressure: ${context.financialPressure}
- Income urgency: ${context.incomeUrgency}
- Family support: ${context.familySupport}

PATH: ${context.pathName}
${branchMastersContext}

CRITICAL RULES:
- Be brutally honest about ${context.branch} Engineering ROI
- Calculate: Cost (₹10-50L) vs Salary increase vs Time cost (2 years) for ${context.branch}
- Compare ${context.branch} Masters salary vs direct ${context.branch} job salary progression
- Address their specific financial pressure (${context.financialPressure})
- Use specific numbers (₹ LPA, ₹ cost, years) for ${context.branch} Engineering
- India-specific context (Indian vs abroad Masters, ${context.branch} job market)
- No sugarcoating

COVER (350-400 words):
1. **Masters Option:** What does Masters offer? (${branchMastersContext})
2. **Job Option:** What does direct job entry offer? (immediate income, experience, growth)
3. **ROI Calculation:** 
   - Masters cost: ₹10-50L (abroad) or ₹2-5L (India)
   - Time cost: 2 years
   - Salary increase: How much more will you earn with Masters?
   - Break-even: When will you recover the cost?
4. **Financial Reality:** Given YOUR financial pressure (${context.financialPressure}), can you afford Masters?
5. **Career Impact:** How does Masters affect your career trajectory in ${context.branch}?
6. **Decision Factors:** When does Masters make sense? When does job make sense?
7. **Your Situation:** Based on YOUR profile (age ${context.age}, financial pressure ${context.financialPressure}), what makes more sense?

TONE:
- Brutally honest
- Specific with numbers
- No false promises
- Realistic about ROI
- Address their financial constraints directly
- India-specific (Indian vs abroad, cost of living, job market)

Use GPT-4o for critical financial and career analysis.`;
  },
  
  generateStats(context: MastersVsJobSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Income Urgency', value: context.incomeUrgency.toUpperCase(), icon: '⏰' },
      { label: 'Family Support', value: context.familySupport.toUpperCase(), icon: '👨‍👩‍👧‍👦' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  },
  
  generateCallout(context: MastersVsJobSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialPressure === 'high') {
      return {
        type: 'warning',
        text: `With ${context.financialPressure} financial pressure, Masters (₹10-50L cost, 2 years) may not be feasible. Consider direct job entry or Indian M.Tech (₹2-5L).`
      };
    }
    if (context.incomeUrgency === 'high') {
      return {
        type: 'warning',
        text: `With ${context.incomeUrgency} income urgency, direct job entry may be better than Masters (2-year delay).`
      };
    }
    return undefined;
  }
};

