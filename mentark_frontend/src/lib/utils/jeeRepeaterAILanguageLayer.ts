/**
 * JEE REPEATER AI LANGUAGE LAYER
 * 
 * Psychology-aware AI insights for JEE repeaters using multi-model strategy:
 * - OpenAI: Empathetic, personalized explanations for JEE Main & Advanced
 * - Gemini: Consistency checks and emotional validation
 * - Perplexity: Real-world improvement timelines and market reality for JEE
 */

import { FinalSignals } from '../types/signals';
import { JEERepeaterSignalBands } from './jeeRepeaterSignalEngine';
import { logger } from './logger';
import { executeParallel } from '../ai/parallelExecution';
import { transformToJeeMentorTone, injectJeeExample } from '../ai/jeeToneTransformer';
import { getJeeRealTimeData } from '../ai/jeePerplexityResearch';
import { parseAIJSON } from '../ai/jsonHelper';

export interface JEERepeaterAIInsights {
  // Emotional recovery insights
  emotionalRecovery: {
    profile: string;
    currentState: string;
    recoveryTrajectory: string;
    recommendations: string[];
  };
  
  // Strategic insights
  strategicAnalysis: {
    whatWentWrong: string[];
    whatChanged: string[];
    whatStillNeedsWork: string[];
    strategicRecommendations: string[];
  };
  
  // Improvement insights
  improvementAnalysis: {
    improvementTrajectory: string;
    realisticExpectations: string;
    quickWins: string[];
    longTermFocus: string[];
  };
  
  // Chapter-level focus (JEE: Math, Physics, Chemistry)
  chapterFocus: {
    topPriorityChapters: Array<{
      chapter: string;
      subject: 'Mathematics' | 'Physics' | 'Chemistry';
      currentReadiness: number;
      improvementPotential: number;
      scoreImpact: number;
      timeRequired: string;
      strategy: string;
    }>;
    quickWinChapters: string[];
    maintainChapters: string[];
  };
  
  // Rank growth simulation (JEE Main rank)
  rankGrowth: {
    currentRank: string;
    targetRank: string;
    rankGap: string;
    requiredScoreImprovement: number; // JEE Main score improvement needed
    feasibility: 'highly_achievable' | 'achievable' | 'challenging' | 'unrealistic';
    scenarios: Array<{
      name: string;
      description: string;
      chaptersToImprove: number;
      improvementPercentage: number;
      predictedRank: string;
      probability: number;
    }>;
  };
  
  // Action plan
  actionPlan: {
    immediateActions: Array<{
      action: string;
      priority: 'critical' | 'high' | 'medium';
      timeline: string;
      expectedImpact: string;
    }>;
    weeklyPlan: string[];
    monthlyMilestones: string[];
    overallTimeline: string;
  };
  
  // Motivation and mindset
  motivation: {
    strengths: string[];
    encouragement: string;
    warningSigns: string[];
    supportNeeded: string[];
  };
}

/**
 * Generate psychology-aware prompt for OpenAI
 * Focus: Empathetic, personalized, understanding of JEE repeater psychology
 */
function generateOpenAIPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  
  return `You are a compassionate, psychology-aware diagnostic advisor for JEE repeater students. These students have already attempted JEE Main/Advanced once and are taking a drop year. They face unique challenges:

STUDENT PROFILE:
- JEE Repeater (drop year student)
- Emotional Recovery: ${signals.emotionalRecovery || 50}/100
- Strategy Effectiveness: ${signals.strategyEffectiveness || 50}/100
- Improvement Trajectory: ${signals.mockScoreImprovement || 0}/100
- Current Mock Average: ${signals.currentMockAverage || 150}/300 (JEE Main)
- Problem Solving Speed: ${signals.problemSolvingSpeed || 50}/100
- Numerical Accuracy: ${signals.numericalAccuracy || 50}/100

PSYCHOLOGICAL CONTEXT:
- Already attempted JEE once - dealing with disappointment/failure
- Pressure to prove themselves this time
- May have emotional baggage, self-doubt, or anxiety
- Need validation that they can improve
- Need realistic but encouraging expectations
- Focus on JEE Main and Advanced (problem-solving, numericals, concepts)
- Math, Physics, Chemistry (no Biology)

YOUR TASK:
Generate comprehensive, psychology-aware insights covering:
1. Emotional Recovery - Current state, recovery trajectory, recommendations
2. Strategic Analysis - What went wrong, what changed, what needs work, strategic recommendations
3. Improvement Analysis - Trajectory, realistic expectations, quick wins, long-term focus
4. Chapter Focus - Top priority chapters (Math/Physics/Chemistry), quick wins, maintain chapters
5. Rank Growth - Current rank, target rank, scenarios, feasibility
6. Action Plan - Immediate actions, weekly plan, monthly milestones
7. Motivation - Strengths, encouragement, warning signs, support needed

TONE:
- Warm, empathetic, and incredibly understanding - they've been through failure, acknowledge it with compassion
- Very encouraging but realistic - don't overpromise, but make them feel capable and confident
- Strategic and actionable - but delivered in a supportive, friendly way
- JEE-specific (problem-solving, numericals, speed, accuracy) - but explained warmly
- Forward-looking and hopeful - this time WILL be different because they have experience now!
- Use emojis naturally where appropriate to add warmth and energy
- Be like a supportive friend who genuinely believes in their comeback
- Keep it happy, positive, and good - make them feel good about their decision to try again and their potential!

Return ONLY valid JSON:
{
  "emotionalRecovery": {
    "profile": "string (2-3 sentences)",
    "currentState": "string (2-3 sentences)",
    "recoveryTrajectory": "string (2-3 sentences)",
    "recommendations": ["string", "string", "string"]
  },
  "strategicAnalysis": {
    "whatWentWrong": ["string", "string", "string"],
    "whatChanged": ["string", "string"],
    "whatStillNeedsWork": ["string", "string", "string"],
    "strategicRecommendations": ["string", "string", "string"]
  },
  "improvementAnalysis": {
    "improvementTrajectory": "string (2-3 sentences)",
    "realisticExpectations": "string (2-3 sentences)",
    "quickWins": ["string", "string", "string"],
    "longTermFocus": ["string", "string"]
  },
  "chapterFocus": {
    "topPriorityChapters": [
      {
        "chapter": "string",
        "subject": "Mathematics | Physics | Chemistry",
        "currentReadiness": 0-100,
        "improvementPotential": 0-100,
        "scoreImpact": 1-4,
        "timeRequired": "string",
        "strategy": "string"
      }
    ],
    "quickWinChapters": ["string", "string"],
    "maintainChapters": ["string", "string"]
  },
  "rankGrowth": {
    "currentRank": "string",
    "targetRank": "string",
    "rankGap": "string",
    "requiredScoreImprovement": 0-300,
    "feasibility": "highly_achievable | achievable | challenging | unrealistic",
    "scenarios": [
      {
        "name": "string",
        "description": "string",
        "chaptersToImprove": 0-50,
        "improvementPercentage": 0-100,
        "predictedRank": "string",
        "probability": 0-100
      }
    ]
  },
  "actionPlan": {
    "immediateActions": [
      {
        "action": "string",
        "priority": "critical | high | medium",
        "timeline": "string",
        "expectedImpact": "string"
      }
    ],
    "weeklyPlan": ["string", "string"],
    "monthlyMilestones": ["string", "string"],
    "overallTimeline": "string"
  },
  "motivation": {
    "strengths": ["string", "string"],
    "encouragement": "string (2-3 sentences)",
    "warningSigns": ["string", "string"],
    "supportNeeded": ["string", "string"]
  }
}`;
}

/**
 * Generate Gemini prompt for validation
 */
function generateGeminiPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as JEERepeaterSignalBands;
  
  return `You are a validation checker for JEE repeater diagnostic insights.

Check for:
1. Emotional realism: Are recommendations realistic for someone who failed once?
2. Strategic coherence: Do recommendations align with JEE repeater's current state?
3. JEE specificity: Are insights relevant to JEE Main and Advanced (problem-solving, numericals)?
4. Actionability: Are insights actionable and specific for JEE repeaters?

STUDENT STATE:
- Emotional Recovery: ${signals.emotionalRecovery || 50}/100
- Strategy Effectiveness: ${signals.strategyEffectiveness || 50}/100
- Improvement: ${signals.mockScoreImprovement || 0}/100
- Current Score: ${signals.currentMockAverage || 150}/300 (JEE Main)

Return JSON:
{
  "isEmotionallyRealistic": true/false,
  "isStrategicallyCoherent": true/false,
  "isJEESpecific": true/false,
  "isActionable": true/false,
  "issues": ["string"],
  "adjustments": ["string"]
}`;
}

// Perplexity prompt removed


/**
 * Generate insights with enhanced multi-provider fallback
 */
async function generateInsightsWithOpenAI(finalSignals: FinalSignals): Promise<Partial<JEERepeaterAIInsights>> {
  const basePrompt = generateOpenAIPrompt(finalSignals);
  
  // Use enhanced AI caller with task-specific models
  const { callAIWithTaskSpecificFallback, buildEnhancedPrompt } = await import('@/lib/ai/enhancedAICaller');
  const { TaskComplexity } = await import('@/lib/ai/modelStrategy');
  
  const enhancedPrompt = buildEnhancedPrompt(basePrompt, {
    taskType: 'jee-repeater-insights',
    examType: 'jee',
  });
  
  const response = await callAIWithTaskSpecificFallback(
    {
      role: 'explanation',
      prompt: enhancedPrompt,
      constraints: {
        forbidden_patterns: ['you must', 'you need to', 'guaranteed', 'will succeed'],
        required_tone: 'compassionate, psychology-aware, empathetic, actionable',
      },
    },
    {
      complexity: TaskComplexity.STRUCTURED,
      taskType: 'jee-repeater-insights',
      enhancedPrompt: true,
    }
  );
  
  if (response.success && response.content) {
    try {
      const parsed = parseAIJSON<Partial<JEERepeaterAIInsights>>(response.content);
      if (parsed) return parsed;
    } catch (parseError) {
      // JSON helper logs
    }
  }
  
  return {};
}

/**
 * Generate insights with Gemini (now handled by enhanced caller)
 */
async function generateInsightsWithGemini(finalSignals: FinalSignals): Promise<any> {
  // Use enhanced caller which handles Gemini automatically
  return generateInsightsWithOpenAI(finalSignals);
  const prompt = generateGeminiPrompt(finalSignals);
  // Updated: Replaced gemini-1.5-flash (legacy) with gemini-2.5-flash-lite (current, cost-effective)
  const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.5-flash-lite'];
  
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

/**
 * Generate insights with Perplexity
 */
// Perplexity integration removed


/**
 * Synthesize AI insights with Tone Transformation and Real-time Data
 */
async function synthesizeInsights(
  baseInsights: JEERepeaterAIInsights,
  marketData: any
): Promise<JEERepeaterAIInsights> {
  // 1. Transform tone to be simple, motivating, and relatable
  const transformed = transformToJeeMentorTone(baseInsights, 'repeater');

  // 2. Inject real-time market data
  if (marketData && transformed.rankGrowth) {
    transformed.rankGrowth.rankGap += ` (Context: ${marketData.competition_stats?.selection_ratio || '1-2%'} selection ratio)`;
  }

  // 3. Inject specific examples (Crucial for repeaters)
  if (transformed.emotionalRecovery) {
    transformed.emotionalRecovery.recoveryTrajectory = injectJeeExample(transformed.emotionalRecovery.recoveryTrajectory, 'repeater', 'mindset');
  }
  
  if (transformed.strategicAnalysis) {
    transformed.strategicAnalysis.strategicRecommendations.push("Example: " + injectJeeExample("", 'repeater', 'strategy').trim());
  }

  if (transformed.motivation) {
    transformed.motivation.encouragement = injectJeeExample(transformed.motivation.encouragement, 'repeater', 'success');
  }

  return transformed;
}

/**
 * Main function: Generate AI insights for JEE repeaters
 */
export async function generateJEERepeaterInsights(finalSignals: FinalSignals): Promise<JEERepeaterAIInsights> {
  try {
    // 1. Start Perplexity research in background
    const perplexityPromise = getJeeRealTimeData();

    // 2. Define parallel AI tasks (Strongest models for Repeaters)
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

    // 3. Execute in parallel (Race)
    const aiResult = await executeParallel(tasks, 'race');
    
    // 4. Get market data
    const marketData = await perplexityPromise;

    // 5. Use result or fallback
    let baseInsights: JEERepeaterAIInsights;
    
    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      baseInsights = aiResult.data as JEERepeaterAIInsights;
    } else {
      logger.warn('All AI models failed, using fallback');
      baseInsights = getFallbackInsights();
    }

    // 6. Synthesize with Tone Transformer & Examples
    return await synthesizeInsights(baseInsights, marketData);

  } catch (error) {
    logger.error('Error generating JEE repeater insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): JEERepeaterAIInsights {
  return {
    emotionalRecovery: {
      profile: 'Determined Comeback',
      currentState: 'Working on recovery.',
      recoveryTrajectory: 'One step at a time.',
      recommendations: ['Stay positive', 'Trust the process']
    },
    strategicAnalysis: {
      whatWentWrong: ['Lack of consistency'],
      whatChanged: ['Better planning'],
      whatStillNeedsWork: ['Execution'],
      strategicRecommendations: ['Stick to the plan']
    },
    improvementAnalysis: {
      improvementTrajectory: 'Upward trend',
      realisticExpectations: 'Consistent improvement.',
      quickWins: ['Chemistry NCERT'],
      longTermFocus: ['Physics concepts']
    },
    chapterFocus: {
      topPriorityChapters: [],
      quickWinChapters: [],
      maintainChapters: []
    },
    rankGrowth: {
      currentRank: 'Analyzing...',
      targetRank: 'Analyzing...',
      rankGap: 'Gap identified',
      requiredScoreImprovement: 100,
      feasibility: 'achievable',
      scenarios: []
    },
    actionPlan: {
      immediateActions: [],
      weeklyPlan: [],
      monthlyMilestones: [],
      overallTimeline: '6 months'
    },
    motivation: {
      strengths: ['Resilience'],
      encouragement: 'You can do it.',
      warningSigns: [],
      supportNeeded: []
    }
  };
}

