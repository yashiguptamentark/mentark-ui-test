/**
 * Reality Check Slide Template (Engineering)
 * 
 * Purpose: Honest assessment of current situation for engineering students
 * Used in: All paths, typically as first slide
 */

export interface RealityCheckSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  year: number;
  studentProfile: string; // Human-readable profile summary
  financialPressure: string; // 'high' | 'medium' | 'low'
  executionReliability: string; // 'high' | 'medium' | 'low'
  topClusters: string[];
  age?: number;
  currentTechSkills?: string[];
  subjectScores?: Array<{ subject_name: string; score: number }>;
}

export const realityCheckSlideTemplate = {
  type: 'reality_check' as const,
  heading: 'YOUR Reality Check',
  subheading: 'Next 6-12 Months',
  emoji: '⚡',
  
  buildPrompt(context: RealityCheckSlideContext): string {
    const year = context.year;
    const branch = context.branch;
    
    // Year-specific instructions
    let yearSpecificInstructions = '';
    let focusAreas = '';
    let toneGuidance = '';
    
    if (year === 1) {
      yearSpecificInstructions = `YEAR 1 CONTEXT: This is about AWARENESS and EXPLORATION, not decisions. The student is building foundation in ${branch} and exploring interests. Be gentle but honest.`;
      focusAreas = `1. **Current Awareness:** What do you know about this ${branch} path? What are you still discovering?
2. **Foundation Building:** What foundation do you need to build in Year 1-2 to explore this path? (${branch === 'CSE' ? 'programming basics, algorithms' : branch === 'Electrical' ? 'power systems basics, circuit analysis' : branch === 'Electronics' ? 'circuits, embedded systems' : branch === 'Mechanical' ? 'design, CAD' : 'business fundamentals'})
3. **Early Exposure:** How can you get early exposure? (projects, coding competitions, internships, hackathons)
4. **No Pressure:** Remind them this is exploration phase - no urgent decisions needed
5. **Interest Alignment:** Does this path align with your current interests and comfort zones?`;
      toneGuidance = `- Supportive and exploratory
- Focus on awareness, not decisions
- Gentle guidance, not pressure
- Encourage exploration`;
    } else if (year === 2) {
      yearSpecificInstructions = `YEAR 2 CONTEXT: This is about CAPABILITY TESTING and EXPOSURE. The student should test their fit through projects and early experiences.`;
      focusAreas = `1. **Capability Testing:** What projects or experiences can test your fit for this ${branch} path?
2. **Skill Development:** What skills should you start building now? (${context.currentTechSkills && context.currentTechSkills.length > 0 ? `Current skills: ${context.currentTechSkills.join(', ')}` : 'Build foundation'})
3. **Exposure Opportunities:** How can you get real exposure? (internships, projects, competitions, open source)
4. **Fit Assessment:** How will you know if this path fits you?
5. **Alternative Exploration:** What other paths should you explore in parallel?`;
      toneGuidance = `- Action-oriented but exploratory
- Focus on testing and exposure
- Encourage experimentation
- Practical and specific`;
    } else if (year === 3) {
      yearSpecificInstructions = `YEAR 3 CONTEXT: This is about DIRECTION and SPECIALIZATION. The student needs to start making directional choices (specialization, Masters vs job).`;
      focusAreas = `1. **Directional Clarity:** What direction does this ${branch} path take you? (specialization, industry focus)
2. **Decision Timeline:** What decisions do you need to make in Year 3-4? (Masters vs Job, specialization)
3. **Masters Consideration:** If relevant, should you consider Masters (MS/M.Tech) for this path?
4. **Competitive Position:** Where do you stand vs peers considering this path? (${context.subjectScores && context.subjectScores.length > 0 ? `Subject scores: ${context.subjectScores.map(s => `${s.subject_name}: ${s.score}`).join(', ')}` : 'assess your readiness'})
5. **Differentiation:** How can you differentiate yourself for this path?`;
      toneGuidance = `- Direct but supportive
- Focus on direction, not just exploration
- Address decision-making
- Realistic about choices`;
    } else if (year === 4) {
      yearSpecificInstructions = `YEAR 4 CONTEXT: This is about CRITICAL DECISIONS and PLACEMENT. The student needs brutal honesty about placement, salaries, and immediate decisions.`;
      focusAreas = `1. **Immediate Situation:** Where do YOU stand right now? (placement season, job readiness, Masters decision)
2. **Financial Reality:** Given YOUR financial pressure (${context.financialPressure}), what are YOUR constraints?
3. **Readiness Check:** With YOUR execution reliability (${context.executionReliability}), what can YOU realistically handle?
4. **Competitive Position:** Where do YOU stand vs peers? (honest assessment of skills, projects, internships)
5. **Decision Urgency:** What decisions do YOU need to make in next 1-3 months? (job applications, Masters applications, startup vs FAANG)`;
      toneGuidance = `- Brutally honest - no sugarcoating
- Direct, no fluff
- Specific with numbers (₹ LPA, months)
- Ask hard questions they're avoiding
- Placement-focused`;
    }
    
    // Branch-specific forbidden content
    const branchEnforcement = branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. NEVER mention backend engineer, frontend engineer, full-stack developer, software engineer, web developer, or any CSE/web development roles. Focus ONLY on Mechanical Engineering roles: Design Engineer, Manufacturing Engineer, Automotive Engineer, Thermal Engineer, Materials Engineer, etc.'
      : branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. NEVER mention backend engineer, frontend engineer, full-stack developer, web developer, or any CSE/web development roles (unless in embedded/IoT context with proper qualification). Focus ONLY on Electrical Engineering roles: Power Systems Engineer, Control Systems Engineer, Electrical Design Engineer, etc.'
      : branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. NEVER mention backend engineer, frontend engineer, full-stack developer, web developer, or any CSE/web development roles (unless in embedded systems/IoT context with proper qualification). Focus ONLY on Electronics Engineering roles: VLSI Engineer, Embedded Systems Engineer, Hardware Engineer, etc.'
      : branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Focus on CSE roles: Software Engineer, Backend Engineer, Frontend Engineer, Full-Stack Developer, etc. Do NOT mention Mechanical/Electrical/Electronics-specific roles like Design Engineer (CAD), Manufacturing Engineer, Power Systems Engineer, etc.'
      : '';
    
    return `You're a career counselor for ${branch} Engineering Year ${year} students in India. Generate a reality check for a student considering the ${context.pathName} path.

${yearSpecificInstructions}

${branchEnforcement}

STUDENT PROFILE:
- Age: ${context.age || (year === 1 ? 18 : year === 2 ? 19 : year === 3 ? 20 : 21)} years old
- Branch: ${branch} Engineering
- Year: ${year}
- Financial pressure: ${context.financialPressure}
- Execution reliability: ${context.executionReliability}
- Top career clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}
- Overall profile: ${context.studentProfile}
${context.currentTechSkills && context.currentTechSkills.length > 0 ? `- Current tech skills: ${context.currentTechSkills.join(', ')}` : ''}

PATH: ${context.pathName}

CRITICAL RULES:
- Use "you" directly - be personal and specific
- ${year === 4 ? 'Be brutally honest - no false hope, no sugarcoating' : 'Be honest but supportive'}
- Use specific numbers (₹ LPA, months, hours/week) when relevant
- ${year >= 3 ? 'Ask hard questions they\'re avoiding' : 'Ask thoughtful questions to guide exploration'}
- Use Indian context (placement season, MS/M.Tech, ₹ salaries, internships, FAANG vs startups)
- ${year === 4 ? 'Focus on immediate reality (next 1-3 months)' : year === 3 ? 'Focus on near-term reality (next 6-12 months)' : 'Focus on exploration timeline (next 1-2 years)'}
- NO predictions - just current situation assessment
- ${branch}-specific context ONLY (${branch === 'CSE' ? 'coding, algorithms, systems' : branch === 'Electrical' ? 'power systems, control systems, circuits' : branch === 'Electronics' ? 'hardware, embedded, circuits' : branch === 'Mechanical' ? 'design, manufacturing, CAD' : 'business, analytics'})

COVER (${year === 4 ? '250-300' : '200-250'} words):
${focusAreas}

TONE:
${toneGuidance}
- Use "you" throughout
- ${year === 4 ? 'Specific with numbers' : 'Specific but encouraging'}
- India-specific context
- ${branch}-specific technical context

${year === 4 ? 'Use GPT-4o for maximum honesty and personalization.' : 'Use appropriate AI model for year-appropriate guidance.'}`;
  },
  
  generateStats(context: RealityCheckSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Execution Level', value: context.executionReliability.toUpperCase(), icon: '✅' },
      { label: 'Year', value: `Year ${context.year}`, icon: '🎓' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  },
  
  generateCallout(context: RealityCheckSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialPressure === 'high' && context.year === 4) {
      return {
        type: 'warning',
        text: `With ${context.financialPressure} financial pressure, immediate income may be a priority. Consider this in your job vs Masters decision.`
      };
    }
    if (context.year === 4 && context.executionReliability === 'low') {
      return {
        type: 'warning',
        text: `With ${context.executionReliability} execution reliability, focus on realistic goals and consistent effort.`
      };
    }
    return undefined;
  }
};

