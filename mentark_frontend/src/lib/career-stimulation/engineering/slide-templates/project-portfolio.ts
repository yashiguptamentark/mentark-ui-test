/**
 * Project Portfolio Slide Template (Engineering)
 * 
 * Purpose: Project ideas and portfolio building for engineering
 * Used in: Year 2-4 paths
 */

export interface ProjectPortfolioSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  year: number;
  currentTechSkills?: string[];
}

export const projectPortfolioSlideTemplate = {
  type: 'project_portfolio' as const,
  heading: 'Project Portfolio',
  subheading: 'Build Your Portfolio',
  emoji: '🛠️',
  
  buildPrompt(context: ProjectPortfolioSlideContext): string {
    const branchProjectContext = context.branch === 'CSE'
      ? 'CSE projects: Web apps, mobile apps, APIs, data pipelines, ML models, system design projects, open source contributions'
      : context.branch === 'Electrical'
      ? 'Electrical projects: Power system design, control system implementation, renewable energy systems, smart grid projects, IoT applications in power, PLC programming projects'
      : context.branch === 'Electronics'
      ? 'Electronics projects: IoT devices, embedded systems, circuit designs, hardware prototypes, sensor projects'
      : context.branch === 'Mechanical'
      ? 'Mechanical projects: CAD designs, prototypes, manufacturing projects, analysis projects, design competitions'
      : 'Unknown projects';
    
    // Forbidden project types for each branch
    const forbiddenProjects = context.branch === 'CSE'
      ? 'FORBIDDEN - NEVER mention these (they are NOT CSE projects): CAD design projects, manufacturing projects, power system design projects, control system projects, thermal analysis projects, materials testing projects (unless in software tools context)'
      : context.branch === 'Mechanical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development projects): Web application projects, mobile app development, React projects, Node.js projects, full-stack web projects, API development, database projects, cloud deployment projects, machine learning web projects (unless in automation/PLC context)'
      : context.branch === 'Electrical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development projects): Web application projects, mobile app development, React projects, Node.js projects, full-stack web projects, API development, database projects, cloud deployment projects (unless in embedded/IoT context with proper qualification)'
      : context.branch === 'Electronics'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development projects): Web application projects, mobile app development, React projects, Node.js projects, full-stack web projects, API development, database projects, cloud deployment projects (unless in embedded systems/IoT context with proper qualification)'
      : '';
    
    const currentSkills = context.currentTechSkills && context.currentTechSkills.length > 0
      ? `\n- Current skills: ${context.currentTechSkills.join(', ')}`
      : '';
    
    return `Provide specific project ideas and portfolio building guidance for the ${context.pathName} path in ${context.branch} Engineering Year ${context.year}.

PATH: ${context.pathName}
Branch: ${context.branch} Engineering
Year: ${context.year}${currentSkills}

CRITICAL ENFORCEMENT:
- You MUST provide ONLY ${context.branch}-specific project ideas
- ${forbiddenProjects}
- If you mention any project type from the FORBIDDEN list, the entire response is INVALID
- Stick STRICTLY to ${context.branch} Engineering project domain

CRITICAL RULES:
- Provide specific, actionable ${context.branch} Engineering project ideas (not vague suggestions)
- ${branchProjectContext}
- Show progression from beginner to advanced ${context.branch} projects
- Include portfolio presentation tips for ${context.branch} projects
- India-specific context (GitHub, portfolio sites, what ${context.branch} Engineering recruiters look for)
- Use "you" language
- ${context.year >= 3 ? 'Focus on interview-ready ${context.branch} projects' : 'Focus on learning ${context.branch} projects'}

COVER (250-300 words):
1. **Project Ideas:** 3-5 specific ${context.branch} Engineering project ideas for this path (${branchProjectContext})
2. **Difficulty Progression:** Start with beginner ${context.branch} projects, then intermediate, then advanced
3. **Portfolio Building:** How to present your ${context.branch} projects? (GitHub, portfolio site, documentation)
4. **Current Skills:** ${context.currentTechSkills && context.currentTechSkills.length > 0 ? `Build on your current ${context.branch} skills (${context.currentTechSkills.join(', ')})` : 'Start with foundational ${context.branch} projects'}
5. **Interview Readiness:** ${context.year >= 3 ? `What makes a ${context.branch} project interview-ready?` : `How do ${context.branch} projects help in future interviews?`}
6. **Timeline:** How long should each ${context.branch} project take? (realistic timelines)

TONE:
- Actionable and specific
- ${context.branch} Engineering project-focused
- Encouraging but realistic
- India-specific (GitHub, portfolio sites, Indian ${context.branch} Engineering recruiters)
- ${context.branch}-specific technical context ONLY

Use Perplexity for accurate ${context.branch} Engineering project research.`;
  },
  
  generateStats(context: ProjectPortfolioSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Branch', value: context.branch, icon: '🔧' },
      { label: 'Year', value: `Year ${context.year}`, icon: '📅' },
      { label: 'Focus', value: context.year >= 3 ? 'Interview-Ready' : 'Learning', icon: '🎯' },
    ];
  }
};

