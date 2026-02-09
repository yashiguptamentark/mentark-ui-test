/**
 * Engineering Career Stimulation Types
 * 
 * Types for engineering career path stimulation system
 */

export type EngineeringBranch = 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';

export interface EngineeringSignals {
  // Cognitive indices (from user_signal_indices)
  cognitive_structuring_index?: number;
  exploratory_thinking_index?: number;
  problem_solving_index?: number;
  pattern_recognition_index?: number;
  abstract_reasoning_index?: number;
  analytical_thinking_index?: number;
  decision_confidence_index?: number;
  
  // Academic indices (from user_academic_indices)
  academic_conceptual_readiness_index?: number;
  academic_problem_solving_readiness_index?: number;
  academic_practical_application_index?: number;
  academic_learning_stability_index?: number;
  academic_feedback_adaptability_index?: number;
  
  // Branch-specific signals (will be populated from database)
  [key: string]: number | undefined;
}

export interface EngineeringAnalytics {
  user_id?: string;
  branch: EngineeringBranch;
  year: number;
  
  // Cognitive indices
  cognitive_indices: {
    cognitive_structuring_index: number;
    exploratory_thinking_index: number;
    problem_solving_index: number;
    pattern_recognition_index: number;
    abstract_reasoning_index: number;
    analytical_thinking_index: number;
    decision_confidence_index: number;
  };
  
  // Academic indices
  academic_indices: {
    academic_conceptual_readiness_index: number;
    academic_problem_solving_readiness_index: number;
    academic_practical_application_index: number;
    academic_learning_stability_index: number;
    academic_feedback_adaptability_index: number;
  };
  
  // Subject scores (if available)
  subject_scores?: Array<{
    subject_name: string;
    score: number;
    readiness_level: 'beginner' | 'working' | 'strong';
  }>;
  
  // Insight cards (computed from signals)
  insight_cards: Array<{
    card_id: string;
    score: number;
    band: 'high' | 'medium' | 'low';
    description: string;
  }>;
  
  // Top clusters (career interest areas)
  top_clusters?: string[];
}

