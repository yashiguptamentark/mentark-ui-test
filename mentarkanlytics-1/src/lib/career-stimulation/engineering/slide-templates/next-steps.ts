/**
 * Next Steps & Actions Slide Template (Engineering)
 * 
 * Purpose: Concrete actions to explore/pursue this engineering path
 * Used in: All paths, typically as last slide
 */

export interface NextStepsSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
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
    const branch = context.branch;
    
    // Year-specific instructions
    let yearSpecificFocus = '';
    let timelineGuidance = '';
    
    const branchActions = branch === 'CSE'
      ? 'coding projects, algorithms practice, system design, open source contributions, hackathons, coding competitions'
      : branch === 'Electrical'
      ? 'power system projects, control system projects, renewable energy projects, smart grid projects, PLC programming, MATLAB/Simulink projects'
      : branch === 'Electronics'
      ? 'circuit projects, embedded systems projects, hardware prototyping, IoT projects, electronics competitions'
      : branch === 'Mechanical'
      ? 'CAD projects, design competitions, manufacturing internships, prototyping, engineering competitions'
      : 'business projects, data analysis, financial modeling, case studies, business competitions';
    
    if (year === 1) {
      yearSpecificFocus = `YEAR 1 FOCUS: Foundation building and awareness. No urgent decisions. Focus on exploration and building basic ${branch} understanding.`;
      timelineGuidance = `1. **Foundation Actions (Next 1-3 Months):** What basic ${branch} understanding or skills should you build?
2. **Exploration Steps (Next 6-12 Months):** How can you explore this path? (${branchActions})
3. **Awareness Building:** What should you learn about this path? (roles, requirements, industry context)
4. **Early Exposure:** How can you get gentle exposure? (campus events, online courses, basic projects)
5. **No Pressure:** Remind them there's no urgency - this is exploration phase`;
    } else if (year === 2) {
      yearSpecificFocus = `YEAR 2 FOCUS: Capability testing and exposure. Start building ${branch} skills and testing fit through projects.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What can you start doing right now?
2. **Project Work (Next 3-6 Months):** What ${branch} projects can test your fit for this path? (${branchActions})
3. **Skill Building:** What specific ${branch} skills should you develop? (technical, soft skills)
4. **Exposure Opportunities:** How can you get real exposure? (internships, competitions, workshops, hackathons)
5. **Fit Assessment:** How will you evaluate if this path fits you?`;
    } else if (year === 3) {
      yearSpecificFocus = `YEAR 3 FOCUS: Direction and differentiation. Start making choices and building ${branch} specialization.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What decisions or preparations are needed now?
2. **Short-term Steps (Next 3-6 Months):** What should you prepare? (specialization choice, Masters prep, job prep, interview prep)
3. **Skill Building:** What specialized ${branch} skills should you develop?
4. **Network/Exposure:** How can you get industry exposure? (internships, connections, industry talks, tech meetups)
5. **Decision Timeline:** When do you need to make key decisions? (Masters application, specialization choice, job applications)`;
    } else if (year === 4) {
      yearSpecificFocus = `YEAR 4 FOCUS: Critical actions and placement. Immediate decisions and job readiness in ${branch}.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What must you do RIGHT NOW? (applications, prep, decisions, interview prep)
2. **Short-term Steps (Next 3-6 Months):** What should you prepare/explore? (placement prep, Masters applications, job interviews)
3. **Skill Building:** What ${branch} skills are critical for placement/job readiness?
4. **Network/Exposure:** How can you leverage connections? (referrals, alumni, industry contacts, LinkedIn)
5. **Decision Timeline:** What decisions must you make and when? (job offers, Masters, startup vs FAANG)`;
    }
    
    const branchEnforcement = branch === 'Mechanical'
      ? 'CRITICAL ENFORCEMENT: This is MECHANICAL Engineering. Provide ONLY Mechanical Engineering next steps (CAD projects, design competitions, manufacturing internships, etc.). NEVER mention CSE/web development actions like coding projects, web development, React projects, etc.'
      : branch === 'Electrical'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRICAL Engineering. Provide ONLY Electrical Engineering next steps (power system projects, control system projects, etc.). NEVER mention CSE/web development actions unless in embedded/IoT context with proper qualification.'
      : branch === 'Electronics'
      ? 'CRITICAL ENFORCEMENT: This is ELECTRONICS Engineering. Provide ONLY Electronics Engineering next steps (circuit projects, embedded systems, etc.). NEVER mention CSE/web development actions unless in embedded systems/IoT context with proper qualification.'
      : branch === 'CSE'
      ? 'CRITICAL ENFORCEMENT: This is CSE Engineering. Provide CSE next steps (coding projects, algorithms, etc.). Do NOT mention Mechanical/Electrical/Electronics-specific actions like CAD projects, power system projects, etc.'
      : '';
    
    return `Provide concrete, actionable next steps for a ${branch} Engineering Year ${year} student to explore the ${context.pathName} path.

${branchEnforcement}

${yearSpecificFocus}

STUDENT CONTEXT:
- Branch: ${branch} Engineering
- Year: ${year}
- Execution reliability: ${context.executionReliability}
- Top clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}

PATH: ${context.pathName}

CRITICAL RULES:
- Be specific and actionable (not vague advice)
- Consider their execution reliability (${context.executionReliability})
- Provide concrete ${branch} Engineering steps they can take NOW
- ${year === 4 ? 'Focus on immediate ${branch} actions (next 1-3 months) - placement season urgency' : year === 3 ? 'Include both immediate (next month) and short-term (next 3-6 months) ${branch} actions' : 'Include exploration timeline (next 6-12 months) - no urgency'}
- Make it realistic for Year ${year} ${branch} Engineering level
- India-specific context (internships, exams, applications, placement season, FAANG, startups for ${branch})
- ${branch}-specific actions ONLY (${branchActions})

COVER (${year === 4 ? '250-300' : '200-250'} words):
${timelineGuidance}

TONE:
- Actionable and specific
- Realistic for their execution level (${context.executionReliability})
- ${year === 4 ? 'Urgent but practical' : year === 1 ? 'Encouraging and exploratory' : 'Encouraging but practical'}
- Clear and direct
- India-specific
- ${branch}-specific technical context

Use appropriate AI model for year-appropriate guidance.`;
  },
  
  generateStats(context: NextStepsSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Execution Level', value: context.executionReliability.toUpperCase(), icon: '✅' },
      { label: 'Timeline', value: 'Next 3-6 Months', icon: '📅' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  }
};

