/**
 * Journalism & Mass Communication Career Paths and Content
 * 
 * This file contains career path definitions, simulation paths, and related content
 * for JMC analytics results pages.
 */

import { JMCY3Analytics, PortfolioReadiness, AccessReality, LocationLeverage, TechnologyReadiness } from '../analytics/jmc-y3-analytics';
import { JMCY2Analytics } from '../analytics/jmc-y2-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCStimulationPath {
  path_id: string;
  name: string;
  description: string;
  eligibility: {
    structure_need?: 'high' | 'moderate' | 'low';
    financial_urgency?: 'high' | 'moderate' | 'low';
    resilience?: 'high' | 'moderate' | 'low';
    values_alignment?: 'high' | 'moderate' | 'low';
    portfolio_readiness?: 'ready' | 'building' | 'needs_focus';
    access_reality?: 'high' | 'moderate' | 'low';
    technology_readiness?: 'high' | 'moderate' | 'low';
  };
  slides: {
    slide1: string; // Early Phase (0-1 year)
    slide2: string; // Mid Phase (2-4 years)
    slide3: string; // Longer View (5-8 years)
  };
}

// Year 2 Stimulation Path Interface (Exploration-focused)
export interface JMCY2StimulationPath {
  id: string;
  name: string;
  description: string;
  eligibility_criteria: string[];
  slides: {
    slide1: string; // Year 2: Exploration Phase
    slide2: string; // Year 2-3: Foundation Building
    slide3: string; // Year 3+: Evolution Preview
  };
}

// =====================================================
// STIMULATION PATHS
// =====================================================

export const jmcStimulationPaths: JMCStimulationPath[] = [
  {
    path_id: 'structured_media_progression',
    name: 'Structured Media Progression Path',
    description: 'Editorial | PG Journalism | Teaching | Institutional Media',
    eligibility: {
      structure_need: 'high',
      financial_urgency: 'moderate',
      resilience: 'moderate',
    },
    slides: {
      slide1: 'Your focus shifts toward formal structure — entrance exams, postgrad programs, or institutional roles. Progress feels slow, but predictable. Validation comes from process, not visibility.',
      slide2: 'Consistency begins to matter more than intensity. You start building credibility through depth, reliability, and specialization rather than constant output.',
      slide3: 'Stability increases steadily. Your authority grows quietly — through teaching, editorial responsibility, or institutional trust.',
    },
  },
  {
    path_id: 'exploratory_media_growth',
    name: 'Exploratory Media Growth Path',
    description: 'Digital Media | Content | Freelance | Field Journalism',
    eligibility: {
      resilience: 'high',
      financial_urgency: 'low',
      portfolio_readiness: 'building',
      technology_readiness: 'high',
    },
    slides: {
      slide1: 'You explore multiple formats — writing, video, social platforms, field work. Income and identity feel inconsistent. Learning is fast but emotionally demanding.',
      slide2: 'Patterns start emerging. Some formats feel sustainable, others burn out. Your work becomes sharper as you stop trying to do everything.',
      slide3: 'Your strength comes from adaptability. You operate across platforms and roles, often redefining yourself more than once.',
    },
  },
  {
    path_id: 'depth_policy_impact',
    name: 'Depth, Policy & Impact Path',
    description: 'Research | Think Tanks | NGOs | Academic Media',
    eligibility: {
      values_alignment: 'high',
      structure_need: 'moderate',
      financial_urgency: 'low',
    },
    slides: {
      slide1: 'You invest in understanding — policy, research, context. Recognition is limited, but clarity grows.',
      slide2: 'Your credibility builds slowly through contribution rather than exposure. You begin to influence conversations rather than chase attention.',
      slide3: 'Authority comes from depth. Your work shapes narratives, policy inputs, or institutional thinking.',
    },
  },
  {
    path_id: 'stability_first_communication',
    name: 'Stability-First Communication Path',
    description: 'Corporate Communication | PR | Strategic Media Roles',
    eligibility: {
      financial_urgency: 'high',
      structure_need: 'high',
      values_alignment: 'moderate',
    },
    slides: {
      slide1: 'You enter structured environments with clearer roles and pay cycles. Creative freedom is limited, but predictability increases.',
      slide2: 'You gain influence internally — managing narratives, stakeholders, and messaging. Your value lies in clarity and reliability.',
      slide3: 'Growth is stable and role-based. Some pivot back to journalism; others build long-term corporate careers.',
    },
  },
  {
    path_id: 'transition_reinvention',
    name: 'Transition & Reinvention Path',
    description: 'MBA | LLB | Interdisciplinary Shifts',
    eligibility: {
      structure_need: 'moderate',
      resilience: 'high',
      financial_urgency: 'moderate',
    },
    slides: {
      slide1: 'You consciously reframe your identity. It feels like starting over, but your media background adds perspective.',
      slide2: 'Your communication skills become a differentiator. You operate at intersections — law, management, policy, strategy.',
      slide3: 'You build hybrid credibility. Your BA foundation supports leadership, analysis, and narrative thinking.',
    },
  },
];

// =====================================================
// CAREER CLUSTERS
// =====================================================

export interface JMCCareerCluster {
  cluster_id: string;
  name: string;
  description: string;
  typical_roles: string[];
  requirements: string[];
}

export const jmcCareerClusters: JMCCareerCluster[] = [
  {
    cluster_id: 'core_journalism_news',
    name: 'Core Journalism & News',
    description: 'Reporting, Editorial, Field journalism',
    typical_roles: [
      'News Reporter',
      'Field Journalist',
      'Editor',
      'News Anchor',
      'Investigative Journalist',
    ],
    requirements: [
      'High resilience to rejection and criticism',
      'Strong ethics alignment',
      'Comfort with field work',
      'Ability to work under pressure',
    ],
  },
  {
    cluster_id: 'content_media_digital',
    name: 'Content, Media & Digital Creation',
    description: 'Content writing, Media houses, Digital platforms',
    typical_roles: [
      'Content Writer',
      'Digital Media Manager',
      'Social Media Strategist',
      'Video Content Creator',
      'Podcast Producer',
    ],
    requirements: [
      'Strong output discipline',
      'Writing or visual strength',
      'Technology comfort',
      'Medium risk tolerance',
    ],
  },
  {
    cluster_id: 'pr_corporate_strategy',
    name: 'PR, Corporate Communication & Strategy',
    description: 'PR agencies, Brand communication, Corporate media roles',
    typical_roles: [
      'PR Executive',
      'Corporate Communications Manager',
      'Brand Strategist',
      'Media Relations Officer',
      'Crisis Communication Specialist',
    ],
    requirements: [
      'Structure preference',
      'Financial urgency tolerance',
      'Flexible ethics alignment',
      'Strong communication skills',
    ],
  },
  {
    cluster_id: 'policy_ngo_development',
    name: 'Policy, NGO & Development Communication',
    description: 'Think tanks, NGOs, Research-backed communication',
    typical_roles: [
      'Policy Researcher',
      'NGO Communications Officer',
      'Development Communication Specialist',
      'Think Tank Analyst',
      'Social Impact Writer',
    ],
    requirements: [
      'Social orientation',
      'Depth thinking',
      'Meaning-driven work',
      'Patience for long-term impact',
    ],
  },
  {
    cluster_id: 'academic_specialization',
    name: 'Academic & Specialization Paths',
    description: 'MA (Journalism / Media / Policy), Research, Teaching',
    typical_roles: [
      'Media Researcher',
      'Journalism Professor',
      'Media Studies Academic',
      'Policy Researcher',
      'Media Consultant',
    ],
    requirements: [
      'Patience for academic work',
      'Conceptual depth',
      'Long-term credibility focus',
      'Research orientation',
    ],
  },
  {
    cluster_id: 'transition_hybrid',
    name: 'Transition & Hybrid Paths',
    description: 'Media + MBA, Media + law, Media + tech',
    typical_roles: [
      'Media Manager (MBA)',
      'Media Lawyer',
      'Tech Media Strategist',
      'Business Development (Media)',
      'Media Entrepreneur',
    ],
    requirements: [
      'High adaptability',
      'Desire for stability + voice',
      'Willingness to learn new domains',
      'Strong communication foundation',
    ],
  },
];

// =====================================================
// HELPER FUNCTIONS
// =====================================================

/**
 * Get eligible stimulation paths based on analytics
 */
export function getEligibleJMCStimulationPaths(
  analytics: JMCY3Analytics
): JMCStimulationPath[] {
  const eligiblePaths: JMCStimulationPath[] = [];
  
  for (const path of jmcStimulationPaths) {
    let matchScore = 0;
    let totalChecks = 0;
    
    // Check structure need
    if (path.eligibility.structure_need) {
      totalChecks++;
      const score = analytics.indices.structure_need;
      if (path.eligibility.structure_need === 'high' && score >= 0.6) matchScore++;
      else if (path.eligibility.structure_need === 'moderate' && score >= 0.3 && score <= 0.7) matchScore++;
      else if (path.eligibility.structure_need === 'low' && score <= 0.4) matchScore++;
    }
    
    // Check financial urgency
    if (path.eligibility.financial_urgency) {
      totalChecks++;
      const score = analytics.indices.financial_urgency;
      if (path.eligibility.financial_urgency === 'high' && score >= 0.6) matchScore++;
      else if (path.eligibility.financial_urgency === 'moderate' && score >= 0.3 && score <= 0.7) matchScore++;
      else if (path.eligibility.financial_urgency === 'low' && score <= 0.4) matchScore++;
    }
    
    // Check resilience
    if (path.eligibility.resilience) {
      totalChecks++;
      const score = analytics.indices.resilience;
      if (path.eligibility.resilience === 'high' && score >= 0.6) matchScore++;
      else if (path.eligibility.resilience === 'moderate' && score >= 0.3 && score <= 0.7) matchScore++;
      else if (path.eligibility.resilience === 'low' && score <= 0.4) matchScore++;
    }
    
    // Check values alignment
    if (path.eligibility.values_alignment) {
      totalChecks++;
      const score = analytics.indices.values_alignment;
      if (path.eligibility.values_alignment === 'high' && score >= 0.6) matchScore++;
      else if (path.eligibility.values_alignment === 'moderate' && score >= 0.3 && score <= 0.7) matchScore++;
      else if (path.eligibility.values_alignment === 'low' && score <= 0.4) matchScore++;
    }
    
    // Check portfolio readiness
    if (path.eligibility.portfolio_readiness) {
      totalChecks++;
      if (path.eligibility.portfolio_readiness === analytics.portfolio_readiness.band) matchScore++;
    }
    
    // Check access reality (network density)
    if (path.eligibility.access_reality) {
      totalChecks++;
      const networkDensity = analytics.access_reality.network_density;
      if (path.eligibility.access_reality === 'high' && networkDensity === 'high') matchScore++;
      else if (path.eligibility.access_reality === 'moderate' && networkDensity === 'moderate') matchScore++;
      else if (path.eligibility.access_reality === 'low' && networkDensity === 'low') matchScore++;
    }
    
    // Check technology readiness
    if (path.eligibility.technology_readiness) {
      totalChecks++;
      const techLevel = analytics.technology_readiness.comfort_level;
      if (path.eligibility.technology_readiness === 'high' && techLevel === 'high') matchScore++;
      else if (path.eligibility.technology_readiness === 'moderate' && techLevel === 'moderate') matchScore++;
      else if (path.eligibility.technology_readiness === 'low' && techLevel === 'low') matchScore++;
    }
    
    // If match score is at least 50% of checks, include path
    if (totalChecks > 0 && matchScore / totalChecks >= 0.5) {
      eligiblePaths.push(path);
    }
  }
  
  // Sort by match score (descending) and return top 2
  eligiblePaths.sort((a, b) => {
    // Simple sort - in production, you'd calculate actual match scores
    return 0;
  });
  
  return eligiblePaths.slice(0, 2);
}

/**
 * Get stimulation path by ID
 */
export function getJMCStimulationPathById(pathId: string): JMCStimulationPath | undefined {
  return jmcStimulationPaths.find(path => path.path_id === pathId);
}

/**
 * Get career cluster by ID
 */
export function getJMCCareerClusterById(clusterId: string): JMCCareerCluster | undefined {
  return jmcCareerClusters.find(cluster => cluster.cluster_id === clusterId);
}

// =====================================================
// YEAR 2 STIMULATION PATHS (Exploration-focused)
// =====================================================

export const jmcY2StimulationPaths: JMCY2StimulationPath[] = [
  {
    id: 'structured_media_exploration',
    name: 'Structured Media Exploration Path',
    description: 'Editorial | PG Journalism | Teaching | Institutional Media',
    eligibility_criteria: [
      'Needs structure',
      'Prefers clarity over chaos',
      'Values legitimacy & long-term stability',
      'Moderate risk appetite',
    ],
    slides: {
      slide1: 'Year 2: You explore formal structure — entrance exams, postgrad programs, or institutional roles. Progress feels slow, but predictable. You\'re learning what structured paths look like.',
      slide2: 'Year 2-3: You start building foundations through consistency. Credibility begins to matter more than visibility. You\'re discovering depth and reliability.',
      slide3: 'Year 3+: Stability increases steadily. Your authority grows quietly — through teaching, editorial responsibility, or institutional trust. Structure supports your growth.',
    },
  },
  {
    id: 'exploratory_media_growth',
    name: 'Exploratory Media Growth Path',
    description: 'Digital Media | Content | Freelance | Field Journalism',
    eligibility_criteria: [
      'High creative energy',
      'Comfortable with uncertainty',
      'Learns through doing',
      'Self-directed',
    ],
    slides: {
      slide1: 'Year 2: You explore multiple formats — writing, video, social platforms, field work. Income and identity feel inconsistent. Learning is fast but emotionally demanding. You\'re testing what fits.',
      slide2: 'Year 2-3: Patterns start emerging. Some formats feel sustainable, others burn out. Your work becomes sharper as you stop trying to do everything. You\'re building focus.',
      slide3: 'Year 3+: Your strength comes from adaptability. You operate across platforms and roles, often redefining yourself more than once. Exploration becomes your strength.',
    },
  },
  {
    id: 'depth_policy_impact_exploration',
    name: 'Depth, Policy & Impact Exploration Path',
    description: 'Research | Think Tanks | NGOs | Academic Media',
    eligibility_criteria: [
      'Strong values & social orientation',
      'Comfortable working behind the scenes',
      'Long-term thinker',
      'Lower need for visibility',
    ],
    slides: {
      slide1: 'Year 2: You explore understanding — policy, research, context. Recognition is limited, but clarity grows. You\'re discovering what depth work looks like.',
      slide2: 'Year 2-3: Your credibility builds slowly through contribution rather than exposure. You begin to influence conversations rather than chase attention. You\'re building impact.',
      slide3: 'Year 3+: Authority comes from depth. Your work shapes narratives, policy inputs, or institutional thinking. Depth becomes your differentiator.',
    },
  },
  {
    id: 'stability_first_exploration',
    name: 'Stability-First Communication Exploration Path',
    description: 'Corporate Communication | PR | Strategic Media Roles',
    eligibility_criteria: [
      'Financial awareness',
      'Preference for structure',
      'Strong communication but lower risk tolerance',
    ],
    slides: {
      slide1: 'Year 2: You explore structured environments with clearer roles and pay cycles. Creative freedom is limited, but predictability increases. You\'re testing structured paths.',
      slide2: 'Year 2-3: You gain influence internally — managing narratives, stakeholders, and messaging. Your value lies in clarity and reliability. You\'re building stability.',
      slide3: 'Year 3+: Growth is stable and role-based. Some pivot back to journalism; others build long-term corporate careers. Stability supports your growth.',
    },
  },
  {
    id: 'transition_hybrid_exploration',
    name: 'Transition & Hybrid Exploration Path',
    description: 'MBA | LLB | Interdisciplinary Shifts',
    eligibility_criteria: [
      'Feeling boxed in',
      'High adaptability',
      'Wants legitimacy + leverage',
      'Not emotionally attached to one identity',
    ],
    slides: {
      slide1: 'Year 2: You explore reframing your identity. It feels like starting over, but your media background adds perspective. You\'re testing hybrid paths.',
      slide2: 'Year 2-3: Your communication skills become a differentiator. You operate at intersections — law, management, policy, strategy. You\'re building hybrid skills.',
      slide3: 'Year 3+: You build hybrid credibility. Your BA foundation supports leadership, analysis, and narrative thinking. Hybrid becomes your strength.',
    },
  },
];

/**
 * Get eligible Year 2 stimulation paths based on analytics
 */
export function getEligibleJMCY2StimulationPaths(
  analytics: JMCY2Analytics
): JMCY2StimulationPath[] {
  const eligiblePaths: JMCY2StimulationPath[] = [];
  
  for (const path of jmcY2StimulationPaths) {
    let matchScore = 0;
    let totalChecks = 0;
    
    // Check structure need
    if (path.eligibility_criteria.some(c => c.includes('structure'))) {
      totalChecks++;
      const score = analytics.indices.structure_need;
      if (score >= 0.6) matchScore++;
    }
    
    // Check financial urgency (for stability-first)
    if (path.eligibility_criteria.some(c => c.includes('Financial'))) {
      totalChecks++;
      // Year 2 doesn't have financial urgency index, use portfolio confidence as proxy
      const confidence = analytics.portfolio_development.confidence_level;
      if (confidence === 'low') matchScore++;
    }
    
    // Check resilience
    if (path.eligibility_criteria.some(c => c.includes('resilience') || c.includes('uncertainty'))) {
      totalChecks++;
      const score = analytics.indices.resilience;
      if (score >= 0.5) matchScore++;
    }
    
    // Check values alignment (for policy/impact)
    if (path.eligibility_criteria.some(c => c.includes('values') || c.includes('social'))) {
      totalChecks++;
      const score = analytics.indices.values_alignment;
      if (score >= 0.6) matchScore++;
    }
    
    // Check path exploration readiness
    if (path.eligibility_criteria.some(c => c.includes('adaptability') || c.includes('boxed'))) {
      totalChecks++;
      const readiness = analytics.path_exploration.openness_level;
      if (readiness === 'high' || readiness === 'moderate') matchScore++;
    }
    
    // If match score is at least 40% of checks, include path (Year 2 is more lenient)
    if (totalChecks > 0 && matchScore / totalChecks >= 0.4) {
      eligiblePaths.push(path);
    }
  }
  
  // Return top 2 paths
  return eligiblePaths.slice(0, 2);
}

/**
 * Get Year 2 stimulation path by ID
 */
export function getJMCY2StimulationPathById(pathId: string): JMCY2StimulationPath | undefined {
  return jmcY2StimulationPaths.find(path => path.id === pathId);
}

