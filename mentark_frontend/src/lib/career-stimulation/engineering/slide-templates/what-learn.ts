/**
 * What You'll Learn Slide Template (Engineering)
 * 
 * Purpose: Skills, tech stacks, and experiences this path offers
 * Used in: All paths
 */

export interface WhatLearnSlideContext {
  pathName: string;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  year: number;
  pathDescription: string;
}

export const whatLearnSlideTemplate = {
  type: 'what_learn' as const,
  heading: "What You'll Learn & Experience",
  subheading: 'Skills & Growth Opportunities',
  emoji: '📚',
  
  buildPrompt(context: WhatLearnSlideContext): string {
    const branchContext = context.branch === 'CSE' 
      ? 'programming languages (Python, Java, JavaScript, Go, Rust), algorithms, data structures, system design, databases, cloud platforms'
      : context.branch === 'Electrical'
      ? 'power systems, control systems, power electronics, electrical design, MATLAB/Simulink, PLC programming, SCADA systems, circuit analysis'
      : context.branch === 'Electronics'
      ? 'circuit design, embedded systems, VLSI, signal processing, IoT, hardware-software integration, microcontroller programming'
      : context.branch === 'Mechanical'
      ? 'CAD software (SolidWorks, AutoCAD, CATIA), manufacturing processes, design principles, materials science, automation, thermal analysis'
      : 'business analytics, financial modeling, data analysis, market research, operations';
    
    // Forbidden skills/technologies for each branch
    const forbiddenSkills = context.branch === 'CSE'
      ? 'FORBIDDEN - NEVER mention these (they are NOT CSE skills): CAD design, manufacturing processes, power systems design, control systems design, circuit design (hardware), thermal analysis, materials science (unless in software tools context)'
      : context.branch === 'Mechanical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development skills): React, Node.js, Django, Spring Boot, web development, mobile app development, backend development, frontend development, full-stack development, Python for web development, JavaScript for web development, Java for web development (unless in automation/PLC context)'
      : context.branch === 'Electrical'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development skills): React, Node.js, Django, Spring Boot, web development, mobile app development, backend development, frontend development, full-stack development, Python for web development, JavaScript for web development, Java for web development (unless in embedded/IoT context with proper qualification)'
      : context.branch === 'Electronics'
      ? 'FORBIDDEN - NEVER mention these (they are CSE/web development skills): React, Node.js, Django, Spring Boot, web development, mobile app development, backend development, frontend development, full-stack development, Python for web development, JavaScript for web development, Java for web development (unless in embedded systems/IoT context with proper qualification)'
      : '';
    
    return `Explain what skills, technologies, and learning opportunities the ${context.pathName} offers for a ${context.branch} Engineering Year ${context.year} student.

PATH: ${context.pathName}
Description: ${context.pathDescription}
Branch: ${context.branch} Engineering

CRITICAL ENFORCEMENT:
- You MUST focus ONLY on ${context.branch}-specific skills and technologies
- ${forbiddenSkills}
- If you mention any skill from the FORBIDDEN list, the entire response is INVALID
- Stick STRICTLY to ${context.branch} Engineering domain

CRITICAL RULES:
- Focus on ${branchContext}
- Be specific about ${context.branch}-specific technologies and tools ONLY
- Include both technical and soft skills relevant to ${context.branch}
- Mention growth opportunities in ${context.branch} Engineering
- India-specific context (Indian engineering companies, startups, FAANG India for ${context.branch})
- Use "you" language
- ${context.year >= 3 ? 'Include interview preparation and job readiness for ${context.branch} roles' : 'Focus on foundational ${context.branch} learning'}

COVER (200-250 words):
1. **Technical Skills:** What specific ${context.branch} Engineering skills will you develop? (${branchContext})
2. **Technologies & Tools:** What specific ${context.branch}-specific technologies, frameworks, and tools will you work with?
3. **Soft Skills:** What communication, problem-solving, leadership, or other skills will you build in ${context.branch} context?
4. **Experiences:** What kind of ${context.branch} Engineering work experiences and exposure will you get? (projects, internships, real-world applications)
5. **Growth Areas:** How will this path help you grow professionally in ${context.branch} Engineering?

TONE:
- Informative and clear
- Focus on ${context.branch} Engineering learning and development
- Specific and actionable
- Encouraging
- Technical but accessible
- ${context.branch}-specific context ONLY

Use Perplexity for accurate ${context.branch} Engineering skill and technology research.`;
  },
  
  generateStats(context: WhatLearnSlideContext): Array<{ label: string; value: string; icon: string }> {
    return [
      { label: 'Path Type', value: context.pathName, icon: '🎯' },
      { label: 'Year', value: `Year ${context.year}`, icon: '📅' },
      { label: 'Branch', value: context.branch, icon: '🔧' },
    ];
  }
};

