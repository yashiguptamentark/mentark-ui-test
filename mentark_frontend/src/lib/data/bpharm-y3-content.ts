/**
 * B.PHARM YEAR 3 CONTENT
 * 
 * Static content for B.Pharm Year 3 analytics dashboard.
 * All text is pattern-based, not predictive. No advice, no rankings.
 * 
 * Year 3 Psychology: "Direction & Differentiation"
 * Focus: Decision confidence + dignity + economic realism
 */

export interface BPharmY3CareerCluster {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  whoFits: string;
  typicalRoles: string[];
}

export interface BPharmY3StimulationPath {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
}

// =====================================================
// CAREER CLUSTERS (6 Total - Same as Year 4)
// =====================================================

export const bpharmY3CareerClusters: BPharmY3CareerCluster[] = [
  {
    id: 'pharma_industry',
    name: 'Pharma Industry & Manufacturing',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Quality assurance, production, validation, and supply chain roles in pharmaceutical manufacturing.',
    whoFits: 'Process thinkers comfortable with structure, SOPs, and regulated environments. Early stability seekers.',
    typicalRoles: ['QA/QC Officer', 'Production Pharmacist', 'Validation Executive', 'Supply Chain Coordinator'],
  },
  {
    id: 'research_higher_studies',
    name: 'Pharmaceutical Research & Higher Studies',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    description: 'M.Pharm, MSc, PhD paths, and R&D roles in pharmaceutical research labs.',
    whoFits: 'Depth-oriented learners with patience for delayed payoff. Strong scientific curiosity and research inclination.',
    typicalRoles: ['Research Associate', 'M.Pharm Student', 'PhD Researcher', 'R&D Scientist'],
  },
  {
    id: 'clinical_healthcare',
    name: 'Clinical & Healthcare Systems',
    icon: '🏥',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Pharm.D, clinical research, hospital pharmacy, and patient-facing roles.',
    whoFits: 'Comfortable with medical communication, clinical contexts, and patient interaction. Healthcare-oriented.',
    typicalRoles: ['Clinical Research Associate', 'Hospital Pharmacist', 'Pharm.D Student', 'CRO Executive'],
  },
  {
    id: 'regulatory_compliance',
    name: 'Regulatory, Compliance & Policy',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Drug regulatory affairs, pharmacovigilance, and government drug inspector roles.',
    whoFits: 'Rule-driven minds with strong compliance orientation. Long-term planners comfortable with documentation.',
    typicalRoles: ['Regulatory Affairs Officer', 'Pharmacovigilance Associate', 'Drug Inspector', 'Compliance Officer'],
  },
  {
    id: 'commercial_communication',
    name: 'Commercial & Medical Communication',
    icon: '💼',
    gradient: 'from-rose-500 to-pink-500',
    description: 'Medical sales, scientific writing, product training, and pharma marketing roles.',
    whoFits: 'Strong science + people skills. Comfortable with persuasion, communication, and ethical commercial contexts.',
    typicalRoles: ['Medical Sales Representative', 'Scientific Writer', 'Product Manager', 'Medical Communication Specialist'],
  },
  {
    id: 'transition_pivot',
    name: 'Transition & Pivot Paths',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    description: 'MBA (pharma/ops), data/health informatics, and interdisciplinary biotech roles.',
    whoFits: 'Explorers and reinvention seekers. Comfortable with hybrid roles and interdisciplinary work.',
    typicalRoles: ['Pharma MBA Graduate', 'Health Data Analyst', 'Biotech Business Analyst', 'Pharma Consultant'],
  },
];

// =====================================================
// STIMULATION PATHS (6 Total for Year 3)
// =====================================================

export const bpharmY3StimulationPaths: BPharmY3StimulationPath[] = [
  {
    id: 'structured_industry',
    name: 'Structured Industry Path',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Focus shifts to understanding systems and processes. Consistency and compliance build credibility over time.',
  },
  {
    id: 'scientific_depth',
    name: 'Scientific Depth Path',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    description: 'Learning feels slow but meaningful. Expertise becomes your identity. Credibility outweighs visibility.',
  },
  {
    id: 'clinical_interface',
    name: 'Clinical Interface Path',
    icon: '🏥',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Learn to communicate science to practitioners. Responsibility grows through trust. Operate between medicine and systems.',
  },
  {
    id: 'regulatory_documentation',
    name: 'Regulatory & Documentation Path',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Work revolves around guidelines, submissions, and accuracy. Trust and responsibility increase as errors reduce.',
  },
  {
    id: 'commercial_transition',
    name: 'Commercial Transition Path',
    icon: '💼',
    gradient: 'from-rose-500 to-pink-500',
    description: 'Transition from technical grounding to people, markets, and persuasion. Growth can accelerate, but pressure increases.',
  },
  {
    id: 'flexible_reset',
    name: 'Flexible Reset Path',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Pause rigid expectations and explore combinations of skills and exposure. Value emerges from adaptability and perspective.',
  },
];

// =====================================================
// INSIGHT CARD LABELS (8 Total for Year 3)
// =====================================================

export const bpharmY3InsightCardLabels: Record<string, { title: string; icon: string; gradient: string }> = {
  thinking_style: {
    title: 'Your Thinking Style',
    icon: '🧠',
    gradient: 'from-purple-400 to-indigo-500',
  },
  skill_orientation: {
    title: 'Your Work & Skill Orientation',
    icon: '🛠️',
    gradient: 'from-blue-400 to-cyan-500',
  },
  financial_readiness: {
    title: 'Your Financial Readiness Pattern',
    icon: '💰',
    gradient: 'from-green-400 to-emerald-500',
  },
  structure_need: {
    title: 'Your Need for Structure',
    icon: '🏗️',
    gradient: 'from-amber-400 to-orange-500',
  },
  pressure_load: {
    title: 'Your Pressure Load',
    icon: '⚡',
    gradient: 'from-red-400 to-rose-500',
  },
  core_interests: {
    title: 'Your Core Interests',
    icon: '💡',
    gradient: 'from-pink-400 to-rose-500',
  },
  execution_reliability: {
    title: 'Your Execution Reliability',
    icon: '✅',
    gradient: 'from-teal-400 to-cyan-500',
  },
  decision_confidence: {
    title: 'Your Decision Confidence',
    icon: '💎',
    gradient: 'from-indigo-400 to-purple-500',
  },
};

