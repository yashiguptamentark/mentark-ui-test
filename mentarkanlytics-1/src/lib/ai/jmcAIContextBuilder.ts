/**
 * Journalism & Mass Communication AI Context Builder
 * 
 * Builds structured context objects for AI language layer generation.
 * Provides clean, normalized data for AI prompts without raw user responses.
 */

import { JMCY3Analytics } from '../analytics/jmc-y3-analytics';
import { JMCY2Analytics } from '../analytics/jmc-y2-analytics';
import { JMCY1Analytics } from '../analytics/jmc-y1-analytics';

// =====================================================
// TYPE DEFINITIONS
// =====================================================

export interface JMCY3AIContext {
  degree: string;
  year: number;
  
  // Primary Analytics (5 Cards)
  work_style: string;
  creative_rhythm: string;
  pressure_tolerance: string;
  structure_needs: string;
  financial_reality: string;
  
  // Niche Interests
  top_niches: string[];
  
  // Enhanced Analytics
  portfolio_readiness: {
    band: 'ready' | 'building' | 'needs_focus';
    evidence: string[];
    gaps: string[];
    priority_actions: string[];
  };
  access_reality: {
    network_density: string;
    campus_leverage: string;
    self_initiative_dependency: string;
    industry_exposure: string;
    mentor_access: string;
  };
  location_leverage: {
    metro_necessity: string;
    flexibility_level: string;
    recommended_cities: string[];
    constraint_impact: string;
  };
  technology_readiness: {
    comfort_level: string;
    digital_tools_familiarity: string;
    learning_curve_estimate: string;
    recommended_focus: string[];
  };
  
  // Career Clusters (Top 3)
  top_career_clusters: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    access_friction: string;
  }>;
  
  // Optional Calibration (for AI tone)
  worry_calibration?: string[];
  intent_state?: string;
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

/**
 * Build AI context from JMC Year 3 analytics
 */
export function buildJMCY3AIContext(
  analytics: JMCY3Analytics,
  worryCalibration?: string[],
  intentState?: string
): JMCY3AIContext {
  // Get top 3 career clusters
  const topClusters = analytics.career_clusters
    .slice(0, 3)
    .map(cluster => ({
      cluster_id: cluster.cluster_id,
      name: cluster.name,
      fit_score: cluster.fit_score,
      access_friction: cluster.access_friction,
    }));
  
  // Map niche interests to readable strings
  const nicheMap: Record<string, string> = {
    'politics_policy': 'Politics & Policy',
    'society_development': 'Society & Development',
    'culture_arts': 'Culture & Arts',
    'sports': 'Sports',
    'entertainment': 'Entertainment',
    'business_economy': 'Business & Economy',
    'technology': 'Technology',
    'environment': 'Environment',
  };
  
  const topNiches = analytics.top_niches
    .map(niche => nicheMap[niche] || niche)
    .filter(niche => niche !== 'none');
  
  // Map portfolio work types to readable strings
  const portfolioWorkMap: Record<string, string> = {
    'blog': 'Personal blog or website',
    'college': 'College magazine/newspaper',
    'internship': 'Internship publications',
    'freelance': 'Freelance writing/content',
    'social': 'Social media content',
  };
  
  const portfolioEvidence = analytics.portfolio_readiness.evidence
    .map(work => portfolioWorkMap[work] || work);
  
  // Map portfolio priorities to readable strings
  const priorityMap: Record<string, string> = {
    'writing': 'Writing samples',
    'video': 'Video content',
    'audio': 'Audio content',
    'design': 'Visual design',
    'photography': 'Photography portfolio',
    'research': 'Research/report writing',
    'social': 'Social media strategy examples',
  };
  
  const portfolioPriorities = analytics.portfolio_readiness.priority_actions
    .map(priority => priorityMap[priority] || priority);
  
  // Map tech priorities to readable strings
  const techPriorityMap: Record<string, string> = {
    'video': 'Video production/editing',
    'audio': 'Audio production/podcasting',
    'digital_marketing': 'Digital marketing tools',
    'data_analytics': 'Data analytics for media',
    'web_development': 'Basic web development',
    'ai_tools': 'AI tools for content creation',
    'social_media': 'Advanced social media management',
  };
  
  const techFocus = analytics.technology_readiness.recommended_focus
    .map(priority => techPriorityMap[priority] || priority);
  
  return {
    degree: 'Journalism & Mass Communication',
    year: 3,
    
    // Primary Analytics
    work_style: analytics.work_style,
    creative_rhythm: analytics.creative_rhythm,
    pressure_tolerance: analytics.pressure_tolerance,
    structure_needs: analytics.structure_needs,
    financial_reality: analytics.financial_reality,
    
    // Niche Interests
    top_niches: topNiches,
    
    // Enhanced Analytics
    portfolio_readiness: {
      band: analytics.portfolio_readiness.band,
      evidence: portfolioEvidence,
      gaps: analytics.portfolio_readiness.gaps,
      priority_actions: portfolioPriorities,
    },
    access_reality: {
      network_density: analytics.access_reality.network_density,
      campus_leverage: analytics.access_reality.campus_leverage,
      self_initiative_dependency: analytics.access_reality.self_initiative_dependency,
      industry_exposure: analytics.access_reality.industry_exposure,
      mentor_access: analytics.access_reality.mentor_access,
    },
    location_leverage: {
      metro_necessity: analytics.location_leverage.metro_necessity,
      flexibility_level: analytics.location_leverage.flexibility_level,
      recommended_cities: analytics.location_leverage.recommended_cities,
      constraint_impact: analytics.location_leverage.constraint_impact,
    },
    technology_readiness: {
      comfort_level: analytics.technology_readiness.comfort_level,
      digital_tools_familiarity: analytics.technology_readiness.digital_tools_familiarity,
      learning_curve_estimate: analytics.technology_readiness.learning_curve_estimate,
      recommended_focus: techFocus,
    },
    
    // Career Clusters
    top_career_clusters: topClusters,
    
    // Optional Calibration
    worry_calibration: worryCalibration,
    intent_state: intentState,
  };
}

// =====================================================
// YEAR 2 CONTEXT BUILDER
// =====================================================

export interface JMCY2AIContext {
  degree: string;
  year: number;
  
  // Primary Analytics (6 Cards - Year 2 Discovery Focus)
  work_style_discovery: string;
  creative_energy_patterns: string;
  resilience_building_journey: string;
  structure_direction_needs: string;
  interest_value_alignment: string;
  skill_building_readiness: string;
  
  // Niche Interests
  top_niches: string[];
  
  // Enhanced Analytics (Year 2)
  portfolio_development: {
    band: 'starting' | 'building' | 'ready_to_showcase';
    current_state: string[];
    priority_actions: string[];
    confidence_level: string;
  };
  industry_exposure: {
    exposure_level: string;
    experience_types: string[];
    learning_sources: string[];
    understanding_level: string;
  };
  path_exploration: {
    readiness_score: number;
    openness_level: string;
    suggested_exploration_areas: string[];
  };
  
  // Career Clusters (Top 3 - Exploration Focus)
  top_career_clusters: Array<{
    cluster_id: string;
    name: string;
    fit_score: number;
    exploration_priority: string;
  }>;
  
  // Optional Calibration (for AI tone)
  intent_state?: string;
}

/**
 * Build AI context from JMC Year 2 analytics
 */
export function buildJMCY2AIContext(
  analytics: JMCY2Analytics,
  intentState?: string
): JMCY2AIContext {
  // Get top 3 career clusters
  const topClusters = analytics.career_clusters
    .slice(0, 3)
    .map(cluster => ({
      cluster_id: cluster.cluster_id,
      name: cluster.name,
      fit_score: cluster.fit_score,
      exploration_priority: cluster.exploration_priority,
    }));
  
  // Map niche interests to readable strings
  const nicheMap: Record<string, string> = {
    'politics_policy': 'Politics & Policy',
    'society_development': 'Society & Development',
    'culture_arts': 'Culture & Arts',
    'sports': 'Sports',
    'entertainment': 'Entertainment',
    'business_economy': 'Business & Economy',
    'technology': 'Technology',
    'environment': 'Environment',
  };
  
  const topNiches = analytics.top_niches
    .map(niche => nicheMap[niche] || niche)
    .filter(niche => niche !== 'none');
  
  // Map portfolio work types to readable strings
  const portfolioWorkMap: Record<string, string> = {
    'blog': 'Personal blog or website',
    'college': 'College magazine/newspaper work',
    'internship': 'Internship projects',
    'freelance': 'Freelance writing/content',
    'social': 'Social media content',
  };
  
  const portfolioCurrentState = analytics.portfolio_development.current_state
    .map(work => portfolioWorkMap[work] || work);
  
  // Map portfolio priorities to readable strings
  const priorityMap: Record<string, string> = {
    'writing': 'Writing samples (articles, blogs)',
    'video': 'Video content (reels, documentaries)',
    'audio': 'Audio content (podcasts, radio)',
    'design': 'Visual design (graphics, layouts)',
    'photography': 'Photography portfolio',
    'research': 'Research/report writing',
    'social': 'Social media strategy examples',
  };
  
  const portfolioPriorities = analytics.portfolio_development.priority_actions
    .map(priority => priorityMap[priority] || priority);
  
  // Map industry experience types to readable strings
  const experienceMap: Record<string, string> = {
    'internships': 'Internships',
    'workshops': 'Industry workshops/events',
    'guest_lectures': 'Guest lectures/talks',
    'online_courses': 'Online courses/certifications',
    'networking': 'Networking events',
  };
  
  const experienceTypes = analytics.industry_exposure.experience_types
    .map(exp => experienceMap[exp] || exp);
  
  return {
    degree: 'Journalism & Mass Communication',
    year: 2,
    
    // Primary Analytics (Year 2 - Discovery Language)
    work_style_discovery: analytics.work_style_discovery,
    creative_energy_patterns: analytics.creative_energy_patterns,
    resilience_building_journey: analytics.resilience_building_journey,
    structure_direction_needs: analytics.structure_direction_needs,
    interest_value_alignment: analytics.interest_value_alignment,
    skill_building_readiness: analytics.skill_building_readiness,
    
    // Niche Interests
    top_niches: topNiches,
    
    // Enhanced Analytics (Year 2)
    portfolio_development: {
      band: analytics.portfolio_development.band,
      current_state: portfolioCurrentState,
      priority_actions: portfolioPriorities,
      confidence_level: analytics.portfolio_development.confidence_level,
    },
    industry_exposure: {
      exposure_level: analytics.industry_exposure.exposure_level,
      experience_types: experienceTypes,
      learning_sources: analytics.industry_exposure.learning_sources,
      understanding_level: analytics.industry_exposure.understanding_level,
    },
    path_exploration: {
      readiness_score: analytics.path_exploration.readiness_score,
      openness_level: analytics.path_exploration.openness_level,
      suggested_exploration_areas: analytics.path_exploration.suggested_exploration_areas,
    },
    
    // Career Clusters (Exploration Focus)
    top_career_clusters: topClusters,
    
    // Optional Calibration
    intent_state: intentState,
  };
}

// =====================================================
// JMC YEAR 1 CONTEXT
// =====================================================

export interface JMCY1AIContext {
  degree: string;
  year: number;
  
  // Primary Analytics (6 Cards - Year 1 Orientation Focus)
  media_orientation: string;
  communication_discovery: string;
  creative_exploration: string;
  resilience_awareness: string;
  structure_needs: string;
  interest_alignment: string;
  
  // Enhanced Analytics (3 for Year 1)
  orientation_snapshot: {
    orientation_type: 'field_focused' | 'desk_focused' | 'balanced' | 'exploring';
    communication_preference: 'writing' | 'visual' | 'audio' | 'multimedia' | 'exploring';
    creative_energy: 'high' | 'moderate' | 'building' | 'uncertain';
    resilience_level: 'strong' | 'developing' | 'needs_support' | 'uncertain';
  };
  interest_discovery: {
    top_interests: string[];
    exploration_readiness: 'high' | 'moderate' | 'low';
    clarity_level: 'clear' | 'moderate' | 'unclear';
  };
  foundation_readiness: {
    readiness_score: number;
    band: 'ready' | 'building' | 'starting';
    priority_areas: string[];
    support_needs: string[];
  };
  
  // Optional Calibration (for AI tone)
  intent_state?: string;
}

/**
 * Build AI context from JMC Year 1 analytics
 */
export function buildJMCY1AIContext(
  analytics: JMCY1Analytics,
  intentState?: string
): JMCY1AIContext {
  // Map media interests to readable strings
  const interestMap: Record<string, string> = {
    'news_journalism': 'News & Journalism',
    'entertainment': 'Entertainment',
    'sports': 'Sports',
    'business': 'Business & Economy',
    'technology': 'Technology',
    'lifestyle': 'Lifestyle',
    'social_issues': 'Social Issues',
    'culture_arts': 'Culture & Arts',
  };
  
  const topInterests = analytics.interest_discovery.top_interests
    .map(interest => interestMap[interest] || interest)
    .filter(interest => interest !== 'none');
  
  return {
    degree: 'Journalism & Mass Communication',
    year: 1,
    
    // Primary Analytics (Year 1 - Orientation Language)
    media_orientation: analytics.media_orientation,
    communication_discovery: analytics.communication_discovery,
    creative_exploration: analytics.creative_exploration,
    resilience_awareness: analytics.resilience_awareness,
    structure_needs: analytics.structure_needs,
    interest_alignment: analytics.interest_alignment,
    
    // Enhanced Analytics
    orientation_snapshot: {
      orientation_type: analytics.orientation_snapshot.orientation_type,
      communication_preference: analytics.orientation_snapshot.communication_preference,
      creative_energy: analytics.orientation_snapshot.creative_energy,
      resilience_level: analytics.orientation_snapshot.resilience_level,
    },
    interest_discovery: {
      top_interests: topInterests,
      exploration_readiness: analytics.interest_discovery.exploration_readiness,
      clarity_level: analytics.interest_discovery.clarity_level,
    },
    foundation_readiness: {
      readiness_score: analytics.foundation_readiness.readiness_score,
      band: analytics.foundation_readiness.band,
      priority_areas: analytics.foundation_readiness.priority_areas,
      support_needs: analytics.foundation_readiness.support_needs,
    },
    
    // Optional Calibration
    intent_state: intentState,
  };
}

