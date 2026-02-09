/**
 * Real-life Computer Science Career Stories
 * Categorized by year, path, specialization, and location
 * Used to inject relatable examples into AI-generated analytics
 */

export interface CSExample {
  name: string;
  year: 1 | 2 | 3;
  path: 'software_engineering' | 'data_science' | 'research' | 'product_management' | 'devops' | 'ml_ai' | 'cybersecurity' | 'entrepreneurship';
  specialization?: 'frontend' | 'backend' | 'fullstack' | 'data' | 'cloud' | 'security' | 'ml';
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

export const csExamplesY1: CSExample[] = [
  {
    name: "Rahul from Bangalore",
    year: 1,
    path: "software_engineering",
    location: "tier1",
    category: "computational_foundation",
    story: "Rahul struggled with recursion in first year. He spent hours debugging, felt like everyone else 'got it' faster. He joined coding clubs, practiced on LeetCode, and slowly built confidence. By end of Year 1, he was helping juniors with DSA problems.",
    outcome: "Now SDE-II at Microsoft, ₹28 LPA, working on cloud infrastructure",
    timeline: "B.Sc. CS → Infosys (₹4 LPA) → Microsoft (₹28 LPA after 3 years)",
    advice: "Debugging is where you learn. Don't avoid errors - embrace them. Every successful developer has spent nights fixing one semicolon."
  },
  {
    name: "Priya from Hyderabad",
    year: 1,
    path: "data_science",
    location: "tier1",
    category: "career_awareness",
    story: "Priya thought CS meant only coding. In first year, she discovered data science during a workshop and realized CS could be mathematical and analytical too. She started learning Python for data analysis alongside her coursework.",
    outcome: "Currently Data Scientist at Flipkart, ₹35 LPA, after M.Tech from IIT Madras",
    timeline: "B.Sc. CS → IIT Madras M.Tech → Flipkart Data Scientist",
    advice: "CS is HUGE. Don't limit yourself to what you see in Year 1. Explore data science, ML, cloud, security - there's so much more than just coding."
  },
  {
    name: "Arjun from Delhi",
    year: 1,
    path: "entrepreneurship",
    location: "tier1",
    category: "intrinsic_motivation",
    story: "Arjun wasn't sure if CS was right for him. He loved building things but hated exams. In first year, he built a simple web app for college events, got positive feedback, and realized he wanted to build products, not just code.",
    outcome: "Co-founded edtech startup, acquired by Byju's, now CTO of another startup",
    timeline: "B.Sc. CS → Built startup → Acquired → New startup CTO",
    advice: "If you love building things, CS is perfect. Don't let exam stress make you doubt your choice. Real CS is about creating, not memorizing."
  },
  {
    name: "Ananya from Mumbai",
    year: 1,
    path: "software_engineering",
    location: "tier2",
    category: "learning_adaptation",
    story: "Ananya struggled with OOP concepts in first year. She felt like everyone else understood classes and objects faster. She joined study groups, watched YouTube tutorials, and slowly built understanding through practice.",
    outcome: "Backend Developer at Swiggy, ₹12 LPA, working on payment systems",
    timeline: "B.Sc. CS → Direct placement → Swiggy (2 years experience)",
    advice: "Struggling doesn't mean you're not smart enough. It means you're learning. Every successful developer has been confused about OOP, recursion, algorithms."
  },
  {
    name: "Karthik from Chennai",
    year: 1,
    path: "research",
    location: "tier1",
    category: "career_orientation",
    story: "Karthik loved both theory and coding equally. He wasn't sure which to focus on. In first year, he attended a seminar on machine learning research and realized CS research combined both perfectly.",
    outcome: "Currently pursuing PhD in ML at IISc Bangalore",
    timeline: "B.Sc. CS → GATE → IISc M.Tech → PhD",
    advice: "If you love both theory and coding, look into research. ML, algorithms, systems research - they blend everything. Don't think CS research is only for 'maths people'."
  }
];

// =====================================================
// YEAR 2 EXAMPLES - Specialization & Skills
// =====================================================

export const csExamplesY2: CSExample[] = [
  {
    name: "Meera from Pune",
    year: 2,
    path: "software_engineering",
    specialization: "backend",
    location: "tier1",
    category: "specialization_profile",
    story: "Meera discovered backend development in second year during an internship. She realized she loved building APIs, working with databases, and solving system design problems. She focused on Node.js, databases, and system design.",
    outcome: "Backend Engineer at Razorpay, ₹18 LPA, working on payment infrastructure",
    timeline: "B.Sc. CS (specialized in backend) → Razorpay placement → 2 years experience",
    advice: "Your specialization should match your personality. If you like building systems, go backend. If you love UI/UX, go frontend. If you love both, go fullstack."
  },
  {
    name: "Vikram from Bangalore",
    year: 2,
    path: "data_science",
    specialization: "data",
    location: "tier1",
    category: "specialization_profile",
    story: "Vikram started working on data analysis projects in Year 2. He learned Python, SQL, and machine learning basics. He built a portfolio of data science projects and realized he wanted to be a data scientist, not a software engineer.",
    outcome: "Data Scientist at Ola, ₹22 LPA, working on ride optimization",
    timeline: "B.Sc. CS → Self-learned data science → Ola placement",
    advice: "Year 2 is when you should START building your specialization. Don't wait for Year 3. Build projects, learn frameworks, create a portfolio."
  },
  {
    name: "Sneha from Jaipur",
    year: 2,
    path: "product_management",
    location: "tier2",
    category: "pivot_feasibility",
    story: "Sneha realized she didn't want to code all day. In Year 2, she learned product management basics, did a product internship, and realized she loved understanding users and building products more than coding.",
    outcome: "Product Manager at Swiggy, ₹16 LPA, managing food delivery features",
    timeline: "B.Sc. CS → Product internship → Swiggy PM role",
    advice: "If you're thinking pivot, start YEAR 2. Learn product management, UX design, or technical sales. CS + business skills = very valuable combination."
  },
  {
    name: "Ravi from Hyderabad",
    year: 2,
    path: "software_engineering",
    specialization: "fullstack",
    location: "tier1",
    category: "skill_building_momentum",
    story: "Ravi aimed for top tech companies. In Year 2, he focused on fullstack development, did 2 internships, built 5 projects, and practiced LeetCode daily. He built a strong portfolio and interview skills.",
    outcome: "Software Engineer at Google, ₹25 LPA, working on search infrastructure",
    timeline: "B.Sc. CS → Multiple internships → Google placement",
    advice: "If you want top companies, internships matter MORE than grades. Companies want practical experience, not just theory knowledge. Build projects, contribute to open source."
  }
];

// =====================================================
// YEAR 3 EXAMPLES - Placement & Career Commitment
// =====================================================

export const csExamplesY3: CSExample[] = [
  {
    name: "Divya from Bangalore",
    year: 3,
    path: "research",
    location: "tier1",
    category: "placement_readiness",
    story: "Divya prepared for GATE CS in Year 3. She scored AIR 120, got into IIT Bombay M.Tech. She says preparation was brutal but worth it. She focused on algorithms, data structures, and math.",
    outcome: "Currently M.Tech student at IIT Bombay, planning PhD abroad",
    timeline: "B.Sc. CS → GATE prep (10 months) → IIT M.Tech",
    advice: "GATE needs focused 10-12 months. Don't underestimate algorithms and math sections. Mock tests are CRITICAL. Start early in Year 3."
  },
  {
    name: "Rahul from Delhi",
    year: 3,
    path: "software_engineering",
    location: "tier2",
    category: "masters_vs_job",
    story: "Rahul had to choose between M.Tech and direct job due to family financial pressure. He chose job, joined Infosys, and plans to do M.Tech part-time later. He's building experience while supporting family.",
    outcome: "SDE at Infosys, ₹6 LPA, supporting family, planning part-time M.Tech",
    timeline: "B.Sc. CS → Direct job → Planning part-time M.Tech",
    advice: "If money is tight, job first is okay. You can always do M.Tech later. Many companies support part-time education. Experience + M.Tech = very strong profile."
  },
  {
    name: "Aishwarya from Mumbai",
    year: 3,
    path: "software_engineering",
    location: "tier1",
    category: "interview_performance",
    story: "Aishwarya cracked Google interview in Year 3. She says most rejections happen in first 2 rounds, not technical skills. She focused on communication, system design, and behavioral interviews alongside coding.",
    outcome: "Software Engineer at Google, ₹28 LPA, working on cloud services",
    timeline: "B.Sc. CS → Google placement → Currently working",
    advice: "Interview success is 50% technical, 50% communication. Practice explaining your thought process. Most rejections are due to poor communication, not lack of skills."
  },
  {
    name: "Amit from Pune",
    year: 3,
    path: "entrepreneurship",
    location: "tier1",
    category: "career_commitment",
    story: "Amit knew by Year 3 he wanted to start a company, not join one. He did a 6-month startup internship, learned business basics, and started building his own product after graduation.",
    outcome: "Co-founder of fintech startup, raised ₹2 crore seed funding",
    timeline: "B.Sc. CS → Startup internship → Co-founded startup → Seed funding",
    advice: "If you're thinking startup, Year 3 is decision time. But have a CLEAR plan - product idea, team, market research. Don't start blindly. Get experience first, then build."
  },
  {
    name: "Nisha from Chennai",
    year: 3,
    path: "ml_ai",
    specialization: "ml",
    location: "tier1",
    category: "specialization_finalization",
    story: "Nisha was passionate about machine learning and AI. She did M.Tech in ML from IIT Delhi, worked on deep learning projects, and now works as ML Engineer at a top AI company.",
    outcome: "ML Engineer at top AI company, ₹30 LPA, working on computer vision",
    timeline: "B.Sc. CS → GATE → IIT Delhi M.Tech ML → ML Engineer",
    advice: "If you have a passion for emerging fields like ML, AI, blockchain - GO FOR IT. The market is growing fast. But you need strong fundamentals - math, algorithms, systems."
  }
];

/**
 * Get relevant examples based on context
 */
export function getCSExample(
  year: 1 | 2 | 3,
  category?: string,
  path?: string,
  location?: 'tier1' | 'tier2' | 'tier3'
): CSExample | null {
  const examples = year === 1 ? csExamplesY1 : year === 2 ? csExamplesY2 : csExamplesY3;
  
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
export function formatCSExample(example: CSExample): string {
  return `Real Example: ${example.name} - ${example.story} Now: ${example.outcome}. "${example.advice}"`;
}
