/**
 * Year 4 AI Suggestions Generator
 * 
 * Focus: Readiness & Application
 * - Job security analysis
 * - Study plan for job preparation
 * - Interview readiness
 * - Masters program analysis
 * - Further studies pathway
 */

import { SuggestionInput, AISuggestions } from '../aiSuggestions';

export interface Year4Suggestions extends AISuggestions {
  jobSecurityAnalysis: {
    readinessScore: number;
    industryAlignment: {
      aligned: string[];
      partiallyAligned: string[];
      gaps: string[];
    };
    competitivePositioning: string;
    marketDemandVsSkills: {
      inDemand: string[];
      needsImprovement: string[];
    };
    explanation: string;
  };
  jobPreparationStudyPlan: {
    prioritySkills: Array<{
      skill: string;
      priority: 'high' | 'medium' | 'low';
      studyResources: string[];
    }>;
    studyRoadmap: {
      sixMonth: string[];
      oneYear: string[];
    };
    resourceRecommendations: string[];
    practiceSchedule: string;
    explanation: string;
  };
  interviewReadiness: {
    technicalReadiness: {
      score: number;
      strengths: string[];
      weaknesses: string[];
    };
    behavioralReadiness: {
      score: number;
      competencies: string[];
      improvementAreas: string[];
    };
    mockInterviewRecommendations: string[];
    commonQuestionsByRole: Array<{
      role: string;
      questions: string[];
    }>;
    explanation: string;
  };
  mastersProgramAnalysis: {
    readinessScore: number;
    recommendedPrograms: Array<{
      program: string;
      institutionType: string;
      fitScore: number;
      reason: string;
    }>;
    applicationTimeline: string;
    prerequisites: Array<{
      requirement: string;
      status: 'met' | 'pending' | 'missing';
    }>;
    researchAreaSuggestions: string[];
    explanation: string;
  };
  furtherStudiesPathway: {
    programRecommendations: Array<{
      program: string;
      type: 'Masters' | 'PhD' | 'MBA' | 'Specialized';
      fitScore: number;
      careerImpact: string;
    }>;
    applicationRoadmap: string[];
    scholarshipOpportunities: string[];
    explanation: string;
  };
}

/**
 * Generate Year 4 specific prompt
 */
export function generateYear4Prompt(input: SuggestionInput): string {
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

  return `You are an expert academic and career advisor for fourth-year engineering students. Generate personalized suggestions for a Year 4 student focused on readiness and application.

STUDENT PROFILE:
- Academic Year: Year 4 (Senior)
- Focus: Readiness & Application
- Stream/Branch: ${streamLabel}
- Specialization: ${specializationLabel}

ACADEMIC READINESS SCORES (0-100%):
${academicScores || 'No academic data available'}

COGNITIVE & PSYCHOLOGICAL SCORES (0-100%):
${cognitiveScores || 'No cognitive data available'}

YEAR 4 FOCUS AREAS:
- Demonstrating mastery of concepts
- Applying knowledge to real-world contexts
- Preparing for professional challenges
- Making decisions about further studies

YOUR TASK:
Generate comprehensive Year 4 guidance in these areas:

1. JOB SECURITY ANALYSIS
   Comprehensive analysis of job market readiness:
   - Calculate job market readiness score (0-100%)
   - Industry alignment analysis:
     * Skills aligned with industry needs
     * Skills partially aligned
     * Skill gaps that need addressing
   - Competitive positioning (how they compare to peers)
   - Market demand vs skills matrix:
     * Skills in high demand
     * Skills needing improvement

2. JOB PREPARATION STUDY PLAN
   What to study to secure a job:
   - Priority skills to master (5-7 skills):
     * Priority level (high/medium/low)
     * Study resources for each skill
   - Study roadmap:
     * 6-month intensive plan
     * 1-year comprehensive plan
   - Resource recommendations (books, courses, platforms)
   - Practice schedule (how to practice each skill)

3. INTERVIEW READINESS
   Comprehensive interview preparation:
   - Technical interview readiness:
     * Score (0-100%)
     * Technical strengths
     * Technical weaknesses
   - Behavioral interview readiness:
     * Score (0-100%)
     * Behavioral competencies (teamwork, leadership, etc.)
     * Areas needing improvement
   - Mock interview recommendations (frequency, topics)
   - Common interview questions by role (provide 5-7 roles relevant to their branch)

4. MASTERS PROGRAM ANALYSIS
   Determine if student should pursue further studies:
   - Calculate masters readiness score (0-100%) based on:
     * academic_conceptual_readiness_index → Research capability
     * academic_problem_solving_readiness_index → Advanced problem-solving
     * exploratory_thinking_index → Research interest
   - Recommend 4-5 programs:
     * Program name and type
     * Institution type (research/university)
     * Fit score (0-100%)
     * Reason for recommendation
   - Application timeline (when to apply)
   - Prerequisites checklist (what's met, pending, missing)
   - Research area suggestions (based on their interests)

5. FURTHER STUDIES PATHWAY
   Guide students on advanced education options:
   - Program recommendations (Masters, PhD, MBA, Specialized):
     * Program name and type
     * Fit score (0-100%)
     * Career impact analysis
   - Application roadmap (step-by-step guide)
   - Scholarship opportunities (types and how to apply)
   - Analysis of career impact for each option

IMPORTANT:
- Focus on application and career readiness
- Be specific to their branch and specialization
- Consider this is Year 4 - they should be near graduation
- Make recommendations actionable and time-bound
- Reference actual scores and provide realistic assessments

Return your response as valid JSON matching this structure:
{
  "topicExploration": {
    "recommendedTopics": ["topic 1", "topic 2"],
    "explanation": "2-3 sentence explanation"
  },
  "jobSecurityAnalysis": {
    "readinessScore": 75,
    "industryAlignment": {
      "aligned": ["Skill 1", "Skill 2"],
      "partiallyAligned": ["Skill 3"],
      "gaps": ["Skill 4"]
    },
    "competitivePositioning": "Positioning description",
    "marketDemandVsSkills": {
      "inDemand": ["Skill 1", "Skill 2"],
      "needsImprovement": ["Skill 3"]
    },
    "explanation": "2-3 sentence explanation"
  },
  "jobPreparationStudyPlan": {
    "prioritySkills": [
      {
        "skill": "Skill name",
        "priority": "high",
        "studyResources": ["Resource 1", "Resource 2"]
      }
    ],
    "studyRoadmap": {
      "sixMonth": ["Month 1-2: Core skills", "Month 3-6: Advanced"],
      "oneYear": ["Months 1-6: Foundation", "Months 7-12: Specialization"]
    },
    "resourceRecommendations": ["Resource 1", "Resource 2"],
    "practiceSchedule": "Practice schedule description",
    "explanation": "2-3 sentence explanation"
  },
  "interviewReadiness": {
    "technicalReadiness": {
      "score": 75,
      "strengths": ["Strength 1", "Strength 2"],
      "weaknesses": ["Weakness 1"]
    },
    "behavioralReadiness": {
      "score": 70,
      "competencies": ["Competency 1", "Competency 2"],
      "improvementAreas": ["Area 1"]
    },
    "mockInterviewRecommendations": ["Rec 1", "Rec 2"],
    "commonQuestionsByRole": [
      {
        "role": "Role name",
        "questions": ["Question 1", "Question 2"]
      }
    ],
    "explanation": "2-3 sentence explanation"
  },
  "mastersProgramAnalysis": {
    "readinessScore": 80,
    "recommendedPrograms": [
      {
        "program": "Program name",
        "institutionType": "Research University",
        "fitScore": 85,
        "reason": "Reason for fit"
      }
    ],
    "applicationTimeline": "Timeline description",
    "prerequisites": [
      {
        "requirement": "Requirement name",
        "status": "met"
      }
    ],
    "researchAreaSuggestions": ["Area 1", "Area 2"],
    "explanation": "2-3 sentence explanation"
  },
  "furtherStudiesPathway": {
    "programRecommendations": [
      {
        "program": "Program name",
        "type": "Masters",
        "fitScore": 85,
        "careerImpact": "Career impact description"
      }
    ],
    "applicationRoadmap": ["Step 1", "Step 2"],
    "scholarshipOpportunities": ["Scholarship 1", "Scholarship 2"],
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
  }
}`;
}




