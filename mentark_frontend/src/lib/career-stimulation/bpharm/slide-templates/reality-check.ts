/**
 * Reality Check Slide Template
 * 
 * Purpose: Honest assessment of current situation for the student
 * Used in: All paths, typically as first slide
 */

export interface RealityCheckSlideContext {
  pathName: string;
  year: number;
  studentProfile: string; // Human-readable profile summary
  financialPressure: string; // 'high' | 'medium' | 'low'
  executionReliability: string; // 'high' | 'medium' | 'low'
  topClusters: string[];
  age?: number;
}

export const realityCheckSlideTemplate = {
  type: 'reality_check' as const,
  heading: 'YOUR Reality Check',
  subheading: 'Next 6-12 Months',
  emoji: '⚡',
  
  buildPrompt(context: RealityCheckSlideContext): string {
    const year = context.year;
    
    // Year-specific instructions
    let yearSpecificInstructions = '';
    let focusAreas = '';
    let toneGuidance = '';
    
    if (year === 1) {
      yearSpecificInstructions = `YEAR 1 CONTEXT: This is about AWARENESS and EXPLORATION, not decisions. The student is building foundation and exploring interests. Be gentle but honest.`;
      focusAreas = `1. **Current Awareness:** What do you know about this path? What are you still discovering?
2. **Foundation Building:** What foundation do you need to build in Year 1-2 to explore this path?
3. **Early Exposure:** How can you get early exposure to this area? (projects, talks, basic skills)
4. **No Pressure:** Remind them this is exploration phase - no urgent decisions needed
5. **Interest Alignment:** Does this path align with your current interests and comfort zones?`;
      toneGuidance = `- Supportive and exploratory
- Focus on awareness, not decisions
- Gentle guidance, not pressure
- Encourage exploration`;
    } else if (year === 2) {
      yearSpecificInstructions = `YEAR 2 CONTEXT: This is about CAPABILITY TESTING and EXPOSURE. The student should test their fit through projects and early experiences.`;
      focusAreas = `1. **Capability Testing:** What projects or experiences can test your fit for this path?
2. **Skill Development:** What skills should you start building now?
3. **Exposure Opportunities:** How can you get real exposure? (internships, projects, competitions)
4. **Fit Assessment:** How will you know if this path fits you?
5. **Alternative Exploration:** What other paths should you explore in parallel?`;
      toneGuidance = `- Action-oriented but exploratory
- Focus on testing and exposure
- Encourage experimentation
- Practical and specific`;
    } else if (year === 3) {
      yearSpecificInstructions = `YEAR 3 CONTEXT: This is about DIRECTION and DIFFERENTIATION. The student needs to start making directional choices (specialization, M.Pharm vs job).`;
      focusAreas = `1. **Directional Clarity:** What direction does this path take you? (specialization, industry focus)
2. **Decision Timeline:** What decisions do you need to make in Year 3-4?
3. **M.Pharm Consideration:** If relevant, should you consider M.Pharm for this path?
4. **Competitive Position:** Where do you stand vs peers considering this path?
5. **Differentiation:** How can you differentiate yourself for this path?`;
      toneGuidance = `- Direct but supportive
- Focus on direction, not just exploration
- Address decision-making
- Realistic about choices`;
    } else if (year === 4) {
      yearSpecificInstructions = `YEAR 4 CONTEXT: This is about CRITICAL DECISIONS and PLACEMENT. The student needs brutal honesty about placement, salaries, and immediate decisions.`;
      focusAreas = `1. **Immediate Situation:** Where do YOU stand right now? (placement season, M.Pharm decision, job readiness)
2. **Financial Reality:** Given YOUR financial pressure (${context.financialPressure}), what are YOUR constraints?
3. **Readiness Check:** With YOUR execution reliability (${context.executionReliability}), what can YOU realistically handle?
4. **Competitive Position:** Where do YOU stand vs peers? (honest assessment)
5. **Decision Urgency:** What decisions do YOU need to make in next 1-3 months?`;
      toneGuidance = `- Brutally honest - no sugarcoating
- Direct, no fluff
- Specific with numbers (₹ LPA, months)
- Ask hard questions they're avoiding
- Placement-focused`;
    }
    
    return `You're a career counselor for B.Pharm Year ${year} students in India. Generate a reality check for a student considering the ${context.pathName} path.

${yearSpecificInstructions}

STUDENT PROFILE:
- Age: ${context.age || (year === 1 ? 17 : year === 2 ? 18 : year === 3 ? 19 : 20)} years old
- Year: ${year}
- Financial pressure: ${context.financialPressure}
- Execution reliability: ${context.executionReliability}
- Top career clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}
- Overall profile: ${context.studentProfile}

PATH: ${context.pathName}

CRITICAL RULES:
- Use descriptive, pattern-based language, NOT prescriptive ("you should", "you must")
- Use phrases like "students often find", "some students benefit from", "it can be helpful to"
- Be personal and specific but avoid directive language
- ${year === 4 ? 'Be brutally honest - no false hope, no sugarcoating' : 'Be honest but supportive'}
- Use specific numbers (₹ LPA, months, hours/week) when relevant
- ${year >= 3 ? 'Ask hard questions they\'re avoiding' : 'Ask thoughtful questions to guide exploration'}
- Use Indian context (placement season, M.Pharm, ₹ salaries, internships)
- ${year === 4 ? 'Focus on immediate reality (next 1-3 months)' : year === 3 ? 'Focus on near-term reality (next 6-12 months)' : 'Focus on exploration timeline (next 1-2 years)'}
- NO predictions - just current situation assessment
- NO prescriptive language - describe patterns, not commands

COVER (${year === 4 ? '250-300' : '200-250'} words):
${focusAreas}

TONE:
${toneGuidance}
- Use "you" throughout
- ${year === 4 ? 'Specific with numbers' : 'Specific but encouraging'}
- India-specific context

${year === 4 ? 'Use GPT-4o for maximum honesty and personalization.' : 'Use appropriate AI model for year-appropriate guidance.'}`;
  },
  
  generateStats(context: RealityCheckSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Financial Pressure', value: context.financialPressure.toUpperCase(), icon: '💰' },
      { label: 'Execution Level', value: context.executionReliability.toUpperCase(), icon: '✅' },
      { label: 'Year', value: `Year ${context.year}`, icon: '🎓' },
    ];
  },
  
  generateCallout(context: RealityCheckSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.financialPressure === 'high') {
      return {
        type: 'warning',
        text: `With ${context.financialPressure} financial pressure, immediate income may be a priority. Consider this in your decisions.`
      };
    }
    return undefined;
  }
};


