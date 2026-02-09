/**
 * B.COM BUSINESS EXAMPLES LIBRARY
 * 
 * Real-life commerce career stories and examples for B.Com students.
 * Used to make analytics descriptions more relatable and engaging.
 * 
 * Tone: Big-brother/sister sharing experiences
 * Format: Short, punchy stories with lessons
 * Focus: CA/CPA paths, Masters vs Job, Commerce careers
 */

export interface CommerceExample {
  story: string;
  lesson: string;
  context: 'year1' | 'year2' | 'year3' | 'all';
  category: 'success' | 'learning' | 'pivot' | 'financial' | 'skill' | 'ca_cpa' | 'masters';
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2' | 'all';
}

/**
 * Year 1 Examples - Orientation & Exploration
 */
export const COMMERCE_Y1_EXAMPLES: CommerceExample[] = [
  {
    story: "I know someone from a tier-2 college who was confused about CA in Year 1. Everyone said 'do CA' but they weren't sure. They did two things: started CA foundation (low commitment) and did a small accounting internship. By Year 2, they had clarity - loved the numbers, hated the internship routine. They dropped CA, focused on finance, and now work at a FinTech earning ₹12LPA.",
    lesson: "Explore both paths early. CA foundation is low commitment, internships show reality. Clarity comes from trying, not thinking.",
    context: 'year1',
    category: 'ca_cpa',
    location: 'tier2'
  },
  {
    story: "There's a student I know - let's call her Priya. She thought B.Com was 'easy' and would coast through. First semester hit hard - accounting concepts, tax laws, financial statements. She failed 2 subjects. Reality check: B.Com needs different skills - analytical thinking, attention to detail, number comfort. She adjusted, started studying regularly, and by Year 2, she was top of her batch.",
    lesson: "B.Com isn't easier, it's different. Analytical skills and consistency matter more than memorization.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I know someone who built Excel skills in Year 1 - just basic formulas, pivot tables, VLOOKUP. Nothing fancy. But when internship season came in Year 2, they got an offer just because they could handle Excel better than others. That one skill opened doors.",
    lesson: "Small skills compound. Excel, Tally, basic accounting software - these are commerce basics that employers value.",
    context: 'year1',
    category: 'skill',
    location: 'all'
  },
  {
    story: "Here's a story from Delhi - a student was confused about career paths in Year 1. Tried accounting, then finance, then marketing. By Year 2, they had clarity because they did 3 small projects in different areas. Exploration works, but do it intentionally with reflection.",
    lesson: "Confusion is normal in Year 1. Try different areas, but reflect on what you learn from each experience.",
    context: 'year1',
    category: 'learning',
    location: 'delhi'
  },
  {
    story: "I know someone who started CA foundation in Year 1, realized it wasn't for them, and switched to focusing on job skills. They learned Tally, Excel, and basic accounting. Got a job at ₹5LPA right after graduation. No CA, but still doing well. CA isn't the only path.",
    lesson: "CA is one path, not the only path. Many successful commerce careers don't require CA.",
    context: 'year1',
    category: 'pivot',
    location: 'all'
  }
];

/**
 * Year 2 Examples - Decision Making & Commitment
 */
export const COMMERCE_Y2_EXAMPLES: CommerceExample[] = [
  {
    story: "I know someone who had to choose: CA articleship (₹3k/month, 3 years) vs job (₹5LPA). They chose articleship, completed CA in 3.5 years, and now earn ₹18LPA. The sacrifice paid off, but it was a 3.5-year commitment with low income.",
    lesson: "CA is a long-term investment. Low income for 3-4 years, but higher ceiling later. Only worth it if you're committed.",
    context: 'year2',
    category: 'ca_cpa',
    location: 'all'
  },
  {
    story: "There's a student from Mumbai who was average academically (60% marks) but got into a good M.Com program because of strong recommendation letters and a good statement of purpose. They did M.Com, got placed at ₹8LPA, and now work in corporate finance. Grades matter, but they're not everything.",
    lesson: "Masters admissions look at the whole profile. Recommendations, SOP, and interview matter as much as grades.",
    context: 'year2',
    category: 'masters',
    location: 'mumbai'
  },
  {
    story: "Let me tell you about someone who focused on digital skills in Year 2 - learned Excel advanced, SQL basics, and data visualization. Did 2 internships in analytics roles. Now works at an e-commerce company earning ₹10LPA. Commerce + tech skills = high demand.",
    lesson: "Commerce + tech skills (Excel, SQL, Python basics) open doors to high-paying analytics roles.",
    context: 'year2',
    category: 'skill',
    location: 'all'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 skills superficially - Tally basics, Excel basics, tax basics, finance basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master 3 skills deeply > knowing 10 skills superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student who got their job through a college senior. How? They engaged with the senior's LinkedIn posts, asked for advice (not jobs), built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first.",
    context: 'year2',
    category: 'success',
    location: 'all'
  },
  {
    story: "I know someone who chose job over CA articleship - took a ₹5LPA job at a mid-size firm. Worked 2 years, saved money, then did CA part-time. Now they're a CA earning ₹15LPA with 2 years of experience. Sometimes the unconventional path works.",
    lesson: "CA part-time is possible if you're disciplined. Job experience + CA beats CA alone in some cases.",
    context: 'year2',
    category: 'pivot',
    location: 'all'
  }
];

/**
 * Year 3 Examples - Transition & Positioning
 */
export const COMMERCE_Y3_EXAMPLES: CommerceExample[] = [
  {
    story: "I know someone from a tier-3 college who got into a top M.Com program. How? Strong work experience (2 years), good entrance score, and compelling essays about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with work experience, entrance scores, and a strong story.",
    context: 'year3',
    category: 'masters',
    location: 'tier2'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹6LPA job at a startup vs ₹20L Masters cost. They took the job, worked 2 years, saved money, then did Masters part-time. Now they're earning ₹12LPA with no debt. Sometimes the unconventional path works.",
    lesson: "Masters isn't the only path. Sometimes work experience + part-time Masters beats full-time Masters with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all'
  },
  {
    story: "I know someone who pivoted from accounting to data analytics - salary dropped from ₹7LPA to ₹5LPA initially. But 2 years later, they're at ₹14LPA with better growth. The pivot paid off, but required initial sacrifice.",
    lesson: "Career pivots require initial sacrifice. Lower salary short-term, but higher growth potential long-term.",
    context: 'year3',
    category: 'pivot',
    location: 'all'
  },
  {
    story: "There's a student who thought Masters was the only path. Got a job instead, worked in finance for 2 years, and now they're doing better than their Masters friends - no debt, 2 years of experience, and a ₹10LPA salary. Masters isn't mandatory.",
    lesson: "Masters is an option, not a requirement. Work experience can be equally valuable.",
    context: 'year3',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top accounting firm. How? They built a strong portfolio (3 projects), did 3 internships, networked aggressively, and aced the interview. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, skills, and networking.",
    context: 'year3',
    category: 'success',
    location: 'tier2'
  },
  {
    story: "Let me tell you about someone who completed CA final in their 3rd attempt. Most people give up after 2 attempts. They persisted, got their CA, and now earn ₹20LPA. CA final is tough, but persistence pays off.",
    lesson: "CA final has low pass rates. Multiple attempts are normal. Persistence and strategy matter more than first-attempt success.",
    context: 'year3',
    category: 'ca_cpa',
    location: 'all'
  },
  {
    story: "I know someone who chose Mumbai over their hometown (tier-2 city). Salary: ₹8LPA vs ₹5LPA. But cost of living: ₹3L/year vs ₹1.5L/year. Net savings were similar, but Mumbai had better opportunities. They stayed, got promoted, and now earn ₹15LPA. Location is a trade-off.",
    lesson: "Mumbai/Delhi offer higher salaries but higher costs. Tier-2 offers lower salaries but lower costs. Net savings might be similar, but growth opportunities differ.",
    context: 'year3',
    category: 'financial',
    location: 'mumbai'
  }
];

/**
 * Get relevant example based on context
 */
export function getRelevantCommerceExample(
  year: 1 | 2 | 3,
  category?: CommerceExample['category'],
  location?: CommerceExample['location']
): CommerceExample | null {
  const examples = year === 1 ? COMMERCE_Y1_EXAMPLES : year === 2 ? COMMERCE_Y2_EXAMPLES : COMMERCE_Y3_EXAMPLES;
  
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
export function getCommerceExamples(
  year: 1 | 2 | 3,
  count: number = 2,
  categories?: CommerceExample['category'][]
): CommerceExample[] {
  const examples = year === 1 ? COMMERCE_Y1_EXAMPLES : year === 2 ? COMMERCE_Y2_EXAMPLES : COMMERCE_Y3_EXAMPLES;
  
  let filtered = examples;
  if (categories && categories.length > 0) {
    filtered = examples.filter(e => categories.includes(e.category));
  }
  
  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
