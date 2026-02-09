/**
 * Real-life Biology Career Stories
 * Categorized by year, path, specialization, and location
 * Used to inject relatable examples into AI-generated analytics
 */

export interface BiologyExample {
  name: string;
  year: 1 | 2 | 3;
  path: 'research' | 'pharma' | 'environmental' | 'healthcare' | 'teaching' | 'biotech' | 'medical_writing' | 'entrepreneurship';
  specialization?: 'molecular_biology' | 'genetics' | 'ecology' | 'microbiology' | 'biotechnology' | 'physiology' | 'conservation';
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

export const biologyExamplesY1: BiologyExample[] = [
  {
    name: "Anjali from Bangalore",
    year: 1,
    path: "research",
    location: "tier1",
    category: "identity_clarity",
    story: "Anjali didn't get into medical college and chose B.Sc. Biology as a 'backup'. In first year, she discovered her passion for molecular biology during a lab session. She started reading research papers and joined the college science club.",
    outcome: "Now pursuing PhD in Cancer Biology at IISc Bangalore",
    timeline: "B.Sc. → CSIR-NET JRF → IISc M.Sc. → PhD",
    advice: "Don't think of biology as a 'backup'. It's a field with incredible research opportunities. Medical rejection often leads to better biology careers."
  },
  {
    name: "Rajesh from Mumbai",
    year: 1,
    path: "pharma",
    location: "tier1",
    category: "career_awareness",
    story: "Rajesh thought biology meant only teaching or medical lab work. In first year, he attended a pharma company seminar and learned about drug discovery, clinical trials, and R&D careers in pharmaceutical companies.",
    outcome: "Working as Clinical Research Associate at Novartis",
    timeline: "B.Sc. → Pharma internship → Direct placement",
    advice: "Biology opens doors to pharma industry - drug development, clinical research, regulatory affairs. The pay is excellent and work-life balance is better than you think."
  },
  {
    name: "Priya from Delhi",
    year: 1,
    path: "environmental",
    location: "tier1",
    category: "biology_triangle",
    story: "Priya loved both lab work and outdoor activities. She struggled with pure theoretical biology but excelled in ecology and environmental science. She joined an environmental NGO during vacations.",
    outcome: "Environmental Impact Assessment Specialist at Green Climate Fund",
    timeline: "B.Sc. → Environmental NGO → EIA certification → Current role",
    advice: "If you love nature more than lab work, environmental biology is perfect. Conservation, impact assessment, policy work - it's all biology applied to real-world problems."
  },
  {
    name: "Vikram from Chennai",
    year: 1,
    path: "biotech",
    location: "tier2",
    category: "lab_experimental_readiness",
    story: "Vikram was terrified of lab work initially - pipettes, centrifuges, everything seemed complicated. He practiced diligently and by end of first year became the 'go-to' person for microbiology experiments.",
    outcome: "Co-founder of a diagnostic biotech startup",
    timeline: "B.Sc. → Biotech lab technician → Startup co-founder",
    advice: "Lab skills are learnable. Start with basics - pipetting, microscopy, aseptic techniques. Every expert was once a beginner who failed their first culture."
  }
];

// =====================================================
// YEAR 2 EXAMPLES - Specialization & Skills
// =====================================================

export const biologyExamplesY2: BiologyExample[] = [
  {
    name: "Sneha from Hyderabad",
    year: 2,
    path: "biotech",
    specialization: "molecular_biology",
    location: "tier1",
    category: "specialization_discovery",
    story: "Sneha discovered molecular biology in Year 2 through a PCR workshop. She loved the precision, the technology, and the real-world applications in diagnostics and therapeutics.",
    outcome: "CEO of a molecular diagnostics startup",
    timeline: "B.Sc. → Biotech R&D → Startup founder",
    advice: "Molecular biology combines biology with cutting-edge technology. If you enjoy precision work and technology, this is your path. PCR, sequencing, gene editing - it's the future."
  },
  {
    name: "Amit from Kolkata",
    year: 2,
    path: "research",
    specialization: "genetics",
    location: "tier2",
    category: "research_maturity",
    story: "Amit started working on a professor's genetics project in Year 2. He learned to design experiments, analyze genetic data, and present findings. He published his first paper as an undergraduate.",
    outcome: "Research Associate at CSIR-IICB, pursuing PhD part-time",
    timeline: "B.Sc. → CSIR project → Research Associate",
    advice: "Start research EARLY. Talk to professors, join lab projects, learn basic techniques. Undergraduate research experience is gold for PhD admissions."
  },
  {
    name: "Meera from Pune",
    year: 2,
    path: "healthcare",
    location: "tier2",
    category: "pivot_feasibility",
    story: "Meera realized she didn't want lab research but loved biology. In Year 2, she explored healthcare administration, medical writing, and hospital management roles.",
    outcome: "Quality Manager at a tertiary care hospital",
    timeline: "B.Sc. → Healthcare internship → Hospital administration course → Current role",
    advice: "Not everyone needs to be in a lab. Healthcare administration, medical affairs, quality management - these use your biology knowledge without bench work."
  },
  {
    name: "Karthik from Jaipur",
    year: 2,
    path: "environmental",
    specialization: "ecology",
    location: "tier2",
    category: "competitive_positioning",
    story: "Karthik focused on ecology and conservation biology. He did field work in Rajasthan forests, learned GIS mapping, and built expertise in biodiversity assessment.",
    outcome: "Conservation Biologist at WWF India",
    timeline: "B.Sc. → Field research → WWF internship → Full-time",
    advice: "If you love fieldwork and environmental issues, ecology is perfect. Field surveys, biodiversity monitoring, conservation planning - it's adventurous biology."
  }
];

// =====================================================
// YEAR 3 EXAMPLES - Decision & Commitment
// =====================================================

export const biologyExamplesY3: BiologyExample[] = [
  {
    name: "Divya from Bangalore",
    year: 3,
    path: "research",
    specialization: "molecular_biology",
    location: "tier1",
    category: "gate_csir_readiness",
    story: "Divya prepared for GATE Life Sciences in Year 3. She scored AIR 150, got into IISc Bangalore M.Sc. Molecular Biology. She says preparation was intense but systematic.",
    outcome: "Currently M.Sc. at IISc, aiming for PhD abroad",
    timeline: "B.Sc. → GATE prep (10 months) → IISc M.Sc.",
    advice: "GATE Life Sciences is competitive but achievable. Focus on core biology subjects, practice previous papers, join test series. Don't underestimate microbiology and biochemistry."
  },
  {
    name: "Rahul from Lucknow",
    year: 3,
    path: "pharma",
    location: "tier2",
    category: "masters_vs_job",
    story: "Rahul had to choose between M.Sc. and direct pharma job due to financial constraints. He chose job, joined a pharma company, and is now earning well while planning part-time M.Sc.",
    outcome: "R&D Scientist at Dr. Reddy's Laboratories, ₹8 LPA",
    timeline: "B.Sc. → Pharma job → Current role",
    advice: "If finances are tight, pharma jobs pay well immediately. Many companies support part-time M.Sc. Experience + degree = faster growth than just degree."
  },
  {
    name: "Nisha from Chennai",
    year: 3,
    path: "teaching",
    location: "tier2",
    category: "application_readiness",
    story: "Nisha wanted to teach biology. She cracked CSIR-NET (Lectureship), completed B.Ed., and now teaches at a reputed junior college.",
    outcome: "Biology Teacher at a premier junior college",
    timeline: "B.Sc. → CSIR-NET → B.Ed. → Teaching job",
    advice: "For teaching, CSIR-NET Lectureship is key. Combine it with B.Ed. for school teaching. Private junior colleges pay well and offer job satisfaction."
  },
  {
    name: "Arjun from Delhi",
    year: 3,
    path: "biotech",
    specialization: "biotechnology",
    location: "tier1",
    category: "career_path_clarity",
    story: "Arjun specialized in biotechnology. He worked on recombinant protein production projects, learned bioreactor operation, and got placed in a biotech company.",
    outcome: "Process Development Scientist at Biocon",
    timeline: "B.Sc. → Biotech placement → Current role",
    advice: "Biotechnology is booming in India. Companies like Biocon, Serum Institute, Dr. Reddy's hire B.Sc. graduates. Learn fermentation, downstream processing, quality control."
  },
  {
    name: "Shreya from Mumbai",
    year: 3,
    path: "medical_writing",
    location: "tier1",
    category: "specialization_commitment",
    story: "Shreya discovered medical writing in Year 3. She learned scientific communication, took online courses, and started freelancing while completing B.Sc.",
    outcome: "Senior Medical Writer at a pharma consulting firm",
    timeline: "B.Sc. → Freelance writing → Medical writing course → Current role",
    advice: "Medical writing is perfect if you love writing but want to stay in biology. Pharma companies, CROs, and consulting firms need biology graduates who can communicate complex science simply."
  }
];

/**
 * Get relevant examples based on context
 */
export function getBiologyExample(
  year: 1 | 2 | 3,
  category?: string,
  path?: string,
  location?: 'tier1' | 'tier2' | 'tier3'
): BiologyExample | null {
  const examples = year === 1 ? biologyExamplesY1 : year === 2 ? biologyExamplesY2 : biologyExamplesY3;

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
export function formatBiologyExample(example: BiologyExample): string {
  return `Real Example: ${example.name} - ${example.story} Now: ${example.outcome}. "${example.advice}"`;
}
