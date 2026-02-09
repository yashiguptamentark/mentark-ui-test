/**
 * Career Progression Slide Template
 * 
 * Purpose: Timeline, career ladder, growth trajectory
 * Used in: Year 2-3 paths
 */

export interface CareerProgressionSlideContext {
  pathName: string;
  age: number;
  year: number;
  degreeType?: 'computer_science' | 'biotechnology' | 'mathematics' | 'physics';
}

export const careerProgressionSlideTemplate = {
  type: 'career_progression' as const,
  heading: 'Career Progression Timeline',
  subheading: (context: CareerProgressionSlideContext) => `Age ${context.age} to ${context.age + 8}`,
  emoji: '📈',
  
  buildPrompt(context: CareerProgressionSlideContext): string {
    const degreeName = context.degreeType === 'computer_science' ? 'B.Sc Computer Science' :
                       context.degreeType === 'biotechnology' ? 'B.Sc Biotechnology' :
                       context.degreeType === 'mathematics' ? 'B.Sc Mathematics' :
                       context.degreeType === 'physics' ? 'B.Sc Physics' : 'B.Sc';
    
    return `Map out a realistic career progression timeline for the ${context.pathName} path starting at age ${context.age}.

PATH: ${context.pathName}
Degree: ${degreeName}
Starting Age: ${context.age}
Starting Year: Year ${context.year}

CRITICAL RULES:
- Show realistic timeline (not optimistic)
- Include role titles, responsibilities, salary progression
- Show typical progression, not best-case
- Include challenges and plateaus
- Use Indian industry context (tech, pharma, research, etc.)
- Be specific about years and ages

COVER (300-350 words):
1. **Year 1-2 (Age ${context.age}-${context.age + 2}):** Entry-level role, responsibilities, learning curve
2. **Year 3-5 (Age ${context.age + 2}-${context.age + 5}):** Mid-level progression, increased responsibility
3. **Year 6-8 (Age ${context.age + 5}-${context.age + 8}):** Senior roles, career ceiling, specialization
4. **Career Ceiling:** What's the realistic maximum? (role, salary, timeline)
5. **Growth Trajectory:** Is growth steady or does it plateau?

TONE:
- Structured and factual
- Realistic timeline
- Specific about progression
- Honest about ceilings
- India-specific context

Use Gemini for structured timeline.`;
  },
  
  generateStats(context: CareerProgressionSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Starting Age', value: `${context.age}`, icon: '🎂' },
      { label: '8-Year View', value: `Age ${context.age + 8}`, icon: '🔮' },
    ];
  }
};

