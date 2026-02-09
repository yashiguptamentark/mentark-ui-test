/**
 * PATH RECOMMENDATION ENGINE FOR COMPUTER SCIENCE
 * 
 * Recommends top 3 career paths based on CS student analytics
 * Year 1: Based on computational foundation, interests, and financial pressure
 */

import type { BScMathAnalytics } from './bscMathPathGenerator';
import type { PathTemplate } from './bscMathPathGenerator';
import { getBScCsTemplates } from './pathTemplates/getBScCsTemplates';
import type { BScCsY1Analytics } from '../analytics/bsc-cs-y1-analytics';
import type { BScCsY2Analytics } from '../analytics/bsc-cs-y2-analytics';
import type { BScCsY3Analytics } from '../analytics/bsc-cs-y3-analytics';

interface PathScore {
  path: PathTemplate;
  score: number;
  reasons: string[];
}

/**
 * Score a path based on CS analytics (Year 1)
 */
function scorePathY1(
  path: PathTemplate,
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY1Analytics
): PathScore {
  let score = 0;
  const reasons: string[] = [];
  
  // Software Engineering / Industry paths
  if (path.id.includes('software_engineering') || path.id.includes('industry')) {
    score += csAnalytics.indices.computational_foundation_score * 0.25;
    score += csAnalytics.indices.debugging_resilience_score * 0.25;
    score += csAnalytics.indices.learning_adaptation_score * 0.2;
    score += csAnalytics.signals.software_engineering_interest * 100 * 0.15;
    score += csAnalytics.signals.industry_interest * 100 * 0.15;
    
    // Financial pressure bonus (industry path offers faster earning)
    if (csAnalytics.indices.financial_pressure_index > 60) {
      score += 20;
      reasons.push('Higher financial pressure favors industry path');
    }
    
    if (csAnalytics.indices.computational_foundation_score > 70) {
      reasons.push('Strong computational foundation');
    }
    if (csAnalytics.indices.debugging_resilience_score > 70) {
      reasons.push('High debugging resilience');
    }
    if (csAnalytics.signals.software_engineering_interest > 0.6) {
      reasons.push('High software engineering interest');
    }
    if (csAnalytics.signals.problem_persistence > 0.7) {
      reasons.push('Strong problem persistence');
    }
    if (csAnalytics.indices.learning_adaptation_score > 70) {
      reasons.push('Strong learning adaptation (important for tech)');
    }
  }
  
  // Research / Academia paths
  if (path.id.includes('research') || path.id.includes('academia')) {
    score += csAnalytics.signals.research_interest * 100 * 0.3;
    score += csAnalytics.signals.algorithmic_reasoning_entry * 100 * 0.25;
    score += csAnalytics.signals.abstraction_decomposition * 100 * 0.2;
    score += csAnalytics.signals.higher_studies_interest * 100 * 0.15;
    score += csAnalytics.signals.conceptual_learning * 100 * 0.1;
    
    // Financial penalty (research path has lower initial earnings)
    if (csAnalytics.indices.financial_pressure_index > 70) {
      score -= 30;
      reasons.push('High financial pressure may limit research path');
    } else if (csAnalytics.indices.financial_pressure_index < 40) {
      score += 15;
      reasons.push('Low financial pressure supports research path');
    }
    
    if (csAnalytics.signals.research_interest > 0.7) {
      reasons.push('High research interest');
    }
    if (csAnalytics.signals.algorithmic_reasoning_entry > 0.7) {
      reasons.push('Strong algorithmic reasoning');
    }
    if (csAnalytics.signals.higher_studies_interest > 0.6) {
      reasons.push('Interest in higher studies');
    }
    if (csAnalytics.signals.conceptual_learning > 0.7) {
      reasons.push('Strong conceptual learning (important for research)');
    }
  }
  
  // Data Science & ML paths
  if (path.id.includes('data_science') || path.id.includes('ml')) {
    score += csAnalytics.signals.data_science_interest * 100 * 0.3;
    score += csAnalytics.indices.computational_foundation_score * 0.2;
    score += csAnalytics.signals.algorithmic_reasoning_entry * 100 * 0.2;
    score += csAnalytics.signals.problem_structuring_entry * 100 * 0.15;
    score += csAnalytics.indices.learning_adaptation_score * 0.15;
    
    // Math foundation bonus (ML requires math)
    const mathFoundation = (csAnalytics.signals.math_to_computation_linking + 
                           csAnalytics.signals.logic_orientation) / 2;
    if (mathFoundation > 0.7) {
      score += 15;
      reasons.push('Strong mathematical foundation');
    }
    
    if (csAnalytics.signals.data_science_interest > 0.7) {
      reasons.push('High data science interest');
    }
    if (csAnalytics.indices.computational_foundation_score > 70) {
      reasons.push('Strong computational foundation');
    }
    if (csAnalytics.signals.problem_structuring_entry > 0.7) {
      reasons.push('Strong problem structuring (important for data analysis)');
    }
    if (csAnalytics.indices.learning_adaptation_score > 70) {
      reasons.push('Strong learning adaptation (ML field evolves fast)');
    }
  }
  
  // Web Development paths
  if (path.id.includes('web') || path.id.includes('development')) {
    score += csAnalytics.signals.web_dev_interest * 100 * 0.3;
    score += csAnalytics.indices.computational_foundation_score * 0.2;
    score += csAnalytics.indices.learning_adaptation_score * 0.2;
    score += csAnalytics.signals.visual_learning * 100 * 0.15;
    score += csAnalytics.signals.experimental_learning * 100 * 0.15;
    
    // Learning adaptation is critical (web tech changes fast)
    if (csAnalytics.indices.learning_adaptation_score > 70) {
      score += 15;
      reasons.push('Strong learning adaptation (web tech evolves rapidly)');
    }
    
    if (csAnalytics.signals.web_dev_interest > 0.7) {
      reasons.push('High web development interest');
    }
    if (csAnalytics.indices.computational_foundation_score > 60) {
      reasons.push('Good computational foundation');
    }
    if (csAnalytics.signals.visual_learning > 0.6) {
      reasons.push('Visual learning preference (helpful for frontend)');
    }
    if (csAnalytics.signals.experimental_learning > 0.6) {
      reasons.push('Experimental learning style (fits web dev)');
    }
  }
  
  // Startup / Entrepreneurship paths
  if (path.id.includes('startup') || path.id.includes('entrepreneurship')) {
    score += csAnalytics.signals.startup_interest * 100 * 0.25;
    score += csAnalytics.signals.self_learning_activity * 100 * 0.25;
    score += csAnalytics.indices.computational_foundation_score * 0.2;
    score += csAnalytics.signals.problem_persistence * 100 * 0.15;
    score += csAnalytics.indices.learning_adaptation_score * 0.15;
    
    // Financial pressure penalty (startups are risky)
    if (csAnalytics.indices.financial_pressure_index > 70) {
      score -= 35;
      reasons.push('High financial pressure makes startup path risky');
    } else if (csAnalytics.indices.financial_pressure_index < 40) {
      score += 10;
      reasons.push('Lower financial pressure supports startup risk-taking');
    }
    
    // Risk tolerance (derived from startup interest and financial pressure)
    const riskTolerance = csAnalytics.signals.startup_interest > 0.6 && 
                         csAnalytics.indices.financial_pressure_index < 50 ? 'high' :
                         csAnalytics.signals.startup_interest > 0.4 && 
                         csAnalytics.indices.financial_pressure_index < 70 ? 'moderate' : 'low';
    
    if (riskTolerance === 'high') {
      score += 15;
      reasons.push('High risk tolerance');
    } else if (riskTolerance === 'low') {
      score -= 20;
      reasons.push('Low risk tolerance (startups are risky)');
    }
    
    if (csAnalytics.signals.startup_interest > 0.7) {
      reasons.push('High startup interest');
    }
    if (csAnalytics.signals.self_learning_activity > 0.7) {
      reasons.push('Strong self-learning activity (critical for founders)');
    }
    if (csAnalytics.signals.problem_persistence > 0.7) {
      reasons.push('Strong problem persistence (important for founders)');
    }
    if (csAnalytics.indices.learning_adaptation_score > 70) {
      reasons.push('Strong learning adaptation (founders learn everything)');
    }
  }
  
  // Adjust for competitive position (important for research paths)
  if (path.id.includes('research') || path.id.includes('academia')) {
    if (analytics.competitive_percentile > 40) {
      score -= 25;
      reasons.push('Competitive position may limit research opportunities');
    } else if (analytics.competitive_percentile < 20) {
      score += 15;
      reasons.push('Strong competitive position supports research path');
    }
  }
  
  // Adjust for weaknesses
  if (csAnalytics.indices.computational_foundation_band === 'needs_work' &&
      (path.id.includes('software_engineering') || path.id.includes('data_science') || 
       path.id.includes('web'))) {
    score -= 30;
    reasons.push('Weak computational foundation');
  }
  
  if (csAnalytics.indices.debugging_resilience_band === 'low' &&
      (path.id.includes('software_engineering') || path.id.includes('web'))) {
    score -= 25;
    reasons.push('Low debugging resilience');
  }
  
  if (csAnalytics.indices.learning_adaptation_band === 'foundational' &&
      (path.id.includes('web') || path.id.includes('data_science'))) {
    score -= 20;
    reasons.push('Limited learning adaptation (these fields evolve fast)');
  }
  
  // Career clarity bonus
  if (csAnalytics.indices.career_clarity > 70) {
    score += 10;
    reasons.push('High career clarity');
  } else if (csAnalytics.indices.career_clarity < 40) {
    // Don't penalize too much in Year 1 (exploration is expected)
    score -= 5;
  }
  
  return {
    path,
    score: Math.max(0, Math.min(100, score)), // Clamp to 0-100
    reasons: reasons.slice(0, 3), // Max 3 reasons
  };
}

/**
 * Score a path based on CS Year 2 analytics
 */
function scorePathY2(
  path: PathTemplate,
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY2Analytics
): PathScore {
  let score = 0;
  const reasons: string[] = [];
  
  // Systems & Software Engineering paths
  if (path.id.includes('systems_software') || path.id.includes('software_engineering')) {
    score += csAnalytics.indices.advanced_foundations_score * 0.3;
    score += csAnalytics.indices.skill_building_momentum_index * 0.25;
    score += csAnalytics.indices.competitive_positioning_index * 0.2;
    score += csAnalytics.primary_analytics.specialization_profile.systems * 0.15;
    score += (100 - csAnalytics.indices.financial_pressure_index) * 0.1; // Lower pressure = higher score for job path
    
    if (csAnalytics.indices.advanced_foundations_score > 70) {
      reasons.push('Strong advanced foundations');
    }
    if (csAnalytics.indices.skill_building_momentum_index > 70) {
      reasons.push('High skill building momentum');
    }
    if (csAnalytics.indices.competitive_positioning_index > 70) {
      reasons.push('Strong competitive positioning');
    }
    if (csAnalytics.primary_analytics.specialization_profile.systems > 70) {
      reasons.push('High systems/software affinity');
    }
  }
  
  // AI/ML & Data Science paths
  if (path.id.includes('ai_ml') || path.id.includes('data_science')) {
    score += csAnalytics.primary_analytics.specialization_profile.ai_ml * 0.25;
    score += csAnalytics.primary_analytics.specialization_profile.data_science * 0.25;
    score += csAnalytics.indices.research_readiness * 0.2;
    score += csAnalytics.indices.advanced_foundations_score * 0.15;
    score += csAnalytics.indices.mtech_score * 0.15; // M.Tech helps for AI/ML
    
    if (csAnalytics.primary_analytics.specialization_profile.ai_ml > 70 || 
        csAnalytics.primary_analytics.specialization_profile.data_science > 70) {
      reasons.push('High AI/ML or Data Science affinity');
    }
    if (csAnalytics.indices.research_readiness > 70) {
      reasons.push('Strong research readiness');
    }
    if (csAnalytics.indices.mtech_score > 70) {
      reasons.push('M.Tech path recommended for AI/ML');
    }
  }
  
  // Web Development paths
  if (path.id.includes('web') || path.id.includes('mobile')) {
    score += csAnalytics.primary_analytics.specialization_profile.web * 0.3;
    score += csAnalytics.indices.skill_building_momentum_index * 0.25;
    score += csAnalytics.indices.competitive_positioning_index * 0.2;
    score += csAnalytics.indices.advanced_foundations_score * 0.15;
    score += (100 - csAnalytics.indices.financial_pressure_index) * 0.1; // Lower pressure = higher score
    
    if (csAnalytics.primary_analytics.specialization_profile.web > 70) {
      reasons.push('High web/mobile affinity');
    }
    if (csAnalytics.indices.skill_building_momentum_index > 70) {
      reasons.push('High skill building momentum');
    }
  }
  
  // M.Tech/Research paths
  if (path.id.includes('mtech') || path.id.includes('research')) {
    score += csAnalytics.indices.research_readiness * 0.3;
    score += csAnalytics.indices.mtech_score * 0.25;
    score += csAnalytics.indices.advanced_foundations_score * 0.2;
    score += (100 - csAnalytics.indices.financial_pressure_index) * 0.15; // Lower pressure = higher score for M.Tech
    // Check if archetype is theory-related
    if (csAnalytics.primary_analytics.specialization_profile.archetype.includes('theory') || 
        csAnalytics.primary_analytics.specialization_profile.archetype.includes('research')) {
      score += 10;
    }
    
    // Financial penalty
    if (csAnalytics.indices.financial_pressure_index > 70) {
      score -= 30;
      reasons.push('High financial pressure may limit M.Tech path');
    } else if (csAnalytics.indices.financial_pressure_index < 40) {
      score += 15;
      reasons.push('Low financial pressure supports M.Tech path');
    }
    
    if (csAnalytics.indices.research_readiness > 70) {
      reasons.push('Strong research readiness');
    }
    if (csAnalytics.indices.mtech_score > 70) {
      reasons.push('Strong M.Tech recommendation');
    }
  }
  
  // Interview Prep & Competitive paths
  if (path.id.includes('interview') || path.id.includes('competitive')) {
    score += csAnalytics.indices.competitive_positioning_index * 0.3;
    score += csAnalytics.indices.advanced_foundations_score * 0.25;
    score += csAnalytics.indices.skill_building_momentum_index * 0.2;
    score += csAnalytics.indices.trajectory_health * 0.15;
    score += (100 - csAnalytics.indices.financial_pressure_index) * 0.1;
    
    if (csAnalytics.indices.competitive_positioning_index > 80) {
      reasons.push('Top-tier competitive positioning');
    }
    if (csAnalytics.indices.advanced_foundations_score > 70) {
      reasons.push('Strong advanced foundations');
    }
    if (csAnalytics.indices.skill_building_momentum_index > 70) {
      reasons.push('High skill building momentum');
    }
  }
  
  // Adjust based on recommended path
  if (csAnalytics.indices.recommended_path === 'mtech' && 
      (path.id.includes('mtech') || path.id.includes('research'))) {
    score += 20;
    reasons.push('Recommended path matches M.Tech');
  } else if (csAnalytics.indices.recommended_path === 'job' && 
             !path.id.includes('mtech') && !path.id.includes('research')) {
    score += 20;
    reasons.push('Recommended path matches Job');
  }
  
  return {
    path,
    score: Math.max(0, Math.min(100, score)), // Clamp to 0-100
    reasons: reasons.slice(0, 3), // Max 3 reasons
  };
}

/**
 * Score a path based on CS Year 3 analytics
 */
function scorePathY3(
  path: PathTemplate,
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY3Analytics
): PathScore {
  let score = 0;
  const reasons: string[] = [];
  
  // Placement & Software Engineering paths
  if (path.id.includes('placement_software') || path.id.includes('software_engineering')) {
    score += csAnalytics.indices.placement_readiness_score * 0.3;
    score += csAnalytics.indices.interview_performance_score * 0.25;
    score += csAnalytics.indices.job_search_strategy_score * 0.2;
    score += csAnalytics.indices.overall_placement_readiness * 0.15;
    score += (100 - csAnalytics.indices.financial_decision_clarity) * 0.1; // Lower clarity = higher score for job path (simplified)
    
    if (csAnalytics.indices.placement_readiness_score > 70) {
      reasons.push('Strong placement readiness');
    }
    if (csAnalytics.indices.interview_performance_score > 70) {
      reasons.push('Strong interview performance');
    }
    if (csAnalytics.indices.job_search_strategy_score > 70) {
      reasons.push('Effective job search strategy');
    }
    if (csAnalytics.indices.overall_placement_readiness > 70) {
      reasons.push('High overall placement readiness');
    }
  }
  
  // Placement & AI/ML/Data Science paths
  if (path.id.includes('placement_ai_ml') || path.id.includes('ai_ml') || path.id.includes('data_science')) {
    score += csAnalytics.indices.placement_readiness_score * 0.25;
    score += csAnalytics.indices.interview_performance_score * 0.25;
    score += csAnalytics.indices.specialization_finalization_score * 0.2;
    score += csAnalytics.indices.career_commitment_score * 0.15;
    score += csAnalytics.signals.coding_interview_readiness * 100 * 0.15;
    
    if (csAnalytics.indices.specialization_finalization_score > 70) {
      reasons.push('Strong specialization finalization (AI/ML)');
    }
    if (csAnalytics.indices.placement_readiness_score > 70) {
      reasons.push('Strong placement readiness');
    }
    if (csAnalytics.indices.interview_performance_score > 70) {
      reasons.push('Strong interview performance');
    }
  }
  
  // Placement & Web/Mobile paths
  if (path.id.includes('placement_web') || path.id.includes('web') || path.id.includes('mobile')) {
    score += csAnalytics.indices.placement_readiness_score * 0.3;
    score += csAnalytics.indices.interview_performance_score * 0.25;
    score += csAnalytics.indices.job_search_strategy_score * 0.2;
    score += csAnalytics.signals.portfolio_strength * 100 * 0.15;
    score += (100 - csAnalytics.indices.financial_decision_clarity) * 0.1;
    
    if (csAnalytics.signals.portfolio_strength > 0.7) {
      reasons.push('Strong portfolio (important for web/mobile)');
    }
    if (csAnalytics.indices.placement_readiness_score > 70) {
      reasons.push('Strong placement readiness');
    }
    if (csAnalytics.indices.job_search_strategy_score > 70) {
      reasons.push('Effective job search strategy');
    }
  }
  
  // M.Tech/Research paths
  if (path.id.includes('mtech') || path.id.includes('research')) {
    score += csAnalytics.indices.career_commitment_score * 0.3;
    score += csAnalytics.signals.mtech_consideration * 100 * 0.25;
    score += (100 - csAnalytics.indices.financial_decision_clarity) * 0.2; // Lower clarity = higher score (simplified)
    score += csAnalytics.indices.specialization_finalization_score * 0.15;
    score += csAnalytics.signals.specialization_confidence * 100 * 0.1;
    
    // Financial penalty
    if (csAnalytics.indices.financial_decision_band === 'uncertain') {
      score -= 30;
      reasons.push('High financial pressure may limit M.Tech path');
    } else if (csAnalytics.indices.financial_decision_band === 'clear') {
      score += 15;
      reasons.push('Low financial pressure supports M.Tech path');
    }
    
    if (csAnalytics.signals.mtech_consideration > 0.7) {
      reasons.push('Strong M.Tech consideration');
    }
    if (csAnalytics.indices.career_commitment_score > 70) {
      reasons.push('Strong career commitment');
    }
    if (csAnalytics.indices.specialization_finalization_score > 70) {
      reasons.push('Specialization finalized');
    }
  }
  
  // Interview Prep & Competitive paths
  if (path.id.includes('interview_prep') || path.id.includes('competitive')) {
    score += csAnalytics.indices.overall_placement_readiness * 0.3;
    score += csAnalytics.indices.interview_performance_score * 0.25;
    score += csAnalytics.indices.placement_readiness_score * 0.2;
    score += csAnalytics.indices.job_search_strategy_score * 0.15;
    score += (100 - csAnalytics.indices.decision_anxiety_index) * 0.1; // Lower anxiety = higher score
    
    if (csAnalytics.indices.overall_placement_readiness > 80) {
      reasons.push('Top-tier placement readiness');
    }
    if (csAnalytics.indices.interview_performance_score > 80) {
      reasons.push('Excellent interview performance');
    }
    if (csAnalytics.indices.placement_readiness_score > 80) {
      reasons.push('High placement readiness');
    }
  }
  
  // Adjust based on M.Tech vs Job recommendation (simplified - use mtech_consideration signal)
  const mtechScore = csAnalytics.signals.mtech_consideration * 100;
  const jobScore = (100 - csAnalytics.indices.financial_decision_clarity) + csAnalytics.indices.placement_readiness_score * 0.5;
  
  if (mtechScore > jobScore &&
      (path.id.includes('mtech') || path.id.includes('research'))) {
    score += 20;
    reasons.push('Recommended path matches M.Tech');
  } else if (jobScore > mtechScore &&
             !path.id.includes('mtech') && !path.id.includes('research')) {
    score += 20;
    reasons.push('Recommended path matches Job');
  }
  
  return {
    path,
    score: Math.max(0, Math.min(100, score)), // Clamp to 0-100
    reasons: reasons.slice(0, 3), // Max 3 reasons
  };
}

/**
 * Get top 3 recommended paths based on CS analytics
 */
export function getTop3RecommendedCsPaths(
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics
): PathTemplate[] {
  const allTemplates = getBScCsTemplates(analytics.year);
  
  // Score all paths (use appropriate function based on year)
  const scoredPaths = allTemplates.map(template => {
    if (analytics.year === 1) {
      return scorePathY1(template, analytics, csAnalytics as BScCsY1Analytics);
    } else if (analytics.year === 2) {
      return scorePathY2(template, analytics, csAnalytics as BScCsY2Analytics);
    } else if (analytics.year === 3) {
      return scorePathY3(template, analytics, csAnalytics as BScCsY3Analytics);
    }
    // Fallback
    return scorePathY1(template, analytics, csAnalytics as BScCsY1Analytics);
  });
  
  // Sort by score (highest first)
  scoredPaths.sort((a, b) => b.score - a.score);
  
  // Adjust for financial pressure (boost industry paths if pressure is high)
  // Year 1 & 2: use financial_pressure_index, Year 3: use financial_decision_clarity (inverted)
  let financialPressureIndex: number;
  if (analytics.year === 3) {
    // Year 3: financial_decision_clarity (lower clarity = higher pressure)
    const clarity = (csAnalytics as BScCsY3Analytics).indices.financial_decision_clarity;
    financialPressureIndex = 100 - clarity; // Invert
  } else {
    // Year 1 & 2: financial_pressure_index
    financialPressureIndex = 'financial_pressure_index' in csAnalytics.indices 
      ? csAnalytics.indices.financial_pressure_index 
      : 50; // Default if not found
  }
  
  if (financialPressureIndex > 70) {
    scoredPaths.forEach(sp => {
      if (sp.path.id.includes('software_engineering') || 
          sp.path.id.includes('systems_software') ||
          sp.path.id.includes('data_science') || 
          sp.path.id.includes('web') ||
          sp.path.id.includes('interview') ||
          sp.path.id.includes('competitive')) {
        sp.score += 15; // Boost industry/job paths
      }
      if (sp.path.id.includes('mtech') || sp.path.id.includes('research') || sp.path.id.includes('startup')) {
        sp.score -= 20; // Penalize risky/long-term paths
      }
    });
    
    // Re-sort after financial adjustments
    scoredPaths.sort((a, b) => b.score - a.score);
  }
  
  // Return top 3
  return scoredPaths.slice(0, 3).map(sp => sp.path);
}

/**
 * Get recommendation details (score + reasons) for a path
 */
export function getCsPathRecommendation(
  path: PathTemplate,
  analytics: BScMathAnalytics,
  csAnalytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics
): { score: number; reasons: string[] } {
  let scored: PathScore;
  if (analytics.year === 1) {
    scored = scorePathY1(path, analytics, csAnalytics as BScCsY1Analytics);
  } else if (analytics.year === 2) {
    scored = scorePathY2(path, analytics, csAnalytics as BScCsY2Analytics);
  } else if (analytics.year === 3) {
    scored = scorePathY3(path, analytics, csAnalytics as BScCsY3Analytics);
  } else {
    // Fallback
    scored = scorePathY1(path, analytics, csAnalytics as BScCsY1Analytics);
  }
  
  return {
    score: scored.score,
    reasons: scored.reasons,
  };
}



