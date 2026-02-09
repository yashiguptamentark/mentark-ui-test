/**
 * Next Steps & Actions Slide Template
 * 
 * Purpose: Concrete actions to explore/pursue this path
 * Used in: All paths, typically as last slide
 */

export interface NextStepsSlideContext {
  pathName: string;
  year: number;
  executionReliability: string; // 'high' | 'medium' | 'low'
  topClusters: string[];
}

export const nextStepsSlideTemplate = {
  type: 'next_steps' as const,
  heading: 'Next Steps',
  subheading: 'How to Explore This Path',
  emoji: '🎯',
  
  buildPrompt(context: NextStepsSlideContext): string {
    const year = context.year;
    
    // Year-specific instructions
    let yearSpecificFocus = '';
    let timelineGuidance = '';
    
    if (year === 1) {
      yearSpecificFocus = `YEAR 1 FOCUS: Foundation building and awareness. No urgent decisions. Focus on exploration and building basic understanding.`;
      timelineGuidance = `1. **Foundation Actions (Next 1-3 Months):** What basic understanding or skills should you build?
2. **Exploration Steps (Next 6-12 Months):** How can you explore this path? (talks, basic projects, reading)
3. **Awareness Building:** What should you learn about this path? (roles, requirements, industry context)
4. **Early Exposure:** How can you get gentle exposure? (campus events, online courses, basic projects)
5. **No Pressure:** Remind them there's no urgency - this is exploration phase`;
    } else if (year === 2) {
      yearSpecificFocus = `YEAR 2 FOCUS: Capability testing and exposure. Start building skills and testing fit through projects.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What can you start doing right now?
2. **Project Work (Next 3-6 Months):** What projects can test your fit for this path?
3. **Skill Building:** What specific skills should you develop? (technical, soft skills)
4. **Exposure Opportunities:** How can you get real exposure? (internships, competitions, workshops)
5. **Fit Assessment:** How will you evaluate if this path fits you?`;
    } else if (year === 3) {
      yearSpecificFocus = `YEAR 3 FOCUS: Direction and differentiation. Start making choices and building specialization.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What decisions or preparations are needed now?
2. **Short-term Steps (Next 3-6 Months):** What should you prepare? (specialization choice, M.Pharm prep, job prep)
3. **Skill Building:** What specialized skills should you develop?
4. **Network/Exposure:** How can you get industry exposure? (internships, connections, industry talks)
5. **Decision Timeline:** When do you need to make key decisions? (M.Pharm application, specialization choice)`;
    } else if (year === 4) {
      yearSpecificFocus = `YEAR 4 FOCUS: Critical actions and placement. Immediate decisions and job readiness.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What must you do RIGHT NOW? (applications, prep, decisions)
2. **Short-term Steps (Next 3-6 Months):** What should you prepare/explore? (placement prep, M.Pharm applications)
3. **Skill Building:** What skills are critical for placement/job readiness?
4. **Network/Exposure:** How can you leverage connections? (referrals, alumni, industry contacts)
5. **Decision Timeline:** What decisions must you make and when? (job offers, M.Pharm, MBA)`;
    }
    
    return `Provide concrete, actionable next steps for a B.Pharm Year ${year} student to explore the ${context.pathName} path.

${yearSpecificFocus}

STUDENT CONTEXT:
- Year: ${year}
- Execution reliability: ${context.executionReliability}
- Top clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}

PATH: ${context.pathName}

CRITICAL RULES:
- Use descriptive, pattern-based language, NOT prescriptive ("you should", "you must")
- Use phrases like "students often find", "some students benefit from", "it can be helpful to", "consider exploring"
- Be specific and actionable (not vague advice) but avoid directive commands
- Consider their execution reliability (${context.executionReliability})
- Provide concrete steps they CAN take, not steps they MUST take
- ${year === 4 ? 'Focus on immediate actions (next 1-3 months) - placement season urgency' : year === 3 ? 'Include both immediate (next month) and short-term (next 3-6 months) actions' : 'Include exploration timeline (next 6-12 months) - no urgency'}
- Make it realistic for Year ${year} level
- India-specific context (internships, exams, applications, placement season)
- NO prescriptive language - describe options and patterns, not commands

COVER (${year === 4 ? '250-300' : '200-250'} words):
${timelineGuidance}

TONE:
- Actionable and specific
- Realistic for their execution level (${context.executionReliability})
- ${year === 4 ? 'Urgent but practical' : year === 1 ? 'Encouraging and exploratory' : 'Encouraging but practical'}
- Clear and direct
- India-specific

Use appropriate AI model for year-appropriate guidance.`;
  },
  
  generateStats(context: NextStepsSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Execution Level', value: context.executionReliability.toUpperCase(), icon: '✅' },
      { label: 'Timeline', value: 'Next 3-6 Months', icon: '📅' },
    ];
  }
};


