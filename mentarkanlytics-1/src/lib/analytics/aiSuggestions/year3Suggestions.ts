/**
 * Year 3 AI Suggestions Generator
 * 
 * Focus: Refinement & Specialization
 * - Skill improvement
 * - Concept polishing
 * - Subject interest analysis
 * - In-depth knowledge building
 * - Internship preparation and application strategy
 */

import { SuggestionInput, AISuggestions } from '../aiSuggestions';

export interface Year3Suggestions extends AISuggestions {
  skillImprovement: {
    skillGapAnalysis: Array<{
      skill: string;
      currentLevel: string;
      targetLevel: string;
      priority: 'high' | 'medium' | 'low';
      improvementPlan: string[];
    }>;
    prioritySkills: string[];
    explanation: string;
  };
  conceptPolishing: {
    conceptsToPolish: Array<{
      concept: string;
      subject: string;
      currentUnderstanding: number;
      targetUnderstanding: number;
      polishingRoadmap: string[];
    }>;
    explanation: string;
  };
  subjectInterestAnalysis: {
    interestMap: Array<{
      subject: string;
      interestScore: number;
      performanceScore: number;
      alignment: 'high' | 'medium' | 'low';
      careerAlignment: string[];
    }>;
    topInterests: string[];
    explanation: string;
  };
  internshipPreparation: {
    readinessScore: number;
    requiredSkills: Array<{
      skill: string;
      status: 'strong' | 'working' | 'needs_improvement';
      actionItems: string[];
    }>;
    preparationTimeline: {
      threeMonth: string[];
      sixMonth: string[];
    };
    applicationStrategy: {
      companyTargeting: string;
      resumeBuilding: string[];
      applicationTimeline: string;
      followUpStrategy: string;
    };
    explanation: string;
  };
}

/**
 * Generate Year 3 specific prompt
 */
export function generateYear3Prompt(input: SuggestionInput): string {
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

  return `You are an expert academic advisor for third-year engineering students. Generate personalized suggestions for a Year 3 student focused on refinement and specialization.

STUDENT PROFILE:
- Academic Year: Year 3 (Junior)
- Focus: Refinement & Specialization
- Stream/Branch: ${streamLabel}
- Specialization: ${specializationLabel}

ACADEMIC READINESS SCORES (0-100%):
${academicScores || 'No academic data available'}

COGNITIVE & PSYCHOLOGICAL SCORES (0-100%):
${cognitiveScores || 'No cognitive data available'}

YEAR 3 FOCUS AREAS:
- Deepening expertise in chosen areas
- Applying knowledge to complex problems
- Preparing for advanced coursework
- Internship preparation and applications

YOUR TASK:
Generate comprehensive Year 3 guidance in these areas:

1. SKILL IMPROVEMENT
   Analyze academic signals to identify skills needing improvement:
   - Identify 4-6 skills that need development
   - For each skill:
     * Current level (beginner/working/strong)
     * Target level
     * Priority (high/medium/low) based on branch requirements
     * Improvement plan with 3-4 specific action items
   - Map skills to branch-specific requirements
   - Provide targeted improvement strategies

2. CONCEPT POLISHING
   - Identify 5-7 concepts that need deeper understanding
   - For each concept:
     * Current understanding score (0-100%)
     * Target understanding score
     * Polishing roadmap with specific steps
   - Focus on concepts from subjects the student has interest in
   - Provide concept-specific improvement strategies

3. SUBJECT INTEREST ANALYSIS
   Combine academic performance with cognitive preferences:
   - Create interest map for all Year 3 subjects:
     * Interest score (based on cognitive alignment)
     * Performance score (based on academic readiness)
     * Alignment level (high/medium/low)
     * Career alignment (which careers this subject supports)
   - Identify top 3-4 subjects of interest
   - Provide career alignment suggestions

4. IN-DEPTH KNOWLEDGE BUILDING
   Guide students to gain deep expertise:
   - Identify strong subjects from academic signals
   - Recommend advanced topics within those subjects
   - Create learning paths for specialization
   - Suggest research opportunities
   - Provide project suggestions

5. INTERNSHIP PREPARATION
   Analyze readiness for internship applications:
   - Calculate internship readiness score (0-100%)
   - Required skills checklist:
     * For each skill: status (strong/working/needs_improvement)
     * Action items to improve each skill
   - Preparation timeline:
     * 3-month intensive prep plan
     * 6-month comprehensive plan
   - Application strategy:
     * Company targeting strategy (based on cognitive signals)
     * Resume building guide (what to highlight)
     * Application timeline (when to apply)
     * Follow-up strategies

IMPORTANT:
- Focus on specialization and depth
- Be specific to their branch and specialization
- Consider this is Year 3 - they should have strong foundations
- Internship prep should be practical and actionable
- Reference actual scores and strengths

Return your response as valid JSON matching this structure:
{
  "topicExploration": {
    "recommendedTopics": ["topic 1", "topic 2"],
    "explanation": "2-3 sentence explanation"
  },
  "skillImprovement": {
    "skillGapAnalysis": [
      {
        "skill": "Skill name",
        "currentLevel": "working",
        "targetLevel": "strong",
        "priority": "high",
        "improvementPlan": ["Action 1", "Action 2"]
      }
    ],
    "prioritySkills": ["Skill 1", "Skill 2"],
    "explanation": "2-3 sentence explanation"
  },
  "conceptPolishing": {
    "conceptsToPolish": [
      {
        "concept": "Concept name",
        "subject": "Subject name",
        "currentUnderstanding": 65,
        "targetUnderstanding": 85,
        "polishingRoadmap": ["Step 1", "Step 2"]
      }
    ],
    "explanation": "2-3 sentence explanation"
  },
  "subjectInterestAnalysis": {
    "interestMap": [
      {
        "subject": "Subject name",
        "interestScore": 85,
        "performanceScore": 75,
        "alignment": "high",
        "careerAlignment": ["Career 1", "Career 2"]
      }
    ],
    "topInterests": ["Subject 1", "Subject 2"],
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
  "internshipPreparation": {
    "readinessScore": 70,
    "requiredSkills": [
      {
        "skill": "Skill name",
        "status": "working",
        "actionItems": ["Action 1", "Action 2"]
      }
    ],
    "preparationTimeline": {
      "threeMonth": ["Month 1: Skill building", "Month 2: Projects"],
      "sixMonth": ["Months 1-3: Foundation", "Months 4-6: Application prep"]
    },
    "applicationStrategy": {
      "companyTargeting": "Target strategy",
      "resumeBuilding": ["Resume tip 1", "Resume tip 2"],
      "applicationTimeline": "Timeline description",
      "followUpStrategy": "Follow-up strategy"
    },
    "explanation": "2-3 sentence explanation"
  }
}`;
}




