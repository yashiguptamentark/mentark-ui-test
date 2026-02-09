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
  degreeType?: 'computer_science' | 'biotechnology' | 'mathematics' | 'physics';
}

export const nextStepsSlideTemplate = {
  type: 'next_steps' as const,
  heading: 'Next Steps',
  subheading: 'How to Explore This Path',
  emoji: '🎯',
  
  buildPrompt(context: NextStepsSlideContext): string {
    const year = context.year;
    const degreeName = context.degreeType === 'computer_science' ? 'B.Sc Computer Science' :
                       context.degreeType === 'biotechnology' ? 'B.Sc Biotechnology' :
                       context.degreeType === 'mathematics' ? 'B.Sc Mathematics' :
                       context.degreeType === 'physics' ? 'B.Sc Physics' : 'B.Sc';
    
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
      yearSpecificFocus = `YEAR 3 FOCUS: Critical decisions and placement. Immediate actions for M.Sc/M.Tech prep or job readiness.`;
      timelineGuidance = `1. **Immediate Actions (Next 1 Month):** What decisions or preparations are needed now?
2. **Short-term Steps (Next 3-6 Months):** What should you prepare? (M.Sc/M.Tech prep, GATE/JAM, job prep, placement)
3. **Skill Building:** What specialized skills should you develop?
4. **Network/Exposure:** How can you get industry exposure? (internships, connections, industry talks)
5. **Decision Timeline:** When do you need to make key decisions? (M.Sc/M.Tech application, job applications, placement)`;
    }
    
    return `Provide concrete, actionable next steps for a ${degreeName} Year ${year} student to explore the ${context.pathName} path.

${yearSpecificFocus}

STUDENT CONTEXT:
- Year: ${year}
- Execution reliability: ${context.executionReliability}
- Top clusters: ${context.topClusters && context.topClusters.length > 0 ? context.topClusters.join(', ') : 'exploring options'}

PATH: ${context.pathName}

CRITICAL RULES:
- Be specific and actionable (not vague advice)
- Consider their execution reliability (${context.executionReliability})
- Provide concrete steps they can take NOW
- ${year === 3 ? 'Focus on immediate actions (next 1-3 months) - placement/M.Sc decision urgency' : year === 2 ? 'Include both immediate (next month) and short-term (next 3-6 months) actions' : 'Include exploration timeline (next 6-12 months) - no urgency'}
- Make it realistic for Year ${year} level
- India-specific context (internships, exams like GATE/JAM, applications, placement season)

COVER (${year === 3 ? '250-300' : '200-250'} words):
${timelineGuidance}

TONE:
- Actionable and specific
- Realistic for their execution level (${context.executionReliability})
- ${year === 3 ? 'Urgent but practical' : year === 1 ? 'Encouraging and exploratory' : 'Encouraging but practical'}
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

