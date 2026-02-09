/**
 * Context Builder for Engineering Path Stimulation (Year 4)
 * 
 * Maps analytics data to template variables for AI generation
 */

import { EngineeringAnalytics, EngineeringSignals } from './types';

export interface StudentProfileContext {
  // Basic info
  age: number;
  year: number;
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';
  
  // Profile summary (human-readable)
  studentProfile: string;
  
  // Financial
  financialPressure: 'high' | 'medium' | 'low';
  incomeUrgency: 'high' | 'medium' | 'low';
  familySupport: 'high' | 'medium' | 'low';
  financialReadiness: 'high' | 'medium' | 'low';
  
  // Execution
  executionReliability: 'high' | 'medium' | 'low';
  
  // Career clusters
  topClusters: string[];
  
  // Insight cards
  insightCards: Array<{
    card_id: string;
    score: number;
    band: 'high' | 'medium' | 'low';
    description: string;
  }>;
  
  // Strengths and weaknesses
  topStrengths: string[];
  topWeaknesses: string[];
  
  // Analytics signals (human-readable summary)
  analyticsSignals: string;
  
  // Subject scores (if available)
  subjectScores?: Array<{
    subject_name: string;
    score: number;
    readiness_level: 'beginner' | 'working' | 'strong';
  }>;
  
  // Tech skills (if available)
  currentTechSkills?: string[];
  
  // Alternative paths (for comparison)
  alternativePaths?: string[];
}

/**
 * Build student profile context from analytics
 */
export function buildStudentProfileContext(
  analytics: EngineeringAnalytics,
  signals: EngineeringSignals,
  age: number = 21
): StudentProfileContext {
  // Get insight card scores
  const cardMap = new Map(analytics.insight_cards.map(card => [card.card_id, card]));
  
  // Financial signals (infer from academic/cognitive indices)
  const financialPressure = inferFinancialPressure(signals);
  const incomeUrgency = inferIncomeUrgency(signals);
  const familySupport = inferFamilySupport(signals);
  
  // Execution signals (infer from academic indices)
  const executionReliability = scoreToLevel(
    analytics.academic_indices.academic_learning_stability_index || 0.5
  );
  
  // Top clusters
  const topClusters = analytics.top_clusters || [];
  
  // Strengths and weaknesses from insight cards
  const sortedCards = [...analytics.insight_cards].sort((a, b) => b.score - a.score);
  const topStrengths = sortedCards.slice(0, 3).map(card => card.card_id.replace(/_/g, ' '));
  const topWeaknesses = sortedCards.slice(-3).map(card => card.card_id.replace(/_/g, ' '));
  
  // Build human-readable profile summary
  const studentProfile = buildProfileSummary(analytics, signals);
  
  // Build analytics signals summary
  const analyticsSignals = buildAnalyticsSignalsSummary(analytics, signals);
  
  // Extract tech skills from subject scores (if available)
  const currentTechSkills = extractTechSkills(analytics.subject_scores, analytics.branch);
  
  return {
    age,
    year: analytics.year,
    branch: analytics.branch,
    studentProfile,
    financialPressure,
    incomeUrgency,
    familySupport,
    financialReadiness: scoreToLevel(
      analytics.academic_indices.academic_practical_application_index || 0.5
    ),
    executionReliability,
    topClusters,
    insightCards: analytics.insight_cards,
    topStrengths,
    topWeaknesses,
    analyticsSignals,
    subjectScores: analytics.subject_scores,
    currentTechSkills
  };
}

/**
 * Infer financial pressure from signals
 */
function inferFinancialPressure(signals: EngineeringSignals): 'high' | 'medium' | 'low' {
  // Use academic practical application as proxy (higher = more practical = may need income)
  const practical = signals.academic_practical_application_index || 0.5;
  if (practical >= 0.67) return 'high';
  if (practical >= 0.33) return 'medium';
  return 'low';
}

/**
 * Infer income urgency from signals
 */
function inferIncomeUrgency(signals: EngineeringSignals): 'high' | 'medium' | 'low' {
  // Similar to financial pressure
  return inferFinancialPressure(signals);
}

/**
 * Infer family support from signals
 */
function inferFamilySupport(signals: EngineeringSignals): 'high' | 'medium' | 'low' {
  // Use decision confidence as proxy (higher confidence = may have support)
  const confidence = signals.decision_confidence_index || 0.5;
  if (confidence >= 0.67) return 'high';
  if (confidence >= 0.33) return 'medium';
  return 'low';
}

/**
 * Convert score to level
 */
function scoreToLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.67) return 'high';
  if (score >= 0.33) return 'medium';
  return 'low';
}

/**
 * Build human-readable profile summary
 */
function buildProfileSummary(analytics: EngineeringAnalytics, signals: EngineeringSignals): string {
  const parts: string[] = [];
  
  // Financial
  const financialPressure = inferFinancialPressure(signals);
  if (financialPressure === 'high') {
    parts.push('high financial pressure');
  } else if (financialPressure === 'medium') {
    parts.push('moderate financial pressure');
  }
  
  // Execution
  const executionLevel = scoreToLevel(
    analytics.academic_indices.academic_learning_stability_index || 0.5
  );
  parts.push(`${executionLevel} execution reliability`);
  
  // Technical skills
  const problemSolving = scoreToLevel(
    analytics.academic_indices.academic_problem_solving_readiness_index || 0.5
  );
  parts.push(`${problemSolving} problem-solving ability`);
  
  // Top clusters
  if (analytics.top_clusters && analytics.top_clusters.length > 0) {
    parts.push(`strong alignment with ${analytics.top_clusters[0]} cluster`);
  }
  
  return parts.length > 0 
    ? parts.join(', ')
    : 'developing profile with emerging preferences';
}

/**
 * Build analytics signals summary
 */
function buildAnalyticsSignalsSummary(analytics: EngineeringAnalytics, signals: EngineeringSignals): string {
  const parts: string[] = [];
  
  // Top insight cards
  const topCards = analytics.insight_cards
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(card => `${card.card_id.replace(/_/g, ' ')} (${card.band})`);
  
  if (topCards.length > 0) {
    parts.push(`Top insights: ${topCards.join(', ')}`);
  }
  
  // Academic readiness
  const conceptual = scoreToLevel(analytics.academic_indices.academic_conceptual_readiness_index);
  const problemSolving = scoreToLevel(analytics.academic_indices.academic_problem_solving_readiness_index);
  parts.push(`Academic readiness: ${conceptual} conceptual, ${problemSolving} problem-solving`);
  
  // Cognitive strengths
  const analytical = scoreToLevel(analytics.cognitive_indices.analytical_thinking_index);
  parts.push(`Cognitive: ${analytical} analytical thinking`);
  
  return parts.join('. ');
}

/**
 * Extract tech skills from subject scores
 */
function extractTechSkills(
  subjectScores: EngineeringAnalytics['subject_scores'],
  branch: EngineeringAnalytics['branch']
): string[] {
  if (!subjectScores || subjectScores.length === 0) {
    return [];
  }
  
  // Map subject names to tech skills
  const skillMap: Record<string, string[]> = {
    'Programming': ['Programming', 'Algorithms'],
    'Data Structures': ['Data Structures', 'Algorithms'],
    'Algorithms': ['Algorithms', 'Problem Solving'],
    'Database': ['SQL', 'Database Design'],
    'Operating Systems': ['OS Concepts', 'Systems'],
    'Computer Networks': ['Networking', 'Systems'],
    'Machine Learning': ['ML', 'Python', 'Data Science'],
    'System Design': ['System Design', 'Architecture'],
    'Circuits': ['Circuit Design', 'Electronics'],
    'Embedded Systems': ['Embedded Systems', 'C/C++'],
    'VLSI': ['VLSI', 'Hardware Design'],
    'Power Systems': ['Power Systems', 'MATLAB', 'Simulink'],
    'Control Systems': ['Control Systems', 'PLC Programming', 'SCADA'],
    'Power Electronics': ['Power Electronics', 'Circuit Design'],
    'Electrical Machines': ['Electrical Machines', 'Motor Control'],
    'CAD': ['CAD', 'Design'],
    'Manufacturing': ['Manufacturing', 'Processes'],
  };
  
  const skills: string[] = [];
  for (const subject of subjectScores) {
    const mappedSkills = skillMap[subject.subject_name] || [subject.subject_name];
    skills.push(...mappedSkills);
  }
  
  return [...new Set(skills)]; // Remove duplicates
}

