/**
 * Tech Stack Slide Template (Engineering)
 * 
 * Purpose: Technologies, frameworks, tools for this engineering path
 * Used in: Technical paths (CSE, Electronics, Mechanical)
 */

export interface TechStackSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  year: number;
  currentTechSkills?: string[];
  recommendedTechStack?: string[];
  learningPath?: string[];
}

export const techStackSlideTemplate = {
  type: 'tech_stack' as const,
  heading: 'Tech Stack & Tools',
  subheading: "Technologies You'll Work With",
  emoji: '💻',
  
  buildPrompt(context: TechStackSlideContext): string {
    const branchTechContext = context.branch === 'CSE'
      ? 'CSE technologies: Programming languages (Python, Java, JavaScript, Go, Rust), frameworks (React, Node.js, Django, Spring), databases (PostgreSQL, MongoDB, Redis), cloud (AWS, GCP, Azure), tools (Docker, Kubernetes, Git)'
      : context.branch === 'Electrical'
      ? 'Electrical technologies: MATLAB/Simulink, PLC programming (Siemens, Allen-Bradley), SCADA systems, power system analysis tools (ETAP, PSS/E), control system design tools, embedded systems (C/C++), IoT platforms'
      : context.branch === 'Electronics'
      ? 'Electronics technologies: Hardware (Arduino, Raspberry Pi, FPGAs), embedded systems (C/C++, RTOS), circuit design (Altium, KiCad), simulation (SPICE, MATLAB), IoT platforms'
      : context.branch === 'Mechanical'
      ? 'Mechanical technologies: CAD software (SolidWorks, AutoCAD, CATIA), simulation (ANSYS, MATLAB), manufacturing (CNC, 3D printing), materials (composites, metals), analysis tools'
      : 'Unknown technologies';
    
    // Forbidden technologies for each branch
    const forbiddenTech = context.branch === 'CSE'
      ? 'FORBIDDEN - NEVER mention these (they are NOT CSE technologies): SolidWorks, AutoCAD, CATIA, ANSYS, MATLAB (for mechanical), CNC machines, 3D printing (for manufacturing), ETAP, PSS/E, PLC programming, SCADA systems (unless in software tools context)'
      : context.branch === 'Mechanical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development technologies): React, Node.js, Django, Spring Boot, PostgreSQL, MongoDB, Redis, AWS (for web), GCP (for web), Azure (for web), Docker (for web), Kubernetes (for web), Git (for web development), JavaScript (for web), TypeScript, HTML, CSS (unless in automation/PLC context)'
      : context.branch === 'Electrical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development technologies): React, Node.js, Django, Spring Boot, PostgreSQL, MongoDB, Redis, AWS (for web), GCP (for web), Azure (for web), Docker (for web), Kubernetes (for web), Git (for web development), JavaScript (for web), TypeScript, HTML, CSS (unless in embedded/IoT context with proper qualification)'
      : context.branch === 'Electronics'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development technologies): React, Node.js, Django, Spring Boot, PostgreSQL, MongoDB, Redis, AWS (for web), GCP (for web), Azure (for web), Docker (for web), Kubernetes (for web), Git (for web development), JavaScript (for web), TypeScript, HTML, CSS (unless in embedded systems/IoT context with proper qualification)'
      : '';
    
    const currentSkills = context.currentTechSkills && context.currentTechSkills.length > 0
      ? `\n- Current tech skills: ${context.currentTechSkills.join(', ')}`
      : '';
    
    return `Explain the tech stack, tools, and technologies for the ${context.pathName} path in ${context.branch} Engineering.

PATH: ${context.pathName}
Branch: ${context.branch} Engineering
Year: ${context.year}${currentSkills}

CRITICAL ENFORCEMENT:
- You MUST focus ONLY on ${context.branch}-specific technologies and tools
- ${forbiddenTech}
- If you mention any technology from the FORBIDDEN list, the entire response is INVALID
- Stick STRICTLY to ${context.branch} Engineering technology domain

CRITICAL RULES:
- Be specific about ${branchTechContext}
- List actual ${context.branch}-specific technologies, not generic categories
- Include learning path (what to learn first, second, third) for ${context.branch} technologies
- Show progression from beginner to advanced in ${context.branch} domain
- India-specific context (what Indian ${context.branch} Engineering companies use)
- Use "you" language
- ${context.year >= 3 ? 'Include interview-relevant ${context.branch} technologies' : 'Focus on foundational ${context.branch} technologies'}

COVER (250-300 words):
1. **Core Technologies:** What are the essential ${context.branch} Engineering technologies for this path? (${branchTechContext})
2. **Learning Path:** What ${context.branch} technologies should you learn first, second, third? (progression order)
3. **Tools & Frameworks:** What specific ${context.branch}-specific tools and frameworks will you use?
4. **Current Skills:** ${context.currentTechSkills && context.currentTechSkills.length > 0 ? `How do your current ${context.branch} skills (${context.currentTechSkills.join(', ')}) fit?` : 'What ${context.branch} foundation do you need to build?'}
5. **Industry Standards:** What ${context.branch} technologies do Indian companies actually use?
${context.year >= 3 ? `6. **Interview Prep:** What ${context.branch} technologies are commonly asked in interviews?` : ''}

TONE:
- Technical but accessible
- Specific with ${context.branch} technology names
- Actionable learning path for ${context.branch}
- India-specific (Indian ${context.branch} tech stack)
- ${context.branch}-specific context ONLY

Use Perplexity for accurate ${context.branch} Engineering technology research.`;
  },
  
  generateStats(context: TechStackSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Branch', value: context.branch, icon: '🔧' },
      { label: 'Year', value: `Year ${context.year}`, icon: '📅' },
      { label: 'Current Skills', value: context.currentTechSkills && context.currentTechSkills.length > 0 ? `${context.currentTechSkills.length} skills` : 'Building', icon: '💪' },
    ];
  }
};

