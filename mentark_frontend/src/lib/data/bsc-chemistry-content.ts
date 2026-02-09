/**
 * B.Sc Chemistry Content - Career Clusters & Stimulation Paths
 * Defines career options and progression paths for chemistry students
 */

export interface BScChemistryCareerCluster {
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
    theoretical_chemistry_weight: number;
    experimental_affinity_weight: number;
    financial_pressure_weight: number;
  };
}

/**
 * B.Sc Chemistry Career Clusters (5 main clusters)
 */
export const bscChemistryCareerClusters: BScChemistryCareerCluster[] = [
  // Cluster 1: Academic Research & PhD
  {
    id: 'research_academia',
    name: 'Academic Research & PhD',
    description: 'Pure research in chemistry, leading to discoveries in organic synthesis, materials, or biochemistry.',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    
    careers: [
      {
        title: 'Research Scientist (Academia)',
        description: 'Conduct research in universities or CSIR labs (NCL Pune, IICT Hyderabad, NIIST Thiruvananthapuram).',
        typical_path: 'B.Sc → M.Sc → PhD (8-10 years) → Postdoc (2-4 years) → Faculty/Researcher',
        salary_range: '₹50k-₹80k/month (PhD stipend), ₹1-3L/month (Post PhD)',
        growth_potential: 'medium',
      },
      {
        title: 'Organic Synthesis Researcher',
        description: 'Design and synthesize new molecules for drugs, materials, or catalysts.',
        typical_path: 'B.Sc → M.Sc (Organic) → PhD (Synthesis) → Postdoc → Professor',
        salary_range: '₹60k-₹1L/month (PhD), ₹1.5-4L/month (Professor)',
        growth_potential: 'medium',
      },
      {
        title: 'Materials Chemistry Researcher',
        description: 'Develop new materials for batteries, solar cells, or nanotechnology.',
        typical_path: 'B.Sc → M.Sc (Materials/Inorganic) → PhD → Lab Scientist',
        salary_range: '₹50k-₹80k/month (PhD), ₹1-3L/month (Post PhD)',
        growth_potential: 'medium',
      },
    ],
    
    requirements: {
      education: ['M.Sc in Chemistry (2 years)', 'PhD in Chemistry (4-6 years)', 'Postdoctoral Research (2-4 years)'],
      skills: [
        'Deep theoretical knowledge',
        'Synthesis techniques',
        'Spectroscopic analysis',
        'Scientific writing',
        'Presentation skills',
        'Critical thinking',
      ],
      certifications: ['CSIR-NET/GATE for fellowship', 'IIT JAM Chemistry for M.Sc admission'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.5,
      theoretical_chemistry_weight: 0.2,
      experimental_affinity_weight: 0.2,
      financial_pressure_weight: -0.3, // Lower fit if high financial pressure
    },
  },

  // Cluster 2: Pharmaceutical & Chemical Industry
  {
    id: 'pharma_industry',
    name: 'Pharmaceutical & Chemical Industry',
    description: 'Work in R&D, quality control, or production in pharma companies like Dr. Reddy\'s, Sun Pharma, Cipla.',
    icon: '💊',
    gradient: 'from-green-500 to-teal-600',
    
    careers: [
      {
        title: 'Pharmaceutical R&D Scientist',
        description: 'Develop new drugs, optimize synthesis routes, and scale up processes.',
        typical_path: 'B.Sc → M.Sc → Industry R&D (Entry) → Senior Scientist → Team Lead',
        salary_range: '₹6-12 LPA (Entry), ₹15-35 LPA (Senior), ₹40-80 LPA (Lead)',
        growth_potential: 'high',
      },
      {
        title: 'Quality Control Analyst',
        description: 'Ensure product quality through analytical testing, HPLC, GC-MS, and compliance.',
        typical_path: 'B.Sc → M.Sc (Analytical) → QC Analyst → Senior Analyst → QC Manager',
        salary_range: '₹4-8 LPA (Entry), ₹10-20 LPA (Senior), ₹25-40 LPA (Manager)',
        growth_potential: 'medium',
      },
      {
        title: 'Process Development Engineer',
        description: 'Scale up lab processes to industrial production, optimize yields and costs.',
        typical_path: 'B.Sc → M.Sc → Process Engineer → Senior Engineer → Process Manager',
        salary_range: '₹5-10 LPA (Entry), ₹12-25 LPA (Senior), ₹30-50 LPA (Manager)',
        growth_potential: 'high',
      },
    ],
    
    requirements: {
      education: ['M.Sc in Chemistry (preferred)', 'B.Sc with relevant experience'],
      skills: [
        'Analytical techniques (HPLC, GC-MS, NMR)',
        'Process optimization',
        'Quality systems (GMP, ISO)',
        'Problem-solving',
        'Documentation',
        'Team collaboration',
      ],
      certifications: ['GATE Chemistry (for M.Sc)', 'Six Sigma (for process improvement)'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.2,
      theoretical_chemistry_weight: 0.2,
      experimental_affinity_weight: 0.5,
      financial_pressure_weight: 0.2, // Higher fit if financial pressure
    },
  },

  // Cluster 3: Analytical & Quality Control
  {
    id: 'analytical_quality',
    name: 'Analytical & Quality Control',
    description: 'Work in analytical labs, testing facilities, or quality assurance in various industries.',
    icon: '🔍',
    gradient: 'from-indigo-500 to-purple-600',
    
    careers: [
      {
        title: 'Analytical Chemist',
        description: 'Perform chemical analysis using instruments (HPLC, GC-MS, FTIR) for various industries.',
        typical_path: 'B.Sc → M.Sc (Analytical) → Analytical Chemist → Senior Chemist → Lab Manager',
        salary_range: '₹4-8 LPA (Entry), ₹10-18 LPA (Senior), ₹20-35 LPA (Manager)',
        growth_potential: 'medium',
      },
      {
        title: 'Quality Assurance Specialist',
        description: 'Ensure products meet quality standards in pharma, food, or chemical industries.',
        typical_path: 'B.Sc → QA Analyst → QA Specialist → QA Manager',
        salary_range: '₹5-9 LPA (Entry), ₹12-22 LPA (Senior), ₹28-45 LPA (Manager)',
        growth_potential: 'medium',
      },
      {
        title: 'Environmental Analyst',
        description: 'Test water, air, and soil samples for pollution and compliance.',
        typical_path: 'B.Sc → M.Sc (Environmental/Analytical) → Environmental Lab → Senior Analyst',
        salary_range: '₹4-7 LPA (Entry), ₹9-16 LPA (Senior)',
        growth_potential: 'low',
      },
    ],
    
    requirements: {
      education: ['B.Sc in Chemistry', 'M.Sc in Analytical Chemistry (preferred)'],
      skills: [
        'Instrumentation (HPLC, GC-MS, ICP-MS)',
        'Sample preparation',
        'Data analysis',
        'Quality systems',
        'Regulatory compliance',
        'Documentation',
      ],
      certifications: ['ISO 17025 (for testing labs)', 'GMP certification'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.1,
      theoretical_chemistry_weight: 0.1,
      experimental_affinity_weight: 0.6,
      financial_pressure_weight: 0.3, // Higher fit if financial pressure
    },
  },

  // Cluster 4: Teaching & Education
  {
    id: 'teaching_education',
    name: 'Teaching & Education',
    description: 'Inspire the next generation through teaching chemistry at schools, colleges, or online.',
    icon: '👨‍🏫',
    gradient: 'from-yellow-500 to-orange-600',
    
    careers: [
      {
        title: 'College/University Professor',
        description: 'Teach undergraduate and graduate students, conduct research, and mentor PhDs.',
        typical_path: 'B.Sc → M.Sc → PhD → Postdoc → Assistant Professor → Associate → Professor',
        salary_range: '₹60k-₹1.5L/month (Assistant), ₹1.5-3L/month (Professor)',
        growth_potential: 'medium',
      },
      {
        title: 'School Chemistry Teacher (PGT)',
        description: 'Teach chemistry at the high school level, inspire students for competitive exams.',
        typical_path: 'B.Sc → B.Ed (2 years) → PGT Exam → School Teacher',
        salary_range: '₹35k-₹70k/month (Private), ₹50k-₹1L/month (Govt)',
        growth_potential: 'low',
      },
      {
        title: 'Online Educator/Content Creator',
        description: 'Create chemistry content on YouTube, coaching platforms, or EdTech companies.',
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
      theoretical_chemistry_weight: 0.3,
      experimental_affinity_weight: 0.1,
      financial_pressure_weight: -0.1,
    },
  },

  // Cluster 5: Data Science & Tech (Chemistry background)
  {
    id: 'data_science_tech',
    name: 'Data Science & Tech',
    description: 'Leverage chemistry knowledge in data science, computational chemistry, or tech roles.',
    icon: '💻',
    gradient: 'from-pink-500 to-red-600',
    
    careers: [
      {
        title: 'Computational Chemist',
        description: 'Use software and algorithms to model chemical reactions, drug design, or materials.',
        typical_path: 'B.Sc → M.Sc → PhD (Computational) OR Self-learn Programming → Industry',
        salary_range: '₹8-15 LPA (Entry), ₹20-40 LPA (Senior)',
        growth_potential: 'high',
      },
      {
        title: 'Data Scientist (Chemistry Domain)',
        description: 'Apply data science to chemical data, drug discovery, or process optimization.',
        typical_path: 'B.Sc → Learn Python/SQL → Data Science Course → Industry',
        salary_range: '₹6-12 LPA (Entry), ₹15-35 LPA (Senior), ₹40-80 LPA (Lead)',
        growth_potential: 'high',
      },
      {
        title: 'Cheminformatics Specialist',
        description: 'Bridge chemistry and computer science for drug discovery or materials design.',
        typical_path: 'B.Sc → M.Sc → Learn Programming → Cheminformatics Role',
        salary_range: '₹7-14 LPA (Entry), ₹18-40 LPA (Senior)',
        growth_potential: 'high',
      },
    ],
    
    requirements: {
      education: ['B.Sc in Chemistry', 'M.Sc (preferred)', 'Programming skills (Python, R)'],
      skills: [
        'Programming (Python, R, SQL)',
        'Machine learning',
        'Data analysis',
        'Chemistry domain knowledge',
        'Problem-solving',
        'Statistical analysis',
      ],
      certifications: ['Data Science certifications (Coursera, edX)', 'Cloud platforms (AWS, GCP)'],
    },
    
    fit_criteria: {
      research_interest_weight: 0.2,
      theoretical_chemistry_weight: 0.3,
      experimental_affinity_weight: 0.1,
      financial_pressure_weight: 0.3, // Higher fit if financial pressure
    },
  },
];

/**
 * Get career cluster by ID
 */
export function getBScChemistryCareerClusterById(clusterId: string): BScChemistryCareerCluster | null {
  return bscChemistryCareerClusters.find((c) => c.id === clusterId) || null;
}

/**
 * Get all career cluster IDs
 */
export function getBScChemistryCareerClusterIds(): string[] {
  return bscChemistryCareerClusters.map((c) => c.id);
}

// =====================================================
// CAREER STIMULATION PATHS
// =====================================================

export interface BScChemistrySimulationPath {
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
    min_theoretical_score?: number;
    min_experimental_score?: number;
    max_financial_pressure?: number;
    archetype_match?: string[]; // theorist, quantitative, experimental, balanced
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
 * B.Sc Chemistry Y1 Simulation Paths (5 paths matching career clusters)
 */
export const bscChemistrySimulationPathsY1: BScChemistrySimulationPath[] = [
  // Path 1: The Research Scholar Path
  {
    id: 'chemistry_research_scholar',
    path_id: 'chemistry_research_scholar',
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
      archetype_match: ['theorist', 'quantitative', 'balanced'],
    },
    
    slides: {
      slide1: 'You begin by excelling in your B.Sc Chemistry, reading research papers on organic synthesis or materials chemistry, and connecting with professors. The first 3 months feel exploratory—understanding what "research" actually means beyond textbooks and lab practicals.',
      
      slide2: 'By 6-12 months, you\'re assisting in lab projects, learning to use instruments (NMR, IR, HPLC), and attending seminars. You realize research isn\'t just about "following procedures"—it\'s about designing new reactions and understanding mechanisms. M.Sc entrance exams (IIT JAM, GATE Chemistry, CSIR-NET) loom ahead.',
      
      slide3: 'Over 12-24 months (into M.Sc), you choose a specialization—Organic Synthesis, Inorganic Materials, Physical Chemistry, or Analytical. Your world narrows beautifully: deep focus on one domain. You publish your first paper (co-author). The PhD path becomes clear.',
      
      slide4: 'The hidden cost: **Time and delayed earnings**. While your pharma industry friends are earning ₹50k/month, you\'re on a ₹30k stipend (PhD). Family questions pile up: "When will you get a real job?" The answer: 8-10 years from now. You sacrifice immediate income for long-term intellectual fulfillment.',
      
      slide5: '**What breaks first: Patience with failed experiments.** Research has no guaranteed timeline. Reactions don\'t work. Yields are low. Papers get rejected. The question "Will I ever succeed?" haunts you at 2 AM. Those who survive have deep intrinsic motivation and resilience—not everyone does.',
    },
  },

  // Path 2: The Pharma Industry Path
  {
    id: 'chemistry_pharma_industry',
    path_id: 'chemistry_pharma_industry',
    career_cluster_id: 'pharma_industry',
    phase: 'foundation',
    title: 'The Pharma Industry Path',
    name: 'Pharma Industry',
    icon: '💊',
    gradient: 'from-green-500 to-teal-600',
    description: 'Apply chemistry knowledge in pharmaceutical R&D, quality control, or process development.',
    
    eligibility: {
      min_experimental_score: 0.5,
      archetype_match: ['experimental', 'quantitative', 'balanced'],
    },
    
    slides: {
      slide1: 'You start by focusing on practical chemistry—lab skills, analytical techniques, and process understanding. The first 3 months involve building a strong foundation in organic chemistry, understanding drug synthesis, and learning about GMP (Good Manufacturing Practices).',
      
      slide2: 'By 6-12 months, you\'re applying for internships at pharma companies (Dr. Reddy\'s, Sun Pharma, Cipla). You learn HPLC, GC-MS, and quality control procedures. You realize industry chemistry is about **reproducibility and scale**—not just discovery. M.Sc becomes a strategic choice for better roles.',
      
      slide3: 'Over 12-24 months (M.Sc or early career), you specialize in Process Development, Analytical Chemistry, or Quality Control. You work on real projects—optimizing synthesis routes, scaling up reactions, or ensuring product quality. The industry path offers stability and growth.',
      
      slide4: 'The hidden cost: **Creative freedom**. Industry research is goal-oriented—you solve problems, not explore curiosities. Deadlines matter more than "perfect" science. You may work on projects you\'re not passionate about, but the salary and stability compensate.',
      
      slide5: '**What breaks first: Work-life balance in production roles.** Quality control and production can be repetitive. The excitement of discovery fades. Some thrive in the structured environment; others feel constrained. The key is finding the right role—R&D vs QC vs Production.',
    },
  },

  // Path 3: The Analytical Chemist Path
  {
    id: 'chemistry_analytical',
    path_id: 'chemistry_analytical',
    career_cluster_id: 'analytical_quality',
    phase: 'foundation',
    title: 'The Analytical Chemist Path',
    name: 'Analytical Chemist',
    icon: '🔍',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'Master analytical techniques and ensure quality in various industries.',
    
    eligibility: {
      min_experimental_score: 0.6,
      archetype_match: ['experimental', 'quantitative', 'balanced'],
    },
    
    slides: {
      slide1: 'You begin by focusing on analytical chemistry—HPLC, GC-MS, FTIR, UV-Vis. The first 3 months involve mastering instrument operation, sample preparation, and data interpretation. You realize analytical chemistry is about **precision and accuracy**—every detail matters.',
      
      slide2: 'By 6-12 months, you\'re proficient in multiple analytical techniques. You understand method validation, calibration, and quality control. You apply for roles in testing labs, pharma QC, or environmental analysis. The analytical path offers **immediate employability** after B.Sc or M.Sc.',
      
      slide3: 'Over 12-24 months, you specialize in a domain—Pharmaceutical Analysis, Environmental Testing, or Food Safety. You become the "go-to" person for complex analyses. Career progression is clear: Analyst → Senior Analyst → Lab Manager. The path is stable and predictable.',
      
      slide4: 'The hidden cost: **Repetitive work**. Analytical chemistry can become routine—same tests, same procedures, same reports. The excitement of discovery is limited. You may feel like a "technician" rather than a "scientist." However, the stability and demand are high.',
      
      slide5: '**What breaks first: Boredom with routine.** After 2-3 years, the repetitive nature hits. Some find satisfaction in precision and problem-solving; others seek more creative roles. The key is finding analytical roles with variety—R&D support vs routine QC.',
    },
  },

  // Path 4: The Teaching Path
  {
    id: 'chemistry_teaching',
    path_id: 'chemistry_teaching',
    career_cluster_id: 'teaching_education',
    phase: 'foundation',
    title: 'The Teaching Path',
    name: 'Teaching',
    icon: '👨‍🏫',
    gradient: 'from-yellow-500 to-orange-600',
    description: 'Inspire the next generation through teaching chemistry at schools, colleges, or online.',
    
    eligibility: {
      min_theoretical_score: 0.5,
      archetype_match: ['theorist', 'balanced'],
    },
    
    slides: {
      slide1: 'You start by developing strong conceptual clarity—understanding not just "what" but "why." The first 3 months involve mastering fundamentals, learning to explain complex concepts simply, and building communication skills. You realize teaching requires **deep understanding**, not just knowledge.',
      
      slide2: 'By 6-12 months, you\'re tutoring peers, creating study materials, or teaching at coaching centers. You learn to adapt explanations to different learning styles. You consider B.Ed (for school teaching) or NET/SET (for college teaching). The teaching path offers **meaningful impact** and stability.',
      
      slide3: 'Over 12-24 months, you specialize—School Teaching (B.Ed), College Teaching (M.Sc + NET), or Online Education. You develop your teaching style, create content, and build a reputation. The path offers **work-life balance** and intellectual satisfaction through student success.',
      
      slide4: 'The hidden cost: **Lower salary compared to industry**. Teaching salaries (especially in schools) are modest. College professors earn well, but the path is long (PhD required). Online education offers flexibility but requires building an audience. Financial growth is slower than industry.',
      
      slide5: '**What breaks first: Student engagement challenges.** Not all students are motivated. Classroom management can be draining. The repetitive nature of teaching the same concepts year after year can feel monotonous. However, those who love teaching find deep satisfaction in student growth.',
    },
  },

  // Path 5: The Data Science Pivot Path
  {
    id: 'chemistry_data_science',
    path_id: 'chemistry_data_science',
    career_cluster_id: 'data_science_tech',
    phase: 'foundation',
    title: 'The Data Science Pivot Path',
    name: 'Data Science',
    icon: '💻',
    gradient: 'from-pink-500 to-red-600',
    description: 'Leverage chemistry knowledge in data science, computational chemistry, or tech roles.',
    
    eligibility: {
      min_theoretical_score: 0.4,
      archetype_match: ['quantitative', 'theorist', 'balanced'],
    },
    
    slides: {
      slide1: 'You begin by learning programming (Python, R) alongside chemistry. The first 3 months involve balancing chemistry coursework with coding practice. You realize chemistry + data science = **cheminformatics**—a growing field with high demand and good salaries.',
      
      slide2: 'By 6-12 months, you\'re applying data science to chemistry problems—analyzing reaction data, predicting properties, or modeling processes. You take online courses (Coursera, edX) in machine learning and data science. You build projects combining chemistry and programming.',
      
      slide3: 'Over 12-24 months, you specialize in Computational Chemistry, Cheminformatics, or Data Science (Chemistry domain). You work on drug discovery, materials design, or process optimization using ML/AI. The path offers **high salaries** and **tech industry benefits**.',
      
      slide4: 'The hidden cost: **Chemistry knowledge becomes secondary**. You spend more time coding than doing chemistry. Your chemistry peers may see you as "leaving the field." You need to constantly learn new tech tools. However, the career opportunities and salaries are excellent.',
      
      slide5: '**What breaks first: Imposter syndrome in tech.** You\'re competing with CS graduates who have stronger programming backgrounds. You may feel like you\'re "not a real chemist" and "not a real programmer." The key is leveraging your **domain expertise**—chemistry knowledge is your differentiator.',
    },
  },
];

/**
 * Get simulation path by ID
 */
export function getBScChemistrySimulationPathById(pathId: string): BScChemistrySimulationPath | null {
  return bscChemistrySimulationPathsY1.find((p) => p.path_id === pathId) || null;
}

/**
 * Get all simulation path IDs
 */
export function getBScChemistrySimulationPathIds(): string[] {
  return bscChemistrySimulationPathsY1.map((p) => p.path_id);
}





