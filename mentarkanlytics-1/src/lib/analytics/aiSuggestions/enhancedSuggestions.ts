/**
 * Enhanced AI Suggestions Generator
 * 
 * Year-specific AI-powered analytics that integrates with the academic analysis system.
 * Provides comprehensive suggestions based on year, branch, and cognitive/academic signals.
 */

import { generateYear1Prompt, Year1Suggestions } from './year1Suggestions';
import { generateYear2Prompt, Year2Suggestions } from './year2Suggestions';
import { generateYear3Prompt, Year3Suggestions } from './year3Suggestions';
import { generateYear4Prompt, Year4Suggestions } from './year4Suggestions';
import { getYearContext } from '../config/yearContext';
import { logger } from '@/lib/utils/logger';

export interface EnhancedSuggestionInput {
  academicIndices: Record<string, number>;
  cognitiveIndices: Record<string, number>;
  year: 1 | 2 | 3 | 4;
  stream: string | null;
  specialization: string | null;
}

export type EnhancedSuggestions = Year1Suggestions | Year2Suggestions | Year3Suggestions | Year4Suggestions;

/**
 * Generate enhanced AI suggestions based on year
 */
export async function generateEnhancedAISuggestions(
  input: EnhancedSuggestionInput
): Promise<EnhancedSuggestions> {
  const yearConfig = getYearContext(input.year);
  
  // Build suggestion input compatible with year-specific generators
  const suggestionInput = {
    academicIndices: input.academicIndices,
    cognitiveIndices: input.cognitiveIndices,
    year: input.year,
    stream: input.stream,
    specialization: input.specialization,
    yearEmphasis: yearConfig.emphasis,
    focusAreas: yearConfig.focusAreas,
  };
  
  // Generate year-specific prompt
  let prompt: string;
  switch (input.year) {
    case 1:
      prompt = generateYear1Prompt(suggestionInput);
      break;
    case 2:
      prompt = generateYear2Prompt(suggestionInput);
      break;
    case 3:
      prompt = generateYear3Prompt(suggestionInput);
      break;
    case 4:
      prompt = generateYear4Prompt(suggestionInput);
      break;
    default:
      throw new Error(`Invalid year: ${input.year}`);
  }
  
  // Call OpenAI API
  // Updated: Replaced gpt-4-turbo with gpt-4o
  const models = ['gpt-4o', 'gpt-4o-mini'];
  
  for (const model of models) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY || ''}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: `You are an expert academic and career advisor for engineering students. Generate personalized, actionable suggestions based on the student's academic and cognitive profile. Return ONLY valid JSON, no markdown, no explanations. The JSON must match the exact structure requested in the prompt.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 4000, // Increased for comprehensive suggestions
          // Note: response_format may not be supported by all models
        })
      });

      if (!response.ok) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI API error with all models');
          return getDefaultSuggestions(input.year, suggestionInput) as EnhancedSuggestions;
        }
        continue;
      }

      const data = await response.json();
      const rawText = data.choices?.[0]?.message?.content;
      
      if (!rawText) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI returned empty response');
          return getDefaultSuggestions(input.year, suggestionInput) as EnhancedSuggestions;
        }
        continue;
      }

      // Parse JSON response
      let parsed: any;
      try {
        parsed = JSON.parse(rawText);
      } catch (parseError) {
        // Try to extract JSON from markdown code blocks
        const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/) || rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[1] || jsonMatch[0]);
        } else {
          throw new Error('No valid JSON found in response');
        }
      }
      
      // Validate and return
      return validateAndFixSuggestions(parsed, input.year, suggestionInput) as EnhancedSuggestions;
      
    } catch (error) {
      logger.error(`Error with model ${model}`, error as Error);
      if (model === models[models.length - 1]) {
        return getDefaultSuggestions(input.year, suggestionInput) as EnhancedSuggestions;
      }
      continue;
    }
  }
  
  return getDefaultSuggestions(input.year, suggestionInput) as EnhancedSuggestions;
}

/**
 * Validate and fix suggestions structure
 */
function validateAndFixSuggestions(
  parsed: any,
  year: 1 | 2 | 3 | 4,
  input: any
): EnhancedSuggestions {
  // Base structure that all years share
  const base = {
    topicExploration: {
      recommendedTopics: Array.isArray(parsed.topicExploration?.recommendedTopics)
        ? parsed.topicExploration.recommendedTopics.slice(0, 6)
        : [],
      explanation: parsed.topicExploration?.explanation || 'Explore topics aligned with your cognitive strengths.',
    },
    studyPattern: {
      preferredApproach: parsed.studyPattern?.preferredApproach || 'Structured learning approach',
      recommendations: Array.isArray(parsed.studyPattern?.recommendations)
        ? parsed.studyPattern.recommendations.slice(0, 4)
        : [],
      explanation: parsed.studyPattern?.explanation || 'Personalized study approach based on your cognitive profile.',
    },
    subjectRecommendations: {
      subjects: Array.isArray(parsed.subjectRecommendations?.subjects)
        ? parsed.subjectRecommendations.subjects.slice(0, 6)
        : [],
      explanation: parsed.subjectRecommendations?.explanation || 'Subjects aligned with your strengths and interests.',
    },
    yearSpecificGuidance: {
      focusAreas: Array.isArray(parsed.yearSpecificGuidance?.focusAreas)
        ? parsed.yearSpecificGuidance.focusAreas.slice(0, 4)
        : [],
      actionItems: Array.isArray(parsed.yearSpecificGuidance?.actionItems)
        ? parsed.yearSpecificGuidance.actionItems.slice(0, 5)
        : [],
      explanation: parsed.yearSpecificGuidance?.explanation || 'Year-specific guidance tailored to your profile.',
    },
  };
  
  // Add year-specific fields
  switch (year) {
    case 1:
      return {
        ...base,
        subjectExploration: {
          recommendedSubjects: Array.isArray(parsed.subjectExploration?.recommendedSubjects)
            ? parsed.subjectExploration.recommendedSubjects.slice(0, 7)
            : [],
          disinterestedSubjects: Array.isArray(parsed.subjectExploration?.disinterestedSubjects)
            ? parsed.subjectExploration.disinterestedSubjects
            : [],
          explanation: parsed.subjectExploration?.explanation || 'Subjects to explore in your first year.',
        },
        engineeringTestStudyStrategy: parsed.engineeringTestStudyStrategy || getDefaultYear1StudyStrategy(),
        scoreImprovementPlan: parsed.scoreImprovementPlan || getDefaultYear1ScorePlan(),
      } as Year1Suggestions;
      
    case 2:
      return {
        ...base,
        branchTopicExploration: parsed.branchTopicExploration || getDefaultYear2TopicExploration(),
        interviewPreparation: parsed.interviewPreparation || getDefaultYear2InterviewPrep(),
      } as Year2Suggestions;
      
    case 3:
      return {
        ...base,
        skillImprovement: parsed.skillImprovement || getDefaultYear3SkillImprovement(),
        conceptPolishing: parsed.conceptPolishing || getDefaultYear3ConceptPolishing(),
        subjectInterestAnalysis: parsed.subjectInterestAnalysis || getDefaultYear3InterestAnalysis(),
        internshipPreparation: parsed.internshipPreparation || getDefaultYear3InternshipPrep(),
      } as Year3Suggestions;
      
    case 4:
      return {
        ...base,
        jobSecurityAnalysis: parsed.jobSecurityAnalysis || getDefaultYear4JobSecurity(),
        jobPreparationStudyPlan: parsed.jobPreparationStudyPlan || getDefaultYear4StudyPlan(),
        interviewReadiness: parsed.interviewReadiness || getDefaultYear4InterviewReadiness(),
        mastersProgramAnalysis: parsed.mastersProgramAnalysis || getDefaultYear4Masters(),
        furtherStudiesPathway: parsed.furtherStudiesPathway || getDefaultYear4FurtherStudies(),
      } as Year4Suggestions;
      
    default:
      return base as any;
  }
}

/**
 * Get default suggestions when API fails
 */
function getDefaultSuggestions(year: 1 | 2 | 3 | 4, input: any): EnhancedSuggestions {
  const base = {
    topicExploration: {
      recommendedTopics: [],
      explanation: 'Suggestions are being generated. Please try again later.',
    },
    studyPattern: {
      preferredApproach: 'Structured learning approach',
      recommendations: [],
      explanation: 'Personalized study approach based on your cognitive profile.',
    },
    subjectRecommendations: {
      subjects: [],
      explanation: 'Subjects aligned with your strengths and interests.',
    },
    yearSpecificGuidance: {
      focusAreas: input.focusAreas || [],
      actionItems: [],
      explanation: 'Year-specific guidance tailored to your profile.',
    },
  };
  
  switch (year) {
    case 1:
      return {
        ...base,
        subjectExploration: {
          recommendedSubjects: [],
          explanation: 'Subject exploration recommendations.',
        },
        engineeringTestStudyStrategy: getDefaultYear1StudyStrategy(),
        scoreImprovementPlan: getDefaultYear1ScorePlan(),
      } as Year1Suggestions;
    case 2:
      return {
        ...base,
        branchTopicExploration: getDefaultYear2TopicExploration(),
        interviewPreparation: getDefaultYear2InterviewPrep(),
      } as Year2Suggestions;
    case 3:
      return {
        ...base,
        skillImprovement: getDefaultYear3SkillImprovement(),
        conceptPolishing: getDefaultYear3ConceptPolishing(),
        subjectInterestAnalysis: getDefaultYear3InterestAnalysis(),
        internshipPreparation: getDefaultYear3InternshipPrep(),
      } as Year3Suggestions;
    case 4:
      return {
        ...base,
        jobSecurityAnalysis: getDefaultYear4JobSecurity(),
        jobPreparationStudyPlan: getDefaultYear4StudyPlan(),
        interviewReadiness: getDefaultYear4InterviewReadiness(),
        mastersProgramAnalysis: getDefaultYear4Masters(),
        furtherStudiesPathway: getDefaultYear4FurtherStudies(),
      } as Year4Suggestions;
    default:
      return base as any;
  }
}

// Default value generators
function getDefaultYear1StudyStrategy() {
  return {
    studyMethod: 'Structured learning approach',
    timeline: {
      threeMonth: '3-month intensive preparation plan',
      sixMonth: '6-month balanced preparation plan',
      oneYear: '1-year comprehensive preparation plan',
    },
    weeklySchedule: {
      structure: 'Daily structured schedule',
      hoursPerDay: 6,
      subjects: [],
    },
    revisionSchedule: 'Weekly revision sessions',
    explanation: 'Study strategy based on your cognitive profile.',
  };
}

function getDefaultYear1ScorePlan() {
  return {
    currentEstimatedScore: 65,
    targetScore: 80,
    improvementAreas: [],
    timeline: '6-month improvement timeline',
    explanation: 'Score improvement plan based on your current readiness.',
  };
}

function getDefaultYear2TopicExploration() {
  return {
    recommendedTopics: [],
    explorationMap: {
      subjects: [],
      concepts: [],
    },
    explanation: 'Topic exploration within your branch.',
  };
}

function getDefaultYear2InterviewPrep() {
  return {
    readinessScore: 65,
    preparationRoadmap: {
      sixMonth: [],
      oneYear: [],
    },
    coreTopics: [],
    practiceRecommendations: [],
    mockInterviewSchedule: [],
    explanation: 'Early-stage interview preparation plan.',
  };
}

function getDefaultYear3SkillImprovement() {
  return {
    skillGapAnalysis: [],
    prioritySkills: [],
    explanation: 'Skill improvement recommendations.',
  };
}

function getDefaultYear3ConceptPolishing() {
  return {
    conceptsToPolish: [],
    explanation: 'Concepts that need deeper understanding.',
  };
}

function getDefaultYear3InterestAnalysis() {
  return {
    interestMap: [],
    topInterests: [],
    explanation: 'Subject interest analysis based on your profile.',
  };
}

function getDefaultYear3InternshipPrep() {
  return {
    readinessScore: 70,
    requiredSkills: [],
    preparationTimeline: {
      threeMonth: [],
      sixMonth: [],
    },
    applicationStrategy: {
      companyTargeting: 'Target strategy',
      resumeBuilding: [],
      applicationTimeline: 'Timeline description',
      followUpStrategy: 'Follow-up strategy',
    },
    explanation: 'Internship preparation and application strategy.',
  };
}

function getDefaultYear4JobSecurity() {
  return {
    readinessScore: 75,
    industryAlignment: {
      aligned: [],
      partiallyAligned: [],
      gaps: [],
    },
    competitivePositioning: 'Competitive positioning analysis',
    marketDemandVsSkills: {
      inDemand: [],
      needsImprovement: [],
    },
    explanation: 'Job market readiness analysis.',
  };
}

function getDefaultYear4StudyPlan() {
  return {
    prioritySkills: [],
    studyRoadmap: {
      sixMonth: [],
      oneYear: [],
    },
    resourceRecommendations: [],
    practiceSchedule: 'Practice schedule',
    explanation: 'Study plan for job preparation.',
  };
}

function getDefaultYear4InterviewReadiness() {
  return {
    technicalReadiness: {
      score: 75,
      strengths: [],
      weaknesses: [],
    },
    behavioralReadiness: {
      score: 70,
      competencies: [],
      improvementAreas: [],
    },
    mockInterviewRecommendations: [],
    commonQuestionsByRole: [],
    explanation: 'Comprehensive interview readiness assessment.',
  };
}

function getDefaultYear4Masters() {
  return {
    readinessScore: 80,
    recommendedPrograms: [],
    applicationTimeline: 'Application timeline',
    prerequisites: [],
    researchAreaSuggestions: [],
    explanation: 'Masters program analysis and recommendations.',
  };
}

function getDefaultYear4FurtherStudies() {
  return {
    programRecommendations: [],
    applicationRoadmap: [],
    scholarshipOpportunities: [],
    explanation: 'Further studies pathway recommendations.',
  };
}

