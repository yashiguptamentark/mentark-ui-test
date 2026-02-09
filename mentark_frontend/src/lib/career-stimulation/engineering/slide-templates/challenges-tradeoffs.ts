/**
 * Challenges & Trade-offs Slide Template (Engineering)
 * 
 * Purpose: Honest challenges, sacrifices, opportunity costs for engineering
 * Used in: Year 4 paths (critical decisions)
 */

export interface ChallengesTradeoffsSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  studentProfile: string;
  financialPressure: string;
  age: number;
  alternativePaths?: string[];
}

export const challengesTradeoffsSlideTemplate = {
  type: 'challenges_tradeoffs' as const,
  heading: 'Challenges & Trade-offs',
  subheading: 'What You Sacrifice',
  emoji: '⚠️',
  
  buildPrompt(context: ChallengesTradeoffsSlideContext): string {
    const alternatives = context.alternativePaths 
      ? `Alternative paths you're considering: ${context.alternativePaths.join(', ')}`
      : '';
    
    const branchContext = context.branch === 'CSE'
      ? 'CSE challenges: high competition, constant learning, long hours, on-call responsibilities, rapid technology changes'
      : context.branch === 'Electrical'
      ? 'Electrical challenges: lower salaries than CSE, slower career growth, limited FAANG opportunities, traditional industry focus'
      : context.branch === 'Electronics'
      ? 'Electronics challenges: lower salaries than CSE, hardware complexity, longer development cycles, fewer opportunities'
      : context.branch === 'Mechanical'
      ? 'Mechanical challenges: lower salaries, slower career growth, manufacturing constraints, limited tech exposure'
      : 'Unknown challenges';
    
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Discuss ONLY Mechanical Engineering challenges (manufacturing constraints, design limitations, etc.). NEVER mention CSE/web development challenges like coding interviews, system design, etc.'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Discuss ONLY Electrical Engineering challenges (traditional industry, limited FAANG, etc.). NEVER mention CSE/web development challenges unless in embedded/IoT context.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Discuss ONLY Electronics Engineering challenges (hardware complexity, etc.). NEVER mention CSE/web development challenges unless in embedded systems/IoT context.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Discuss CSE challenges (high competition, constant learning, etc.). Do NOT mention Mechanical/Electrical/Electronics-specific challenges.'
      : '';
    
    return `Provide a brutally honest analysis of challenges and trade-offs for the ${context.pathName} path in ${context.branch} Engineering.

${branchEnforcement}

STUDENT PROFILE:
- Age: ${context.age}
- Branch: ${context.branch} Engineering
- Financial pressure: ${context.financialPressure}
- Overall profile: ${context.studentProfile}
${alternatives}

PATH: ${context.pathName}

CRITICAL RULES:
- Be brutally honest about ${context.branch} Engineering challenges ONLY
- Calculate opportunity costs (financial, time, alternatives) for ${context.branch} paths
- Show what they sacrifice in ${context.branch} Engineering context
- Address relationship/marriage pressure (age ${context.age})
- Compare with ${context.branch} alternatives if provided
- Use specific numbers (₹, years, hours)
- No sugarcoating
- ${branchContext}

COVER (300-350 words):
1. **Financial Opportunity Cost:** What money do you sacrifice? (compare with alternatives, ${context.branch} salary ranges)
2. **Time Cost:** What time do you invest? (years, hours/week, learning curve)
3. **Relationship Pressure:** At age ${context.age}, how does this affect marriage/family plans?
4. **Alternative Sacrifice:** What other paths are you giving up?
5. **Mental Health Toll:** What stress/challenges will you face? (${context.branch}-specific)
6. **Career Ceiling:** What are the limitations of this path in ${context.branch}?
7. **Branch-Specific Challenges:** ${context.branch}-specific challenges and trade-offs

TONE:
- Brutally honest
- Specific with numbers
- Address real sacrifices
- No false promises
- Realistic about challenges
- ${context.branch}-specific context

Use GPT-4o for critical analysis and honesty.`;
  },
  
  generateStats(context: ChallengesTradeoffsSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Age', value: `${context.age}`, icon: '🎂' },
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  },
  
  generateCallout(context: ChallengesTradeoffsSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    return {
      type: 'warning',
      text: `At age ${context.age}, consider how this ${context.branch} path affects your timeline for marriage, family, and financial independence.`
    };
  }
};

