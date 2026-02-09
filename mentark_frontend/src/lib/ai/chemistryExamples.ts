/**
 * Real-life Chemistry Career Stories
 * Categorized by year, path, specialization, and location
 * Used to inject relatable examples into AI-generated analytics
 */

export interface ChemistryExample {
  name: string;
  year: 1 | 2 | 3;
  path: 'industry' | 'research' | 'teaching' | 'tech_pivot' | 'pharma' | 'green_chemistry';
  specialization?: 'organic' | 'inorganic' | 'physical' | 'analytical' | 'industrial' | 'computational';
  location: 'tier1' | 'tier2' | 'tier3';
  category?: string;
  story: string;
  outcome: string;
  timeline: string;
  advice: string;
}

// =====================================================
// YEAR 1 EXAMPLES - Foundation & Exploration
// =====================================================

export const chemistryExamplesY1: ChemistryExample[] = [
  {
    name: "Priya from Pune",
    year: 1,
    path: "pharma",
    location: "tier2",
    category: "identity_clarity",
    story: "Priya wasn't sure if chemistry was right for her in first year. Lab work seemed intimidating, and organic chemistry felt like a foreign language. She spent time talking to seniors and professors, attended a pharma company visit, and slowly realized she loved the problem-solving aspect.",
    outcome: "Now a QC Analyst at Cipla, working in quality control",
    timeline: "B.Sc. → Direct job placement → 2 years experience",
    advice: "Don't expect to love everything immediately. Chemistry reveals itself slowly - give it time. Talk to people working in the field."
  },
  {
    name: "Ravi from Delhi",
    year: 1,
    path: "research",
    location: "tier1",
    category: "career_awareness",
    story: "Ravi thought chemistry meant being stuck in a lab forever. In first year, he discovered computational chemistry during a workshop and realized chemistry could be mathematical and computer-based too.",
    outcome: "Currently pursuing PhD in Computational Chemistry at IIT Delhi",
    timeline: "B.Sc. → GATE → IIT M.Sc. → PhD",
    advice: "Chemistry is HUGE. Don't limit yourself to what you see in Year 1. Explore computational, green, nano - there's so much more."
  },
  {
    name: "Ananya from Bangalore",
    year: 1,
    path: "tech_pivot",
    location: "tier1",
    category: "learning_resilience",
    story: "Ananya struggled with physical chemistry math in first year. She felt like everyone else 'got it' faster. She joined study groups, used YouTube tutorials, and slowly built confidence.",
    outcome: "Completed B.Sc., then pivoted to Data Science bootcamp, now works in pharma analytics",
    timeline: "B.Sc. → 6-month bootcamp → Job in pharma analytics",
    advice: "Struggling doesn't mean you're not smart enough. It means you're learning. Every successful chemist has been confused."
  },
  {
    name: "Karthik from Chennai",
    year: 1,
    path: "green_chemistry",
    location: "tier2",
    category: "chemistry_triangle",
    story: "Karthik loved both theory and lab work equally. He wasn't sure which to focus on. In first year, he attended a seminar on green chemistry and sustainable materials - it combined both perfectly.",
    outcome: "Working on sustainable materials startup after M.Sc. in Green Chemistry",
    timeline: "B.Sc. → M.Sc. Green Chemistry → Startup",
    advice: "If you love multiple aspects, look for interdisciplinary fields. Green chemistry, materials science, biochemistry - they blend everything."
  }
];

// =====================================================
// YEAR 2 EXAMPLES - Specialization & Skills
// =====================================================

export const chemistryExamplesY2: ChemistryExample[] = [
  {
    name: "Meera from Mumbai",
    year: 2,
    path: "pharma",
    specialization: "analytical",
    location: "tier1",
    category: "specialization_discovery",
    story: "Meera discovered analytical chemistry in second year during an internship. She realized she loved the precision, the instruments, and the detective-work aspect of identifying compounds.",
    outcome: "Method Development Scientist at Dr. Reddy's Laboratories",
    timeline: "B.Sc. (specialized in analytical) → Direct placement → 3 years experience",
    advice: "Your specialization should match your personality. If you like precision and instruments, go analytical. If you love synthesis, go organic."
  },
  {
    name: "Arjun from Hyderabad",
    year: 2,
    path: "research",
    specialization: "organic",
    location: "tier1",
    category: "research_maturity",
    story: "Arjun started working on a professor's organic synthesis project in Year 2. He learned to read research papers, failed at syntheses multiple times, and slowly built research skills.",
    outcome: "Currently doing PhD at IISc Bangalore in Organic Chemistry",
    timeline: "B.Sc. → CSIR-NET JRF → IISc PhD",
    advice: "Year 2 is when you should START research. Don't wait for Year 3. Talk to professors, read papers, mess up experiments - it's all learning."
  },
  {
    name: "Sneha from Jaipur",
    year: 2,
    path: "tech_pivot",
    location: "tier2",
    category: "pivot_feasibility",
    story: "Sneha realized she didn't want a pure chemistry career. In Year 2, she learned Python for chemistry data analysis, then realized she loved coding more than chemistry.",
    outcome: "Data Analyst at a pharma analytics firm",
    timeline: "B.Sc. → Self-learned Python/SQL → Internship → Job",
    advice: "If you're thinking pivot, start YEAR 2. Learn coding, do online courses. Chemistry + tech skills = very valuable combination."
  },
  {
    name: "Vikram from Kolkata",
    year: 2,
    path: "industry",
    specialization: "industrial",
    location: "tier2",
    category: "competitive_positioning",
    story: "Vikram aimed for top pharma companies. In Year 2, he focused on industrial chemistry, did 2 internships, and built practical skills beyond textbooks.",
    outcome: "Production Chemist at Sun Pharma",
    timeline: "B.Sc. → Campus placement → Currently working",
    advice: "If you want industry jobs, internships matter MORE than grades. Companies want practical experience, not just theory knowledge."
  }
];

// =====================================================
// YEAR 3 EXAMPLES - Decision & Commitment
// =====================================================

export const chemistryExamplesY3: ChemistryExample[] = [
  {
    name: "Divya from Bangalore",
    year: 3,
    path: "research",
    specialization: "physical",
    location: "tier1",
    category: "gate_csir_readiness",
    story: "Divya prepared for GATE Chemistry in Year 3. She scored AIR 45, got into IIT Bombay M.Sc. Physical Chemistry. She says preparation was brutal but worth it.",
    outcome: "Currently M.Sc. student at IIT Bombay, planning PhD abroad",
    timeline: "B.Sc. → GATE prep (8 months) → IIT M.Sc.",
    advice: "GATE needs focused 8-10 months. Don't underestimate physical chemistry sections. Mock tests are CRITICAL."
  },
  {
    name: "Rahul from Lucknow",
    year: 3,
    path: "pharma",
    location: "tier2",
    category: "masters_vs_job",
    story: "Rahul had to choose between M.Sc. and direct job due to family financial pressure. He chose job, joined a pharma company, and plans to do M.Sc. part-time later.",
    outcome: "QA Analyst at Lupin, earning ₹3.5 LPA, supporting family",
    timeline: "B.Sc. → Direct job → Planning part-time M.Sc.",
    advice: "If money is tight, job first is okay. You can always do M.Sc. later. Many companies support part-time education."
  },
  {
    name: "Aishwarya from Pune",
    year: 3,
    path: "teaching",
    location: "tier2",
    category: "application_readiness",
    story: "Aishwarya wanted to teach chemistry. She cracked CSIR-NET (JRF), joined M.Sc. program, and is now on track for assistant professor position.",
    outcome: "M.Sc. completed, NET qualified, applying for PhD + lectureship",
    timeline: "B.Sc. → CSIR-NET → M.Sc. → PhD track",
    advice: "Teaching needs NET qualification. Prepare alongside final year. JRF gives stipend for PhD - huge financial help."
  },
  {
    name: "Amit from Delhi",
    year: 3,
    path: "tech_pivot",
    location: "tier1",
    category: "career_path_clarity",
    story: "Amit knew by Year 3 he wanted data science, not pure chemistry. He did a 6-month data science bootcamp after B.Sc., got placed in a pharma analytics role.",
    outcome: "Data Scientist at a pharma consulting firm, ₹6 LPA",
    timeline: "B.Sc. → Bootcamp (6 months) → Job",
    advice: "If you're pivoting, Year 3 is decision time. But have a CLEAR plan - bootcamp, skills, portfolio. Don't pivot blindly."
  },
  {
    name: "Nisha from Chennai",
    year: 3,
    path: "green_chemistry",
    specialization: "organic",
    location: "tier1",
    category: "specialization_commitment",
    story: "Nisha was passionate about green chemistry and sustainable materials. She did M.Sc. in Green Chemistry, worked on biodegradable polymers, now in a startup.",
    outcome: "Co-founder of sustainable materials startup",
    timeline: "B.Sc. → M.Sc. Green Chemistry → Startup",
    advice: "If you have a passion for emerging fields like green chemistry, nanotechnology - GO FOR IT. The market is growing."
  }
];

/**
 * Get relevant examples based on context
 */
export function getChemistryExample(
  year: 1 | 2 | 3,
  category?: string,
  path?: string,
  location?: 'tier1' | 'tier2' | 'tier3'
): ChemistryExample | null {
  const examples = year === 1 ? chemistryExamplesY1 : year === 2 ? chemistryExamplesY2 : chemistryExamplesY3;
  
  // Filter by category, path, location
  let filtered = examples;
  if (category) {
    filtered = filtered.filter(e => e.category === category);
  }
  if (path) {
    filtered = filtered.filter(e => e.path === path);
  }
  if (location) {
    filtered = filtered.filter(e => e.location === location);
  }
  
  // Return random example from filtered set
  if (filtered.length === 0) {
    // Fallback to any example from the year
    return examples[Math.floor(Math.random() * examples.length)];
  }
  
  return filtered[Math.floor(Math.random() * filtered.length)];
}

/**
 * Format example for injection into AI response
 */
export function formatChemistryExample(example: ChemistryExample): string {
  return `Real Example: ${example.name} - ${example.story} Now: ${example.outcome}. "${example.advice}"`;
}
