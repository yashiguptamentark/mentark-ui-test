/**
 * Career Progression Slide Template (Engineering)
 * 
 * Purpose: Timeline, career ladder, growth trajectory for engineering
 * Used in: Year 3-4 paths
 */

export interface CareerProgressionSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  age: number;
  year: number;
}

export const careerProgressionSlideTemplate = {
  type: 'career_progression' as const,
  heading: 'Career Progression Timeline',
  subheading: (context: CareerProgressionSlideContext) => `Age ${context.age} to ${context.age + 8}`,
  emoji: '📈',
  
  buildPrompt(context: CareerProgressionSlideContext): string {
    // Branch-specific role examples
    const correctExamples = context.branch === 'CSE'
      ? 'CORRECT examples for CSE Engineering: Software Engineer, Backend Engineer, Frontend Engineer, Full-Stack Developer, DevOps Engineer, Data Engineer, ML Engineer, System Architect, Tech Lead, Engineering Manager'
      : context.branch === 'Electrical'
      ? 'CORRECT examples for Electrical Engineering: Power Systems Engineer, Control Systems Engineer, Electrical Design Engineer, Power Electronics Engineer, Renewable Energy Engineer, Grid Operations Engineer, Electrical Project Manager, Technical Lead, Engineering Manager'
      : context.branch === 'Electronics'
      ? 'CORRECT examples for Electronics Engineering: VLSI Engineer, Embedded Systems Engineer, Hardware Engineer, Signal Processing Engineer, Electronics Design Engineer, Systems Architect, Technical Lead, Engineering Manager'
      : context.branch === 'Mechanical'
      ? 'CORRECT examples for Mechanical Engineering: Design Engineer, Manufacturing Engineer, Automotive Engineer, Thermal Engineer, Materials Engineer, Quality Engineer, Project Manager (Engineering), Engineering Manager, Technical Lead'
      : 'Unknown roles';
    
    // Forbidden roles for each branch
    const forbiddenRoles = context.branch === 'CSE'
      ? 'FORBIDDEN - NEVER mention these (they are NOT CSE roles): Design Engineer (CAD), Manufacturing Engineer, Automotive Engineer, Power Systems Engineer, Control Systems Engineer, Thermal Engineer, Materials Engineer (unless in software tools context)'
      : context.branch === 'Mechanical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE roles): Backend Engineer, Frontend Engineer, Full-Stack Developer, Software Engineer, Web Developer, Mobile App Developer, Data Scientist, ML Engineer, DevOps Engineer, System Administrator, Data Engineer, Cloud Engineer, React Developer, Node.js Developer, Python Developer (web), JavaScript Developer, Java Developer (web)'
      : context.branch === 'Electrical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE roles): Backend Engineer, Frontend Engineer, Full-Stack Developer, Web Developer, Mobile App Developer, React Developer, Node.js Developer, Python Developer (web), JavaScript Developer, Java Developer (web)'
      : context.branch === 'Electronics'
      ? 'FORBIDDEN - NEVER mention these (they are CSE roles): Backend Engineer, Frontend Engineer, Full-Stack Developer, Web Developer, Mobile App Developer, React Developer, Node.js Developer, Python Developer (web), JavaScript Developer, Java Developer (web)'
      : '';
    
    const branchContext = context.branch === 'CSE'
      ? 'CSE roles: Junior Engineer → Engineer → Senior Engineer → Tech Lead → Engineering Manager / Architect'
      : context.branch === 'Electrical'
      ? 'Electrical roles: Junior Engineer → Engineer → Senior Engineer → Project Manager / Technical Lead → Engineering Manager'
      : context.branch === 'Electronics'
      ? 'Electronics roles: Junior Engineer → Engineer → Senior Engineer → Systems Architect / Technical Lead'
      : context.branch === 'Mechanical'
      ? 'Mechanical roles: Design Engineer → Senior Engineer → Project Manager / Engineering Manager'
      : 'Unknown roles';
    
    return `Map out a realistic career progression timeline for the ${context.pathName} path in ${context.branch} Engineering starting at age ${context.age}.

PATH: ${context.pathName}
Branch: ${context.branch} Engineering
Starting Age: ${context.age}
Starting Year: Year ${context.year}

${correctExamples}

${forbiddenRoles}

CRITICAL ENFORCEMENT:
- You MUST only mention job roles that exist in ${context.branch} Engineering industry
- Any mention of roles from the FORBIDDEN list makes the entire response INVALID
- Use ONLY the CORRECT examples above as reference for ${context.branch} Engineering roles
- If you are unsure about a role, do NOT include it - stick to clearly ${context.branch}-specific roles

CRITICAL RULES:
- Show realistic timeline (not optimistic)
- Include role titles, responsibilities, salary progression
- Show typical progression, not best-case
- Include challenges and plateaus
- Use Indian engineering industry context
- Be specific about years and ages
- ${branchContext}
- ONLY mention ${context.branch}-specific job roles

COVER (300-350 words):
1. **Year 1-2 (Age ${context.age}-${context.age + 2}):** Entry-level ${context.branch} role, responsibilities, learning curve, salary range
2. **Year 3-5 (Age ${context.age + 2}-${context.age + 5}):** Mid-level ${context.branch} progression, increased responsibility, specialization
3. **Year 6-8 (Age ${context.age + 5}-${context.age + 8}):** Senior ${context.branch} roles, career ceiling, leadership opportunities
4. **Career Ceiling:** What's the realistic maximum? (${context.branch}-specific role, salary, timeline)
5. **Growth Trajectory:** Is growth steady or does it plateau? When?
6. **Branch-Specific:** ${context.branch}-specific progression patterns ONLY

TONE:
- Structured and factual
- Realistic timeline
- Specific about progression
- Honest about ceilings
- India-specific context (Indian companies, salary ranges)
- ${context.branch}-specific technical context ONLY

Use Perplexity for accurate ${context.branch} Engineering job role research.`;
  },
  
  generateStats(context: CareerProgressionSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Starting Age', value: `${context.age}`, icon: '🎂' },
      { label: '8-Year View', value: `Age ${context.age + 8}`, icon: '🔮' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  }
};

