/**
 * B.PHARM YEAR 2 CONTENT
 * 
 * Static content for B.Pharm Year 2 analytics dashboard.
 * All text is exploration-focused, not predictive. No advice, no rankings.
 * 
 * Year 2 Psychology: "Capability Testing & Exposure"
 * Focus: Signal detection, exploration, non-urgent awareness
 */

export interface BPharmY2CareerCluster {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  whoFits: string;
  typicalRoles: string[];
}

export interface BPharmY2MicroStimulationPath {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  card1: string; // What exploring this usually feels like
  card2: string; // What students often realize about themselves
}

// =====================================================
// CAREER CLUSTERS (6 Total - Same as Year 3/4, but Year 2 exploration-focused)
// =====================================================

export const bpharmY2CareerClusters: BPharmY2CareerCluster[] = [
  {
    id: 'pharma_industry',
    name: 'Pharma Industry & Manufacturing',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Quality assurance, production, validation, and supply chain roles in pharmaceutical manufacturing.',
    whoFits: 'Students curious about processes, systems, and structured environments. Those interested in how medicines are made.',
    typicalRoles: ['QA/QC Officer', 'Production Pharmacist', 'Validation Executive', 'Supply Chain Coordinator'],
  },
  {
    id: 'research_higher_studies',
    name: 'Pharmaceutical Research & Higher Studies',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    description: 'M.Pharm, MSc, PhD paths, and R&D roles in pharmaceutical research labs.',
    whoFits: 'Students drawn to deep learning and scientific exploration. Those curious about how drugs work and are developed.',
    typicalRoles: ['Research Associate', 'M.Pharm Student', 'PhD Researcher', 'R&D Scientist'],
  },
  {
    id: 'clinical_healthcare',
    name: 'Clinical & Healthcare Systems',
    icon: '🏥',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Pharm.D, clinical research, hospital pharmacy, and patient-facing roles.',
    whoFits: 'Students interested in medical contexts and patient care. Those curious about how medicines are used in practice.',
    typicalRoles: ['Clinical Research Associate', 'Hospital Pharmacist', 'Pharm.D Student', 'CRO Executive'],
  },
  {
    id: 'regulatory_compliance',
    name: 'Regulatory, Compliance & Policy',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Drug regulatory affairs, pharmacovigilance, and government drug inspector roles.',
    whoFits: 'Students interested in guidelines, documentation, and structured systems. Those curious about how regulations work.',
    typicalRoles: ['Regulatory Affairs Officer', 'Pharmacovigilance Associate', 'Drug Inspector', 'Compliance Officer'],
  },
  {
    id: 'commercial_communication',
    name: 'Commercial & Medical Communication',
    icon: '💼',
    gradient: 'from-rose-500 to-pink-500',
    description: 'Medical sales, scientific writing, product training, and pharma marketing roles.',
    whoFits: 'Students interested in communication and business contexts. Those curious about how science connects with people and markets.',
    typicalRoles: ['Medical Sales Representative', 'Scientific Writer', 'Product Manager', 'Medical Communication Specialist'],
  },
  {
    id: 'transition_pivot',
    name: 'Transition & Pivot Paths',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    description: 'MBA (pharma/ops), data/health informatics, and interdisciplinary biotech roles.',
    whoFits: 'Students exploring hybrid paths and interdisciplinary connections. Those curious about combining pharmacy with other fields.',
    typicalRoles: ['Pharma MBA Graduate', 'Health Data Analyst', 'Biotech Business Analyst', 'Pharma Consultant'],
  },
];

// =====================================================
// MICRO-STIMULATION PATHS (6 Total for Year 2 - 2 Cards Each)
// =====================================================

export const bpharmY2MicroStimulationPaths: BPharmY2MicroStimulationPath[] = [
  {
    id: 'pharma_industry_exploration',
    name: 'Pharma Industry & Manufacturing (Exploration)',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Exploring structured industry environments and manufacturing processes.',
    card1: 'You start noticing how systems, SOPs, and processes actually work. Learning feels structured and predictable, sometimes repetitive.',
    card2: 'Some discover they value stability and clarity more than excitement. Others realize routine drains them.',
  },
  {
    id: 'clinical_research_exploration',
    name: 'Clinical Research & CRO Ecosystem',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    description: 'Exploring research protocols and clinical decision-making processes.',
    card1: 'Exploration involves reading protocols, understanding data, and observing how research decisions are made.',
    card2: 'Many realize accuracy and patience matter more here than speed or visibility.',
  },
  {
    id: 'regulatory_compliance_exploration',
    name: 'Quality, Regulatory & Compliance',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Exploring guidelines, formats, and structured documentation systems.',
    card1: 'You interact with guidelines, formats, and standards. Learning is precise and rule-bound.',
    card2: 'Some feel reassured by clarity. Others feel constrained by structure.',
  },
  {
    id: 'commercial_business_exploration',
    name: 'Commercial / Business Side of Pharma',
    icon: '💼',
    gradient: 'from-rose-500 to-pink-500',
    description: 'Exploring communication, markets, and business contexts in pharma.',
    card1: 'You shift from substances to people — conversations, persuasion, and understanding markets.',
    card2: 'Many realize success depends more on initiative and clarity than technical depth.',
  },
  {
    id: 'academic_teaching_exploration',
    name: 'Academic & Teaching Foundation',
    icon: '📚',
    gradient: 'from-indigo-500 to-purple-500',
    description: 'Exploring deep concept understanding and educational contexts.',
    card1: 'You spend time understanding concepts deeply and explaining them to others.',
    card2: 'Some feel energized by depth. Others realize they want faster feedback loops.',
  },
  {
    id: 'flexible_hybrid_exploration',
    name: 'Flexible / Hybrid Exploration',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Exploring across multiple skills, roles, and interests without locking into one identity.',
    card1: 'You experiment across skills, roles, and interests without locking yourself into one identity.',
    card2: 'Exploration works best with intention — without it, confusion can grow.',
  },
];

// =====================================================
// INSIGHT CARD LABELS (8 Total for Year 2)
// =====================================================

export const bpharmY2InsightCardLabels: Record<string, { title: string; icon: string; gradient: string }> = {
  subject_affinity: {
    title: 'Your Subject Affinity Pattern',
    icon: '📖',
    gradient: 'from-purple-400 to-indigo-500',
  },
  lab_practical_comfort: {
    title: 'Your Lab & Practical Comfort',
    icon: '🧪',
    gradient: 'from-blue-400 to-cyan-500',
  },
  thinking_learning_style: {
    title: 'Your Thinking & Learning Style',
    icon: '🧠',
    gradient: 'from-indigo-400 to-purple-500',
  },
  interests_expression: {
    title: 'Your Interests & Expression Style',
    icon: '💡',
    gradient: 'from-pink-400 to-rose-500',
  },
  skill_curiosity: {
    title: 'Your Skill Curiosity Map',
    icon: '🛠️',
    gradient: 'from-amber-400 to-orange-500',
  },
  career_awareness: {
    title: 'Your Career Awareness Pattern',
    icon: '🔍',
    gradient: 'from-emerald-400 to-teal-500',
  },
  financial_psychology: {
    title: 'Your Financial Psychology (Light)',
    icon: '💰',
    gradient: 'from-green-400 to-emerald-500',
  },
  exploration_readiness: {
    title: 'Your Exploration Readiness',
    icon: '🌟',
    gradient: 'from-yellow-400 to-amber-500',
  },
};

