/**
 * B.Sc Mathematics Year 2 AI Context Builder
 * Prepares structured context for AI language generation
 */

import type { BScMathY2Analytics } from '../analytics/bsc-math-y2-analytics';

export interface BScMathY2AIContext {
  degree: string;
  stream: string;
  year: number;
  
  // Student Profile
  student_profile: {
    year: 2;
    specialization_clarity: 'high' | 'moderate' | 'low' | 'uncertain';
    top_branches: string[];
    career_orientation: string;
    financial_pressure_band: 'high' | 'moderate' | 'low';
  };
  
  // Indices Summary
  indices_summary: {
    abstraction_readiness: number;
    proof_comfort: number;
    learning_stability: number;
    specialization_clarity_index: number;
    research_readiness_index: number;
    computational_readiness_index: number;
    competitive_readiness_index: number;
    financial_pressure_index: number;
  };
  
  // Specialization Profile
  specialization_profile: {
    pure_applied_balance: number;
    top_3_branches: Array<{ branch: string; affinity: number }>;
    interdisciplinary_interests: string[];
    career_orientation: string;
  };
  
  // Research Readiness
  research_readiness: {
    engagement_level: string;
    project_experience: string;
    mentorship_activity: string;
    masters_intention_strength: number;
    academic_path_commitment: number;
  };
  
  // Computational Readiness
  computational_readiness: {
    coding_proficiency_level: string;
    tools_familiarity: string[];
    portfolio_status: string;
    skill_building_momentum: string;
  };
  
  // Profile data for personalization
  profile?: {
    full_name?: string;
    gender?: string;
    city_name?: string;
    city_state?: string;
    college_name?: string;
    institution_name?: string;
  };

  // Competitive Positioning
  competitive_positioning: {
    preparation_intensity: string;
    mock_test_performance: string;
    confidence_level: string;
    stress_resilience: string;
  };
  
  // Financial Planning
  financial_planning: {
    financial_pressure_level: string;
    family_support: string;
    stipend_acceptance: number;
    career_timeline_patience: string;
  };
  
  // Primary Cards Context (8 cards)
  specialization_discovery_card: {
    score: number;
    band: string;
    specialization_clarity: string;
    pure_applied_orientation: string;
    top_branches: string[];
  };
  
  research_readiness_card: {
    score: number;
    band: string;
    engagement_level: string;
    project_experience: string;
    mentorship_activity: string;
  };
  
  computational_readiness_card: {
    score: number;
    band: string;
    coding_proficiency: string;
    tools_count: number;
    portfolio_status: string;
  };
  
  competitive_positioning_card: {
    score: number;
    band: string;
    preparation_intensity: string;
    mock_test_performance: string;
    confidence_level: string;
  };
  
  financial_planning_card: {
    score: number;
    band: string;
    financial_pressure: string;
    family_support: string;
    stipend_acceptance: string;
  };
  
  career_path_clarity_card: {
    score: number;
    band: string;
    specialization_clarity: string;
    career_orientation: string;
    academic_commitment: string;
  };
  
  skill_building_momentum_card: {
    score: number;
    band: string;
    momentum_level: string;
    skill_investment: string;
    autonomous_learning: string;
  };
  
  mentorship_guidance_card: {
    score: number;
    band: string;
    professor_interaction: string;
    mentorship_seeking: string;
    academic_confidence: string;
  };
  
  // Career Recommendations Context
  career_recommendations_context: {
    top_3_paths: Array<{ path: string; alignment: number; feasibility: number; financial_feasibility: number }>;
    financial_constraints: string[];
    timeline_constraints: string[];
  };
  
  // Focus Areas Context
  focus_areas_context: {
    top_3_areas: string[];
    rationale: string[];
    action_items: string[];
  };
}

/**
 * Build AI context from Year 2 analytics
 */
export function buildBScMathY2AIContext(
  analytics: BScMathY2Analytics,
  intentState?: string,
  profile?: { full_name?: string; gender?: string; city_name?: string; city_state?: string; college_name?: string; institution_name?: string }
): BScMathY2AIContext {
  const {
    indices,
    specialization_profile,
    research_readiness_profile,
    computational_profile,
    competitive_profile,
    financial_profile,
    career_recommendations,
    focus_areas,
  } = analytics;
  
  // Extract top branches names
  const top_branches = specialization_profile.top_branches.slice(0, 3).map(b => b.branch);
  
  return {
    degree: 'B.Sc Mathematics',
    stream: 'Mathematics',
    year: 2,
    
    // Profile data for personalization
    profile,
    
    // Student Profile
    student_profile: {
      year: 2,
      specialization_clarity: indices.specialization_clarity_band,
      top_branches,
      career_orientation: specialization_profile.career_orientation,
      financial_pressure_band: indices.financial_pressure_band,
    },
    
    // Indices Summary
    indices_summary: {
      abstraction_readiness: indices.abstraction_readiness,
      proof_comfort: indices.proof_comfort,
      learning_stability: indices.learning_stability,
      specialization_clarity_index: indices.specialization_clarity_index,
      research_readiness_index: indices.research_readiness_index,
      computational_readiness_index: indices.computational_readiness_index,
      competitive_readiness_index: indices.competitive_readiness_index,
      financial_pressure_index: indices.financial_pressure_index,
    },
    
    // Specialization Profile
    specialization_profile: {
      pure_applied_balance: indices.pure_applied_balance,
      top_3_branches: specialization_profile.top_branches.slice(0, 3),
      interdisciplinary_interests: specialization_profile.interdisciplinary_interests.map(i => i.field),
      career_orientation: specialization_profile.career_orientation,
    },
    
    // Research Readiness
    research_readiness: {
      engagement_level: research_readiness_profile.engagement_level,
      project_experience: research_readiness_profile.project_experience,
      mentorship_activity: research_readiness_profile.mentorship_activity,
      masters_intention_strength: Math.round(analytics.signals.masters_intention * 100),
      academic_path_commitment: indices.academic_path_commitment_index,
    },
    
    // Computational Readiness
    computational_readiness: {
      coding_proficiency_level: computational_profile.coding_proficiency_level,
      tools_familiarity: computational_profile.tools_familiarity.map(t => t.tool),
      portfolio_status: computational_profile.portfolio_status,
      skill_building_momentum: computational_profile.skill_building_momentum,
    },
    
    // Competitive Positioning
    competitive_positioning: {
      preparation_intensity: competitive_profile.preparation_intensity,
      mock_test_performance: competitive_profile.mock_test_performance,
      confidence_level: competitive_profile.confidence_level,
      stress_resilience: competitive_profile.stress_resilience,
    },
    
    // Financial Planning
    financial_planning: {
      financial_pressure_level: financial_profile.financial_pressure_level,
      family_support: financial_profile.family_support,
      stipend_acceptance: Math.round(analytics.signals.stipend_acceptance * 100),
      career_timeline_patience: financial_profile.career_timeline_patience,
    },
    
    // Primary Cards Context
    specialization_discovery_card: {
      score: indices.specialization_clarity_index,
      band: indices.specialization_clarity_band,
      specialization_clarity: indices.specialization_clarity_band,
      pure_applied_orientation: specialization_profile.pure_applied_orientation,
      top_branches,
    },
    
    research_readiness_card: {
      score: indices.research_readiness_index,
      band: indices.research_readiness_band,
      engagement_level: research_readiness_profile.engagement_level,
      project_experience: research_readiness_profile.project_experience,
      mentorship_activity: research_readiness_profile.mentorship_activity,
    },
    
    computational_readiness_card: {
      score: indices.computational_readiness_index,
      band: indices.computational_readiness_band,
      coding_proficiency: computational_profile.coding_proficiency_level,
      tools_count: computational_profile.tools_familiarity.length,
      portfolio_status: computational_profile.portfolio_status,
    },
    
    competitive_positioning_card: {
      score: indices.competitive_readiness_index,
      band: indices.competitive_readiness_band,
      preparation_intensity: competitive_profile.preparation_intensity,
      mock_test_performance: competitive_profile.mock_test_performance,
      confidence_level: competitive_profile.confidence_level,
    },
    
    financial_planning_card: {
      score: 100 - indices.financial_pressure_index, // Invert for display
      band: indices.financial_pressure_band,
      financial_pressure: financial_profile.financial_pressure_level,
      family_support: financial_profile.family_support,
      stipend_acceptance: financial_profile.stipend_acceptance,
    },
    
    career_path_clarity_card: {
      score: Math.round((indices.specialization_clarity_index + indices.academic_path_commitment_index) / 2),
      band: indices.specialization_clarity_band,
      specialization_clarity: indices.specialization_clarity_band,
      career_orientation: specialization_profile.career_orientation,
      academic_commitment: research_readiness_profile.academic_path_commitment,
    },
    
    skill_building_momentum_card: {
      score: indices.skill_building_momentum_index,
      band: indices.skill_building_momentum_index >= 70 ? 'high' : indices.skill_building_momentum_index >= 40 ? 'moderate' : 'low',
      momentum_level: computational_profile.skill_building_momentum,
      skill_investment: indices.skill_building_momentum_index >= 70 ? 'high' : indices.skill_building_momentum_index >= 40 ? 'moderate' : 'low',
      autonomous_learning: research_readiness_profile.engagement_level === 'high' ? 'strong' : research_readiness_profile.engagement_level === 'moderate' ? 'moderate' : 'weak',
    },
    
    mentorship_guidance_card: {
      score: indices.mentorship_seeking_index,
      band: indices.mentorship_seeking_index >= 70 ? 'high' : indices.mentorship_seeking_index >= 40 ? 'moderate' : 'low',
      professor_interaction: research_readiness_profile.mentorship_activity,
      mentorship_seeking: research_readiness_profile.mentorship_activity === 'proactive' ? 'high' : research_readiness_profile.mentorship_activity === 'moderate' ? 'moderate' : 'low',
      academic_confidence: research_readiness_profile.mentorship_activity === 'proactive' ? 'high' : research_readiness_profile.mentorship_activity === 'passive' ? 'moderate' : 'low',
    },
    
    // Career Recommendations Context
    career_recommendations_context: {
      top_3_paths: career_recommendations.slice(0, 3).map(r => ({
        path: r.path,
        alignment: r.alignment_score,
        feasibility: r.feasibility_score,
        financial_feasibility: r.financial_feasibility,
      })),
      financial_constraints: [
        `Financial pressure: ${financial_profile.financial_pressure_level}`,
        `Family support: ${financial_profile.family_support}`,
        `Stipend acceptance: ${financial_profile.stipend_acceptance}`,
      ],
      timeline_constraints: [
        `Career timeline patience: ${financial_profile.career_timeline_patience}`,
        `Academic commitment: ${research_readiness_profile.academic_path_commitment}`,
      ],
    },
    
    // Focus Areas Context
    focus_areas_context: {
      top_3_areas: focus_areas.map(a => a.area),
      rationale: focus_areas.map(a => a.rationale),
      action_items: focus_areas.flatMap(a => a.action_items),
    },
  };
}

/**
 * Format context for AI prompts (JSON string)
 */
export function formatBScMathY2AIContext(context: BScMathY2AIContext): string {
  return JSON.stringify(context, null, 2);
}

