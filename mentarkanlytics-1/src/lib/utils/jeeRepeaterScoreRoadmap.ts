/**
 * JEE REPEATER SCORE IMPROVEMENT ROADMAP
 * 
 * Generates timeline-based roadmap for score and rank improvement with:
 * - Psychology-aware milestones (confidence building, motivation maintenance)
 * - Phase-based approach
 * - Emotional goals per phase
 * - Warning signs and support strategies
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { RepeaterPsychologyProfile } from './jeeRepeaterPsychologyAnalyzer';
import { RepeaterSubjectImprovementPlan } from './jeeRepeaterSubjectImprovementPlan';
import { JEERankGrowthAnalysis, generateJEERankGrowthScenarios } from './jeeRepeaterRankGrowth';
import { calculateJEESubjectScores } from './subjectScoreCalculator';

export interface RoadmapMilestone {
  milestone: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry';
  expectedScoreImprovement: number;
  timeRequired: string;
  confidenceImpact: string;
}

export interface RoadmapPhase {
  phase: string; // "Month 1-2: Foundation Building"
  focus: string;
  emotionalGoal: string;
  milestones: RoadmapMilestone[];
  cumulativeScore: number;
  cumulativeRank: string;
  motivationTips: string[];
}

export interface RepeaterScoreImprovementRoadmap {
  currentState: {
    score: number; // JEE Main: 0-300
    rank: string;
    subjectBreakdown: {
      mathematics: number;
      physics: number;
      chemistry: number;
    };
    emotionalState: string;
  };
  targetState: {
    score: number;
    rank: string;
    subjectBreakdown: {
      mathematics: number;
      physics: number;
      chemistry: number;
    };
    realisticExpectation: string;
  };
  timeline: {
    totalMonths: number;
    phases: RoadmapPhase[];
  };
  successProbability: number;
  keyInsights: string[];
  warningSigns: string[];
  supportStrategies: string[];
}

/**
 * Score to Rank mapping (JEE Main: 0-300)
 */
function scoreToRank(score: number): string {
  if (score >= 280) return '1-100';
  if (score >= 260) return '100-1,000';
  if (score >= 240) return '1,000-5,000';
  if (score >= 220) return '5,000-10,000';
  if (score >= 200) return '10,000-25,000';
  if (score >= 180) return '25,000-50,000';
  if (score >= 160) return '50,000-1,00,000';
  if (score >= 140) return '1,00,000-2,00,000';
  if (score >= 120) return '2,00,000-3,00,000';
  if (score >= 100) return '3,00,000-5,00,000';
  return '5,00,000+';
}

/**
 * Calculate phase milestones
 */
function calculatePhaseMilestones(
  phase: string,
  subjectPlans: RepeaterSubjectImprovementPlan,
  psychology: RepeaterPsychologyProfile,
  phaseIndex: number
): RoadmapMilestone[] {
  const milestones: RoadmapMilestone[] = [];
  
  // Extract improvement areas from subject plans
  const allImprovementAreas = [
    ...subjectPlans.subjectPlans.mathematics.improvementAreas.slice(0, 2),
    ...subjectPlans.subjectPlans.physics.improvementAreas.slice(0, 2),
    ...subjectPlans.subjectPlans.chemistry.improvementAreas.slice(0, 2)
  ];
  
  // Distribute across phases (3-4 milestones per phase)
  const startIndex = phaseIndex * 3;
  const phaseAreas = allImprovementAreas.slice(startIndex, startIndex + 3);
  
  for (const area of phaseAreas) {
    // Determine subject from area name (simplified)
    let subject: 'Mathematics' | 'Physics' | 'Chemistry' = 'Mathematics';
    if (area.area.includes('Mechanics') || area.area.includes('Electro') || area.area.includes('Optics')) {
      subject = 'Physics';
    } else if (area.area.includes('Organic') || area.area.includes('Reaction') || area.area.includes('Compound')) {
      subject = 'Chemistry';
    }
    
    milestones.push({
      milestone: `Improve ${area.area} from ${area.currentLevel} to ${area.targetLevel}`,
      subject,
      expectedScoreImprovement: area.expectedScoreImpact,
      timeRequired: area.timeRequired,
      confidenceImpact: area.confidenceBuilding
    });
  }
  
  // Add quick wins in early phases
  if (phaseIndex === 0 && subjectPlans.quickWins.length > 0) {
    const quickWin = subjectPlans.quickWins[0];
    milestones.unshift({
      milestone: `Quick win: Master ${quickWin.chapter}`,
      subject: quickWin.subject,
      expectedScoreImprovement: quickWin.targetScore - quickWin.currentScore,
      timeRequired: quickWin.timeRequired,
      confidenceImpact: quickWin.confidenceBoost
    });
  }
  
  return milestones;
}

/**
 * Generate motivation tips
 */
function generateMotivationTips(
  phase: RoadmapPhase,
  psychology: RepeaterPsychologyProfile,
  phaseIndex: number
): string[] {
  const tips: string[] = [];
  
  if (phaseIndex === 0) {
    // Early phase
    tips.push('Focus on quick wins to build momentum');
    tips.push('Celebrate every small improvement');
    tips.push('Track your progress daily - see the growth');
    if (psychology.emotionalState.recoveryLevel === 'fragile') {
      tips.push('Remember: Recovery takes time, be patient with yourself');
    }
  } else if (phaseIndex === 1) {
    // Mid phase
    tips.push('You\'re making progress - keep the momentum going');
    tips.push('Review your improvement from Phase 1 to stay motivated');
    tips.push('Focus on one day at a time, one chapter at a time');
    if (psychology.psychologicalBarriers.comparisonTrap) {
      tips.push('Don\'t compare with others - focus on your own journey');
    }
  } else {
    // Later phase
    tips.push('You\'re in the final stretch - maintain consistency');
    tips.push('Trust your preparation - you\'ve come a long way');
    tips.push('Stay calm and focused - avoid last-minute panic');
  }
  
  // Psychology-specific tips
  if (psychology.psychologicalBarriers.burnoutRisk) {
    tips.push('Take regular breaks - avoid burnout');
    tips.push('Listen to your body - rest when needed');
  }
  
  if (psychology.psychologicalBarriers.selfDoubt) {
    tips.push('Remind yourself: You\'re capable of improvement');
    tips.push('Look at your progress - you\'ve improved from where you started');
  }
  
  return tips;
}

/**
 * Calculate success probability
 */
function calculateSuccessProbability(
  roadmap: RepeaterScoreImprovementRoadmap,
  psychology: RepeaterPsychologyProfile,
  signals: JEERepeaterSignalBands
): number {
  const scoreGap = roadmap.targetState.score - roadmap.currentState.score;
  const improvementNeeded = scoreGap / (300 - roadmap.currentState.score); // Normalized
  
  // Base probability from improvement needed
  let probability = 100 - (improvementNeeded * 100);
  
  // Adjust for emotional state
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    probability *= 0.8; // Lower probability if fragile
  } else if (psychology.emotionalState.recoveryLevel === 'stable' || psychology.emotionalState.recoveryLevel === 'strong') {
    probability *= 1.1; // Higher probability if stable
  }
  
  // Adjust for strategy effectiveness
  probability *= (signals.strategyEffectiveness / 100);
  
  // Adjust for motivation
  probability *= (signals.motivationLevel / 100);
  
  // Adjust for time available
  const monthsAvailable = roadmap.timeline.totalMonths;
  if (monthsAvailable < 3) {
    probability *= 0.7; // Less time = lower probability
  } else if (monthsAvailable >= 6) {
    probability *= 1.1; // More time = higher probability
  }
  
  return Math.min(95, Math.max(10, Math.round(probability)));
}

/**
 * Generate key insights
 */
function generateKeyInsights(
  roadmap: RepeaterScoreImprovementRoadmap,
  psychology: RepeaterPsychologyProfile,
  subjectPlans: RepeaterSubjectImprovementPlan
): string[] {
  const insights: string[] = [];
  
  // Score gap insight
  const scoreGap = roadmap.targetState.score - roadmap.currentState.score;
  insights.push(`You need to improve by ${Math.round(scoreGap)} marks (${Math.round((scoreGap / 300) * 100)}%) to reach your target rank.`);
  
  // Subject balance insight
  if (!subjectPlans.overallAssessment.balanced) {
    insights.push(`Focus on improving ${subjectPlans.overallAssessment.weakestSubject} while maintaining ${subjectPlans.overallAssessment.strongestSubject}.`);
  }
  
  // Quick wins insight
  if (subjectPlans.quickWins.length > 0) {
    insights.push(`You have ${subjectPlans.quickWins.length} quick wins available - start with these to build confidence.`);
  }
  
  // Psychology insight
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    insights.push('Your emotional recovery is key - focus on building confidence through small wins first.');
  } else if (psychology.emotionalState.recoveryLevel === 'stable' || psychology.emotionalState.recoveryLevel === 'strong') {
    insights.push('You have a strong emotional foundation - use this to push for significant improvements.');
  }
  
  // Time insight
  insights.push(`With ${roadmap.timeline.totalMonths} months available, consistent daily effort is crucial.`);
  
  return insights;
}

/**
 * Generate warning signs
 */
function generateWarningSigns(psychology: RepeaterPsychologyProfile): string[] {
  const signs: string[] = [];
  
  if (psychology.psychologicalBarriers.burnoutRisk) {
    signs.push('Feeling exhausted or demotivated for multiple days');
    signs.push('Unable to focus or retain information');
    signs.push('Physical symptoms: headaches, sleep issues, loss of appetite');
  }
  
  if (psychology.psychologicalBarriers.selfDoubt) {
    signs.push('Constant negative self-talk');
    signs.push('Avoiding difficult topics due to fear');
    signs.push('Feeling like giving up');
  }
  
  if (psychology.psychologicalBarriers.comparisonTrap) {
    signs.push('Constantly comparing with others');
    signs.push('Feeling inferior or inadequate');
    signs.push('Social media causing stress or demotivation');
  }
  
  signs.push('Score not improving despite consistent effort (may need strategy change)');
  signs.push('Missing mock tests or avoiding practice');
  
  return signs;
}

/**
 * Generate support strategies
 */
function generateSupportStrategies(psychology: RepeaterPsychologyProfile): string[] {
  const strategies: string[] = [];
  
  strategies.push('Talk to parents about your progress and challenges');
  strategies.push('Connect with other repeaters (online communities, study groups)');
  strategies.push('Seek guidance from teachers or mentors');
  
  if (psychology.emotionalState.recoveryLevel === 'fragile') {
    strategies.push('Consider counseling or therapy if emotional struggles persist');
    strategies.push('Join support groups for JEE repeaters');
  }
  
  if (psychology.psychologicalBarriers.burnoutRisk) {
    strategies.push('Take regular breaks and maintain work-life balance');
    strategies.push('Engage in hobbies or activities you enjoy');
  }
  
  strategies.push('Use study apps or tools to track progress and stay motivated');
  strategies.push('Celebrate milestones and achievements, no matter how small');
  
  return strategies;
}

/**
 * Main function: Generate repeater score improvement roadmap
 */
export function generateRepeaterScoreRoadmap(
  finalSignals: FinalSignals,
  psychology: RepeaterPsychologyProfile,
  subjectPlans: RepeaterSubjectImprovementPlan,
  timeAvailable: number = 6 // months until JEE
): RepeaterScoreImprovementRoadmap {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  
  // Current state
  const currentScore = signals.currentMockAverage || 150; // JEE Main: 0-300
  const currentRank = scoreToRank(currentScore);
  const subjectScores = calculateJEESubjectScores(finalSignals);
  
  // Target state (improve by 30-50%)
  const targetScore = Math.min(300, Math.round(currentScore * 1.4));
  const targetRank = scoreToRank(targetScore);
  
  // Subject breakdown for target (proportional improvement)
  const scoreImprovement = targetScore - currentScore;
  const subjectBreakdown = {
    mathematics: Math.round((subjectScores.Mathematics / 100) * 100 + (scoreImprovement * 0.4)),
    physics: Math.round((subjectScores.Physics / 100) * 100 + (scoreImprovement * 0.35)),
    chemistry: Math.round((subjectScores.Chemistry / 100) * 100 + (scoreImprovement * 0.25))
  };
  
  // Generate phases (divide time into 3-4 phases)
  const phasesPerMonth = 0.5; // 2 phases per month
  const totalPhases = Math.max(3, Math.min(6, Math.round(timeAvailable * phasesPerMonth)));
  const monthsPerPhase = timeAvailable / totalPhases;
  
  const phases: RoadmapPhase[] = [];
  let cumulativeScore = currentScore;
  
  for (let i = 0; i < totalPhases; i++) {
    const phaseStartMonth = Math.round(i * monthsPerPhase) + 1;
    const phaseEndMonth = Math.round((i + 1) * monthsPerPhase);
    const phaseName = `Month ${phaseStartMonth}${phaseEndMonth > phaseStartMonth ? `-${phaseEndMonth}` : ''}`;
    
    // Phase focus
    let focus = '';
    let emotionalGoal = '';
    if (i === 0) {
      focus = 'Foundation Building & Quick Wins';
      emotionalGoal = 'Build confidence through quick wins and small improvements';
    } else if (i === totalPhases - 1) {
      focus = 'Final Push & Rank Improvement';
      emotionalGoal = 'Maintain motivation and confidence for final exam';
    } else {
      focus = 'Strengthening & Advanced Topics';
      emotionalGoal = 'Maintain momentum and build on foundation';
    }
    
    // Calculate milestones
    const milestones = calculatePhaseMilestones(phaseName, subjectPlans, psychology, i);
    
    // Calculate cumulative score improvement
    const phaseImprovement = milestones.reduce((sum, m) => sum + m.expectedScoreImprovement, 0);
    cumulativeScore += phaseImprovement;
    
    // Motivation tips
    const motivationTips = generateMotivationTips({ phase: phaseName, focus, emotionalGoal, milestones: [], cumulativeScore: 0, cumulativeRank: '', motivationTips: [] }, psychology, i);
    
    phases.push({
      phase: `${phaseName}: ${focus}`,
      focus,
      emotionalGoal,
      milestones,
      cumulativeScore: Math.round(cumulativeScore),
      cumulativeRank: scoreToRank(cumulativeScore),
      motivationTips
    });
  }
  
  // Build roadmap
  const roadmap: RepeaterScoreImprovementRoadmap = {
    currentState: {
      score: Math.round(currentScore),
      rank: currentRank,
      subjectBreakdown: {
        mathematics: Math.round((subjectScores.Mathematics / 100) * 100),
        physics: Math.round((subjectScores.Physics / 100) * 100),
        chemistry: Math.round((subjectScores.Chemistry / 100) * 100)
      },
      emotionalState: psychology.emotionalState.recoveryLevel
    },
    targetState: {
      score: Math.round(targetScore),
      rank: targetRank,
      subjectBreakdown,
      realisticExpectation: psychology.emotionalState.recoveryLevel === 'fragile'
        ? 'Achievable with consistent effort and emotional stability'
        : 'Highly achievable with strategic preparation and consistent effort'
    },
    timeline: {
      totalMonths: timeAvailable,
      phases
    },
    successProbability: 0, // Will calculate below
    keyInsights: [], // Will generate below
    warningSigns: [], // Will generate below
    supportStrategies: [] // Will generate below
  };
  
  // Calculate success probability
  roadmap.successProbability = calculateSuccessProbability(roadmap, psychology, signals);
  
  // Generate insights, warning signs, support strategies
  roadmap.keyInsights = generateKeyInsights(roadmap, psychology, subjectPlans);
  roadmap.warningSigns = generateWarningSigns(psychology);
  roadmap.supportStrategies = generateSupportStrategies(psychology);
  
  return roadmap;
}


