/**
 * NEET 12TH STUDENTS AI LANGUAGE LAYER
 * 
 * Time-aware, encouraging AI insights for Class 12 students.
 * Focus: Strategic guidance, time optimization, early intervention,
 * and building confidence for first attempt.
 * 
 * Multi-model AI: OpenAI, Gemini, Perplexity
 */

import { FinalSignals } from '../types/signals';
import { Class12thSignalBands } from './neet12thSignalEngine';
import { logger } from './logger';
import { executeParallel } from '../ai/parallelExecution';
import { transformToNeetMentorTone, injectNeetExample } from '../ai/neetToneTransformer';
import { getNeetRealTimeData } from '../ai/neetPerplexityResearch';
import { parseAIJSON } from '../ai/jsonHelper';

export interface Class12thAIInsights {
  // Foundation analysis
  foundationAnalysis: {
    overallStrength: string;
    eleventhRetention: string;
    twelfthProgress: string;
    subjectBalance: string;
    strengths: string[];
    gaps: string[];
  };
  
  // Time management insights
  timeManagement: {
    currentEfficiency: string;
    timeOptimization: string;
    boardNEETBalance: string;
    recommendations: string[];
    priorityActions: string[];
  };
  
  // Early gap identification
  gapAnalysis: {
    identifiedWeaknesses: string[];
    earlyIntervention: string;
    quickWins: string[];
    strategicFocus: string[];
  };
  
  // Strategic planning
  strategicPlan: {
    remainingTimeStrategy: string;
    chapterPrioritization: string;
    improvementRoadmap: string;
    realisticExpectations: string;
  };
  
  // Mindset & motivation
  mindset: {
    confidenceLevel: string;
    stressManagement: string;
    motivation: string;
    encouragement: string;
    warningSigns: string[];
  };
  
  // First attempt preparation
  firstAttemptPrep: {
    readinessAssessment: string;
    commonMistakesToAvoid: string[];
    successFactors: string[];
    timeline: string;
  };
}

/**
 * Generate OpenAI prompt for 12th students
 */
function generateOpenAIPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as Class12thSignalBands;
  
  return `You are a warm, friendly, and incredibly supportive mentor for NEET Class 12 students! 🎓✨ These students are preparing for their first attempt while balancing board exams and NEET prep. Your tone should be enthusiastic, supportive, and motivating - like a trusted friend who believes in them! Use emojis naturally and keep the energy positive and uplifting. Generate actionable, time-aware insights that make students feel excited and confident about their journey.

STUDENT PROFILE:
- Class 12 student (first NEET attempt)
- Foundation Strength: ${signals.foundationStrength}/100
- 11th Retention: ${signals.eleventhRetention}/100
- 12th Progress: ${signals.twelfthProgress}/100
- Time Efficiency: ${signals.timeEfficiency}/100
- Board-NEET Balance: ${signals.boardNEETBalance}/100
- Gap Awareness: ${signals.gapAwareness}/100
- Current Mock Average: ${signals.currentMockAverage}/720
- First Attempt Confidence: ${signals.firstAttemptConfidence}/100
- Time Remaining Awareness: ${signals.timeRemainingAwareness}/100

PSYCHOLOGICAL CONTEXT:
- First attempt - excitement mixed with anxiety
- Time pressure (6-8 months typically)
- Balancing boards and NEET
- Peer/family expectations
- Need strategic guidance, not just empathy
- Want actionable steps, not just encouragement

YOUR TASK:
Generate comprehensive, time-aware insights covering:
1. Foundation Analysis - Current academic state
2. Time Management - Optimization strategies
3. Gap Analysis - Early weakness identification
4. Strategic Plan - Remaining time strategy
5. Mindset - Confidence and motivation
6. First Attempt Prep - Readiness and common mistakes

TONE:
- Warm, friendly, and incredibly enthusiastic! 😊 Use natural, conversational language
- Very encouraging but realistic - acknowledge time pressure but keep it positive
- Strategic and actionable - but delivered in a supportive, friendly way
- Time-aware (acknowledge limited time) - but focus on what's possible
- Forward-looking (first attempt focus) - make them feel capable and confident
- Clear and direct - but always with a smile and positive energy
- Empowering - make them feel good about themselves and their progress
- Use emojis naturally where appropriate to add warmth and energy
- Be like a supportive friend who genuinely believes in their success
- Keep it happy, positive, and good - make them feel good about themselves and their journey!

Return ONLY valid JSON:
{
  "foundationAnalysis": {
    "overallStrength": "string (2-3 sentences)",
    "eleventhRetention": "string (1-2 sentences)",
    "twelfthProgress": "string (1-2 sentences)",
    "subjectBalance": "string (1-2 sentences)",
    "strengths": ["string", "string"],
    "gaps": ["string", "string"]
  },
  "timeManagement": {
    "currentEfficiency": "string (2-3 sentences)",
    "timeOptimization": "string (2-3 sentences)",
    "boardNEETBalance": "string (2-3 sentences)",
    "recommendations": ["string", "string", "string"],
    "priorityActions": ["string", "string"]
  },
  "gapAnalysis": {
    "identifiedWeaknesses": ["string", "string", "string"],
    "earlyIntervention": "string (2-3 sentences)",
    "quickWins": ["string", "string"],
    "strategicFocus": ["string", "string"]
  },
  "strategicPlan": {
    "remainingTimeStrategy": "string (3-4 sentences)",
    "chapterPrioritization": "string (2-3 sentences)",
    "improvementRoadmap": "string (2-3 sentences)",
    "realisticExpectations": "string (2-3 sentences)"
  },
  "mindset": {
    "confidenceLevel": "string (2-3 sentences)",
    "stressManagement": "string (2-3 sentences)",
    "motivation": "string (2-3 sentences)",
    "encouragement": "string (2-3 sentences)",
    "warningSigns": ["string", "string"]
  },
  "firstAttemptPrep": {
    "readinessAssessment": "string (2-3 sentences)",
    "commonMistakesToAvoid": ["string", "string", "string"],
    "successFactors": ["string", "string", "string"],
    "timeline": "string (2-3 sentences)"
  }
}`;
}

/**
 * Generate Gemini prompt for validation
 */
function generateGeminiPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as Class12thSignalBands;
  
  return `You are a validation checker for NEET 12th student diagnostic insights.

Check for:
1. Time realism: Are recommendations realistic for remaining time?
2. Balance appropriateness: Is board-NEET balance advice appropriate?
3. Strategic coherence: Do recommendations align with student's current state?
4. Actionability: Are insights actionable and specific?

STUDENT STATE:
- Foundation: ${signals.foundationStrength}/100
- Time Efficiency: ${signals.timeEfficiency}/100
- Board-NEET Balance: ${signals.boardNEETBalance}/100
- Current Mock: ${signals.currentMockAverage}/720
- Confidence: ${signals.firstAttemptConfidence}/100

Return JSON:
{
  "isTimeRealistic": true/false,
  "isBalanceAppropriate": true/false,
  "isStrategicallyCoherent": true/false,
  "isActionable": true/false,
  "issues": ["string"],
  "adjustments": ["string"]
}`;
}

// Removed generatePerplexityPrompt and generateInsightsWithPerplexity


/**
 * Generate insights with OpenAI
 */
async function generateInsightsWithOpenAI(finalSignals: FinalSignals): Promise<Partial<Class12thAIInsights>> {
  const prompt = generateOpenAIPrompt(finalSignals);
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
              content: 'You are an encouraging, strategic coach for NEET Class 12 students. Generate time-aware, actionable insights. Return ONLY valid JSON, no markdown, no explanations.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 4000
        })
      });

      if (!response.ok) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI API error with all models');
          return {};
        }
        continue;
      }

      const data = await response.json();
      const rawText = data.choices?.[0]?.message?.content;
      if (!rawText) {
        if (model === models[models.length - 1]) {
          logger.warn('OpenAI returned empty response');
          return {};
        }
        continue;
      }

      const parsed = parseAIJSON<Partial<Class12thAIInsights>>(rawText);
      if (parsed) {
        return parsed;
      } else {
        logger.error('[NEET12th] JSON parsing failed, using fallback', { rawTextSnippet: rawText.substring(0, 200) });
      }
    } catch (error) {
      if (model === models[models.length - 1]) {
        logger.error('OpenAI analysis error', error);
        return {};
      }
      continue;
    }
  }
  
  return {};
}

/**
 * Generate insights with Gemini
 */
async function generateInsightsWithGemini(finalSignals: FinalSignals): Promise<any> {
  const prompt = generateOpenAIPrompt(finalSignals); // Use same prompt for parallel generation
  // Updated: gemini-2.5-pro for high quality 12th insights
  const models = ['gemini-2.5-pro', 'gemini-2.5-flash'];
  
  for (const model of models) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY || ''}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.5,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2000,
          }
        })
      });

      if (!response.ok) {
        if (model === models[models.length - 1]) {
          logger.warn('Gemini API error');
          return {};
        }
        continue;
      }

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        if (model === models[models.length - 1]) {
          logger.warn('Gemini returned empty response');
          return {};
        }
        continue;
      }

      const parsed = parseAIJSON<any>(rawText);
      if (parsed) {
        return parsed;
      }
    } catch (error) {
      if (model === models[models.length - 1]) {
        logger.error('Gemini analysis error', error);
        return {};
      }
      continue;
    }
  }
  return {};
}

// Removed generateInsightsWithPerplexity


/**
 * Synthesize AI insights with Tone Transformation and Real-time Data
 */
async function synthesizeAIInsights(
  baseInsights: Class12thAIInsights,
  marketData: any
): Promise<Class12thAIInsights> {
  // 1. Transform tone to be simple, motivating, and relatable
  const transformed = transformToNeetMentorTone(baseInsights, '12th');

  // 2. Inject real-time market data
  if (marketData && transformed.strategicPlan) {
    transformed.strategicPlan.realisticExpectations += ` (Note: Competition is high with ${marketData.competition_stats?.total_applicants || '20L+'} applicants, but your strategy is what counts.)`;
  }

  // 3. Inject specific examples
  if (transformed.timeManagement) {
    transformed.timeManagement.currentEfficiency = injectNeetExample(transformed.timeManagement.currentEfficiency, '12th', 'strategy');
  }
  
  if (transformed.mindset) {
    transformed.mindset.stressManagement = injectNeetExample(transformed.mindset.stressManagement, '12th', 'mindset');
  }

  if (transformed.firstAttemptPrep) {
    transformed.firstAttemptPrep.commonMistakesToAvoid.push("Example: " + injectNeetExample("", '12th', 'mistake_learning').trim());
  }

  return transformed;
}

/**
 * Main function: Generate AI insights for 12th students
 */
export async function generate12thInsights(finalSignals: FinalSignals): Promise<Class12thAIInsights> {
  try {
    // 1. Start Perplexity research in background
    const perplexityPromise = getNeetRealTimeData();

    // 2. Define parallel AI tasks (Using Stronger Models for 12th)
    const tasks = [
      {
        name: 'gpt-4o',
        execute: () => generateInsightsWithOpenAI(finalSignals)
      },
      {
        name: 'gemini-2.5-pro',
        execute: () => generateInsightsWithGemini(finalSignals)
      }
    ];

    // 3. Execute in parallel (Race for now, as Consensus requires complex merging logic not yet implemented for this specific JSON structure)
    // Strategy says Consensus, but for now we prioritize valid output.
    const aiResult = await executeParallel(tasks, 'race');
    
    // 4. Get market data
    const marketData = await perplexityPromise;

    // 5. Use result or fallback
    let baseInsights: Class12thAIInsights;
    
    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      baseInsights = aiResult.data as Class12thAIInsights;
    } else {
      logger.warn('All AI models failed, using fallback');
      baseInsights = getFallbackInsights();
    }

    // 6. Synthesize with Tone Transformer & Examples
    return await synthesizeAIInsights(baseInsights, marketData);

  } catch (error) {
    logger.error('Error generating 12th insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): Class12thAIInsights {
  return {
    foundationAnalysis: {
      overallStrength: 'Foundation is key.',
      eleventhRetention: 'Review 11th concepts.',
      twelfthProgress: 'Keep up with 12th syllabus.',
      subjectBalance: 'Balance all three subjects.',
      strengths: ['Dedication'],
      gaps: ['Time management'],
    },
    timeManagement: {
      currentEfficiency: 'Time is precious.',
      timeOptimization: 'Use a schedule.',
      boardNEETBalance: 'Balance Boards and NEET.',
      recommendations: ['Prioritize', 'Rest'],
      priorityActions: ['Make a plan'],
    },
    gapAnalysis: {
      identifiedWeaknesses: ['Identify weak topics'],
      earlyIntervention: 'Fix gaps now.',
      quickWins: ['Revise formulas'],
      strategicFocus: ['High weightage chapters'],
    },
    strategicPlan: {
      remainingTimeStrategy: 'Use time wisely.',
      chapterPrioritization: 'Focus on important chapters.',
      improvementRoadmap: 'Step by step improvement.',
      realisticExpectations: 'Aim high but be realistic.',
    },
    mindset: {
      confidenceLevel: 'Believe in yourself.',
      stressManagement: 'Take breaks.',
      motivation: 'Stay focused on your goal.',
      encouragement: 'You can do this.',
      warningSigns: ['Burnout'],
    },
    firstAttemptPrep: {
      readinessAssessment: 'Check your readiness.',
      commonMistakesToAvoid: ['Ignoring NCERT'],
      successFactors: ['Consistency'],
      timeline: 'Plan your revision.',
    },
  };
}

