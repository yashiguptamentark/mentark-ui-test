/**
 * B.PHARM YEAR 1 CONTENT
 * 
 * Static content for B.Pharm Year 1 analytics dashboard.
 * All text is orientation-focused, not predictive. No advice, no rankings, no scores.
 * 
 * Year 1 Psychology: "Orientation & Reality Check"
 * Focus: Normalize confusion, build awareness, gentle orientation
 */

export interface BPharmY1CareerWorldPreview {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  whoExplores: string;
  whatYouNotice: string;
}

export interface BPharmY1StimulationPath {
  id: 'adjustment_phase' | 'exploration_phase' | 'foundation_building_phase' | 'uncertain_but_capable_phase';
  name: string;
  icon: string;
  gradient: string;
  description: string;
  slide1: string; // What This Phase Often Feels Like
  slide2: string; // What Usually Starts Forming
}

// =====================================================
// CAREER WORLD PREVIEWS (6 Total - Informational Only, No Scores)
// =====================================================

export const bpharmY1CareerWorldPreviews: BPharmY1CareerWorldPreview[] = [
  {
    id: 'pharma_industry',
    name: 'Pharma Industry & Manufacturing',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Quality assurance, production, validation, and supply chain roles in pharmaceutical manufacturing companies.',
    whoExplores: 'Students curious about processes, systems, and how medicines are made at scale.',
    whatYouNotice: 'You might notice interest in structured processes, quality systems, and manufacturing operations.',
  },
  {
    id: 'research_higher_studies',
    name: 'Pharmaceutical Research & Higher Studies',
    icon: '🔬',
    gradient: 'from-purple-500 to-indigo-500',
    description: 'M.Pharm, MSc, PhD paths, and R&D roles in pharmaceutical research laboratories and institutes.',
    whoExplores: 'Students drawn to deep learning, scientific exploration, and understanding how drugs work.',
    whatYouNotice: 'You might notice interest in research methods, advanced concepts, and academic depth.',
  },
  {
    id: 'clinical_healthcare',
    name: 'Clinical & Healthcare Systems',
    icon: '🏥',
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Pharm.D, clinical research, hospital pharmacy, and patient-facing healthcare roles.',
    whoExplores: 'Students interested in medical contexts, patient care, and how medicines are used in practice.',
    whatYouNotice: 'You might notice interest in clinical applications, patient safety, and healthcare systems.',
  },
  {
    id: 'regulatory_compliance',
    name: 'Quality, Regulatory & Compliance',
    icon: '📋',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Drug regulatory affairs, pharmacovigilance, compliance, and government drug inspector roles.',
    whoExplores: 'Students interested in guidelines, documentation, structured systems, and how regulations work.',
    whatYouNotice: 'You might notice interest in rules, standards, documentation, and systematic approaches.',
  },
  {
    id: 'commercial_communication',
    name: 'Pharma Sales, Marketing & Business',
    icon: '💼',
    gradient: 'from-rose-500 to-pink-500',
    description: 'Medical sales, scientific writing, product training, pharma marketing, and business roles.',
    whoExplores: 'Students interested in communication, business contexts, and how science connects with people and markets.',
    whatYouNotice: 'You might notice interest in explaining concepts, people interactions, and business applications.',
  },
  {
    id: 'transition_pivot',
    name: 'Allied & Flexible Transitions',
    icon: '🔄',
    gradient: 'from-slate-500 to-gray-500',
    description: 'MBA (pharma/ops), data/health informatics, interdisciplinary biotech, and hybrid career paths.',
    whoExplores: 'Students exploring hybrid paths and interdisciplinary connections, combining pharmacy with other fields.',
    whatYouNotice: 'You might notice interest in multiple fields, flexibility, and connections beyond traditional pharmacy.',
  },
];

// =====================================================
// INSIGHT CARD LABELS (6 Total for Year 1)
// =====================================================

export const bpharmY1InsightCardLabels: Record<string, { title: string; icon: string; gradient: string }> = {
  adjustment_settlement: {
    title: "How You're Settling Into College",
    icon: '🏠',
    gradient: 'from-blue-400 to-indigo-500',
  },
  learning_style: {
    title: 'How You Learn Best',
    icon: '📚',
    gradient: 'from-purple-400 to-pink-500',
  },
  interest_pattern: {
    title: 'What Currently Holds Your Interest',
    icon: '💡',
    gradient: 'from-yellow-400 to-orange-500',
  },
  lab_comfort: {
    title: 'Your Comfort with Hands-On Work',
    icon: '🧪',
    gradient: 'from-green-400 to-emerald-500',
  },
  social_dynamics: {
    title: 'How You Work With Others',
    icon: '👥',
    gradient: 'from-rose-400 to-red-500',
  },
  clarity_stage: {
    title: 'Your Current Stage of Clarity',
    icon: '🌟',
    gradient: 'from-indigo-400 to-purple-500',
  },
};

// =====================================================
// STIMULATION PATHS (4 Total for Year 1 - 2 Slides Each)
// =====================================================

export const bpharmY1StimulationPaths: BPharmY1StimulationPath[] = [
  {
    id: 'adjustment_phase',
    name: 'The Adjustment Phase',
    icon: '🌱',
    gradient: 'from-green-500 to-emerald-500',
    description: 'Understanding the transition from school to college life.',
    slide1: 'The first year often feels disorienting. New subjects, new expectations, and new independence arrive all at once.',
    slide2: 'Over time, students begin finding rhythm — understanding how to study, how labs work, and what kind of learning suits them.',
  },
  {
    id: 'exploration_phase',
    name: 'The Exploration Phase',
    icon: '🔍',
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Discovering interests and possibilities across multiple areas.',
    slide1: 'You may feel curious about many things at once — subjects, activities, people, and possibilities.',
    slide2: 'Exploration slowly reveals patterns: what energizes you, what drains you, and where effort feels natural.',
  },
  {
    id: 'foundation_building_phase',
    name: 'The Foundation-Building Phase',
    icon: '🏗️',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Building strong learning habits and foundational understanding.',
    slide1: 'You focus on understanding basics — subjects, labs, schedules — without overthinking the future.',
    slide2: 'Strong habits and clarity around learning style begin forming, which quietly supports later years.',
  },
  {
    id: 'uncertain_but_capable_phase',
    name: 'The Uncertain But Capable Phase',
    icon: '🌙',
    gradient: 'from-slate-500 to-gray-500',
    description: 'Managing uncertainty while building capability and confidence.',
    slide1: 'You may question your choice or compare yourself with others, even while managing your coursework.',
    slide2: 'Confidence often grows through exposure — not certainty — as understanding replaces assumptions.',
  },
];

// =====================================================
// HELPER FUNCTIONS
// =====================================================

export function getBPharmY1CareerWorldById(id: string): BPharmY1CareerWorldPreview | undefined {
  return bpharmY1CareerWorldPreviews.find(world => world.id === id);
}

export function getBPharmY1StimulationPathById(id: string): BPharmY1StimulationPath | undefined {
  return bpharmY1StimulationPaths.find(path => path.id === id);
}

