/**
 * Year 2 AI Suggestions Generator
 * 
 * Focus: Skill Awareness & Exposure
 * - Topic exploration within selected branch
 * - Subject and concept exploration
 * - Interview preparation (early stage)
 */

import { SuggestionInput, AISuggestions } from '../aiSuggestions';

export interface Year2Suggestions extends AISuggestions {
  branchTopicExploration: {
    recommendedTopics: Array<{
      topic: string;
      subject: string;
      difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
      cognitiveAlignment: string[];
      prerequisites?: string[];
      learningPath: string[];
    }>;
    explorationMap: {
      subjects: string[];
      concepts: Array<{
        concept: string;
        subject: string;
      }>;
    };
    explanation: string;
  };
  interviewPreparation: {
    readinessScore: number;
    preparationRoadmap: {
      sixMonth: string[];
      oneYear: string[];
    };
    coreTopics: Array<{
      topic: string;
      priority: 'high' | 'medium' | 'low';
      reason: string;
    }>;
    practiceRecommendations: string[];
    mockInterviewSchedule: string[];
    explanation: string;
  };
}

/**
 * Generate Year 2 specific prompt
 */
export function generateYear2Prompt(input: SuggestionInput): string {
  const { academicIndices, cognitiveIndices, year, stream, specialization } = input;
  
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

  const streamLabel = stream ? stream.replace(/_/g, ' ').toUpperCase() : 'Engineering';
  const specializationLabel = specialization || 'General';

  return `You are an expert academic advisor for second-year engineering students. Generate personalized suggestions for a Year 2 student focused on skill awareness and exposure.

STUDENT PROFILE:
- Academic Year: Year 2 (Sophomore)
- Focus: Skill Awareness & Exposure
- Stream/Branch: ${streamLabel}
- Specialization: ${specializationLabel}

ACADEMIC READINESS SCORES (0-100%):
${academicScores || 'No academic data available'}

COGNITIVE & PSYCHOLOGICAL SCORES (0-100%):
${cognitiveScores || 'No cognitive data available'}

YEAR 2 FOCUS AREAS:
- Exploring different academic areas within their branch
- Identifying strengths and preferences
- Building specialized knowledge
- Starting interview preparation

YOUR TASK:
Generate comprehensive Year 2 guidance in these areas:

1. BRANCH TOPIC EXPLORATION
   - Recommend 6-8 topics within their selected branch (${streamLabel})
   - For each topic, provide:
     * Topic name and which subject it belongs to
     * Difficulty level (beginner/intermediate/advanced)
     * Cognitive alignment (which cognitive strengths support this topic)
     * Prerequisites (if any)
     * Learning path (sequence of concepts to master)
   - Create an exploration map showing:
     * All subjects available in Year 2 for their branch
     * Concepts within each subject
     * Relationships between concepts
   - Example: For CSE → "Data Structures & Algorithms" topic with concepts: Arrays → Stacks → Trees → Graphs

2. SUBJECT & CONCEPT EXPLORATION
   - Deep dive into branch-specific subjects and concepts
   - For each subject, provide:
     * Concept hierarchy
     * Learning progression paths
     * Concept difficulty mapping
   - Recommend which concepts to explore first based on:
     * Cognitive strengths
     * Academic readiness
     * Prerequisite dependencies

3. INTERVIEW PREPARATION (Early Stage)
   Analyze their interview readiness using cognitive signals:
   - decision_confidence_index → Interview confidence assessment
   - stress_resilience_index → Interview stress management
   - academic_problem_solving_readiness_index → Technical problem-solving readiness
   
   Provide:
   - Interview readiness score (0-100%)
   - Preparation roadmap:
     * 6-month preparation plan
     * 1-year comprehensive plan
   - Core topics to master (4-6 topics)
     * For each: priority, reason for importance
   - Practice problem recommendations (10-15 problems)
   - Mock interview schedule (when to start, frequency)

IMPORTANT:
- Focus on exploration within their selected branch
- Be specific to their stream/branch subjects
- Consider this is Year 2 - they're building on Year 1 foundations
- Interview prep should be early-stage, not intensive yet
- Make recommendations actionable and progressive

Return your response as valid JSON matching this structure:
{
  "topicExploration": {
    "recommendedTopics": ["topic 1", "topic 2", "topic 3"],
    "explanation": "2-3 sentence explanation"
  },
  "branchTopicExploration": {
    "recommendedTopics": [
      {
        "topic": "Data Structures",
        "subject": "Data Structures & Algorithms",
        "difficultyLevel": "intermediate",
        "cognitiveAlignment": ["analytical_thinking", "cognitive_structuring"],
        "prerequisites": ["Programming Basics"],
        "learningPath": ["Arrays", "Linked Lists", "Stacks", "Trees"]
      }
    ],
    "explorationMap": {
      "subjects": ["Subject 1", "Subject 2"],
      "concepts": [
        {
          "concept": "Concept name",
          "subject": "Subject name"
        }
      ]
    },
    "explanation": "2-3 sentence explanation"
  },
  "studyPattern": {
    "preferredApproach": "Main study pattern",
    "recommendations": ["rec 1", "rec 2"],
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
  "interviewPreparation": {
    "readinessScore": 65,
    "preparationRoadmap": {
      "sixMonth": ["Month 1-2: Core concepts", "Month 3-4: Problem solving"],
      "oneYear": ["Months 1-6: Foundation", "Months 7-12: Advanced topics"]
    },
    "coreTopics": [
      {
        "topic": "Topic name",
        "priority": "high",
        "reason": "Reason for importance"
      }
    ],
    "practiceRecommendations": ["Practice rec 1", "Practice rec 2"],
    "mockInterviewSchedule": ["Start in month 3", "Weekly practice"],
    "explanation": "2-3 sentence explanation"
  }
}`;
}




