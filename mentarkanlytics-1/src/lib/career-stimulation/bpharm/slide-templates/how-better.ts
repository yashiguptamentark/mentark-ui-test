/**
 * How This Makes You Better Slide Template
 * 
 * Purpose: Skill development, improvement areas, growth
 * Used in: All paths
 */

export interface HowBetterSlideContext {
  pathName: string;
  topStrengths: string[];
  topWeaknesses: string[];
  year: number;
}

export const howBetterSlideTemplate = {
  type: 'how_better' as const,
  heading: 'How This Path Makes You Better',
  subheading: 'Skill Development & Growth',
  emoji: '🚀',
  
  buildPrompt(context: HowBetterSlideContext): string {
    return `Explain how the ${context.pathName} path helps a B.Pharm Year ${context.year} student develop skills and improve.

STUDENT PROFILE:
- Top strengths: ${context.topStrengths.join(', ')}
- Areas to improve: ${context.topWeaknesses.join(', ')}

PATH: ${context.pathName}

CRITICAL RULES:
- Use descriptive, pattern-based language, NOT prescriptive ("you should", "you must")
- Use phrases like "this path often helps students develop", "students typically build", "it can be beneficial to develop"
- Focus on HOW this path typically develops skills (describe patterns, not commands)
- Address both strengths (how it leverages) and weaknesses (how it improves)
- Be specific about skill development opportunities
- Show typical growth trajectory (describe patterns, don't predict)
- Use "you" language for personalization, but avoid directives
- Focus on improvement and development patterns
- NO prescriptive language - describe growth opportunities and patterns, not commands

COVER (250-300 words):
1. **Strength Leverage:** How this path uses YOUR strengths (${context.topStrengths.join(', ')})
2. **Weakness Development:** How this path helps you improve YOUR gaps (${context.topWeaknesses.join(', ')})
3. **Skill Building:** What specific skills will you develop?
4. **Growth Trajectory:** How will you evolve over 2-3 years in this path?
5. **Career Development:** How does this path make you more valuable professionally?

TONE:
- Encouraging and growth-focused
- Specific about development
- Personal and direct
- Focus on improvement
- Positive but realistic

Use GPT-4o for narrative quality and personalization.`;
  },
  
  generateStats(context: HowBetterSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Strengths', value: `${context.topStrengths.length} areas`, icon: '💪' },
      { label: 'Growth Areas', value: `${context.topWeaknesses.length} areas`, icon: '📈' },
    ];
  }
};


