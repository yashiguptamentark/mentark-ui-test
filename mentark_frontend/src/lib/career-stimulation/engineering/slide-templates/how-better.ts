/**
 * How This Makes You Better Slide Template (Engineering)
 * 
 * Purpose: Skill development, improvement areas, growth for engineering
 * Used in: All paths
 */

export interface HowBetterSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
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
    const branchContext = context.branch === 'CSE'
      ? 'programming skills, algorithms, system design, problem-solving'
      : context.branch === 'Electrical'
      ? 'power systems analysis, control systems design, electrical design, problem-solving'
      : context.branch === 'Electronics'
      ? 'circuit design, embedded systems, hardware-software integration'
      : context.branch === 'Mechanical'
      ? 'design skills, CAD, manufacturing processes, engineering principles'
      : 'business analysis, financial modeling, data interpretation';
    
    const branchEnforcement = context.branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Focus ONLY on Mechanical Engineering skill development (design, CAD, manufacturing, etc.). NEVER mention CSE/web development skills like React, Node.js, web programming, etc.'
      : context.branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Focus ONLY on Electrical Engineering skill development (power systems, control systems, etc.). NEVER mention CSE/web development skills unless in embedded/IoT context with proper qualification.'
      : context.branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Focus ONLY on Electronics Engineering skill development (hardware, embedded systems, etc.). NEVER mention CSE/web development skills unless in embedded systems/IoT context with proper qualification.'
      : context.branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Focus on CSE skill development (programming, algorithms, etc.). Do NOT mention Mechanical/Electrical/Electronics-specific skills like CAD design, power systems, etc.'
      : '';
    
    return `Explain how the ${context.pathName} path helps a ${context.branch} Engineering Year ${context.year} student develop skills and improve.

${branchEnforcement}

STUDENT PROFILE:
- Branch: ${context.branch} Engineering
- Top strengths: ${context.topStrengths.join(', ')}
- Areas to improve: ${context.topWeaknesses.join(', ')}

PATH: ${context.pathName}

CRITICAL RULES:
- Focus on HOW this path develops them in ${context.branch} Engineering
- Address both strengths (how it leverages) and weaknesses (how it improves)
- Be specific about ${branchContext} skill development in ${context.branch} domain
- Show growth trajectory in ${context.branch} Engineering
- Use "you" language
- Focus on ${context.branch} Engineering improvement and development
- Include ${context.branch}-specific technical and soft skills

COVER (250-300 words):
1. **Strength Leverage:** How this path uses YOUR strengths (${context.topStrengths.join(', ')}) in ${context.branch}
2. **Weakness Development:** How this path helps you improve YOUR gaps (${context.topWeaknesses.join(', ')})
3. **Technical Skill Building:** What specific ${context.branch} skills will you develop? (${branchContext})
4. **Soft Skill Development:** What communication, leadership, problem-solving skills will you build?
5. **Growth Trajectory:** How will you evolve over 2-3 years in this path?
6. **Career Development:** How does this path make you more valuable professionally in ${context.branch}?

TONE:
- Encouraging and growth-focused
- Specific about development
- Personal and direct
- Focus on improvement
- Positive but realistic
- ${context.branch}-specific technical context

Use GPT-4o for narrative quality and personalization.`;
  },
  
  generateStats(context: HowBetterSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Strengths', value: `${context.topStrengths.length} areas`, icon: '💪' },
      { label: 'Growth Areas', value: `${context.topWeaknesses.length} areas`, icon: '📈' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  }
};

