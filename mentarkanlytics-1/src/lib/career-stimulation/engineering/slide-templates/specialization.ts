/**
 * Specialization Slide Template (Engineering)
 * 
 * Purpose: Specialization areas and choices for engineering
 * Used in: Year 2-3 paths
 */

export interface SpecializationSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  year: number;
  subjectScores?: Array<{ subject_name: string; score: number }>;
}

export const specializationSlideTemplate = {
  type: 'specialization' as const,
  heading: 'Specialization Areas',
  subheading: 'Choose Your Focus',
  emoji: '🎯',
  
  buildPrompt(context: SpecializationSlideContext): string {
    const branchSpecializationContext = context.branch === 'CSE'
      ? 'CSE specializations: Backend/Systems, Frontend, Full-Stack, Data Engineering, ML/AI, DevOps/SRE, Mobile, Security, Blockchain'
      : context.branch === 'Electrical'
      ? 'Electrical specializations: Power Systems, Control Systems, Power Electronics, Renewable Energy, Smart Grid, Electrical Design, Grid Operations'
      : context.branch === 'Electronics'
      ? 'Electronics specializations: VLSI, Embedded Systems, IoT, Signal Processing, Power Electronics, Communication Systems'
      : context.branch === 'Mechanical'
      ? 'Mechanical specializations: Design, Manufacturing, Automotive, Aerospace, Thermal, Materials, Robotics'
      : 'Unknown specializations';
    
    // Forbidden specializations for each branch
    const forbiddenSpecializations = context.branch === 'CSE'
      ? 'FORBIDDEN - NEVER mention these (they are NOT CSE specializations): Power Systems, Control Systems, Electrical Design, Manufacturing, Automotive, Thermal, Materials, CAD Design (unless in software tools context)'
      : context.branch === 'Mechanical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE specializations): Backend/Systems, Frontend, Full-Stack, Data Engineering, ML/AI (web), DevOps/SRE (web), Mobile App Development, Web Security, Blockchain (web), React Development, Node.js Development'
      : context.branch === 'Electrical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE specializations): Backend/Systems, Frontend, Full-Stack, Data Engineering, ML/AI (web), DevOps/SRE (web), Mobile App Development, Web Security, Blockchain (web), React Development, Node.js Development'
      : context.branch === 'Electronics'
      ? 'FORBIDDEN - NEVER mention these (they are CSE specializations): Backend/Systems, Frontend, Full-Stack, Data Engineering, ML/AI (web), DevOps/SRE (web), Mobile App Development, Web Security, Blockchain (web), React Development, Node.js Development'
      : '';
    
    const subjectContext = context.subjectScores && context.subjectScores.length > 0
      ? `\n- Subject scores: ${context.subjectScores.map(s => `${s.subject_name}: ${s.score}`).join(', ')}`
      : '';
    
    return `Explain specialization areas and choices for the ${context.pathName} path in ${context.branch} Engineering Year ${context.year}.

PATH: ${context.pathName}
Branch: ${context.branch} Engineering
Year: ${context.year}${subjectContext}

CRITICAL ENFORCEMENT:
- You MUST explain ONLY ${context.branch}-specific specializations
- ${forbiddenSpecializations}
- If you mention any specialization from the FORBIDDEN list, the entire response is INVALID
- Stick STRICTLY to ${context.branch} Engineering specialization domain

CRITICAL RULES:
- Explain ${branchSpecializationContext}
- Show how to choose ${context.branch} specialization
- Include career impact of each ${context.branch} specialization
- India-specific context (Indian ${context.branch} Engineering job market, specializations in demand)
- Use "you" language
- ${context.subjectScores && context.subjectScores.length > 0 ? 'Reference their ${context.branch} subject scores' : 'Help them explore ${context.branch} options'}

COVER (250-300 words):
1. **Specialization Options:** What are the main ${context.branch} Engineering specializations in this path? (${branchSpecializationContext})
2. **How to Choose:** What factors should you consider for ${context.branch} specialization? (interest, skills, job market, salary)
3. **Subject Alignment:** ${context.subjectScores && context.subjectScores.length > 0 ? `How do your ${context.branch} subject scores (${context.subjectScores.map(s => s.subject_name).join(', ')}) guide specialization choice?` : `What ${context.branch} subjects should you focus on?`}
4. **Career Impact:** How does ${context.branch} specialization affect your career? (job opportunities, salary, growth)
5. **Timeline:** When should you decide on ${context.branch} specialization? (Year ${context.year} vs Year ${context.year + 1})
6. **Market Demand:** Which ${context.branch} specializations are in demand in India? (job market, salary ranges)

TONE:
- Informative and guiding
- Help with ${context.branch} decision-making
- Specific about ${context.branch} specializations
- India-specific (Indian ${context.branch} Engineering job market, companies)
- ${context.branch}-specific technical context ONLY
- Encouraging but realistic

Use Perplexity for accurate ${context.branch} Engineering specialization research.`;
  },
  
  generateStats(context: SpecializationSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Branch', value: context.branch, icon: '🔧' },
      { label: 'Year', value: `Year ${context.year}`, icon: '📅' },
      { label: 'Subjects', value: context.subjectScores && context.subjectScores.length > 0 ? `${context.subjectScores.length} subjects` : 'Exploring', icon: '📚' },
    ];
  }
};

