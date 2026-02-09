/**
 * PATH RECOMMENDATION ENGINE
 * 
 * Recommends top 3 career paths based on student analytics
 */

import type { BScPhysicsAnalytics } from './bscPhysicsPathGenerator';
import type { PathTemplate } from './bscPhysicsPathGenerator';
import { getBScPhysicsTemplates } from './pathTemplates/getBScPhysicsTemplates';

interface PathScore {
  path: PathTemplate;
  score: number;
  reasons: string[];
}

/**
 * Score a path based on analytics
 */
function scorePath(path: PathTemplate, analytics: BScPhysicsAnalytics): PathScore {
  let score = 0;
  const reasons: string[] = [];

  // Research paths (IIT M.Sc, IISER, Research Scholar)
  if (path.id.includes('research') || path.id.includes('iit') || path.id.includes('iiser')) {
    score += analytics.scores.research_engagement * 0.4;
    score += analytics.scores.theoretical_understanding * 0.3;
    score += analytics.scores.math_readiness * 0.3;
    
    if (analytics.scores.research_engagement > 70) {
      reasons.push('High research interest');
    }
    if (analytics.scores.math_readiness > 70) {
      reasons.push('Strong math foundation');
    }
    if (analytics.financial_pressure < 0.5) {
      reasons.push('Low financial pressure');
    } else {
      score -= 20; // Penalize if high financial pressure
    }
  }

  // Industry/Engineering paths (M.Tech, Industry)
  if (path.id.includes('industry') || path.id.includes('mtech') || path.id.includes('engineering')) {
    score += analytics.scores.experimental_score * 0.3;
    score += analytics.scores.computational_skills * 0.3;
    score += (100 - analytics.scores.research_engagement) * 0.2; // Lower research = higher industry fit
    score += analytics.financial_pressure * 30; // Higher financial pressure = higher industry fit
    
    if (analytics.scores.experimental_score > 60) {
      reasons.push('Strong experimental skills');
    }
    if (analytics.financial_pressure > 0.6) {
      reasons.push('Faster financial independence');
    }
    if (analytics.scores.computational_skills > 60) {
      reasons.push('Good coding skills');
    }
  }

  // Teaching paths
  if (path.id.includes('teaching')) {
    score += analytics.scores.theoretical_understanding * 0.4;
    score += (100 - analytics.financial_pressure * 100) * 0.3; // Lower financial pressure = higher teaching fit
    score += analytics.scores.math_readiness * 0.3;
    
    if (analytics.scores.theoretical_understanding > 70) {
      reasons.push('Strong theoretical foundation');
    }
    if (analytics.financial_pressure < 0.4) {
      reasons.push('Stable career preference');
    }
  }

  // Data Science pivot
  if (path.id.includes('data_science')) {
    score += analytics.scores.math_readiness * 0.4;
    score += analytics.scores.computational_skills * 0.4;
    score += analytics.financial_pressure * 20; // Higher pressure = more likely to pivot
    
    if (analytics.scores.math_readiness > 70) {
      reasons.push('Strong math skills');
    }
    if (analytics.scores.computational_skills > 60) {
      reasons.push('Good coding potential');
    }
    if (analytics.financial_pressure > 0.5) {
      reasons.push('Faster career transition');
    }
  }

  // Quant Finance pivot
  if (path.id.includes('quant') || path.id.includes('finance')) {
    score += analytics.scores.math_readiness * 0.5;
    score += analytics.competitive_percentile < 20 ? 30 : 0; // Top performers only
    score += analytics.financial_pressure * 20;
    
    if (analytics.scores.math_readiness > 80 && analytics.competitive_percentile < 20) {
      reasons.push('Top-tier math skills');
    }
    if (analytics.competitive_percentile < 10) {
      reasons.push('Elite competitive position');
    }
  }

  // Pivot options (general)
  if (path.id.includes('pivot') && !path.id.includes('data') && !path.id.includes('quant')) {
    score += analytics.financial_pressure * 25;
    score += (100 - analytics.scores.research_engagement) * 0.2;
    
    if (analytics.financial_pressure > 0.6) {
      reasons.push('Financial flexibility needed');
    }
    if (analytics.scores.research_engagement < 50) {
      reasons.push('Exploring alternatives');
    }
  }

  // Year 3 specific scoring
  if (analytics.year === 3) {
    // Direct job → pivot paths
    if (path.id.includes('direct_job') || path.id.includes('pivot')) {
      if (analytics.income_urgency === 'Very high' || analytics.income_urgency === 'High') {
        score += 30;
        reasons.push('High income urgency');
      }
      if (analytics.financial_pressure_level === 'HIGH') {
        score += 25;
        reasons.push('Financial pressure requires immediate income');
      }
    }

    // Teaching paths
    if (path.id.includes('teaching')) {
      if (analytics.teaching_interest === 'High') {
        score += 30;
        reasons.push('High teaching interest');
      }
      if (analytics.financial_pressure_level === 'LOW' || analytics.financial_pressure_level === 'MODERATE') {
        score += 20;
        reasons.push('Stable career preference');
      }
    }

    // M.Tech → Industry paths
    if (path.id.includes('mtech') || path.id.includes('industry')) {
      if (analytics.gate_prep_status === 'Ready' || analytics.gate_prep_status === 'Building') {
        score += 25;
        reasons.push('GATE preparation in progress');
      }
      if (analytics.financial_pressure_level === 'MODERATE' || analytics.financial_pressure_level === 'HIGH') {
        score += 20;
        reasons.push('Faster financial independence');
      }
    }

    // Research paths (IIT/IISER M.Sc → PhD)
    if (path.id.includes('iit') || path.id.includes('iiser') || path.id.includes('phd') || path.id.includes('research')) {
      if (analytics.jam_prep_status === 'Ready' || analytics.jam_prep_status === 'Building') {
        score += 25;
        reasons.push('JAM preparation in progress');
      }
      if (analytics.financial_pressure_level === 'LOW') {
        score += 20;
        reasons.push('Low financial pressure allows long-term path');
      } else {
        score -= 30; // Penalize if high financial pressure
      }
      if (analytics.competitive_percentile < 20) {
        score += 20;
        reasons.push('Top competitive position');
      }
    }

    // Data Science pivot
    if (path.id.includes('data_science')) {
      if (analytics.coding_skills === 'Advanced' || analytics.coding_skills === 'Intermediate') {
        score += 30;
        reasons.push('Existing coding skills');
      }
      if (analytics.income_urgency === 'Very high' || analytics.income_urgency === 'High') {
        score += 25;
        reasons.push('Fast pivot needed');
      }
    }
  }

  // Adjust for competitive position
  if (path.id.includes('iit') || path.id.includes('iiser')) {
    if (analytics.competitive_percentile > 40) {
      score -= 30; // Penalize if not competitive enough
    } else if (analytics.competitive_percentile < 20) {
      score += 20; // Bonus for top performers
    }
  }

  // Adjust for weaknesses
  if (analytics.top_weaknesses.includes('Math Readiness') && 
      (path.id.includes('iit') || path.id.includes('iiser') || path.id.includes('quant'))) {
    score -= 25;
  }

  if (analytics.top_weaknesses.includes('Research Engagement') && 
      path.id.includes('research')) {
    score -= 30;
  }

  return {
    path,
    score: Math.max(0, Math.min(100, score)), // Clamp to 0-100
    reasons: reasons.slice(0, 3), // Max 3 reasons
  };
}

/**
 * Get top 3 recommended paths based on analytics
 */
export function getTop3RecommendedPaths(
  analytics: BScPhysicsAnalytics
): PathTemplate[] {
  const allTemplates = getBScPhysicsTemplates(analytics.year);
  
  // Score all paths
  const scoredPaths = allTemplates.map(template => scorePath(template, analytics));
  
  // Sort by score (highest first)
  scoredPaths.sort((a, b) => b.score - a.score);
  
  // Return top 3
  return scoredPaths.slice(0, 3).map(sp => sp.path);
}

/**
 * Get recommendation details (score + reasons) for a path
 */
export function getPathRecommendation(
  path: PathTemplate,
  analytics: BScPhysicsAnalytics
): { score: number; reasons: string[] } {
  const scored = scorePath(path, analytics);
  return {
    score: scored.score,
    reasons: scored.reasons,
  };
}


