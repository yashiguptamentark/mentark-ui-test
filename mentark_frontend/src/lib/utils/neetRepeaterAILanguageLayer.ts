/**
 * NEET REPEATER AI LANGUAGE LAYER
 * 
 * Psychology-aware AI insights for repeaters using multi-model strategy:
 * - OpenAI: Empathetic, personalized explanations
 * - Gemini: Consistency checks and emotional validation
 * - Perplexity: Real-world improvement timelines and market reality
 */

import { FinalSignals } from '../types/signals';
import { RepeaterSignalBands } from './neetRepeaterSignalEngine';
import { logger } from './logger';
import { executeParallel } from '../ai/parallelExecution';
import { transformToNeetMentorTone, injectNeetExample, getNeetOpeningLine } from '../ai/neetToneTransformer';
import { getNeetRealTimeData } from '../ai/neetPerplexityResearch';
import { parseAIJSON } from '../ai/jsonHelper';

export interface RepeaterAIInsights {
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
  
  // Chapter-level focus
  chapterFocus: {
    topPriorityChapters: Array<{
      chapter: string;
      subject: string;
      currentReadiness: number;
      improvementPotential: number;
      scoreImpact: number;
      timeRequired: string;
      strategy: string;
    }>;
    quickWinChapters: string[];
    maintainChapters: string[];
  };
  
  // Rank growth simulation
  rankGrowth: {
    currentRank: string;
    targetRank: string;
    rankGap: string;
    requiredScoreImprovement: number;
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
 * Focus: Empathetic, personalized, understanding of repeater psychology
 */
function generateOpenAIPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  
  return `You are a warm, friendly, and incredibly supportive mentor for NEET repeater students! 🎓✨ These students have already attempted NEET once and are taking a drop year. Your tone should be empathetic, encouraging, and full of belief in their comeback! Use emojis naturally and keep the energy positive and uplifting. Make them feel that this time will be different - because they have experience and determination on their side!

PSYCHOLOGICAL CONTEXT:
- They carry emotional baggage from their first attempt
- They face family/social pressure and stigma
- They worry about wasting another year
- They need validation, encouragement, and strategic clarity
- They need to see improvement potential, not just current state

SIGNAL DATA (0-100 scale):
RECOVERY SIGNALS:
- Emotional Recovery: ${signals.emotionalRecovery || 50}/100
- Confidence Recovery: ${signals.confidenceRecovery || 50}/100
- Motivation Level: ${signals.motivationLevel || 50}/100
- Stress Management: ${signals.stressManagement || 50}/100

STRATEGIC SIGNALS:
- Strategy Effectiveness: ${signals.strategyEffectiveness || 50}/100
- Chapter Prioritization: ${signals.chapterPrioritization || 50}/100
- Focus Clarity: ${signals.focusClarity || 50}/100
- Time Allocation: ${signals.timeAllocation || 50}/100

IMPROVEMENT SIGNALS:
- Mock Score Improvement: ${signals.mockScoreImprovement || 0} (can be negative)
- Chapter Mastery Improvement: ${signals.chapterMasteryImprovement || 50}/100
- Syllabus Coverage Improvement: ${signals.syllabusCoverageImprovement || 50}/100

CURRENT STATE:
- Current Mock Average: ${signals.currentMockAverage || 500}/720
- Score Stability: ${signals.scoreStability || 50}/100
- Revision Effectiveness: ${signals.revisionEffectiveness || 50}/100

STANDARD BANDS:
- Academic: ${signals.academic || 50}/100
- Cognitive: ${signals.cognitive || 50}/100
- Mindset: ${signals.mindset || 50}/100
- Habits: ${signals.habits || 50}/100
- Rank Potential: ${signals.rank || 50}/100

YOUR TASK:
Generate empathetic, psychology-aware insights that:
1. Acknowledge their journey and validate their feelings
2. Help them understand what went wrong (without blame)
3. Show them what's changed and what's working
4. Provide clear, actionable chapter-level focus
5. Show rank growth potential with realistic scenarios
6. Give them hope and strategic clarity

TONE:
- Warm, empathetic, and incredibly understanding - they've been through failure, acknowledge it with compassion
- Very encouraging but realistic - don't overpromise, but make them feel capable and confident
- Strategic and actionable - but delivered in a supportive, friendly way
- Clear but understanding - make them feel heard and supported
- Forward-looking and hopeful - this time WILL be different because they have experience now!
- Use emojis naturally where appropriate to add warmth and energy
- Be like a supportive friend who genuinely believes in their comeback
- Keep it happy, positive, and good - make them feel good about their decision to try again and their potential!

Return ONLY valid JSON matching this structure:
{
  "emotionalRecovery": {
    "profile": "string (e.g., 'Confident Comeback' or 'Anxious but Determined')",
    "currentState": "string (2-3 sentences describing their emotional state)",
    "recoveryTrajectory": "string (how they're recovering from first attempt)",
    "recommendations": ["string", "string"]
  },
  "strategicAnalysis": {
    "whatWentWrong": ["string", "string"],
    "whatChanged": ["string", "string"],
    "whatStillNeedsWork": ["string", "string"],
    "strategicRecommendations": ["string", "string"]
  },
  "improvementAnalysis": {
    "improvementTrajectory": "string (describe their improvement path)",
    "realisticExpectations": "string (what they can realistically achieve)",
    "quickWins": ["string", "string"],
    "longTermFocus": ["string", "string"]
  },
  "chapterFocus": {
    "topPriorityChapters": [
      {
        "chapter": "string",
        "subject": "Biology|Chemistry|Physics",
        "currentReadiness": 0-100,
        "improvementPotential": 0-100,
        "scoreImpact": 0-50,
        "timeRequired": "string (e.g., '2-3 weeks')",
        "strategy": "string (how to improve this chapter)"
      }
    ],
    "quickWinChapters": ["string"],
    "maintainChapters": ["string"]
  },
  "rankGrowth": {
    "currentRank": "string (e.g., '50,000-70,000')",
    "targetRank": "string (from their response or inferred)",
    "rankGap": "string (describe the gap)",
    "requiredScoreImprovement": 0-200,
    "feasibility": "highly_achievable|achievable|challenging|unrealistic",
    "scenarios": [
      {
        "name": "string (e.g., 'Conservative Improvement')",
        "description": "string",
        "chaptersToImprove": 0-20,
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
        "priority": "critical|high|medium",
        "timeline": "string (e.g., 'Next 7 days')",
        "expectedImpact": "string"
      }
    ],
    "weeklyPlan": ["string"],
    "monthlyMilestones": ["string"],
    "overallTimeline": "string"
  },
  "motivation": {
    "strengths": ["string"],
    "encouragement": "string (2-3 sentences)",
    "warningSigns": ["string"],
    "supportNeeded": ["string"]
  }
}`;
}

/**
 * Generate prompt for Gemini
 * Focus: Consistency checks, emotional validation, contradiction detection
 */
function generateGeminiPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as RepeaterSignalBands;
  
  return `You are a validation and consistency checker for NEET repeater diagnostic insights.

Your role: Check for internal consistency, validate emotional signals, and flag contradictions.

SIGNAL DATA:
- Emotional Recovery: ${signals.emotionalRecovery || 50}/100
- Confidence Recovery: ${signals.confidenceRecovery || 50}/100
- Mock Score Improvement: ${signals.mockScoreImprovement || 0}
- Current Mock Average: ${signals.currentMockAverage || 500}
- Score Stability: ${signals.scoreStability || 50}/100
- Strategy Effectiveness: ${signals.strategyEffectiveness || 50}/100

CHECK FOR:
1. Consistency: Do emotional signals align with improvement signals?
2. Contradictions: Any conflicting signals?
3. Realism: Are expectations realistic given the signals?
4. Emotional validation: Are the emotional insights appropriate?

Return JSON:
{
  "consistencyCheck": {
    "isConsistent": true/false,
    "issues": ["string"],
    "validations": ["string"]
  },
  "emotionalValidation": {
    "isAppropriate": true/false,
    "adjustments": ["string"]
  },
  "realismCheck": {
    "isRealistic": true/false,
    "concerns": ["string"]
  }
}`;
}

// Perplexity prompt removed


/**
 * Generate insights with enhanced multi-provider fallback
 */
async function generateInsightsWithOpenAI(finalSignals: FinalSignals): Promise<Partial<RepeaterAIInsights>> {
  const basePrompt = generateOpenAIPrompt(finalSignals);
  
  // Use enhanced AI caller with task-specific models
  const { callAIWithTaskSpecificFallback, buildEnhancedPrompt } = await import('@/lib/ai/enhancedAICaller');
  const { TaskComplexity } = await import('@/lib/ai/modelStrategy');
  
  const enhancedPrompt = buildEnhancedPrompt(basePrompt, {
    taskType: 'neet-repeater-insights',
    examType: 'neet',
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
      taskType: 'neet-repeater-insights',
      enhancedPrompt: true,
    }
  );
  
  if (response.success && response.content) {
    try {
      // Parse JSON response
      let content = response.content.trim();
      
      // Remove markdown code blocks if present
      if (content.startsWith('```json')) {
        content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (content.startsWith('```')) {
        content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      const parsed = parseAIJSON<Partial<RepeaterAIInsights>>(content);
      if (parsed) return parsed;
    } catch (parseError) {
      // Try to extract JSON from text
      const parsed = parseAIJSON<Partial<RepeaterAIInsights>>(response.content);
      if (parsed) return parsed;
    }
  }
  
  return {};
}

/**
 * Generate insights with Gemini
 */
async function generateInsightsWithGemini(finalSignals: FinalSignals): Promise<Partial<RepeaterAIInsights>> {
  // Directly use OpenAI prompt logic for Gemini to ensure task alignment in parallel execution
  // We want Gemini to attempt the main task, not just validation
  const prompt = generateOpenAIPrompt(finalSignals);
  const models = ['gemini-2.5-pro', 'gemini-2.5-flash'];
  
  for (const model of models) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY || ''}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2000,
          }
        })
      });

      if (!response.ok) continue;

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) continue;

      const parsed = parseAIJSON<Partial<RepeaterAIInsights>>(rawText);
      if (parsed) {
        return parsed;
      } else {
        logger.error('[NEETRepeater] JSON parsing failed, using fallback', { rawTextSnippet: rawText.substring(0, 200) });
      }
    } catch (error) {
       logger.error('Gemini analysis error', error);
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
  baseInsights: RepeaterAIInsights,
  marketData: any
): Promise<RepeaterAIInsights> {
  // 1. Transform tone to be simple, motivating, and relatable (Empathetic for repeaters)
  const transformed = transformToNeetMentorTone(baseInsights, 'repeater');

  // 2. Inject real-time market data
  if (marketData && transformed.rankGrowth) {
    transformed.rankGrowth.rankGap += ` (Context: ${marketData.competition_stats?.selection_ratio || '4%'} selection ratio)`;
  }

  // 3. Inject specific examples (Crucial for repeaters to see success stories)
  if (transformed.emotionalRecovery) {
    transformed.emotionalRecovery.recoveryTrajectory = injectNeetExample(transformed.emotionalRecovery.recoveryTrajectory, 'repeater', 'mindset');
  }
  
  if (transformed.strategicAnalysis) {
    transformed.strategicAnalysis.strategicRecommendations.push("Example: " + injectNeetExample("", 'repeater', 'strategy').trim());
  }

  if (transformed.motivation) {
    transformed.motivation.encouragement = injectNeetExample(transformed.motivation.encouragement, 'repeater', 'success');
  }

  return transformed;
}

/**
 * Main function: Generate psychology-aware insights for repeaters
 */
export async function generateRepeaterInsights(finalSignals: FinalSignals): Promise<RepeaterAIInsights> {
  try {
    // 1. Start Perplexity research in background
    const perplexityPromise = getNeetRealTimeData();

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
    let baseInsights: RepeaterAIInsights;
    
    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      baseInsights = aiResult.data as RepeaterAIInsights;
    } else {
      logger.warn('All AI models failed, using fallback');
      baseInsights = getFallbackInsights();
    }

    // 6. Synthesize with Tone Transformer & Examples
    return await synthesizeInsights(baseInsights, marketData);

  } catch (error) {
    logger.error('Error generating repeater insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): RepeaterAIInsights {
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
      quickWins: ['Biology NCERT'],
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

