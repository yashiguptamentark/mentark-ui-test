/**
 * B.PHARM YEAR 4 CONTENT
 * 
 * Static content for B.Pharm Year 4 analytics dashboard.
 * All text is pattern-based, not predictive. No advice, no rankings.
 */

export interface BPharmCareerCluster {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  whoFits: string;
  typicalRoles: string[];
}

export interface BPharmStimulationPath {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
}

// =====================================================
// CAREER CLUSTERS (6 Total)
// =====================================================

export const bpharmCareerClusters: BPharmCareerCluster[] = [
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
// STIMULATION PATHS (4 Total)
// =====================================================

export const bpharmStimulationPaths: BPharmStimulationPath[] = [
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
    id: 'transition_reinvention',
    name: 'Transition & Reinvention Path',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Reframe your pharmaceutical foundation. Hybrid roles emerge. Your value lies at intersections.',
  },
];

// =====================================================
// INSIGHT CARD LABELS
// =====================================================

export const insightCardLabels: Record<string, { title: string; icon: string; gradient: string }> = {
  current_capacity: {
    title: 'Your Current Capacity',
    icon: '⚡',
    gradient: 'from-yellow-400 to-orange-500',
  },
  financial_readiness: {
    title: 'Your Financial Readiness Pattern',
    icon: '💰',
    gradient: 'from-green-400 to-emerald-500',
  },
  execution_reliability: {
    title: 'Your Execution Reliability',
    icon: '✅',
    gradient: 'from-blue-400 to-cyan-500',
  },
  work_structure: {
    title: 'Your Ideal Work Structure',
    icon: '🏗️',
    gradient: 'from-purple-400 to-indigo-500',
  },
  skill_readiness: {
    title: 'Your Skill-to-Role Readiness',
    icon: '🎯',
    gradient: 'from-pink-400 to-rose-500',
  },
  uncertainty_tolerance: {
    title: 'Your Relationship With Uncertainty',
    icon: '🌀',
    gradient: 'from-amber-400 to-orange-500',
  },
  degree_identity: {
    title: 'Your Degree Identity',
    icon: '🎓',
    gradient: 'from-indigo-400 to-purple-500',
  },
  decision_confidence: {
    title: 'Your Decision Confidence',
    icon: '💎',
    gradient: 'from-teal-400 to-cyan-500',
  },
};

