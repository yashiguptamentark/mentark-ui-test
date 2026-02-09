/**
 * Year 1 AI Suggestions Generator
 * 
 * Focus: Learning & Adjustment
 * - Subject areas to explore (no branch-specific subjects yet)
 * - Interest and disinterest analysis
 * - How to study for engineering tests based on cognitive signals
 * - Study plan generation
 * - Subject options for first-year students
 */

import { SuggestionInput, AISuggestions } from '../aiSuggestions';

export interface Year1Suggestions extends AISuggestions {
  subjectExploration: {
    recommendedSubjects: Array<{
      name: string;
      interestScore: number;
      reason: string;
      cognitiveAlignment: string[];
    }>;
    disinterestedSubjects?: Array<{
      name: string;
      reason: string;
    }>;
    explanation: string;
  };
  engineeringTestStudyStrategy: {
    studyMethod: string;
    timeline: {
      threeMonth: string;
      sixMonth: string;
      oneYear: string;
    };
    weeklySchedule: {
      structure: string;
      hoursPerDay: number;
      subjects: Array<{
        subject: string;
        hours: number;
        priority: 'high' | 'medium' | 'low';
      }>;
    };
    revisionSchedule: string;
    explanation: string;
  };
  scoreImprovementPlan: {
    currentEstimatedScore: number;
    targetScore: number;
    improvementAreas: Array<{
      area: string;
      currentLevel: string;
      actionItems: string[];
    }>;
    timeline: string;
    explanation: string;
  };
}

/**
 * Generate Year 1 specific prompt
 */
export function generateYear1Prompt(input: SuggestionInput): string {
  const { academicIndices, cognitiveIndices, year, stream, specialization } = input;
  
  // Format scores
  const academicScores = Object.entries(academicIndices)
    .map(([key, value]) => {
      const displayName = key.replace(/academic_|_index/g, '').replace(/_/g, ' ');
      return `- ${displayName}: ${Math.round(value * 100)}%`;
    })
    .join('\n');

  const cognitiveScores = Object.entries(cognitiveIndices)
    .map(([key, value]) => {
      const displayName = key.replace(/_index/g, '').replace(/_/g, ' ');
      return `- ${displayName}: ${Math.round(value * 100)}%`;
    })
    .join('\n');

  // Identify cognitive strengths
  const topCognitive = Object.entries(cognitiveIndices)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([key]) => key.replace(/_index/g, '').replace(/_/g, ' '));

  return `You are an expert academic advisor for first-year engineering students. Generate personalized suggestions for a Year 1 student who is in the learning and adjustment phase.

STUDENT PROFILE:
- Academic Year: Year 1 (Freshman)
- Focus: Learning & Adjustment
- Stream: ${stream || 'Engineering (General)'}
- Specialization: ${specialization || 'Not selected yet'}

ACADEMIC READINESS SCORES (0-100%):
${academicScores || 'No academic data available'}

COGNITIVE & PSYCHOLOGICAL SCORES (0-100%):
${cognitiveScores || 'No cognitive data available'}

TOP COGNITIVE STRENGTHS:
${topCognitive.join(', ') || 'Not specified'}

YEAR 1 FOCUS AREAS:
- Building foundational learning habits
- Developing study strategies
- Understanding your learning style

YOUR TASK:
Generate comprehensive Year 1 guidance in these 5 areas:

1. SUBJECT EXPLORATION
   - Recommend 5-7 general engineering subjects for first-year students (Math, Physics, Chemistry, Programming Basics, Engineering Drawing)
   - For each subject, provide:
     * Interest score (0-100%) based on cognitive alignment
     * Reason why this subject matches their cognitive profile
     * Which cognitive strengths align with this subject
   - Identify any subjects they might find disinteresting (with reasons)
   - Example: High analytical thinking → Math interest score 85%
   - Example: High exploratory thinking → Programming interest score 80%

2. INTEREST AND DISINTEREST ANALYSIS
   - Analyze which subjects align with their cognitive strengths
   - Explain the cognitive basis for interest/disinterest
   - Map cognitive signals to subject preferences:
     * High exploratory_thinking → Diverse subjects (Programming, Design)
     * High analytical_thinking → Math-heavy subjects (Mathematics, Physics)
     * High creative_problem_solving → Design-oriented subjects (Engineering Drawing, Design)
     * High stress_resilience → Challenging subjects (Advanced Math, Physics)

3. ENGINEERING TEST STUDY STRATEGY
   Based on their cognitive signals, provide:
   - Study method recommendation:
     * learning_adaptability_index → Study method (visual, auditory, kinesthetic, mixed)
     * stress_resilience_index → Exam preparation timeline intensity
     * cognitive_structuring_index → Study schedule structure (structured vs flexible)
     * academic_learning_stability_index → Revision frequency
   - Timeline recommendations:
     * 3-month intensive prep plan
     * 6-month balanced prep plan
     * 1-year comprehensive prep plan
   - Weekly study schedule with:
     * Daily structure and hours
     * Subject-wise time allocation
     * Priority levels for each subject
   - Revision schedule based on learning stability

4. ENGINEERING SCORE IMPROVEMENT PLAN
   - Estimate current engineering exam score potential (0-100%)
   - Set realistic target score based on cognitive strengths
   - Identify 3-4 improvement areas with:
     * Current level assessment
     * Specific action items
   - Provide timeline for improvement
   - Combine academic readiness with cognitive strengths for actionable steps

5. SUBJECT OPTIONS & STUDY PLANS
   Show available first-year subjects and create study plans:
   - Mathematics (Calculus, Linear Algebra, Discrete Math)
   - Physics (Mechanics, Thermodynamics, Waves)
   - Chemistry (Organic, Inorganic, Physical)
   - Basic Programming (C/C++, Python basics)
   - Engineering Drawing & CAD
   For each subject:
   - Difficulty level
   - Recommended study sequence
   - Time allocation per week
   - Prerequisites

IMPORTANT:
- Be specific and actionable
- Reference actual cognitive scores
- Make recommendations that build on cognitive strengths
- Consider this is Year 1 - focus on foundations
- No branch-specific subjects yet (general engineering subjects only)

Return your response as valid JSON matching this structure:
{
  "topicExploration": {
    "recommendedTopics": ["topic 1", "topic 2", "topic 3", "topic 4"],
    "explanation": "2-3 sentence explanation"
  },
  "subjectExploration": {
    "recommendedSubjects": [
      {
        "name": "Mathematics",
        "interestScore": 85,
        "reason": "Your high analytical thinking (75%) aligns perfectly with mathematical reasoning",
        "cognitiveAlignment": ["analytical_thinking", "cognitive_structuring"]
      }
    ],
    "disinterestedSubjects": [
      {
        "name": "Subject name",
        "reason": "Reason for lower interest"
      }
    ],
    "explanation": "2-3 sentence explanation"
  },
  "studyPattern": {
    "preferredApproach": "Visual-spatial learning with structured schedules",
    "recommendations": ["rec 1", "rec 2", "rec 3"],
    "explanation": "2-3 sentence explanation"
  },
  "subjectRecommendations": {
    "subjects": [
      {
        "name": "Subject name",
        "reason": "Why this subject fits",
        "priority": "high"
      }
    ],
    "explanation": "2-3 sentence explanation"
  },
  "yearSpecificGuidance": {
    "focusAreas": ["focus 1", "focus 2", "focus 3"],
    "actionItems": ["action 1", "action 2", "action 3", "action 4"],
    "explanation": "2-3 sentence explanation"
  },
  "engineeringTestStudyStrategy": {
    "studyMethod": "Structured visual-spatial approach",
    "timeline": {
      "threeMonth": "3-month plan description",
      "sixMonth": "6-month plan description",
      "oneYear": "1-year plan description"
    },
    "weeklySchedule": {
      "structure": "Daily structure description",
      "hoursPerDay": 6,
      "subjects": [
        {
          "subject": "Mathematics",
          "hours": 2,
          "priority": "high"
        }
      ]
    },
    "revisionSchedule": "Revision frequency and schedule",
    "explanation": "2-3 sentence explanation"
  },
  "scoreImprovementPlan": {
    "currentEstimatedScore": 65,
    "targetScore": 80,
    "improvementAreas": [
      {
        "area": "Problem Solving",
        "currentLevel": "Working (60%)",
        "actionItems": ["Practice 10 problems daily", "Focus on weak areas"]
      }
    ],
    "timeline": "6-month improvement timeline",
    "explanation": "2-3 sentence explanation"
  }
}`;
}




