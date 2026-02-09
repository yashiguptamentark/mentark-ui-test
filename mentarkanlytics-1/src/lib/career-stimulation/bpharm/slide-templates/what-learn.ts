/**
 * What You'll Learn Slide Template
 * 
 * Purpose: Skills and experiences this path offers
 * Used in: All paths
 */

export interface WhatLearnSlideContext {
  pathName: string;
  year: number;
  pathDescription: string;
}

export const whatLearnSlideTemplate = {
  type: 'what_learn' as const,
  heading: 'What You\'ll Learn & Experience',
  subheading: 'Skills & Growth Opportunities',
  emoji: '📚',
  
  buildPrompt(context: WhatLearnSlideContext): string {
    return `Explain what skills, experiences, and learning opportunities the ${context.pathName} offers for a B.Pharm Year ${context.year} student.

PATH: ${context.pathName}
Description: ${context.pathDescription}

CRITICAL RULES:
- Focus on skills and experiences, not just job titles
- Be specific about what they'll learn
- Include both technical and soft skills
- Mention growth opportunities
- India-specific context (pharma industry, roles, skills)
- Use "you" language

COVER (200-250 words):
1. **Technical Skills:** What specific pharma/technical skills will you develop?
2. **Soft Skills:** What communication, problem-solving, or other skills will you build?
3. **Experiences:** What kind of work experiences and exposure will you get?
4. **Growth Areas:** How will this path help you grow professionally?

TONE:
- Informative and clear
- Focus on learning and development
- Specific and actionable
- Encouraging

Use Gemini for structured explanation.`;
  },
  
  generateStats(context: WhatLearnSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Path Type', value: context.pathName, icon: '🎯' },
      { label: 'Year', value: `Year ${context.year}`, icon: '📅' },
    ];
  }
};


