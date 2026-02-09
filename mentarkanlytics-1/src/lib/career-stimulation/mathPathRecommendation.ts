/**
 * PATH RECOMMENDATION ENGINE FOR MATHEMATICS
 * 
 * Recommends top 3 career paths based on student analytics
 * Year 2: Enhanced with financial feasibility scoring
 */

import type { BScMathAnalytics } from './bscMathPathGenerator';
import type { PathTemplate } from './bscMathPathGenerator';
import { getBScMathTemplates } from './pathTemplates/getBScMathTemplates';
import type { BScMathY2Analytics } from '../analytics/bsc-math-y2-analytics';

interface PathScore {
  path: PathTemplate;
  score: number;
  reasons: string[];
}

/**
 * Score a path based on analytics
 * Year 2: Enhanced with financial feasibility
 * Year 3: Enhanced with decision clarity and path readiness
 */
function scorePath(path: PathTemplate, analytics: BScMathAnalytics, y2Analytics?: BScMathY2Analytics): PathScore {
  let score = 0;
  const reasons: string[] = [];
  
  // Year 3: Extract financial feasibility and decision clarity if available
  let financial_feasibility: number;
  if (analytics.year === 3 && analytics.y3Context) {
    const feasibilityScore = parseFloat(analytics.y3Context.financial_feasibility.replace('%', '')) / 100;
    financial_feasibility = feasibilityScore;
  } else if (y2Analytics?.indices.research_career_financial_feasibility) {
    financial_feasibility = y2Analytics.indices.research_career_financial_feasibility / 100;
  } else {
    financial_feasibility = (1 - analytics.financial_pressure); // Fallback to Y1 logic
  }

  // Pure Mathematics Research paths
  if (path.id.includes('pure_mathematics') || path.id.includes('research')) {
    score += analytics.scores.abstraction_readiness * 0.3;
    score += analytics.scores.proof_comfort * 0.3;
    score += analytics.scores.conceptual_understanding * 0.2;
    
    // Year 3: Enhanced scoring with specialization clarity and path readiness
    if (analytics.year === 3 && analytics.y3Context) {
      const specializationScore = parseFloat(analytics.y3Context.specialization_clarity.replace('%', ''));
      const phdReadiness = parseFloat(analytics.y3Context.phd_readiness.replace('%', ''));
      const researchInterest = analytics.y3Context.research_interest === 'High' ? 1.0 : 
        analytics.y3Context.research_interest === 'Medium' ? 0.5 : 0.2;
      
      score += (specializationScore / 100) * 0.15;
      score += (phdReadiness / 100) * 0.15;
      score += financial_feasibility * 0.1;
      
      if (specializationScore > 70) {
        reasons.push('High specialization clarity');
      }
      if (phdReadiness > 70) {
        reasons.push('Strong PhD readiness');
      }
      if (researchInterest > 0.7) {
        reasons.push('High research interest');
      }
      if (financial_feasibility > 0.6) {
        reasons.push('Financially feasible for research path');
      } else if (financial_feasibility < 0.4) {
        score -= 35; // Stronger penalty in Year 3 (decision year)
        reasons.push('Financial constraints may limit research path');
      }
      if (analytics.y3Context.jam_confidence_tier === 'top_tier' || analytics.y3Context.jam_confidence_tier === 'high') {
        reasons.push('Strong JAM/NET confidence');
        score += 10; // Bonus for exam confidence
      }
    }
    // Year 2: Add research readiness and financial feasibility
    else if (y2Analytics) {
      score += (y2Analytics.indices.research_readiness_index / 100) * 0.15;
      score += financial_feasibility * 0.05;
      
      if (y2Analytics.indices.research_readiness_index > 70) {
        reasons.push('High research readiness');
      }
      if (y2Analytics.indices.academic_path_commitment_index > 70) {
        reasons.push('Strong academic path commitment');
      }
      if (financial_feasibility > 0.6) {
        reasons.push('Financially feasible for research path');
      } else if (financial_feasibility < 0.4) {
        score -= 30; // Strong penalty if financially infeasible
        reasons.push('Financial constraints may limit research path');
      }
    } else {
      // Year 1 logic
      if (analytics.financial_pressure < 0.5) {
        reasons.push('Low financial pressure');
      } else {
        score -= 20;
      }
    }
    
    if (analytics.scores.abstraction_readiness > 70) {
      reasons.push('High abstraction readiness');
    }
    if (analytics.scores.proof_comfort > 70) {
      reasons.push('Strong proof comfort');
    }
  }

  // Applied Mathematics & Industry paths
  if (path.id.includes('applied') || path.id.includes('industry')) {
    score += analytics.scores.computational_skills * 0.25;
    score += analytics.scores.learning_stability * 0.25;
    score += analytics.scores.abstraction_readiness * 0.15;
    score += (100 - analytics.scores.proof_comfort) * 0.1;
    score += analytics.financial_pressure * 25; // Higher financial pressure = higher industry fit
    
    // Year 3: Enhanced scoring with application readiness and industry interest
    if (analytics.year === 3 && analytics.y3Context) {
      const applicationReadiness = parseFloat(analytics.y3Context.application_readiness.replace('%', ''));
      const industryReadiness = parseFloat(analytics.y3Context.industry_readiness.replace('%', ''));
      const portfolioStrength = parseFloat(analytics.y3Context.portfolio_strength.replace('%', ''));
      const industryInterest = analytics.y3Context.industry_interest === 'High' ? 1.0 : 
        analytics.y3Context.industry_interest === 'Medium' ? 0.5 : 0.2;
      
      score += (applicationReadiness / 100) * 0.15;
      score += (industryReadiness / 100) * 0.15;
      score += (portfolioStrength / 100) * 0.1;
      score += industryInterest * 10;
      
      if (applicationReadiness > 70) {
        reasons.push('High application readiness');
      }
      if (industryReadiness > 70) {
        reasons.push('Strong industry readiness');
      }
      if (portfolioStrength > 60) {
        reasons.push('Strong portfolio');
      }
      if (industryInterest > 0.7) {
        reasons.push('High industry interest');
      }
      if (analytics.y3Context.portfolio_band === 'strong') {
        reasons.push('Strong portfolio development');
        score += 10;
      }
    }
    // Year 2: Add computational readiness and portfolio status
    else if (y2Analytics) {
      score += (y2Analytics.indices.computational_readiness_index / 100) * 0.15;
      score += (y2Analytics.indices.portfolio_development_index / 100) * 0.1;
      
      if (y2Analytics.indices.computational_readiness_index > 70) {
        reasons.push('Strong computational readiness');
      }
      if (y2Analytics.computational_profile.portfolio_status === 'developed') {
        reasons.push('Developed project portfolio');
      }
      if (y2Analytics.specialization_profile.career_orientation === 'industry') {
        reasons.push('Industry career orientation');
      }
    }
    
    if (analytics.scores.computational_skills > 60) {
      reasons.push('Strong computational skills');
    }
    if (analytics.financial_pressure > 0.6) {
      reasons.push('Faster financial independence');
    }
    if (analytics.scores.learning_stability > 70) {
      reasons.push('Stable learning pattern');
    }
  }

  // Data Science & Tech paths
  if (path.id.includes('data_science') || path.id.includes('tech')) {
    score += analytics.scores.computational_skills * 0.3;
    score += analytics.scores.abstraction_readiness * 0.25;
    score += analytics.scores.learning_stability * 0.15;
    score += analytics.financial_pressure * 20;
    
    // Year 3: Enhanced scoring with data science orientation and computational readiness
    if (analytics.year === 3 && analytics.y3Context) {
      const computationalReadiness = parseFloat(analytics.y3Context.computational_readiness.replace('%', ''));
      const dataScienceOrientation = analytics.y3Context.data_science_orientation === 'High' ? 1.0 : 
        analytics.y3Context.data_science_orientation === 'Medium' ? 0.5 : 0.2;
      const applicationReadiness = parseFloat(analytics.y3Context.application_readiness.replace('%', ''));
      
      score += (computationalReadiness / 100) * 0.2;
      score += (applicationReadiness / 100) * 0.1;
      score += dataScienceOrientation * 10;
      
      if (computationalReadiness > 70) {
        reasons.push('Strong computational readiness');
      }
      if (dataScienceOrientation > 0.7) {
        reasons.push('High data science orientation');
      }
      if (applicationReadiness > 70) {
        reasons.push('High application readiness');
      }
      if (analytics.y3Context.github_presence === 'active') {
        reasons.push('Active GitHub portfolio');
        score += 10;
      }
    }
    // Year 2: Add data science orientation and skill building momentum
    else if (y2Analytics) {
      score += (y2Analytics.indices.computational_readiness_index / 100) * 0.2;
      score += (y2Analytics.indices.skill_building_momentum_index / 100) * 0.1;
      
      if (y2Analytics.indices.computational_readiness_index > 70) {
        reasons.push('Strong computational readiness');
      }
      if (y2Analytics.specialization_profile.interdisciplinary_interests.some(i => i.field === 'Computer Science')) {
        reasons.push('Interest in computer science applications');
      }
      if (y2Analytics.indices.skill_building_momentum_index > 70) {
        reasons.push('Strong skill building momentum');
      }
    } else {
      if (analytics.scores.computational_skills > 70) {
        reasons.push('Strong computational skills');
      }
    }
    
    if (analytics.scores.abstraction_readiness > 60) {
      reasons.push('Good abstraction skills (helps with algorithms)');
    }
    if (analytics.financial_pressure > 0.5) {
      reasons.push('Faster career transition');
    }
  }

  // Teaching & Education paths
  if (path.id.includes('teaching') || path.id.includes('education')) {
    score += analytics.scores.conceptual_understanding * 0.4;
    score += analytics.scores.learning_stability * 0.3;
    score += (100 - analytics.financial_pressure * 100) * 0.2; // Lower financial pressure = higher teaching fit
    score += analytics.scores.abstraction_readiness * 0.1;
    
    // Year 3: Enhanced scoring with teaching readiness and interest
    if (analytics.year === 3 && analytics.y3Context) {
      const teachingReadiness = parseFloat(analytics.y3Context.teaching_readiness.replace('%', ''));
      const teachingInterest = analytics.y3Context.teaching_interest === 'High' ? 1.0 : 
        analytics.y3Context.teaching_interest === 'Medium' ? 0.5 : 0.2;
      
      score += (teachingReadiness / 100) * 0.2;
      score += teachingInterest * 10;
      
      if (teachingReadiness > 70) {
        reasons.push('Strong teaching readiness');
      }
      if (teachingInterest > 0.7) {
        reasons.push('High teaching interest');
      }
    }
    
    if (analytics.scores.conceptual_understanding > 70) {
      reasons.push('Strong conceptual understanding');
    }
    if (analytics.financial_pressure < 0.4) {
      reasons.push('Stable career preference');
    }
    if (analytics.scores.learning_stability > 70) {
      reasons.push('Consistent learning pattern');
    }
  }

  // Quantitative Finance paths
  if (path.id.includes('quant') || path.id.includes('finance') || path.id.includes('actuarial')) {
    score += analytics.scores.computational_skills * 0.3;
    score += analytics.scores.learning_stability * 0.25;
    score += analytics.scores.abstraction_readiness * 0.2;
    score += analytics.financial_pressure * 15;
    
    // Year 3: Enhanced scoring with finance interest and industry readiness
    if (analytics.year === 3 && analytics.y3Context) {
      const industryReadiness = parseFloat(analytics.y3Context.industry_readiness.replace('%', ''));
      const computationalReadiness = parseFloat(analytics.y3Context.computational_readiness.replace('%', ''));
      const financeInterest = analytics.y3Context.finance_interest === 'High' ? 1.0 : 
        analytics.y3Context.finance_interest === 'Medium' ? 0.5 : 0.2;
      
      score += (industryReadiness / 100) * 0.15;
      score += (computationalReadiness / 100) * 0.1;
      score += financeInterest * 10;
      
      if (industryReadiness > 70) {
        reasons.push('Strong industry readiness');
      }
      if (computationalReadiness > 70) {
        reasons.push('Strong computational readiness');
      }
      if (financeInterest > 0.7) {
        reasons.push('High finance interest');
      }
      if (analytics.y3Context.application_readiness && parseFloat(analytics.y3Context.application_readiness.replace('%', '')) > 70) {
        reasons.push('Ready for industry applications');
        score += 10;
      }
    }
    // Year 2: Add finance interest and competitive readiness
    else if (y2Analytics) {
      score += (y2Analytics.indices.computational_readiness_index / 100) * 0.15;
      score += (y2Analytics.indices.competitive_readiness_index / 100) * 0.1;
      
      if (y2Analytics.specialization_profile.interdisciplinary_interests.some(i => i.field === 'Finance')) {
        reasons.push('Interest in finance applications');
      }
      if (y2Analytics.indices.competitive_readiness_index > 70) {
        reasons.push('Strong competitive readiness');
      }
      if (y2Analytics.computational_profile.coding_proficiency_level === 'advanced') {
        reasons.push('Advanced coding proficiency');
      }
    } else {
      if (analytics.scores.computational_skills > 70) {
        reasons.push('Strong computational skills');
      }
      if (analytics.competitive_percentile < 30) {
        reasons.push('Strong competitive position');
      }
    }
    
    if (analytics.financial_pressure > 0.5) {
      reasons.push('Financial motivation');
    }
  }

  // Adjust for competitive position
  if (path.id.includes('research') || path.id.includes('pure')) {
    if (analytics.competitive_percentile > 40) {
      score -= 30; // Penalize if not competitive enough
    } else if (analytics.competitive_percentile < 20) {
      score += 20; // Bonus for top performers
    }
  }

  // Adjust for weaknesses
  if (analytics.top_weaknesses.includes('Abstraction Readiness') && 
      (path.id.includes('research') || path.id.includes('pure'))) {
    score -= 25;
  }

  if (analytics.top_weaknesses.includes('Proof Comfort') && 
      path.id.includes('research')) {
    score -= 30;
  }

  if (analytics.top_weaknesses.includes('Computational Skills') && 
      (path.id.includes('data_science') || path.id.includes('tech') || path.id.includes('applied'))) {
    score -= 25;
  }

  return {
    path,
    score: Math.max(0, Math.min(100, score)), // Clamp to 0-100
    reasons: reasons.slice(0, 3), // Max 3 reasons
  };
}

/**
 * Get top 3 recommended paths based on analytics
 * Year 2: Enhanced with financial feasibility
 */
export function getTop3RecommendedMathPaths(
  analytics: BScMathAnalytics,
  y2Analytics?: BScMathY2Analytics
): PathTemplate[] {
  const allTemplates = getBScMathTemplates(analytics.year);
  
  // Score all paths
  const scoredPaths = allTemplates.map(template => scorePath(template, analytics, y2Analytics));
  
  // Sort by score (highest first)
  scoredPaths.sort((a, b) => b.score - a.score);
  
  // Year 3: Adjust for financial feasibility and decision clarity if available
  if (analytics.year === 3 && analytics.y3Context) {
    const financialFeasibility = parseFloat(analytics.y3Context.financial_feasibility.replace('%', '')) / 100;
    const decisionClarity = parseFloat(analytics.y3Context.decision_clarity.replace('%', '')) / 100;
    
    // Boost industry paths if financial pressure is high
    if (financialFeasibility < 0.4 || analytics.financial_pressure > 0.7) {
      scoredPaths.forEach(sp => {
        if (sp.path.id.includes('industry') || sp.path.id.includes('data_science') || sp.path.id.includes('quant') || sp.path.id.includes('applied')) {
          sp.score += 20; // Boost industry paths (stronger in Year 3)
        }
        if (sp.path.id.includes('pure_mathematics') || sp.path.id.includes('research')) {
          if (financialFeasibility < 0.5) {
            sp.score -= 25; // Penalize research paths if financially infeasible (stronger in Year 3)
          }
        }
      });
      
      // Re-sort after financial adjustments
      scoredPaths.sort((a, b) => b.score - a.score);
    }
    
    // Boost paths based on decision clarity
    if (decisionClarity > 0.7) {
      // If decision is clear, boost the top path
      if (scoredPaths.length > 0) {
        scoredPaths[0].score += 15;
      }
    }
  }
  // Year 2: Adjust for financial feasibility if available
  else if (y2Analytics && analytics.year === 2) {
    const financial_feasibility = y2Analytics.indices.research_career_financial_feasibility / 100;
    
    // Boost industry paths if financial pressure is high
    if (y2Analytics.indices.financial_pressure_index > 60) {
      scoredPaths.forEach(sp => {
        if (sp.path.id.includes('industry') || sp.path.id.includes('data_science') || sp.path.id.includes('quant')) {
          sp.score += 15; // Boost industry paths
        }
        if (sp.path.id.includes('pure_mathematics') || sp.path.id.includes('research')) {
          if (financial_feasibility < 0.5) {
            sp.score -= 20; // Penalize research paths if financially infeasible
          }
        }
      });
      
      // Re-sort after financial adjustments
      scoredPaths.sort((a, b) => b.score - a.score);
    }
  }
  
  // Return top 3
  return scoredPaths.slice(0, 3).map(sp => sp.path);
}

/**
 * Get recommendation details (score + reasons) for a path
 * Year 2: Enhanced with financial feasibility
 */
export function getMathPathRecommendation(
  path: PathTemplate,
  analytics: BScMathAnalytics,
  y2Analytics?: BScMathY2Analytics
): { score: number; reasons: string[]; financial_feasibility?: number } {
  const scored = scorePath(path, analytics, y2Analytics);
  
  const result: { score: number; reasons: string[]; financial_feasibility?: number } = {
    score: scored.score,
    reasons: scored.reasons,
  };
  
  // Year 2: Add financial feasibility if available
  if (y2Analytics && analytics.year === 2) {
    result.financial_feasibility = y2Analytics.indices.research_career_financial_feasibility / 100;
  }
  
  return result;
}


