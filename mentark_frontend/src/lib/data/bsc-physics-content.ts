/**
 * B.Sc Physics Content - Career Clusters & Stimulation Paths
 * Defines career options and progression paths for physics students
 */

export interface BScPhysicsCareerCluster {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string;
  
  // Career paths within cluster
  careers: Array<{
    title: string;
    description: string;
    typical_path: string;
    salary_range: string;
    growth_potential: 'high' | 'medium' | 'low';
  }>;
  
  // Requirements
  requirements: {
    education: string[];
    skills: string[];
    certifications?: string[];
  };
  
  // Fit criteria (used in scoring)
  fit_criteria: {
    research_interest_weight: number;
    mathematical_comfort_weight: number;
    experimental_affinity_weight: number;
    financial_pressure_weight: number;
  };
}

/**
 * B.Sc Physics Career Clusters (5 main clusters)
 */
export const bscPhysicsCareerClusters: BScPhysicsCareerCluster[] = [
  // Cluster 1: Academic Research & PhD
  {
    id: 'research_academia',
    name: 'Academic Research & PhD',
    description: 'Pure research in theoretical or experimental physics, leading to groundbreaking discoveries.',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    
    careers: [
      {
        title: 'Research Scientist (Academia)',
        description: 'Conduct research in universities or research institutions like TIFR, IISc, CERN.',
        typical_path: 'B.Sc → M.Sc → PhD (8-10 years) → Postdoc (2-4 years) → Faculty/Researcher',
        salary_range: '₹50k-₹80k/month (PhD stipend), ₹1-3L/month (Post PhD)',
        growth_potential: 'medium',
      },
      {
        title: 'Theoretical Physicist',
        description: 'Work on fundamental theories in quantum mechanics, cosmology, or string theory.',
        typical_path: 'B.Sc → M.Sc (Theory) → PhD (Theoretical Physics) → Postdoc → Professor',
        salary_range: '₹60k-₹1L/month (PhD), ₹1.5-4L/month (Professor)',
        growth_potential: 'medium',
      },
      {
        title: 'Experimental Physicist',
        description: 'Design and conduct experiments in particle physics, condensed matter, or optics.',
        typical_path: 'B.Sc → M.Sc (Experimental) → PhD → Lab Scientist',
        salary_range: '₹50k-₹80k/month (PhD), ₹1-3L/month (Post PhD)',
        growth_potential: 'medium',
      },
    ],
    
    requirements: {
      education: ['M.Sc in Physics (2 years)', 'PhD in Physics (4-6 years)', 'Postdoctoral Research (2-4 years)'],
      skills: [
        'Deep theoretical knowledge',
        'Research methodology',
        'Data analysis',
        'Scientific writing',
        'Presentation skills',
        'Critical thinking',
      ],
      certifications: ['CSIR-NET/GATE for fellowship', 'JEST/JAM for M.Sc admission'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.5,
      mathematical_comfort_weight: 0.2,
      experimental_affinity_weight: 0.2,
      financial_pressure_weight: -0.3, // Lower fit if high financial pressure
    },
  },

  // Cluster 2: Teaching & Education
  {
    id: 'teaching_education',
    name: 'Teaching & Education',
    description: 'Inspire the next generation through teaching physics at schools, colleges, or online.',
    icon: '👨‍🏫',
    gradient: 'from-green-500 to-teal-600',
    
    careers: [
      {
        title: 'College/University Professor',
        description: 'Teach undergraduate and graduate students, conduct research, and mentor PhDs.',
        typical_path: 'B.Sc → M.Sc → PhD → Postdoc → Assistant Professor → Associate → Professor',
        salary_range: '₹60k-₹1.5L/month (Assistant), ₹1.5-3L/month (Professor)',
        growth_potential: 'medium',
      },
      {
        title: 'School Physics Teacher (PGT)',
        description: 'Teach physics at the high school level, inspire students for competitive exams.',
        typical_path: 'B.Sc → B.Ed (2 years) → PGT Exam → School Teacher',
        salary_range: '₹35k-₹70k/month (Private), ₹50k-₹1L/month (Govt)',
        growth_potential: 'low',
      },
      {
        title: 'Online Educator/Content Creator',
        description: 'Create physics content on YouTube, coaching platforms, or EdTech companies.',
        typical_path: 'B.Sc → Content Creation → Online Educator',
        salary_range: '₹30k-₹2L+/month (varies widely)',
        growth_potential: 'high',
      },
    ],
    
    requirements: {
      education: ['M.Sc for college teaching', 'B.Ed for school teaching', 'PhD for university professor'],
      skills: [
        'Communication skills',
        'Conceptual clarity',
        'Patience',
        'Curriculum design',
        'Student psychology',
        'Tech savvy (for online)',
      ],
      certifications: ['NET/SET for Assistant Professor', 'B.Ed for school teaching'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.2,
      mathematical_comfort_weight: 0.2,
      experimental_affinity_weight: 0.1,
      financial_pressure_weight: -0.1,
    },
  },

  // Cluster 3: Data Science & Tech
  {
    id: 'data_science_tech',
    name: 'Data Science & Tech',
    description: 'Leverage physics background for data science, machine learning, and AI roles.',
    icon: '💻',
    gradient: 'from-orange-500 to-red-600',
    
    careers: [
      {
        title: 'Data Scientist',
        description: 'Analyze data, build predictive models, and derive insights for businesses.',
        typical_path: 'B.Sc → Learn Python/ML → Bootcamp/Certification → Data Science Job',
        salary_range: '₹6-15 LPA (Entry), ₹15-40 LPA (Senior)',
        growth_potential: 'high',
      },
      {
        title: 'Machine Learning Engineer',
        description: 'Build and deploy ML models for real-world applications (AI, NLP, Computer Vision).',
        typical_path: 'B.Sc → M.Tech (CS/AI) OR Self-learning + Projects → ML Engineer',
        salary_range: '₹8-18 LPA (Entry), ₹20-50 LPA (Senior)',
        growth_potential: 'high',
      },
      {
        title: 'Quantitative Analyst (Quant)',
        description: 'Apply mathematical models to financial markets, algorithmic trading.',
        typical_path: 'B.Sc → M.Sc (Math/Stats) → CFA/FRM → Quant at Finance Firm',
        salary_range: '₹10-25 LPA (Entry), ₹30-80 LPA (Senior)',
        growth_potential: 'high',
      },
    ],
    
    requirements: {
      education: ['B.Sc Physics (sufficient)', 'Optional: M.Tech in AI/Data Science', 'Bootcamps: UpGrad, Great Learning, etc.'],
      skills: [
        'Programming (Python, R)',
        'Statistics & Probability',
        'Machine Learning',
        'Data visualization (Tableau, PowerBI)',
        'SQL & databases',
        'Problem-solving',
      ],
      certifications: [
        'Google Data Analytics',
        'AWS Machine Learning',
        'IBM Data Science',
        'Kaggle competitions',
      ],
    },
    
    fit_criteria: {
      research_interest_weight: 0.1,
      mathematical_comfort_weight: 0.4,
      experimental_affinity_weight: 0.2,
      financial_pressure_weight: 0.3, // Higher fit if high financial pressure
    },
  },

  // Cluster 4: Space & Astronomy
  {
    id: 'space_astronomy',
    name: 'Space & Astronomy',
    description: 'Work on space missions, satellite technology, and astronomical research.',
    icon: '🚀',
    gradient: 'from-indigo-500 to-purple-600',
    
    careers: [
      {
        title: 'ISRO Scientist/Engineer',
        description: 'Work on satellite design, launch vehicles, or space missions.',
        typical_path: 'B.Sc → ICRB Exam → ISRO Scientist (or M.Tech → ISRO)',
        salary_range: '₹56k-₹1L/month (Scientist B), ₹1-2L/month (Senior)',
        growth_potential: 'medium',
      },
      {
        title: 'Astrophysicist',
        description: 'Study galaxies, black holes, exoplanets, and the universe\'s origin.',
        typical_path: 'B.Sc → M.Sc (Astrophysics) → PhD → Researcher/Professor',
        salary_range: '₹50k-₹80k/month (PhD), ₹1-3L/month (Post PhD)',
        growth_potential: 'medium',
      },
      {
        title: 'Space Technology Engineer',
        description: 'Work on satellite communication, GPS, remote sensing, or space debris management.',
        typical_path: 'B.Sc → M.Tech (Space Tech) → Space Industry (ISRO, NewSpace Startups)',
        salary_range: '₹8-15 LPA (Entry), ₹20-40 LPA (Senior)',
        growth_potential: 'high',
      },
    ],
    
    requirements: {
      education: ['M.Sc in Astrophysics/Space Science', 'M.Tech in Aerospace/Space Technology'],
      skills: [
        'Orbital mechanics',
        'Satellite systems',
        'Data analysis (astronomical)',
        'Programming (Python, MATLAB)',
        'Instrument design',
        'Problem-solving',
      ],
      certifications: ['ISRO Centralized Recruitment Board (ICRB) Exam', 'GATE (for M.Tech)'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.4,
      mathematical_comfort_weight: 0.3,
      experimental_affinity_weight: 0.2,
      financial_pressure_weight: -0.1,
    },
  },

  // Cluster 5: Industry R&D & Applied Physics
  {
    id: 'industry_applied',
    name: 'Industry R&D & Applied Physics',
    description: 'Apply physics to solve real-world problems in industry, semiconductors, and materials.',
    icon: '🏭',
    gradient: 'from-yellow-500 to-orange-600',
    
    careers: [
      {
        title: 'Semiconductor R&D Engineer',
        description: 'Work on chip design, nanotechnology, or quantum computing hardware.',
        typical_path: 'B.Sc → M.Tech (Electronics/Materials) → Semiconductor Industry',
        salary_range: '₹8-15 LPA (Entry), ₹20-50 LPA (Senior)',
        growth_potential: 'high',
      },
      {
        title: 'Materials Scientist',
        description: 'Develop new materials for electronics, batteries, or aerospace.',
        typical_path: 'B.Sc → M.Sc (Materials Science) → PhD OR Industry Job',
        salary_range: '₹6-12 LPA (Entry), ₹15-35 LPA (Senior)',
        growth_potential: 'medium',
      },
      {
        title: 'Instrumentation Engineer',
        description: 'Design and maintain measurement instruments for labs or industry.',
        typical_path: 'B.Sc → M.Tech (Instrumentation) → Industry Job',
        salary_range: '₹5-10 LPA (Entry), ₹12-25 LPA (Senior)',
        growth_potential: 'medium',
      },
    ],
    
    requirements: {
      education: ['M.Sc or M.Tech in Applied Physics/Materials Science', 'PhD for advanced R&D'],
      skills: [
        'Lab equipment handling',
        'Data analysis',
        'Problem-solving',
        'Material characterization',
        'CAD/simulation software',
        'Project management',
      ],
      certifications: ['GATE for M.Tech', 'Six Sigma (for quality control)', 'PMP (for project management)'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.2,
      mathematical_comfort_weight: 0.2,
      experimental_affinity_weight: 0.5,
      financial_pressure_weight: 0.2,
    },
  },
];

/**
 * Get career cluster by ID
 */
export function getBScPhysicsCareerClusterById(clusterId: string): BScPhysicsCareerCluster | null {
  return bscPhysicsCareerClusters.find((c) => c.id === clusterId) || null;
}

/**
 * Get all career cluster IDs
 */
export function getBScPhysicsCareerClusterIds(): string[] {
  return bscPhysicsCareerClusters.map((c) => c.id);
}

// =====================================================
// CAREER STIMULATION PATHS
// =====================================================

export interface BScPhysicsSimulationPath {
  id: string;
  path_id: string;
  career_cluster_id: string;
  phase: string;
  title: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  
  // Eligibility criteria
  eligibility: {
    min_research_interest?: number;
    min_math_readiness?: number;
    min_experimental_score?: number;
    max_financial_pressure?: number;
    archetype_match?: string[]; // theorist, mathematician, experimenter
  };
  
  // The 5 slides showing the journey
  slides: {
    slide1: string; // Path Context & Entry (0-3 months)
    slide2: string; // Short-Term Experience (3-12 months)
    slide3: string; // Mid-Term Pattern (12-24 months)
    slide4: string; // Hidden Cost (What you sacrifice)
    slide5: string; // What Typically Breaks First (The challenge)
  };
}

/**
 * B.Sc Physics Y1 Simulation Paths (5 paths matching career clusters)
 */
export const bscPhysicsSimulationPathsY1: BScPhysicsSimulationPath[] = [
  // Path 1: The Research Scholar Path
  {
    id: 'physics_research_scholar',
    path_id: 'physics_research_scholar',
    career_cluster_id: 'research_academia',
    phase: 'foundation',
    title: 'The Research Scholar Path',
    name: 'Research Scholar',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    description: 'The long but rewarding journey of academic research, driven by curiosity and discovery.',
    
    eligibility: {
      min_research_interest: 0.6,
      max_financial_pressure: 0.6,
      archetype_match: ['theorist', 'mathematician', 'balanced'],
    },
    
    slides: {
      slide1: 'You begin by excelling in your B.Sc, reading research papers, and connecting with professors. The first 3 months feel exploratory—understanding what "research" actually means beyond textbooks.',
      
      slide2: 'By 6-12 months, you\'re assisting in lab projects, learning LaTeX for scientific writing, and attending seminars. You realize research isn\'t just about "finding answers"—it\'s about asking better questions. M.Sc entrance exams (JEST, JAM, GATE) loom ahead.',
      
      slide3: 'Over 12-24 months (into M.Sc), you choose a specialization—Theoretical Physics, Condensed Matter, or Astrophysics. Your world narrows beautifully: deep focus on one domain. You publish your first paper (co-author). The PhD path becomes clear.',
      
      slide4: 'The hidden cost: **Time and delayed earnings**. While your engineering friends are earning ₹50k/month, you\'re on a ₹30k stipend (PhD). Family questions pile up: "When will you get a real job?" The answer: 8-10 years from now.',
      
      slide5: '**What breaks first: Patience with uncertainty.** Research has no guaranteed timeline. Experiments fail. Papers get rejected. The question "Will I ever succeed?" haunts you at 2 AM. Those who survive have deep intrinsic motivation—not everyone does.',
    },
  },

  // Path 2: The Data Science Pivot Path
  {
    id: 'physics_data_science_pivot',
    path_id: 'physics_data_science_pivot',
    career_cluster_id: 'data_science_tech',
    phase: 'transition',
    title: 'The Data Science Pivot Path',
    name: 'Data Science Pivot',
    icon: '💻',
    gradient: 'from-orange-500 to-red-600',
    description: 'Leveraging physics problem-solving for high-paying tech roles in data science and ML.',
    
    eligibility: {
      min_math_readiness: 0.5,
      // No max_financial_pressure - data science is good regardless of financial situation
      archetype_match: ['mathematician', 'balanced'],
    },
    
    slides: {
      slide1: 'You start learning Python in your free time (Months 0-3). YouTube tutorials, Kaggle competitions, and free courses (Coursera, edX). Physics gives you an edge: you already think in terms of models, data, and optimization.',
      
      slide2: 'By 6-12 months, you\'re building projects: predicting stock prices, image classification, or analyzing scientific datasets. You land your first internship (₹10-15k stipend) at a startup or EdTech company. The code is messy, but you\'re learning fast.',
      
      slide3: 'At 12-24 months, you\'re job-ready. You apply to Data Analyst or Junior Data Scientist roles. Your physics degree + Python projects + Kaggle competitions = ₹6-12 LPA job offer. You choose: continue B.Sc or drop out? (Most continue and work part-time.)',
      
      slide4: 'The hidden cost: **You leave physics behind.** Once you enter tech, the pull of salary and growth is strong. That childhood dream of working on quantum mechanics? It fades. You become "the physics guy who went into tech." Some regret it; most don\'t.',
      
      slide5: '**What breaks first: Imposter syndrome.** You\'re competing with Computer Science grads who have 4 years of coding experience. They know frameworks you\'ve never heard of. You feel behind—until you realize your problem-solving skills from physics are your superpower.',
    },
  },

  // Path 3: The Inspiring Teacher Path
  {
    id: 'physics_inspiring_teacher',
    path_id: 'physics_inspiring_teacher',
    career_cluster_id: 'teaching_education',
    phase: 'foundation',
    title: 'The Inspiring Teacher Path',
    name: 'Inspiring Teacher',
    icon: '👨‍🏫',
    gradient: 'from-green-500 to-teal-600',
    description: 'Building a career in education—inspiring the next generation of physicists and engineers.',
    
    eligibility: {
      min_research_interest: 0.3, // Lower research, higher teaching
      archetype_match: ['theorist', 'balanced'],
    },
    
    slides: {
      slide1: 'You realize teaching feels natural to you. You start tutoring classmates (Months 0-3), then juniors, then coaching classes for JEE/NEET. You earn ₹5-10k/month part-time. The joy of "making concepts click" is addictive.',
      
      slide2: 'By 6-12 months, you\'re a regular tutor at a coaching institute or freelancing online (Unacademy, Vedantu). You earn ₹15-30k/month while studying. Your communication skills sharpen. You realize you\'re good at simplifying complexity.',
      
      slide3: 'At 12-24 months, you face a fork: **PGT (school teaching) vs. Online Educator vs. College Professor**. PGT requires B.Ed (2 years). Professor requires M.Sc + PhD. Online has no barrier—just skills + camera + WiFi. Each path has different timelines and incomes.',
      
      slide4: 'The hidden cost: **Income ceiling (initially).** School teachers earn ₹30-70k/month. College professors start at ₹60k-₹1L but require 6+ years of education. Your engineering friends out-earn you for years. But by Year 10, if you build a brand (YouTube, coaching), you can earn ₹2-5L/month.',
      
      slide5: '**What breaks first: Repetition fatigue.** Teaching the same concepts (Newton\'s Laws, Electricity) 100 times/year can feel monotonous. The students who don\'t care drain your energy. You question: "Am I making a difference, or just running a content factory?"',
    },
  },

  // Path 4: The Space Dreamer Path
  {
    id: 'physics_space_dreamer',
    path_id: 'physics_space_dreamer',
    career_cluster_id: 'space_astronomy',
    phase: 'specialization',
    title: 'The Space Dreamer Path',
    name: 'Space Dreamer',
    icon: '🚀',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'Pursuing the ultimate physics dream—working on space missions, satellites, and the cosmos.',
    
    eligibility: {
      min_research_interest: 0.7,
      min_math_readiness: 0.6,
      max_financial_pressure: 0.5,
      archetype_match: ['theorist', 'mathematician'],
    },
    
    slides: {
      slide1: 'You\'re obsessed with space. You join astronomy clubs, attend ISRO webinars, and follow SpaceX launches religiously (Months 0-6). You realize: **ISRO is hard to crack.** The ICRB exam has a 0.1% selection rate. You need M.Tech or exceptional M.Sc.',
      
      slide2: 'By 6-12 months, you\'re laser-focused: astrophysics specialization in M.Sc, or M.Tech in Aerospace Engineering. You learn orbital mechanics, satellite systems, and remote sensing. Summer internships at ISRO centers (if you\'re lucky) or planetariums (more realistic).',
      
      slide3: 'At 12-24 months (into M.Sc/M.Tech), you\'re preparing for ISRO ICRB or applying to space startups (Skyroot, Agnikul, Pixxel). Reality hits: **Most space jobs are in satellite communication, not Mars missions.** The romantic vision meets engineering reality.',
      
      slide4: 'The hidden cost: **Limited opportunities in India.** ISRO hires ~200 scientists/year for a country of 1.4 billion. Most space jobs are abroad (NASA, ESA) requiring PhDs. NewSpace startups exist but are risky. You might end up in telecom or defense—"space-adjacent" but not your dream.',
      
      slide5: '**What breaks first: The dream vs. reality gap.** You imagined designing Mars rovers. You\'re debugging satellite telemetry software. The work is 90% engineering, 10% "space magic." Many pivot to data science or academia, keeping space as a hobby (amateur astronomy, science communication).',
    },
  },

  // Path 5: The Industry Innovator Path
  {
    id: 'physics_industry_innovator',
    path_id: 'physics_industry_innovator',
    career_cluster_id: 'industry_applied',
    phase: 'application',
    title: 'The Industry Innovator Path',
    name: 'Industry Innovator',
    icon: '🏭',
    gradient: 'from-yellow-500 to-orange-600',
    description: 'Applying physics to real-world problems in semiconductors, materials, and industry R&D.',
    
    eligibility: {
      min_experimental_score: 0.6,
      archetype_match: ['experimenter', 'balanced'],
    },
    
    slides: {
      slide1: 'You realize you love the **applied side** of physics—building things, not just theorizing (Months 0-3). You explore internships in electronics, materials science, or instrumentation companies. Labs feel like home.',
      
      slide2: 'By 6-12 months, you\'re gaining hands-on skills: CAD software, material characterization, circuit design. You intern at a semiconductor company or research lab. The work is tangible: you see your contributions become products.',
      
      slide3: 'At 12-24 months, you face a choice: **M.Sc (Materials Science) vs. M.Tech (Applied Physics/Electronics)**. M.Tech opens more industry doors. M.Sc keeps research options alive. Both lead to ₹6-12 LPA starting salaries in companies like Intel, Samsung, or Tata Steel.',
      
      slide4: 'The hidden cost: **Less "pure physics," more engineering.** You\'re no longer pondering the universe\'s mysteries—you\'re optimizing battery efficiency or improving semiconductor yields. Some physicists feel this is a compromise; others find it fulfilling (tangible impact).',
      
      slide5: '**What breaks first: The prestige question.** Society doesn\'t understand "Materials Scientist" like it understands "Software Engineer" or "Doctor." At family gatherings, you explain your job 5 times. Internally, you wonder: "Am I still a physicist, or have I become an engineer?"',
    },
  },
];

// =============================================================================
// YEAR 2 SIMULATION PATHS (6 paths)
// Focus: 4-6 months to JAM, M.Sc vs Job decision, Financial reality
// Tone: More directive, urgent, realistic about timelines
// =============================================================================

export const bscPhysicsSimulationPathsY2: BScPhysicsSimulationPath[] = [
  // Path 1: IIT M.Sc → PhD → Academia (The Traditional Research Path)
  {
    id: 'iit_msc_phd_academia',
    path_id: 'iit_msc_phd_academia',
    career_cluster_id: 'research_academia',
    phase: 'Year 2',
    title: 'IIT M.Sc → PhD → Academia',
    name: 'The Traditional Research Path',
    icon: '🎓',
    gradient: 'from-blue-600 to-indigo-700',
    description: 'Aim for IIT/IISER M.Sc, then PhD, and a career in academic research. The classic physics path—but are you in the top 10%?',
    
    eligibility: {
      min_research_interest: 0.7,
      max_financial_pressure: 0.6,
      archetype_match: ['theorist', 'mathematician'],
    },
    
    slides: {
      slide1: `**Reality Check (Next 6 Months):**\n\nYou're aiming for IIT JAM Feb 2026. Top 500 ranks go to IIT. Are your mock scores 70%+?\n\n**What happens now:**\n• JAM prep 6-8 hours/day (while managing college)\n• Mock tests every week\n• Previous years solved (2010-2025)\n• Mathematical Methods, QM, EM Theory—these 3 decide your rank\n\n**The Ask:** Can you study 50 hours/week for 4 months? Your competitive readiness needs to be high.\n\n**Financial Reality:** M.Sc stipend will be ₹35k/month (₹4.2L/year). Your family okay with that?`,
      
      slide2: `**M.Sc Life at IIT (Year 1-2, 2026-2028):**\n\n**Month 1-6:** Culture shock. Your classmates are JAM toppers. Assignments are brutal. You're studying 12 hours/day just to stay average.\n\n**What you're doing:**\n• Core courses: Advanced QM, Classical Field Theory, Stat Mech, Math Methods\n• Lab work: 8-10 hours/week\n• Seminars every Friday (present or perish)\n• Choosing specialization by Month 8\n\n**Social Life:** Minimal. Hostel food. No weekends. Dating? Maybe online.\n\n**The Doubt:** By Month 10, you'll question if this is worth it. Your B.Tech friends are earning ₹12 LPA. You're on ₹35k/month stipend.\n\n**Escape Window:** This is your last realistic pivot point. After M.Sc Year 1, you're too deep to quit without guilt.`,
      
      slide3: `**PhD Life at IIT (Year 3-8, 2028-2033):**\n\n**Year 3-4 (Coursework + Qualifying Exam):**\n• Advanced courses, brutal exams\n• Qualifying exam (30% fail rate)\n• Finding a PhD advisor (politics matters)\n• Starting research (9 out of 10 ideas fail)\n\n**Year 5-7 (Research Grind):**\n• Lab/theory work 60-70 hours/week\n• First paper rejection (everyone goes through it)\n• Conference travel (if your advisor has funding)\n• Teaching assistantship (₹37k/month now)\n\n**Year 8 (Thesis Defense):**\n• Writing thesis while applying for postdocs\n• Defense presentation (after 5 years of work)\n• Job market is brutal (20 applicants per faculty position)\n\n**Age Check:** You'll be 29-30 by PhD completion. Friends are buying houses. You're writing papers.`,
      
      slide4: `**Hidden Costs (What They Don't Tell You):**\n\n**Financial Delay:**\n• 5 years earning ₹35k-40k/month\n• Total earnings: ₹21-24 lakh (5 years)\n• Your B.Tech friend earned: ₹50-70 lakh in same period\n• **Opportunity cost: ₹30-45 lakh**\n\n**Relationship Pressure:**\n• Marriage proposals dry up after 28 (if that matters to you)\n• "When will you settle?" becomes weekly question\n• Partner needs to be okay with 2-3 years of postdoc (₹50k-80k/month)\n\n**Mental Health:**\n• Imposter syndrome is real\n• Paper rejections hurt your soul\n• Comparing yourself to colleagues who publish more\n• Advisor relationship can make or break your PhD\n\n**Geographic Lock:**\n• Postdoc = 2-3 years in US/Europe (if you're lucky)\n• Faculty job = wherever position opens (Manipur? Assam? Anywhere.)\n• You don't choose location, location chooses you`,
      
      slide5: `**What Typically Breaks First:**\n\n**For 40% - Financial Pressure (Year 4-5 of PhD):**\n\nYou're 27. Parents need money. Sibling's wedding. Medical emergency. You're earning ₹37k/month. The guilt is unbearable.\n\n**What breaks:** You quit PhD halfway, scramble for industry jobs with M.Sc (₹6-8 LPA), spend next 5 years wondering "what if?"\n\n**For 30% - Relationship/Family Expectations (Age 28-30):**\n\nMarriage pressure peaks. Partner wants stability. You're offering "maybe a faculty job in 3 years, maybe postdoc in Germany, maybe..."\n\n**What breaks:** You choose relationship over research. Take industry job. Resent partner for 2 years. Resent yourself for giving up.\n\n**For 20% - Research Reality Check (Year 3-4 of PhD):**\n\nYour project isn't working. Advisor is distant. Papers aren't getting accepted. You realize you're not in the top 10% of researchers.\n\n**What breaks:** Self-belief. You pivot to data science/quant roles. Do okay financially but feel like a failure for years.\n\n**For 10% - It Actually Works:**\n\nYou publish, get a postdoc, land a faculty job at IIT/IISER/Central University. You're 32-33. Salary is ₹1-1.5L/month (as Asst Prof). You love your work.\n\n**The 10% who survive:** High research aptitude + family support + mental resilience + a bit of luck. Are you in that 10%?`,
    },
  },

  // Path 2: IISER/NISER M.Sc → Research Scientist
  {
    id: 'iiser_msc_research_scientist',
    path_id: 'iiser_msc_research_scientist',
    career_cluster_id: 'research_academia',
    phase: 'Year 2',
    title: 'IISER/NISER M.Sc → Research',
    name: 'The Research Scientist Path',
    icon: '🔬',
    gradient: 'from-green-600 to-emerald-700',
    description: 'M.Sc at IISER/NISER, then PhD, aiming for research labs (TIFR, BARC, ISRO) instead of academia. Slightly better work-life balance.',
    
    eligibility: {
      min_research_interest: 0.65,
      min_experimental_score: 0.5,
      max_financial_pressure: 0.65,
    },
    
    slides: {
      slide1: `**Your Target (Next 6 Months):**\n\nIISER/NISER M.Sc via JAM or their own entrance (IAT/NEST). Slightly less competitive than IIT but still needs JAM rank < 1500.\n\n**Prep Plan:**\n• JAM Physics: 60% syllabus overlap with IISER/NISER tests\n• Focus: Experimental physics, lab skills (they value this more than IIT)\n• Mock scores: 65%+ is realistic target\n• Apply to: All 7 IISERs + NISER + CEBS\n\n**Why this path?** You get research exposure without the "IIT or nothing" pressure. IISER folks often do better in PhD because they started research in Year 1 of M.Sc.\n\n**Stipend:** Same as IIT (₹35k/month). Location: Pune/Kolkata/Mohali/Bhopal/Thiruvananthapuram/Tirupati/Berhampur.\n\n**Your competitive standing:** Check your competitive tier from analytics. Focus on fundamentals over competition.`,
      
      slide2: `**M.Sc Life at IISER (Year 1-2, 2026-2028):**\n\n**The Good:**\n• Smaller batches (30-50 students vs IIT's 80-100)\n• Research projects from Semester 2 onwards\n• Better student-professor ratio\n• Residential campus (less commute stress)\n\n**The Work:**\n• Core courses similar to IIT but more lab-heavy\n• 2-3 research projects during M.Sc (builds strong CV)\n• Summer projects at TIFR/BARC (if you're proactive)\n• Thesis in final semester (can lead to paper if lucky)\n\n**The Culture:**\n• Less cutthroat than IIT\n• People actually help each other\n• But also less "brand value" in industry\n\n**Stipend Reality:** ₹35k/month. Hostel + mess included. You'll save ₹10k/month max. Not enough to support family if needed.\n\n**The Pivot Question:** By end of M.Sc, 40% go for PhD, 30% go for M.Tech/Jobs, 30% pivot to data science. Which will you be?`,
      
      slide3: `**PhD + Research Lab Career (Year 3-10, 2028-2036):**\n\n**PhD Phase (Year 3-8):**\n• Choose experimental vs theoretical research\n• If experimental: 70-80 hours/week in lab\n• If theoretical: 60-70 hours/week on simulations/calculations\n• Conferences in India (1-2/year if funded)\n• International collaboration if advisor has connections\n\n**Job Hunt (Year 7-8):**\n• Targeting: TIFR, BARC, ISRO, DRDO, IISc, national labs\n• Exams: BARC OCES, ISRO Scientist, DRDO SET\n• Or: Industry R&D (₹10-15 LPA starting)\n\n**If You Get Research Lab Job (TIFR/BARC/ISRO):**\n• Age: 30-31 years old\n• Salary: ₹60k-90k/month (Scientist C level)\n• Work: 45-50 hours/week (better than academia)\n• Growth: ₹1-1.5L/month by age 35-40\n• Job security: Excellent (govt/semi-govt)\n\n**Lifestyle:** Stable. Can buy house by 35. Marry and settle. Not rich but comfortable. Research without teaching load.`,
      
      slide4: `**Hidden Costs (The Research Lab Route):**\n\n**Career Lock-In:**\n• Once in BARC/ISRO, switching careers is near impossible\n• Golden handcuffs: Good work-life + job security = trapped\n• Can't pivot to startups or high-paying industry later\n\n**Geographic Limitations:**\n• TIFR: Mumbai (expensive city)\n• BARC: Mumbai (Trombay, 2-hour commute from decent areas)\n• ISRO: Bangalore/Thiruvananthapuram/Ahmedabad\n• You go where the job is, not where you want to live\n\n**Salary Ceiling:**\n• Even as senior scientist (age 45-50), salary caps at ₹1.5-2L/month\n• Your IIT B.Tech batchmate in tech: ₹4-8L/month by same age\n• **Lifetime earnings gap: ₹2-3 crore**\n\n**Research Reality:**\n• 70% of time on admin/proposals, 30% on actual research\n• Your groundbreaking idea might take 5 years to publish\n• Budget constraints mean waiting months for equipment\n• Politics in promotions (seniority > merit often)\n\n**Social Perception:**\n• "You work at ISRO? Wow!" (respect)\n• "You earn only ₹80k? But you have PhD..." (confusion)\n• The prestige doesn't convert to wealth`,
      
      slide5: `**What Typically Breaks First:**\n\n**For 35% - The Exam Wall (Year 7-8):**\n\nYou finish PhD. You apply for BARC OCES, ISRO Scientist, DRDO SET. You prepare for months. You don't clear cutoff (happens to 60-70% first time).\n\n**What breaks:** Confidence. You take industry job (₹10-12 LPA). It's fine but feels like settling. You tried again next year but didn't clear again.\n\n**For 25% - Financial Pressure (Age 30-32):**\n\nYou're 31, earning ₹70k/month as postdoc or junior scientist. Parents need help. Sibling's wedding. Medical bills. You're the educated one, family expects you to earn more.\n\n**What breaks:** You leave research, join semiconductor/pharma industry at ₹18-25 LPA. Better money but you miss research. Guilt lasts 3-5 years.\n\n**For 20% - PhD Burnout (Year 4-5 of PhD):**\n\nExperiment failed for 18 months straight. Advisor says "try one more parameter space." You're exhausted. You're 28. Friends are buying cars.\n\n**What breaks:** Mental health. You quit PhD, do data science bootcamp, get job at ₹12-18 LPA. Fine career but constant "what if I had persisted?"\n\n**For 15% - The Job Itself (Year 2-3 after joining BARC/ISRO):**\n\nYou got the dream job! Then reality: Bureaucracy. Slow decision-making. Your project stuck in approval for 8 months. 40% time on paperwork.\n\n**What breaks:** Enthusiasm. You stay (job security is good) but become clock-watcher. Regret not trying industry.\n\n**For 5% - It Works Beautifully:**\n\nYou love the work. Salary is enough (₹80k-1.2L/month). Job security lets you focus on research. You publish, you contribute. You're happy at 35.`,
    },
  },

  // Path 3: M.Tech → R&D Industry
  {
    id: 'mtech_rd_industry',
    path_id: 'mtech_rd_industry',
    career_cluster_id: 'industry_applied',
    phase: 'Year 2',
    title: 'M.Tech → R&D Industry',
    name: 'The Applied Physics Route',
    icon: '🏭',
    gradient: 'from-orange-600 to-red-700',
    description: 'Do M.Tech in applied field (Electronics, Materials, Photonics), then industry R&D. Better salary than M.Sc, less research pressure.',
    
    eligibility: {
      min_experimental_score: 0.6,
      max_financial_pressure: 0.75,
      archetype_match: ['experimenter', 'computational'],
    },
    
    slides: {
      slide1: `**Your Decision Point (Next 6 Months):**\n\n**M.Sc or M.Tech?** Big decision. M.Tech = applied physics + better industry prospects. M.Sc = pure research + academic path.\n\n**Prep Strategy:**\n• IIT JAM Physics (for IIT M.Tech admission)\n• Or GATE Physics (XE) / Electronics (EC) / Instrumentation (IN)\n• M.Tech fields: Materials Science, Photonics, Nanotechnology, Instrumentation, Microelectronics\n\n**Reality Check:** Your skill building momentum needs assessment. Review your skill gap analysis to see what you need to work on.\n\n**Why M.Tech over M.Sc?**\n• Better industry placement (80% vs 30-40%)\n• Starting salary: ₹8-15 LPA vs ₹6-10 LPA\n• 2 years vs 5-7 years (M.Sc → PhD)\n• Still option for PhD later if you want\n\n**The Trade-Off:** Less "pure research" pride. More practical/applied work. Are you okay with that?`,
      
      slide2: `**M.Tech Life at IIT (Year 1-2, 2026-2028):**\n\n**Coursework (Semester 1-2):**\n• Mix of theory + lab + programming\n• Projects with industry applications\n• Software: MATLAB, COMSOL, Python, LabVIEW\n• Thesis work starts Semester 3\n\n**Thesis (Semester 3-4):**\n• Industry-sponsored projects (if you're lucky)\n• Or professor's research project\n• Goal: Practical output (device/software/process) not just paper\n• Internship opportunities in Semester 3 (₹20-40k/month stipend)\n\n**Placement Prep (Month 18-24):**\n• Companies visit from Aug-Dec of Year 2\n• R&D roles: ₹10-18 LPA\n• Core engineering: ₹8-15 LPA\n• Software: ₹15-25 LPA (if you learned coding)\n\n**Your Life:**\n• Less academic pressure than M.Sc PhD track\n• But placement anxiety is real\n• Stipend: ₹12.4k/month (teaching assistant) or ₹37k/month (research assistant if GATE qualified)\n• Social life: Exists (unlike PhD students)`,
      
      slide3: `**Industry R&D Career (Year 3-10, 2028-2036):**\n\n**First Job (Year 3-5, Age 25-27):**\n• Company: Semiconductor (Intel, TSMC India), Photonics (Lumentum), Materials (Saint-Gobain), Electronics (Bosch, Siemens)\n• Role: R&D Engineer / Application Scientist\n• Salary: ₹12-18 LPA starting\n• Work: 45-50 hours/week, some travel\n• Learning curve: Steep (industry is fast-paced)\n\n**Mid-Career (Year 6-10, Age 28-32):**\n• Senior Engineer / Team Lead\n• Salary: ₹20-35 LPA\n• Work: More project management, less hands-on work\n• Option to switch companies (market is decent for experienced people)\n\n**Age 35 Projection:**\n• Salary: ₹30-50 LPA (if in good company)\n• Title: Principal Engineer / Manager\n• Bought house, married, 1 kid, decent car\n• Work-life balance: 45-50 hours/week (manageable)\n\n**The Physics Connection:** You'll use 30-40% of your physics knowledge. Rest is engineering problem-solving.`,
      
      slide4: `**Hidden Costs (The Industry R&D Route):**\n\n**Research vs Engineering Tension:**\n• You studied physics for "understanding universe"\n• Now you're optimizing LED efficiency or battery life\n• It's useful work but... is it what you dreamed of?\n• Existential question hits at age 28-30\n\n**Career Ceiling:**\n• R&D engineers cap at ₹50-70 LPA (age 40-45)\n• Software engineers: ₹1-2 Cr/year possible (age 35-40)\n• Management track: Possible but you're competing with MBAs\n• Technical track: Limited growth after Senior Principal Engineer\n\n**Job Security:**\n• Industry R&D is first to cut in downturn\n• If your project gets cancelled, you're moved to other team (or laid off)\n• Pressure to show "impact" every quarter\n• Less job security than govt research labs\n\n**Geographic Constraints:**\n• Semiconductor jobs: Bangalore\n• Pharma R&D: Hyderabad/Mumbai/Pune\n• Electronics: Bangalore/Pune\n• You might have to relocate every 5-7 years for better opportunities\n\n**Skill Obsolescence:**\n• Technology changes every 5 years\n• You need to keep learning (courses, certifications)\n• Age 40+ engineers struggle if they don't upskill`,
      
      slide5: `**What Typically Breaks First:**\n\n**For 30% - Placement Disappointment (Month 24 of M.Tech):**\n\nCompanies visited but you didn't get R&D role. Offers were ₹7-10 LPA for manufacturing/quality roles. Not what you expected.\n\n**What breaks:** Expectations. You take the job. It's boring. You spend 2 years then switch to software (bootcamp route). Fine career but not R&D.\n\n**For 25% - The Software Envy (Year 3-5, Age 27-29):**\n\nYour batchmate who did 6-month software bootcamp is earning ₹25 LPA. You're at ₹15 LPA doing R&D. Same working hours.\n\n**What breaks:** Financial logic. You pivot to software/data science. Earn better. But 5 years later, miss the physics/R&D work.\n\n**For 20% - Work Meaning Crisis (Year 5-7, Age 29-31):**\n\nYou're good at your job. But it feels... incremental? You're optimizing processes, not discovering anything. Your college professor's work seems more meaningful.\n\n**What breaks:** Purpose. Some quit and attempt civil services. Some do executive MBA. Some start startups. All looking for more meaning.\n\n**For 15% - Company Shutdown/Layoff (Year 3-8, Any Age):**\n\nYour company's R&D center shuts down (happens more than you think). You scramble for jobs. Market is okay but not great for niche R&D roles.\n\n**What breaks:** Security. You pivot to broader engineering roles or software. Career trajectory disrupted. Takes 2-3 years to recover.\n\n**For 10% - It Works Well:**\n\nYou like the work. It's applied but still technical. Salary is good enough (₹30-50 LPA by 35). Work-life balance maintained. Family is stable.`,
    },
  },

  // Path 4: Data Science Pivot (6-month Bootcamp)
  {
    id: 'data_science_pivot',
    path_id: 'data_science_pivot',
    career_cluster_id: 'tech_computational',
    phase: 'Year 2',
    title: 'Data Science Pivot',
    name: 'The Pragmatic Escape Route',
    icon: '💻',
    gradient: 'from-purple-600 to-pink-700',
    description: 'Skip M.Sc. Do 6-month data science bootcamp after B.Sc. Get ₹6-12 LPA job. Sacrifice physics identity for financial stability.',
    
    eligibility: {
      max_financial_pressure: 0.35, // This is a HIGH financial pressure path (inverse logic)
      archetype_match: ['computational'],
    },
    
    slides: {
      slide1: `**The Honest Conversation (Next 6 Months):**\n\n**Question:** Can you afford 5-7 more years of low income (₹35-40k/month stipend) for physics research?\n\nYour financial pressure level will determine if this path makes sense. Check your analytics to see if early earning is critical.\n\n**The Pivot Plan:**\n• Finish B.Sc in June 2026\n• Join data science bootcamp (June-Dec 2026)\n• Job hunt (Jan-April 2027)\n• Start earning ₹6-12 LPA by May 2027 (age 23)\n\n**vs Traditional Path:**\n• M.Sc → PhD: Start earning properly at age 30 (₹60k-1L/month)\n• Opportunity cost: 7 years\n\n**Reality Check:** Assess your coding proficiency. This path needs decent programming skills or willingness to learn fast.\n\n**This Path Is For:** People who are pragmatic > idealistic. Who value financial stability > subject love.`,
      
      slide2: `**Bootcamp Life (6 Months, Jun-Dec 2026):**\n\n**What You're Learning:**\n• Python (NumPy, Pandas, Scikit-learn)\n• SQL (data manipulation)\n• Machine Learning (basics to intermediate)\n• Deep Learning (if time permits)\n• Statistics & Probability (your physics background helps here!)\n• Projects (4-5 capstone projects for portfolio)\n\n**Bootcamp Options:**\n• Online: Scaler, AlmaBetter, Great Learning (₹2-4 lakh fees)\n• Self-learning: Free resources + guided curriculum (₹0 but needs discipline)\n• Hybrid: IIT Madras BS Data Science + bootcamp (₹2.5 lakh)\n\n**Your Day:**\n• 8-10 hours learning/coding\n• Projects on weekends\n• Building portfolio (GitHub + LinkedIn)\n• Networking (crucial for jobs)\n\n**Mental State:**\n• Excitement (new field!)\n• Anxiety (am I leaving physics?)\n• Pressure (fees + no income for 6 months)\n• Doubt (will I get job?)\n\n**Placement Support:** Good bootcamps have 70-80% placement rate. ₹4-12 LPA range. Mass-hiring companies (TCS, Accenture, Cognizant) to startups.`,
      
      slide3: `**Data Science Career (Year 1-8, 2027-2035):**\n\n**First Job (Year 1-3, Age 23-26):**\n• Role: Data Analyst / Junior Data Scientist\n• Company: Service company (TCS, Wipro) or startup\n• Salary: ₹6-12 LPA starting\n• Work: 45-55 hours/week\n• Reality: 60% Excel/SQL, 30% Python, 10% ML\n• It's not glamorous but it pays bills\n\n**Mid-Career (Year 4-6, Age 27-29):**\n• Senior Data Scientist / ML Engineer\n• Salary: ₹15-25 LPA (if you upskilled)\n• Companies: Product companies, well-funded startups\n• Work: More ML, less Excel (finally!)\n• Option to specialize: NLP, Computer Vision, Recommendation Systems\n\n**Settled Phase (Year 7-10, Age 30-33):**\n• Lead Data Scientist / Manager\n• Salary: ₹25-40 LPA\n• Bought house (thanks to early start + compound interest)\n• Married, maybe 1 kid\n• Work-life balance: Depends on company culture\n\n**Age 35 Projection:** ₹40-60 LPA. Maybe moved to product management or analytics leadership. Financially stable.`,
      
      slide4: `**Hidden Costs (The Pivot Route):**\n\n**Identity Crisis (Age 24-28):**\n• You studied physics for 3 years\n• Now you're analyzing marketing data or A/B testing website buttons\n• Family asks: "Why did you study physics then?"\n• You ask yourself the same question at 2 AM\n\n**Imposter Syndrome:**\n• Your colleagues are CS/IT graduates\n• They know data structures, you're learning on the job\n• You feel 2 years behind for first 3-5 years\n• Code reviews are anxiety-inducing\n\n**Work Meaning:**\n• You're not "understanding universe" anymore\n• You're optimizing ad clicks or predicting customer churn\n• It pays well but... is this what you wanted at age 21?\n• The "what if I had done PhD?" thought never goes away\n\n**Skill Treadmill:**\n• New framework every 18 months (TensorFlow → PyTorch → JAX)\n• You need to keep learning or become obsolete\n• Weekends = online courses (forever)\n• Burnout risk is high\n\n**Social Perception:**\n• "You're a data scientist? So you work in IT?" (physics friends judge)\n• "You did B.Sc Physics? Why aren't you in research?" (relatives ask)\n• You stop mentioning physics degree after 3-4 years`,
      
      slide5: `**What Typically Breaks First:**\n\n**For 35% - Job Hunt Failure (Month 7-10 after Bootcamp):**\n\nYou finished bootcamp. Applied to 200 companies. Got 5 interviews. No offer yet. It's been 4 months. Savings are depleting. Panic sets in.\n\n**What breaks:** Confidence. You take any job (₹3.5-5 LPA as data analyst in service company). It's soul-crushing work. You spend 3 years there, miserable but earning.\n\n**For 25% - The Meaning Crisis (Year 2-4, Age 25-27):**\n\nYou got a good job (₹10 LPA). But work is boring. You're running SQL queries and making dashboards. Your physics batchmate is doing PhD at IIT. You feel... hollow.\n\n**What breaks:** Purpose. Some go back and attempt M.Sc (rare). Most stay, earn, rationalize ("money > meaning"). Midlife crisis arrives early (age 30).\n\n**For 20% - Skill Ceiling (Year 4-6, Age 27-29):**\n\nYou realized you're not a great coder. Your CS colleagues are better. Your growth stalled at ₹18-22 LPA. Manager role needs MBA. Technical role needs deep CS knowledge.\n\n**What breaks:** Career trajectory. You pivot to analytics (less coding, more business). Or you do MBA. Or you become mediocre senior (₹25 LPA cap).\n\n**For 15% - Burnout (Year 3-7, Any Age):**\n\nStartup culture or service company grind. 60-hour weeks. Tight deadlines. Toxic managers. You're earning ₹18 LPA but your mental health is shot.\n\n**What breaks:** Health. You take break, switch to slower company, accept lower pay (₹12-15 LPA). Work-life balance over money. Fine decision but feels like step back.\n\n**For 5% - It Actually Works:**\n\nYou like the work (or learned to like it). Money is good (₹30-50 LPA by 30). Work-life balance maintained. No physics regrets. Bought house early. Stable life. Pragmatism won.`,
    },
  },

  // Path 5: Teaching Career (B.Ed Route)
  {
    id: 'teaching_bed_career',
    path_id: 'teaching_bed_career',
    career_cluster_id: 'teaching_education',
    phase: 'Year 2',
    title: 'Teaching Career Path',
    name: 'The Noble & Stable Route',
    icon: '👨‍🏫',
    gradient: 'from-teal-600 to-cyan-700',
    description: 'B.Sc → B.Ed → Teaching (schools/coaching). Stable income, job security, summers off. But salary ceiling is real.',
    
    eligibility: {
      min_experimental_score: 0.4,
      max_financial_pressure: 0.7,
    },
    
    slides: {
      slide1: `**The Teaching Path (Next 6 Months):**\n\n**Decision:** Skip M.Sc/M.Tech. Do B.Ed (1-2 years) after B.Sc. Start teaching by age 23-24.\n\n**B.Ed Options:**\n• 1-year B.Ed (if available in your state)\n• 2-year Integrated B.Sc-B.Ed (too late for you now)\n• Entrance: Some states have B.Ed entrance exams\n• Fees: ₹50k-2 lakh (depends on college)\n\n**Teaching Opportunities:**\n• Schools: CBSE/ICSE/State Board (₹25-50k/month starting)\n• Coaching Institutes: Physics/Science (₹30-80k/month if good)\n• Private tuitions: ₹20-60k/month (side income)\n• Online teaching: Growing market (₹30-1L/month if you build brand)\n\n**Your Teaching Interest:** Check your analytics to see if teaching aligns with your interests and strengths.\n\n**Why Teaching?**\n• Early income start (age 23 vs 30 for PhD)\n• Job security (schools need physics teachers)\n• Summers off (3 months!)\n• Respect in society\n• Can do tuitions for extra income`,
      
      slide2: `**B.Ed + Early Teaching Life (Year 1-3, 2026-2029):**\n\n**B.Ed Year (2026-2027):**\n• Pedagogy courses (how to teach)\n• Internship in schools (3-6 months)\n• Lesson planning, classroom management\n• Not intellectually challenging if you loved physics theory\n• But useful practical skills\n\n**First Teaching Job (2027-2029, Age 23-25):**\n• CBSE School: ₹25-35k/month in Tier 2 city, ₹35-50k in metros\n• Workload: 5-6 classes per day, 30-35 periods per week\n• Preparation: 2-3 hours daily\n• Parent-teacher meetings (stressful!)\n• School politics (staffroom drama is real)\n\n**Side Income:**\n• Home tuitions: 5-10 students = ₹15-30k/month extra\n• Online teaching: YouTube or Unacademy = ₹10-40k/month if you build audience\n• **Total income: ₹50-80k/month** (age 24-25)\n\n**Lifestyle:**\n• Stable income from month 1\n• Can support family if needed\n• Summers off (travel/relax/tuitions)\n• Respect in society ("teacher ji")`,
      
      slide3: `**Teaching Career Long-Term (Year 4-12, 2030-2038):**\n\n**School Teaching (If You Stay in Schools):**\n• Year 4-7 (Age 26-29): Senior Teacher, ₹40-60k/month + tuitions\n• Year 8-12 (Age 30-34): Head of Department, ₹50-80k/month\n• Year 12+ (Age 35+): Vice Principal/Principal, ₹80k-1.5L/month\n• Job security: Excellent\n• Routine: Predictable (good or bad depending on personality)\n\n**Coaching Institute Route (If You Pivot):**\n• Join big coaching (Allen, Resonance, Physics Wallah, Unacademy)\n• Good teachers earn ₹60k-2L/month\n• Top teachers: ₹2-5L/month (rare, needs brand building)\n• Work: Intense during season (Jan-May), relaxed otherwise\n• Age ceiling: None (50-year-old teachers still teaching if they're good)\n\n**Online Teaching (If You Build Brand):**\n• YouTube channel + online courses\n• 5-10 years to build good audience\n• Top creators: ₹5-15L/month (top 1%)\n• Most: ₹50k-2L/month (top 10%)\n• Rest: ₹10-40k/month supplement\n\n**Age 35 Realistic Projection:** ₹60k-1.5L/month total (school + tuitions + online). House in hometown. Stable family life.`,
      
      slide4: `**Hidden Costs (The Teaching Route):**\n\n**Salary Ceiling:**\n• School teacher: Caps at ₹1-1.5L/month (age 45-50)\n• Your B.Tech friend: ₹3-8L/month by same age\n• **Lifetime earnings gap: ₹1.5-3 crore**\n• You can't buy house in metro, they can\n\n**Intellectual Stagnation:**\n• You teach Class 11-12 physics for 20 years\n• Same topics (Newton, thermodynamics, optics)\n• Brain atrophies if you don't self-study\n• Research dreams die by age 28-30\n\n**Respect vs Income Paradox:**\n• High social respect ("teacher ji")\n• Low financial status (₹60k/month at age 35)\n• You're respected but not wealthy\n• Creates internal conflict\n\n**Work Monotony:**\n• Same questions, same syllabus, same explanations\n• 5 years in, it becomes mechanical\n• 10 years in, you're on autopilot\n• 20 years in, you hate your subject (unless you're exceptional)\n\n**Student Behavior:**\n• Disrespectful students (age 16-17, hormones + arrogance)\n• Parents blame you for kid's poor marks\n• Management sides with parents (revenue > teacher's feelings)\n• Emotional toll is underestimated`,
      
      slide5: `**What Typically Breaks First:**\n\n**For 40% - Financial Pressure (Year 3-6, Age 26-29):**\n\nYou're earning ₹50k/month (school + tuitions). Friends are at ₹18-25 LPA. Marriage proposals ask "only teacher?" Parents' medical needs arise. You can't afford it.\n\n**What breaks:** Financial sufficiency. Some leave teaching, do data science bootcamp or MBA. Some stay but resent their life. Bitterness builds.\n\n**For 25% - Monotony Fatigue (Year 5-8, Age 28-31):**\n\nYou explained "Doppler Effect" for the 500th time. A student asked same doubt as last year. You realize you'll do this for 25 more years. Existential dread hits.\n\n**What breaks:** Motivation. You become mediocre teacher (just collecting salary). Or you quit and try something else (usually fails, you come back). You're stuck.\n\n**For 20% - Respect Crisis (Year 4-10, Age 27-33):**\n\nFamily event. Cousin works at Google (₹40 LPA). You teach school (₹50k/month). Relatives' tone is... pitying. You feel small despite being "respected teacher."\n\n**What breaks:** Self-esteem. You overcompensate by acting superior ("I'm shaping future!") but inside you feel inferior. Therapy might help. Most don't seek it.\n\n**For 10% - Student Trauma (Year 2-5, Age 24-27):**\n\nDisrespectful students. Principal sided with parent who complained. Your self-worth as teacher shattered. You realize teaching isn't as noble as you thought.\n\n**What breaks:** Idealism. You become cynical teacher (the type you hated in school). Or you leave teaching, feel guilty forever.\n\n**For 5% - It Works Well:**\n\nYou genuinely love teaching. Impact on students' lives fulfills you. Money is enough (₹70k-1L/month with tuitions by age 30). Simple life. Happy. Rare but possible.`,
    },
  },

  // Path 6: Quant Finance Pivot (CFA/FRM)
  {
    id: 'quant_finance_pivot',
    path_id: 'quant_finance_pivot',
    career_cluster_id: 'tech_computational',
    phase: 'Year 2',
    title: 'Quant Finance Pivot',
    name: 'The High-Risk, High-Reward Escape',
    icon: '📊',
    gradient: 'from-yellow-600 to-amber-700',
    description: 'Pivot to quantitative finance. High earning potential (₹15-50 LPA). Needs strong math + coding. Ultra-competitive. Not for everyone.',
    
    eligibility: {
      min_math_readiness: 0.7,
      archetype_match: ['theorist', 'mathematician', 'computational'],
    },
    
    slides: {
      slide1: `**The Quant Finance Dream (Next 12 Months):**\n\n**What is Quant Finance?** Using math, statistics, and programming to predict markets, price derivatives, build trading algorithms. Physics background is valued!\n\n**The Plan:**\n• Month 1-6: Learn Python, R, SQL intensively\n• Month 3-12: CFA Level 1 prep (June 2026 exam) OR FRM Part 1\n• Month 6-12: Internship hunt (quant analyst roles)\n• Month 12-18: Job applications (₹15-30 LPA target)\n\n**Skills Needed:**\n• Programming: Python (NumPy, Pandas), C++ (for HFT)\n• Math: Statistics, stochastic calculus, linear algebra\n• Finance: Derivatives, options pricing, portfolio theory\n• Soft skills: Communication (explaining models to traders)\n\n**Your Current State:**\n• Math readiness: Check your advanced math readiness score. You need strong mathematical foundation (70%+).\n• Coding: Assess your programming skills. Python and C++ proficiency will be critical.\n\n**Reality Check:** Only 5-10% of physics graduates who attempt quant successfully transition. It's ultra-competitive.`,
      
      slide2: `**Breaking In (Year 1-2, 2026-2028):**\n\n**Self-Study Phase (6-12 months):**\n• Online courses: QuantInsti, Quantitative Finance courses\n• Books: Hull's Options, Shreve's Stochastic Calculus\n• Coding: LeetCode for interview prep, build projects\n• 60-80 hours/week if serious\n\n**Certification:**\n• CFA Level 1: ₹50k fees + 6 months prep\n• FRM Part 1: ₹40k fees + 4 months prep\n• Pass rate: 40-45% (it's hard)\n\n**Internship Hunt (Month 9-15):**\n• Target: Quant desks at banks (HSBC, Deutsche), hedge funds, prop trading firms\n• Stipend: ₹30-60k/month (if you get it)\n• Conversion: 30-40% interns get full-time offer\n\n**Job Hunt (Month 15-20):**\n• Roles: Quant Analyst, Risk Analyst, Algorithmic Trading\n• Offers: ₹15-30 LPA for freshers (top candidates get ₹35-50 LPA)\n• Interviews: Technical (math, coding, brain teasers) + behavioral\n• Success rate: 5-10% of applicants\n\n**What If You Don't Get In?** You've spent 18 months and ₹1 lakh. Fallback: Data science or risk management roles (₹8-15 LPA).`,
      
      slide3: `**Quant Career (Year 3-10, 2028-2036, If You Make It):**\n\n**First 3 Years (Age 25-28):**\n• Role: Junior Quant Analyst\n• Salary: ₹20-35 LPA\n• Work: 50-70 hours/week (not 9-5)\n• Projects: Building pricing models, backtesting strategies, risk analytics\n• Pressure: High (money is on the line)\n• Learning curve: Steep (finance jargon + complex math)\n\n**Mid-Career (Year 4-7, Age 29-32):**\n• Senior Quant / Quantitative Researcher\n• Salary: ₹40-80 LPA (top performers get ₹1-2 Cr)\n• Work: Leading model development, presenting to traders\n• Specialization: Derivatives pricing OR algo trading OR risk management\n\n**Settled Phase (Year 8-10, Age 33-35):**\n• Lead Quant / Vice President\n• Salary: ₹80 LPA - 2 Cr/year (huge variance)\n• Lifestyle: Bought house in metro, international travel\n• Work: Still 50-60 hours/week (this field doesn't slow down)\n\n**Age 40 Projection:** If you survive, ₹1-5 Cr/year. Rich. Burnt out. Maybe happy, maybe not.`,
      
      slide4: `**Hidden Costs (The Quant Route):**\n\n**Success Rate Reality:**\n• 100 physics students attempt quant transition\n• 20 clear CFA/FRM\n• 10 get quant internships\n• 5 get quant jobs\n• **95% "fail" and end up in adjacent roles**\n\n**What If You're in the 95%?**\n• You spent 18 months, now 24 years old\n• You take data analyst role (₹8-12 LPA)\n• You're 2 years behind your peers\n• Regret + financial stress\n\n**Work-Life Destruction:**\n• 60-70 hour weeks are normal\n• Weekend work during market stress\n• Health issues by age 30-32 (stress-related)\n• Relationships suffer (dating is hard, marriage is harder)\n\n**Mental Health:**\n• Imposter syndrome (everyone's brilliant)\n• Performance anxiety (one bad model = fired)\n• Market stress = your stress\n• Burnout is common by age 35-38\n\n**Golden Handcuffs:**\n• Salary is too good to leave\n• Lifestyle inflation traps you\n• Age 35, earning ₹1.5 Cr/year but miserable\n• Can't quit (EMIs, family expectations, lifestyle)\n\n**Physics Connection:**\n• You use 20% of physics knowledge\n• It's mostly statistics + programming\n• By age 30, you forgot quantum mechanics\n• You're not a physicist anymore, you're a finance professional`,
      
      slide5: `**What Typically Breaks First:**\n\n**For 50% - The Entry Barrier (Year 1, Age 23-24):**\n\nYou studied for 12 months. Cleared CFA Level 1. Applied to 100 companies. Got 3 interviews. Rejected by all. Your ₹1 lakh invested + 12 months = zero return.\n\n**What breaks:** The dream. You pivot to data science (₹10-15 LPA). Fine career but not quant. You watch quant roles from outside, wondering "what if I had tried one more year?"\n\n**For 20% - The First 2 Years (Age 25-27, If You Got In):**\n\nYou got quant role! But work is brutal. 70-hour weeks. Toxic seniors. Your model failed, lost company ₹50 lakh. You're constantly stressed. Salary is ₹25 LPA but you're on antidepressants.\n\n**What breaks:** Mental health. You quit, take lower-paying role (₹15-18 LPA) in less stressful company. Fine life but you "failed" at quant. Ego hit.\n\n**For 15% - The Finance Disillusionment (Year 3-5, Age 28-30):**\n\nYou're good at quant work. Earning ₹40 LPA. But you realize finance is... morally ambiguous? You're helping rich people get richer. Physics dreams feel distant.\n\n**What breaks:** Meaning. Some quit for social impact roles (₹15-25 LPA). Some do PhD (back to physics?). Most stay (money wins over meaning).\n\n**For 10% - Burnout at Peak (Year 7-10, Age 34-37):**\n\nYou made it. Earning ₹1-2 Cr/year. But health is shot. Relationship failed (twice). You realize money didn't buy happiness. Midlife crisis at 35.\n\n**What breaks:** Health or marriage. You take break, switch to slower role, accept ₹50-80 LPA. Or therapy + continue grinding. Either way, the peak wasn't what you imagined.\n\n**For 5% - It Actually Works:**\n\nYou love the intellectual challenge. Salary is amazing (₹1-3 Cr/year by 35). Work-life balance is... okay (you accepted it). No physics regrets. Built wealth. Rare success story.`,
    },
  },
];

/**
 * Get eligible simulation paths based on analytics
 */
export function getEligibleBScPhysicsSimulationPaths(
  analytics: any
): BScPhysicsSimulationPath[] {
  const { indices, signals } = analytics;
  
  return bscPhysicsSimulationPathsY1.filter((path) => {
    const { eligibility } = path;
    
    // Check research interest
    if (eligibility.min_research_interest && signals.research_interest < eligibility.min_research_interest) {
      return false;
    }
    
    // Check math readiness
    if (eligibility.min_math_readiness && indices.math_readiness / 100 < eligibility.min_math_readiness) {
      return false;
    }
    
    // Check experimental score
    if (eligibility.min_experimental_score && indices.experimental_score / 100 < eligibility.min_experimental_score) {
      return false;
    }
    
    // Check financial pressure (max means this path is NOT good for high financial pressure)
    if (eligibility.max_financial_pressure && signals.financial_pressure > eligibility.max_financial_pressure) {
      return false;
    }
    
    // Check archetype match
    if (eligibility.archetype_match && !eligibility.archetype_match.includes(indices.physics_archetype)) {
      return false;
    }
    
    return true;
  });
}

/**
 * Get simulation path by ID (Year 1)
 */
export function getBScPhysicsSimulationPathById(pathId: string): BScPhysicsSimulationPath | null {
  return bscPhysicsSimulationPathsY1.find((p) => p.id === pathId) || null;
}

/**
 * Get eligible Year 2 simulation paths based on analytics
 */
export function getEligibleBScPhysicsY2SimulationPaths(
  analytics: any
): BScPhysicsSimulationPath[] {
  const { indices, signals, primary_analytics } = analytics;
  
  return bscPhysicsSimulationPathsY2.filter((path) => {
    const { eligibility } = path;
    
    // Check research interest
    if (eligibility.min_research_interest && signals.research_engagement < eligibility.min_research_interest) {
      return false;
    }
    
    // Check math readiness (using advanced math score for Year 2)
    if (eligibility.min_math_readiness && primary_analytics.advanced_foundations.score / 100 < eligibility.min_math_readiness) {
      return false;
    }
    
    // Check experimental score (using specialization profile)
    if (eligibility.min_experimental_score && primary_analytics.specialization_profile.experimental / 100 < eligibility.min_experimental_score) {
      return false;
    }
    
    // Check financial pressure (max means this path is NOT good for high financial pressure)
    if (eligibility.max_financial_pressure && signals.financial_pressure > eligibility.max_financial_pressure) {
      return false;
    }
    
    // Check archetype match (Year 2 uses archetype from specialization profile)
    if (eligibility.archetype_match) {
      const archetype = primary_analytics.specialization_profile.archetype.toLowerCase();
      const matchFound = eligibility.archetype_match.some((match: string) => 
        archetype.includes(match.toLowerCase())
      );
      if (!matchFound) {
        return false;
      }
    }
    
    return true;
  });
}

/**
 * Get simulation path by ID (Year 2)
 */
export function getBScPhysicsY2SimulationPathById(pathId: string): BScPhysicsSimulationPath | null {
  return bscPhysicsSimulationPathsY2.find((p) => p.id === pathId) || null;
}

