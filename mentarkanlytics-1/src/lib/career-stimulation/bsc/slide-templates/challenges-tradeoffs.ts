/**
 * Challenges & Trade-offs Slide Template
 * 
 * Purpose: Honest challenges, sacrifices, opportunity costs
 * Used in: Year 3 paths (critical decisions)
 */

export interface ChallengesTradeoffsSlideContext {
  pathName: string;
  studentProfile: string;
  financialPressure: string;
  age: number;
  alternativePaths?: string[];
  degreeType?: 'computer_science' | 'biotechnology' | 'mathematics' | 'physics';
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
    
    const degreeName = context.degreeType === 'computer_science' ? 'B.Sc Computer Science' :
                       context.degreeType === 'biotechnology' ? 'B.Sc Biotechnology' :
                       context.degreeType === 'mathematics' ? 'B.Sc Mathematics' :
                       context.degreeType === 'physics' ? 'B.Sc Physics' : 'B.Sc';
    
    return `Provide a brutally honest analysis of challenges and trade-offs for the ${context.pathName} path.

STUDENT PROFILE:
- Degree: ${degreeName}
- Age: ${context.age}
- Financial pressure: ${context.financialPressure}
- Overall profile: ${context.studentProfile}
${alternatives}

PATH: ${context.pathName}

CRITICAL RULES:
- Be brutally honest about challenges
- Calculate opportunity costs (financial, time, alternatives)
- Show what they sacrifice
- Address relationship/marriage pressure (age ${context.age})
- Compare with alternatives if provided
- Use specific numbers (₹, years, hours)
- No sugarcoating

COVER (300-350 words):
1. **Financial Opportunity Cost:** What money do you sacrifice? (compare with alternatives)
2. **Time Cost:** What time do you invest? (years, hours/week)
3. **Relationship Pressure:** At age ${context.age}, how does this affect marriage/family plans?
4. **Alternative Sacrifice:** What other paths are you giving up?
5. **Mental Health Toll:** What stress/challenges will you face?
6. **Career Ceiling:** What are the limitations of this path?

TONE:
- Brutally honest
- Specific with numbers
- Address real sacrifices
- No false promises
- Realistic about challenges

Use GPT-4o for critical analysis and honesty.`;
  },
  
  generateStats(context: ChallengesTradeoffsSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Age', value: `${context.age}`, icon: '🎂' },
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
    ];
  },
  
  generateCallout(context: ChallengesTradeoffsSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    return {
      type: 'warning',
      text: `At age ${context.age}, consider how this path affects your timeline for marriage, family, and financial independence.`
    };
  }
};

