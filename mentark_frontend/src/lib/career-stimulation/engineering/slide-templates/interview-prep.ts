/**
 * Interview Prep Slide Template (Engineering)
 * 
 * Purpose: Technical interview preparation for engineering
 * Used in: Year 3-4 paths
 */

export interface InterviewPrepSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  year: number;
  currentTechSkills?: string[];
}

export const interviewPrepSlideTemplate = {
  type: 'interview_prep' as const,
  heading: 'Interview Preparation',
  subheading: 'Get Interview-Ready',
  emoji: '🎤',
  
  buildPrompt(context: InterviewPrepSlideContext): string {
    const branchInterviewContext = context.branch === 'CSE'
      ? 'CSE interviews: Data structures & algorithms, system design, coding rounds, behavioral questions, system design rounds (for senior roles)'
      : context.branch === 'Electrical'
      ? 'Electrical interviews: Power systems fundamentals, control systems, circuit analysis, MATLAB/Simulink, problem-solving, technical discussions'
      : context.branch === 'Electronics'
      ? 'Electronics interviews: Circuit design, embedded systems, hardware fundamentals, problem-solving, technical discussions'
      : context.branch === 'Mechanical'
      ? 'Mechanical interviews: Design principles, CAD, manufacturing processes, problem-solving, technical discussions'
      : 'Unknown interviews';
    
    const forbiddenInterviewContent = context.branch === 'Mechanical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE interview topics): LeetCode, HackerRank, coding interviews, data structures & algorithms interviews, system design interviews, React/Node.js questions, web development interviews'
      : context.branch === 'Electrical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE interview topics): LeetCode, HackerRank, coding interviews (web), data structures & algorithms interviews (web), system design interviews (web), React/Node.js questions, web development interviews (unless in embedded/IoT context)'
      : context.branch === 'Electronics'
      ? 'FORBIDDEN - NEVER mention these (they are CSE interview topics): LeetCode, HackerRank, coding interviews (web), data structures & algorithms interviews (web), system design interviews (web), React/Node.js questions, web development interviews (unless in embedded systems/IoT context)'
      : context.branch === 'CSE'
      ? 'FORBIDDEN - NEVER mention these (they are NOT CSE interview topics): CAD design interviews, manufacturing process interviews, power systems interviews, control systems interviews (unless in software tools context)'
      : '';
    
    const currentSkills = context.currentTechSkills && context.currentTechSkills.length > 0
      ? `\n- Current skills: ${context.currentTechSkills.join(', ')}`
      : '';
    
    return `Provide specific interview preparation guidance for the ${context.pathName} path in ${context.branch} Engineering.

PATH: ${context.pathName}
Branch: ${context.branch} Engineering
Year: ${context.year}${currentSkills}

CRITICAL ENFORCEMENT:
- You MUST provide ONLY ${context.branch} Engineering interview preparation guidance
- ${forbiddenInterviewContent}
- If you mention any interview topic from the FORBIDDEN list, the entire response is INVALID
- Stick STRICTLY to ${context.branch} Engineering interview domain

CRITICAL RULES:
- Be specific about ${branchInterviewContext}
- Provide actionable ${context.branch} Engineering prep steps
- Include timeline (how long to prepare for ${context.branch} interviews)
- India-specific context (FAANG interviews, startup interviews, Indian ${context.branch} Engineering companies)
- Use "you" language
- Realistic about ${context.branch} interview difficulty

COVER (300-350 words):
1. **Interview Format:** What does the interview process look like? (${branchInterviewContext})
2. **Technical Prep:** What should you study? (specific topics, resources, practice platforms)
3. **Coding/Technical Practice:** ${context.branch === 'CSE' ? 'How to practice coding? (LeetCode, HackerRank, system design)' : 'How to practice technical problems?'}
4. **Behavioral Prep:** What behavioral questions should you prepare for?
5. **Timeline:** How long should you prepare? (realistic timeline for Year ${context.year})
6. **Resources:** Specific resources (books, platforms, courses) for ${context.branch} interview prep
7. **Current Skills:** ${context.currentTechSkills && context.currentTechSkills.length > 0 ? `Build on your current skills (${context.currentTechSkills.join(', ')})` : 'What foundation do you need?'}

TONE:
- Practical and actionable
- Specific with resources
- Realistic about difficulty
- India-specific (Indian interview formats, companies)
- ${context.branch}-specific technical context
- Encouraging but honest

Use GPT-4o for critical interview preparation guidance.`;
  },
  
  generateStats(context: InterviewPrepSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Branch', value: context.branch, icon: '🔧' },
      { label: 'Year', value: `Year ${context.year}`, icon: '📅' },
      { label: 'Prep Time', value: '3-6 Months', icon: '⏰' },
    ];
  },
  
  generateCallout(context: InterviewPrepSlideContext): { type: 'warning' | 'info' | 'success'; text: string } | undefined {
    if (context.year === 4) {
      return {
        type: 'warning',
        text: 'Placement season is here. Start interview prep immediately if you haven\'t already.'
      };
    }
    return {
      type: 'info',
      text: `Start interview prep early in Year ${context.year} to be ready for Year 4 placement season.`
    };
  }
};

