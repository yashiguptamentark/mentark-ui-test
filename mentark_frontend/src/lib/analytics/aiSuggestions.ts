/**
 * AI Suggestions Generator for Graduate Analytics
 * 
 * Generates personalized suggestions based on:
 * - Academic signal scores (indices)
 * - Cognitive analysis
 * - Year-specific context
 * - Field/stream specialization
 */

import { logger } from '@/lib/utils/logger';

export interface AISuggestions {
  topicExploration: {
    recommendedTopics: string[];
    explanation: string;
  };
  studyPattern: {
    preferredApproach: string;
    recommendations: string[];
    explanation: string;
  };
  subjectRecommendations: {
    subjects: Array<{
      name: string;
      reason: string;
      priority: 'high' | 'medium' | 'low';
    }>;
    explanation: string;
  };
  yearSpecificGuidance: {
    focusAreas: string[];
    actionItems: string[];
    explanation: string;
  };
}

export interface SuggestionInput {
  academicIndices: Record<string, number>; // e.g., { "academic_problem_solving_readiness_index": 0.75 }
  cognitiveIndices: Record<string, number>; // e.g., { "exploratory_thinking_index": 0.65 }
  year: 1 | 2 | 3 | 4;
  stream: string | null; // e.g., "cs_it", "mechanical", "bcom"
  specialization: string | null; // e.g., "AI/ML", "Web Development"
  yearEmphasis: string; // e.g., "Skill Awareness & Exposure"
  focusAreas: string[];
}

/**
 * Generate AI prompt for personalized suggestions
 */
function generateSuggestionPrompt(input: SuggestionInput): string {
  const { academicIndices, cognitiveIndices, year, stream, specialization, yearEmphasis, focusAreas } = input;

  // Format academic indices for prompt
  const academicScores = Object.entries(academicIndices)
    .map(([key, value]) => {
      const displayName = key.replace(/academic_|_index/g, '').replace(/_/g, ' ');
      return `- ${displayName}: ${Math.round(value * 100)}%`;
    })
    .join('\n');

  // Format cognitive indices for prompt
  const cognitiveScores = Object.entries(cognitiveIndices)
    .map(([key, value]) => {
      const displayName = key.replace(/_index/g, '').replace(/_/g, ' ');
      return `- ${displayName}: ${Math.round(value * 100)}%`;
    })
    .join('\n');

  // Identify top strengths
  const topAcademic = Object.entries(academicIndices)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([key]) => key.replace(/academic_|_index/g, '').replace(/_/g, ' '));

  const topCognitive = Object.entries(cognitiveIndices)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([key]) => key.replace(/_index/g, '').replace(/_/g, ' '));

  const streamLabel = stream ? stream.replace(/_/g, ' ').toUpperCase() : 'General';
  const specializationLabel = specialization || 'General';

  return `You are an expert academic advisor for undergraduate students. Generate personalized suggestions based on the student's academic and cognitive profile.

STUDENT PROFILE:
- Academic Year: Year ${year} (${yearEmphasis})
- Stream/Field: ${streamLabel}
- Specialization: ${specializationLabel}

ACADEMIC READINESS SCORES (0-100%):
${academicScores || 'No academic data available'}

COGNITIVE & PSYCHOLOGICAL SCORES (0-100%):
${cognitiveScores || 'No cognitive data available'}

TOP STRENGTHS:
- Academic: ${topAcademic.join(', ') || 'Not specified'}
- Cognitive: ${topCognitive.join(', ') || 'Not specified'}

YEAR FOCUS AREAS:
${focusAreas.map(area => `- ${area}`).join('\n')}

YOUR TASK:
Generate personalized, actionable suggestions in these 4 areas:

1. TOPIC EXPLORATION (Year ${year} focus: ${yearEmphasis})
   - Recommend 4-6 specific topics/subjects to explore based on their cognitive strengths and academic readiness
   - For Year 2: Focus on exploration and skill awareness
   - For Year 3: Focus on specialization and depth
   - For Year 4: Focus on application and readiness
   - Consider their field (${streamLabel}) and specialization (${specializationLabel})
   - Example: If CSE student with strong problem-solving → recommend "Algorithms & Data Structures", "System Design"

2. PREFERRED STUDY PATTERN
   - Analyze their cognitive profile to suggest optimal study approaches
   - Consider: exploratory thinking, learning adaptability, stress resilience, decision confidence
   - Provide 3-4 specific study pattern recommendations
   - Example: High exploratory thinking + low stress resilience → "Structured exploration with clear milestones"

3. SUBJECT RECOMMENDATIONS
   - Recommend 4-6 subjects/courses aligned with their field and cognitive strengths
   - Prioritize based on their academic readiness scores
   - For each subject, provide reason and priority (high/medium/low)
   - Example: CSE with strong problem-solving → "Algorithms" (high priority, reason: "Your problem-solving readiness (75%) aligns perfectly with algorithmic thinking")

4. YEAR-SPECIFIC GUIDANCE
   - Provide 3-4 focus areas specific to Year ${year}
   - Provide 4-5 actionable items for this year
   - Align with year emphasis: ${yearEmphasis}

IMPORTANT:
- Be specific and actionable, not generic
- Reference their actual scores and strengths
- Consider their field and specialization
- Make recommendations that build on their cognitive strengths
- For Year 2: Emphasize exploration and discovery
- For Year 3: Emphasize depth and specialization
- For Year 4: Emphasize application and career readiness

Return your response as valid JSON matching this structure:
{
  "topicExploration": {
    "recommendedTopics": ["topic 1", "topic 2", "topic 3", "topic 4"],
    "explanation": "2-3 sentence explanation of why these topics"
  },
  "studyPattern": {
    "preferredApproach": "Main study pattern description",
    "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"],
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

/**
 * Generate suggestions using OpenAI
 */
export async function generateAISuggestions(input: SuggestionInput): Promise<AISuggestions> {
  const prompt = generateSuggestionPrompt(input);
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
              content: 'You are an expert academic advisor. Generate personalized, actionable suggestions for undergraduate students based on their academic and cognitive profiles. Return ONLY valid JSON, no markdown, no explanations.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI API error with all models');
          return getDefaultSuggestions(input);
        }
        continue;
      }

      const data = await response.json();
      const rawText = data.choices?.[0]?.message?.content;
      if (!rawText) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI returned empty response');
          return getDefaultSuggestions(input);
        }
        continue;
      }

      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return validateAndFixSuggestions(parsed, input);
      }
    } catch (error) {
      logger.error(`Error with model ${model}`, error as Error);
      if (model === models[models.length - 1]) {
        return getDefaultSuggestions(input);
      }
      continue;
    }
  }

  return getDefaultSuggestions(input);
}

/**
 * Validate and fix suggestions structure
 */
function validateAndFixSuggestions(parsed: any, input: SuggestionInput): AISuggestions {
  return {
    topicExploration: {
      recommendedTopics: Array.isArray(parsed.topicExploration?.recommendedTopics)
        ? parsed.topicExploration.recommendedTopics.slice(0, 6)
        : [],
      explanation: parsed.topicExploration?.explanation || 'Explore topics aligned with your cognitive strengths.'
    },
    studyPattern: {
      preferredApproach: parsed.studyPattern?.preferredApproach || 'Structured learning approach',
      recommendations: Array.isArray(parsed.studyPattern?.recommendations)
        ? parsed.studyPattern.recommendations.slice(0, 4)
        : [],
      explanation: parsed.studyPattern?.explanation || 'Study patterns based on your cognitive profile.'
    },
    subjectRecommendations: {
      subjects: Array.isArray(parsed.subjectRecommendations?.subjects)
        ? parsed.subjectRecommendations.subjects.slice(0, 6).map((s: any) => ({
            name: s.name || 'Subject',
            reason: s.reason || 'Aligned with your profile',
            priority: ['high', 'medium', 'low'].includes(s.priority) ? s.priority : 'medium'
          }))
        : [],
      explanation: parsed.subjectRecommendations?.explanation || 'Subjects aligned with your field and strengths.'
    },
    yearSpecificGuidance: {
      focusAreas: Array.isArray(parsed.yearSpecificGuidance?.focusAreas)
        ? parsed.yearSpecificGuidance.focusAreas.slice(0, 4)
        : input.focusAreas.slice(0, 3),
      actionItems: Array.isArray(parsed.yearSpecificGuidance?.actionItems)
        ? parsed.yearSpecificGuidance.actionItems.slice(0, 5)
        : [],
      explanation: parsed.yearSpecificGuidance?.explanation || `Year ${input.year} guidance based on your profile.`
    }
  };
}

/**
 * Get default suggestions if AI fails
 */
function getDefaultSuggestions(input: SuggestionInput): AISuggestions {
  const streamLabel = input.stream || 'your field';
  
  return {
    topicExploration: {
      recommendedTopics: [
        `Core ${streamLabel} fundamentals`,
        'Problem-solving techniques',
        'Practical applications',
        'Industry-relevant skills'
      ],
      explanation: `Explore topics that build on your strengths in ${streamLabel}.`
    },
    studyPattern: {
      preferredApproach: 'Balanced structured and exploratory learning',
      recommendations: [
        'Set clear learning goals for each topic',
        'Practice regularly with real-world problems',
        'Review and reflect on your progress weekly'
      ],
      explanation: 'A balanced approach works well for most students.'
    },
    subjectRecommendations: {
      subjects: [
        {
          name: 'Core subjects in your field',
          reason: 'Builds foundational knowledge',
          priority: 'high' as const
        }
      ],
      explanation: 'Focus on core subjects aligned with your field.'
    },
    yearSpecificGuidance: {
      focusAreas: input.focusAreas.slice(0, 3),
      actionItems: [
        'Review your academic strengths and weaknesses',
        'Set goals for this academic year',
        'Explore different areas within your field',
        'Build practical skills through projects'
      ],
      explanation: `Year ${input.year} is about ${input.yearEmphasis.toLowerCase()}.`
    }
  };
}

