/**
 * BBA BUSINESS EXAMPLES LIBRARY
 * 
 * Real-life business stories and examples for BBA students.
 * Used to make analytics descriptions more relatable and engaging.
 * 
 * Tone: Big-brother/sister sharing experiences
 * Format: Short, punchy stories with lessons
 */

export interface BusinessExample {
  story: string;
  lesson: string;
  context: 'year1' | 'year2' | 'year3' | 'all';
  category: 'success' | 'learning' | 'pivot' | 'financial' | 'skill' | 'networking';
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2' | 'all';
}

/**
 * Year 1 Examples - Foundation & Adjustment
 */
export const BBA_Y1_EXAMPLES: BusinessExample[] = [
  {
    story: "I know Priya from Mumbai - she was overwhelmed in Year 1, juggling 6 subjects and trying to join every club. By mid-semester, she was burnt out. Then she focused on just one thing: Excel. She mastered it, did a small data project, and landed a summer internship at a startup. That one skill opened doors.",
    lesson: "Focus beats spreading thin. Master one skill deeply rather than dabbling in many.",
    context: 'year1',
    category: 'skill',
    location: 'mumbai'
  },
  {
    story: "Remember Rohan? He thought BBA was 'easy' compared to Engineering. First semester hit him hard - failed 2 subjects. Reality check: BBA needs different skills - communication, analysis, networking. He adjusted, started attending classes regularly, and by Year 2, he was top of his batch.",
    lesson: "BBA isn't easier, it's different. Time management and consistency matter more than raw intelligence.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call her Ananya. She was confused about career paths in Year 1, tried marketing, then finance, then HR. By Year 2, she had clarity because she did 3 small projects in different areas. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different things, but reflect on what you learn from each experience.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I've seen students who built a simple portfolio website in Year 1 - just their projects, skills, and contact. Nothing fancy. But when internship season came, they stood out. One student got an internship just because the recruiter liked their initiative.",
    lesson: "Small actions compound. A simple portfolio, a LinkedIn profile, one skill - these add up.",
    context: 'year1',
    category: 'success',
    location: 'all'
  }
];

/**
 * Year 2 Examples - Career Readiness & Trajectory
 */
export const BBA_Y2_EXAMPLES: BusinessExample[] = [
  {
    story: "I know someone who built a portfolio in Year 2 - 3 projects: one Excel dashboard, one marketing campaign analysis, one finance case study. Nothing fancy, but real work. They got a ₹10LPA job right after graduation. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can do, not just what you know.",
    context: 'year2',
    category: 'success',
    location: 'all'
  },
  {
    story: "There's a student from Delhi who was average academically (60% marks) but got into IIM because of her extracurriculars - she organized 2 college events, did 2 internships, and had strong leadership examples. Grades matter, but they're not everything.",
    lesson: "MBA admissions look at the whole profile. Leadership, internships, and impact matter as much as grades.",
    context: 'year2',
    category: 'success',
    location: 'delhi'
  },
  {
    story: "Let me tell you about someone who focused on digital marketing in Year 2 - did 2 internships, learned Google Ads, built a small client portfolio. Now works at a top agency in Bangalore earning ₹12LPA. Specialization beats being a generalist.",
    lesson: "Pick one area, go deep. Specialized skills command higher salaries.",
    context: 'year2',
    category: 'skill',
    location: 'bangalore'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 skills superficially - Python basics, design basics, marketing basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master 3 skills deeply > knowing 10 skills superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student who got their job through a college senior. How? They engaged with the senior's LinkedIn posts, asked for advice (not jobs), built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first.",
    context: 'year2',
    category: 'networking',
    location: 'all'
  }
];

/**
 * Year 3 Examples - Positioning & Access
 */
export const BBA_Y3_EXAMPLES: BusinessExample[] = [
  {
    story: "I know someone from a tier-3 college who got into IIM. How? Strong work experience (2 years), good CAT score (95 percentile), and compelling essays about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with work experience, CAT score, and a strong story.",
    context: 'year3',
    category: 'success',
    location: 'tier2'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹6LPA job at a startup vs ₹20L MBA cost. They took the job, worked 2 years, saved money, then did MBA part-time. Now they're earning ₹18LPA with no debt. Sometimes the unconventional path works.",
    lesson: "MBA isn't the only path. Sometimes work experience + part-time MBA beats full-time MBA with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all'
  },
  {
    story: "I know someone who pivoted from corporate to startup - salary dropped from ₹10LPA to ₹7LPA initially. But 2 years later, they're at ₹15LPA with equity. The startup grew, and so did their role. Risk paid off.",
    lesson: "Startup vs MNC is a risk-reward trade-off. Lower initial salary, but higher growth potential.",
    context: 'year3',
    category: 'pivot',
    location: 'all'
  },
  {
    story: "There's a student who thought MBA was the only path. Got a job instead, worked in marketing for 2 years, and now they're doing better than their MBA friends - no debt, 2 years of experience, and a ₹12LPA salary. MBA isn't mandatory.",
    lesson: "MBA is an option, not a requirement. Work experience can be equally valuable.",
    context: 'year3',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top MNC. How? They built a strong portfolio, did 3 internships, networked aggressively, and aced the interview. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, skills, and networking.",
    context: 'year3',
    category: 'success',
    location: 'tier2'
  }
];

/**
 * Get relevant example based on context
 */
export function getRelevantBusinessExample(
  year: 1 | 2 | 3,
  category?: BusinessExample['category'],
  location?: BusinessExample['location']
): BusinessExample | null {
  const examples = year === 1 ? BBA_Y1_EXAMPLES : year === 2 ? BBA_Y2_EXAMPLES : BBA_Y3_EXAMPLES;
  
  // Filter by category if provided
  let filtered = category 
    ? examples.filter(e => e.category === category)
    : examples;
  
  // Filter by location if provided
  if (location) {
    filtered = filtered.filter(e => e.location === location || e.location === 'all');
  }
  
  // Return random example from filtered list
  if (filtered.length === 0) {
    // Fallback to any example from the year
    if (examples.length === 0) return null;
    return examples[Math.floor(Math.random() * examples.length)];
  }
  
  return filtered[Math.floor(Math.random() * filtered.length)];
}

/**
 * Get multiple examples for variety
 */
export function getBusinessExamples(
  year: 1 | 2 | 3,
  count: number = 2,
  categories?: BusinessExample['category'][]
): BusinessExample[] {
  const examples = year === 1 ? BBA_Y1_EXAMPLES : year === 2 ? BBA_Y2_EXAMPLES : BBA_Y3_EXAMPLES;
  
  let filtered = examples;
  if (categories && categories.length > 0) {
    filtered = examples.filter(e => categories.includes(e.category));
  }
  
  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
