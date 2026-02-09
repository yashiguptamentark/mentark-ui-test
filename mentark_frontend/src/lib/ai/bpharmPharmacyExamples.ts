/**
 * B.PHARM PHARMACY EXAMPLES LIBRARY
 * 
 * Real-life pharmacy career stories and examples for B.Pharm students.
 * Used to make analytics descriptions more relatable and engaging.
 * 
 * Tone: Big-brother/sister sharing experiences
 * Format: Short, punchy stories with lessons
 */

export interface PharmacyExample {
  story: string;
  lesson: string;
  context: 'year1' | 'year2' | 'year3' | 'year4' | 'all';
  category: 'success' | 'learning' | 'pivot' | 'financial' | 'skill' | 'career_path' | 'higher_studies';
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2' | 'all';
  career_cluster?: 'pharma_industry' | 'research_higher_studies' | 'clinical_healthcare' | 'regulatory_compliance' | 'commercial_communication' | 'transition_pivot';
}

/**
 * Year 1 Examples - Orientation & Adjustment
 */
export const BPHARM_Y1_EXAMPLES: PharmacyExample[] = [
  {
    story: "I know Priya from Mumbai - she was overwhelmed in Year 1, juggling 6 subjects including Organic Chemistry and Pharmacology. By mid-semester, she was struggling. Then she focused on just one thing: understanding drug mechanisms. She mastered it, did a small project on drug interactions, and landed a summer internship at a local pharmacy. That one area of focus opened doors.",
    lesson: "Focus beats spreading thin. Master one subject area deeply rather than trying to excel in everything at once.",
    context: 'year1',
    category: 'skill',
    location: 'mumbai',
    career_cluster: 'pharma_industry'
  },
  {
    story: "Remember Rohan? He thought B.Pharm was just about memorizing drug names. First semester hit him hard - failed Pharmaceutical Chemistry. Reality check: B.Pharm needs understanding, not just memorization. He adjusted, started understanding mechanisms, and by Year 2, he was top of his batch.",
    lesson: "B.Pharm isn't about rote learning. Understanding drug mechanisms, interactions, and applications matters more.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call her Ananya. She was confused about career paths in Year 1, tried to explore everything - industry, research, clinical. By Year 2, she had clarity because she did 3 small projects: one in QA, one in research lab, one in hospital pharmacy. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different areas, but reflect on what you learn from each experience.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I've seen students who built a simple portfolio in Year 1 - just their lab projects, drug mechanism notes, and contact. Nothing fancy. But when internship season came, they stood out. One student got an internship at a CRO just because the recruiter liked their initiative and organized notes.",
    lesson: "Small actions compound. A simple portfolio, organized notes, one skill - these add up.",
    context: 'year1',
    category: 'success',
    location: 'all'
  },
  {
    story: "There's a student from Delhi who struggled with lab work in Year 1 - couldn't handle the precision required. Then she focused on improving her lab techniques, practiced daily, and by Year 2, she was the go-to person for complex experiments. Lab skills are learnable, not innate.",
    lesson: "Lab skills come with practice. Focus on precision, documentation, and understanding procedures.",
    context: 'year1',
    category: 'skill',
    location: 'delhi',
    career_cluster: 'research_higher_studies'
  }
];

/**
 * Year 2 Examples - Capability Testing & Exposure
 */
export const BPHARM_Y2_EXAMPLES: PharmacyExample[] = [
  {
    story: "I know someone who built a portfolio in Year 2 - 3 projects: one QA documentation project, one drug interaction analysis, one regulatory writing sample. Nothing fancy, but real work. They got a ₹4.5LPA job right after graduation at a pharma company. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can do - documentation, analysis, regulatory understanding.",
    context: 'year2',
    category: 'success',
    location: 'all',
    career_cluster: 'pharma_industry'
  },
  {
    story: "There's a student from Bangalore who was average academically (65% marks) but got into a top M.Pharm program because of her research experience - she did 2 internships, one in a research lab and one in a CRO, and had strong project examples. Grades matter, but they're not everything.",
    lesson: "M.Pharm admissions look at the whole profile. Research experience, internships, and projects matter as much as grades.",
    context: 'year2',
    category: 'higher_studies',
    location: 'bangalore',
    career_cluster: 'research_higher_studies'
  },
  {
    story: "Let me tell you about someone who focused on regulatory writing in Year 2 - did 2 internships, learned 21 CFR guidelines, built a small portfolio of regulatory documents. Now works at a top pharma company in Mumbai earning ₹6LPA. Specialization beats being a generalist.",
    lesson: "Pick one area, go deep. Regulatory writing, QA, or clinical research - specialized skills command higher salaries.",
    context: 'year2',
    category: 'skill',
    location: 'mumbai',
    career_cluster: 'regulatory_compliance'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 skills superficially - regulatory basics, clinical research basics, QA basics, sales basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master 3 skills deeply > knowing 10 skills superficially. Depth wins interviews - pick QA, regulatory, or clinical research.",
    context: 'year2',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student who got their internship at a CRO through a college senior. How? They engaged with the senior's LinkedIn posts about clinical research, asked for advice (not jobs), built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first - engage, learn, contribute.",
    context: 'year2',
    category: 'skill',
    location: 'all',
    career_cluster: 'clinical_healthcare'
  },
  {
    story: "I know someone who did an internship at a hospital pharmacy in Year 2 - learned patient counseling, drug interactions, inventory management. This experience helped them get a job at a top hospital in Delhi after graduation. Hospital experience is valuable, even if you don't want to work there long-term.",
    lesson: "Hospital pharmacy internships teach patient care, communication, and real-world drug management - valuable for any pharmacy career.",
    context: 'year2',
    category: 'career_path',
    location: 'delhi',
    career_cluster: 'clinical_healthcare'
  }
];

/**
 * Year 3 Examples - Direction & Differentiation
 */
export const BPHARM_Y3_EXAMPLES: PharmacyExample[] = [
  {
    story: "I know someone from a tier-3 college who got into a top M.Pharm program. How? Strong research experience (2 internships), good GPAT score (85 percentile), and compelling essays about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with research experience, GPAT score, and a strong story.",
    context: 'year3',
    category: 'higher_studies',
    location: 'tier2',
    career_cluster: 'research_higher_studies'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹4.5LPA job at a pharma company vs ₹8L M.Pharm cost. They took the job, worked 2 years, saved money, then did M.Pharm part-time. Now they're earning ₹7LPA with no debt. Sometimes the unconventional path works.",
    lesson: "M.Pharm isn't the only path. Sometimes work experience + part-time M.Pharm beats full-time M.Pharm with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all'
  },
  {
    story: "I know someone who pivoted from QA to regulatory affairs - salary stayed similar initially (₹4.5LPA), but 2 years later, they're at ₹7LPA with better growth prospects. Regulatory affairs has more career progression. Sometimes a lateral move opens doors.",
    lesson: "QA vs Regulatory is a skill-building trade-off. Regulatory offers more growth, but requires stronger writing and compliance skills.",
    context: 'year3',
    category: 'pivot',
    location: 'all',
    career_cluster: 'regulatory_compliance'
  },
  {
    story: "There's a student who thought M.Pharm was the only path. Got a job instead, worked in QA for 2 years, and now they're doing better than their M.Pharm friends - no debt, 2 years of experience, and a ₹6LPA salary. M.Pharm is an option, not a requirement.",
    lesson: "M.Pharm is an option, not a requirement. Work experience can be equally valuable, especially in QA and regulatory.",
    context: 'year3',
    category: 'learning',
    location: 'all',
    career_cluster: 'pharma_industry'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top pharma company. How? They built a strong portfolio - 3 QA projects, regulatory writing samples, and internship experience. They aced the interview by demonstrating real skills. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, skills, and demonstrating real capabilities.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'pharma_industry'
  },
  {
    story: "There's a student who focused on clinical research in Year 3 - did 2 CRO internships, learned GCP guidelines, built a portfolio of protocol understanding. Now works at a top CRO in Bangalore earning ₹5.5LPA. Clinical research is growing, and specialized skills are in demand.",
    lesson: "Clinical research is a growing field. GCP knowledge, protocol understanding, and CRO experience are valuable skills.",
    context: 'year3',
    category: 'career_path',
    location: 'bangalore',
    career_cluster: 'clinical_healthcare'
  }
];

/**
 * Year 4 Examples - Transition & Credibility
 */
export const BPHARM_Y4_EXAMPLES: PharmacyExample[] = [
  {
    story: "I know someone who chose a ₹4.5LPA QA job over M.Pharm. They worked for 2 years, learned GMP compliance deeply, got promoted to Senior QA Officer, and now earn ₹7LPA. They're planning to do M.Pharm part-time. Work experience + part-time M.Pharm can beat full-time M.Pharm with debt.",
    lesson: "Job vs M.Pharm isn't binary. Work experience + part-time M.Pharm can be a smart path, especially if you have financial constraints.",
    context: 'year4',
    category: 'financial',
    location: 'all',
    career_cluster: 'pharma_industry'
  },
  {
    story: "There's a student who got into a top M.Pharm program with 90 percentile GPAT. They did M.Pharm in Pharmaceutical Chemistry, worked on 2 research projects, and now work at a top pharma R&D lab earning ₹8LPA. M.Pharm opens R&D doors that B.Pharm alone doesn't.",
    lesson: "M.Pharm is valuable for R&D and research roles. If you want to work in research, M.Pharm is often necessary.",
    context: 'year4',
    category: 'higher_studies',
    location: 'all',
    career_cluster: 'research_higher_studies'
  },
  {
    story: "I know someone who started in medical sales after B.Pharm - ₹3.5LPA base + commission. They worked for 2 years, built relationships, learned the commercial side, and then transitioned to regulatory affairs. Sales experience helped them understand market needs better.",
    lesson: "Medical sales can be a stepping stone. It teaches commercial understanding and can lead to regulatory, marketing, or product management roles.",
    context: 'year4',
    category: 'pivot',
    location: 'all',
    career_cluster: 'commercial_communication'
  },
  {
    story: "There's a student who did M.Pharm in Regulatory Affairs, worked at a top pharma company for 3 years, and now works as a regulatory consultant earning ₹12LPA. Regulatory expertise is highly valued, and M.Pharm in Regulatory opens senior roles.",
    lesson: "M.Pharm in Regulatory Affairs opens senior regulatory roles and consulting opportunities. It's a high-growth specialization.",
    context: 'year4',
    category: 'career_path',
    location: 'all',
    career_cluster: 'regulatory_compliance'
  },
  {
    story: "I know someone who chose a hospital pharmacy job after B.Pharm - ₹4LPA, but they loved patient interaction. They worked for 2 years, did Pharm.D part-time, and now work as a clinical pharmacist earning ₹6LPA. Patient care was their calling, and they made it work.",
    lesson: "If patient care is your calling, hospital pharmacy + Pharm.D can be a rewarding path, even if salaries start lower.",
    context: 'year4',
    category: 'career_path',
    location: 'all',
    career_cluster: 'clinical_healthcare'
  },
  {
    story: "There's a student who did an MBA in Pharmaceutical Management after B.Pharm. They worked in pharma marketing for 3 years, and now work as a Product Manager at a top pharma company earning ₹10LPA. MBA opens business roles that pure pharmacy doesn't.",
    lesson: "MBA in Pharmaceutical Management opens business roles - marketing, product management, business development. It's a pivot path for those interested in the business side.",
    context: 'year4',
    category: 'pivot',
    location: 'all',
    career_cluster: 'transition_pivot'
  }
];

/**
 * Get relevant example based on context
 */
export function getRelevantPharmacyExample(
  year: 1 | 2 | 3 | 4,
  category?: PharmacyExample['category'],
  location?: PharmacyExample['location'],
  career_cluster?: PharmacyExample['career_cluster']
): PharmacyExample | null {
  const examples = 
    year === 1 ? BPHARM_Y1_EXAMPLES : 
    year === 2 ? BPHARM_Y2_EXAMPLES : 
    year === 3 ? BPHARM_Y3_EXAMPLES : 
    BPHARM_Y4_EXAMPLES;
  
  // Filter by category if provided
  let filtered = category 
    ? examples.filter(e => e.category === category)
    : examples;
  
  // Filter by location if provided
  if (location) {
    filtered = filtered.filter(e => e.location === location || e.location === 'all');
  }
  
  // Filter by career cluster if provided
  if (career_cluster) {
    filtered = filtered.filter(e => e.career_cluster === career_cluster || !e.career_cluster);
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
export function getPharmacyExamples(
  year: 1 | 2 | 3 | 4,
  count: number = 2,
  categories?: PharmacyExample['category'][],
  career_cluster?: PharmacyExample['career_cluster']
): PharmacyExample[] {
  const examples = 
    year === 1 ? BPHARM_Y1_EXAMPLES : 
    year === 2 ? BPHARM_Y2_EXAMPLES : 
    year === 3 ? BPHARM_Y3_EXAMPLES : 
    BPHARM_Y4_EXAMPLES;
  
  let filtered = examples;
  if (categories && categories.length > 0) {
    filtered = examples.filter(e => categories.includes(e.category));
  }
  
  if (career_cluster) {
    filtered = filtered.filter(e => e.career_cluster === career_cluster || !e.career_cluster);
  }
  
  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
