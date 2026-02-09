/**
 * JEE 12TH STUDENTS AI LANGUAGE LAYER
 * 
 * Time-aware, urgency-focused AI insights for JEE Class 12 students.
 * Focus: Problem-solving speed, numerical accuracy, board-JEE balance,
 * strategic chapter prioritization, and time optimization.
 * 
 * Multi-model AI: OpenAI, Gemini, Perplexity
 * Tone: Urgent but encouraging, strategic, problem-solving focused
 */

import { FinalSignals } from '../types/signals';
import { JEE12thSignalBands } from './jee12thSignalEngine';
import { logger } from './logger';
import { executeParallel } from '../ai/parallelExecution';
import { transformToJeeMentorTone, injectJeeExample } from '../ai/jeeToneTransformer';
import { getJeeRealTimeData } from '../ai/jeePerplexityResearch';
import { parseAIJSON } from '../ai/jsonHelper';

export interface JEE12thAIInsights {
  // Foundation analysis
  foundationAnalysis: {
    overallStrength: string;
    eleventhFoundation: string;
    twelfthProgress: string;
    subjectStability: string;
    problemSolvingSpeed: string;
    numericalAccuracy: string;
    strengths: string[];
    gaps: string[];
  };
  
  // Time management insights
  timeManagement: {
    currentEfficiency: string;
    timeOptimization: string;
    boardJEEBalance: string;
    urgencyLevel: string; // High/Moderate/Low
    recommendations: string[];
    priorityActions: Array<{
      action: string;
      priority: 'critical' | 'high' | 'medium';
      timeRequired: string;
      expectedImpact: string;
    }>;
  };
  
  // Problem-solving strategy
  problemSolvingStrategy: {
    currentPracticeLevel: string;
    dailyProblemTarget: string;
    difficultyProgression: string;
    speedOptimization: string;
    accuracyImprovement: string;
    recommendations: string[];
  };
  
  // Chapter prioritization
  chapterPrioritization: {
    weightageAwareness: string;
    strategicFocus: string;
    quickWins: string[];
    highPriorityChapters: string[];
    timeAllocation: string;
  };
  
  // Smart study strategy
  smartStudyStrategy: {
    revisionStrategy: string;
    formulaRetention: string;
    conceptVsProblemBalance: string;
    mockTestStrategy: string;
    boardPreparationStrategy: string;
    recommendations: string[];
  };
  
  // Rank improvement
  rankImprovement: {
    currentRankEstimate: string;
    targetRank: string;
    improvementPath: string;
    realisticExpectations: string;
    scenarios: Array<{
      name: string;
      description: string;
      scoreImprovement: number;
      rankImprovement: string;
      probability: number;
    }>;
  };
  
  // Mindset & motivation
  mindset: {
    confidenceLevel: string;
    stressManagement: string;
    motivation: string;
    encouragement: string;
    warningSigns: string[];
  };
}

/**
 * Generate OpenAI prompt for JEE 12th students
 * Tone: Warm, friendly, and encouraging! 😊 Urgent but supportive, problem-solving focused, time-aware
 */
function generateOpenAIPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as JEE12thSignalBands;
  
  return `You are a friendly, enthusiastic, and encouraging mentor for JEE Class 12 students! 🎓✨ These students are preparing for JEE Main and Advanced while balancing board exams. Your tone should be warm, supportive, and motivating - like a trusted friend who believes in them! Use emojis naturally and keep the energy positive and uplifting. Generate actionable, time-aware insights that make students feel excited and confident about their journey.

STUDENT PROFILE:
- Class 12 student (first JEE attempt)
- 11th Foundation: ${signals.eleventhFoundationStrength}/100
- 12th Progress: ${signals.twelfthSyllabusCompletion}/100
- Problem-Solving Speed: ${signals.problemSolvingSpeed}/100
- Numerical Accuracy: ${signals.numericalAccuracy}/100
- Time Efficiency: ${signals.timeEfficiency}/100
- Board-JEE Balance: ${signals.boardJEEBalance}/100 (50 = balanced)
- Daily Problem Count: ${signals.dailyProblemCount} problems
- Mock Test Frequency: ${signals.mockTestFrequency} per month
- Accuracy Rate: ${signals.accuracyRate}%
- Weightage Awareness: ${signals.weightageAwareness}/100
- Motivation: ${signals.motivationLevel}/100

PSYCHOLOGICAL CONTEXT:
- First attempt - excitement mixed with time pressure
- Time urgency (6-8 months typically)
- Balancing boards and JEE (less overlap than NEET)
- Need problem-solving speed, not just concepts
- Numerical accuracy is critical
- Strategic chapter prioritization is essential
- Want actionable, urgent steps
- Need realistic but encouraging guidance

YOUR TASK:
Generate comprehensive, urgency-focused insights covering:
1. Foundation Analysis - Current state, problem-solving speed, numerical accuracy
2. Time Management - Urgency level, optimization, board-JEE balance
3. Problem-Solving Strategy - Practice level, targets, speed/accuracy balance
4. Chapter Prioritization - Weightage awareness, strategic focus, quick wins
5. Smart Study Strategy - Revision, formula retention, mock strategy
6. Rank Improvement - Realistic scenarios and improvement path
7. Mindset - Confidence, stress management, motivation

TONE:
- Warm, friendly, and enthusiastic! 😊 Use natural, conversational language
- Urgent but encouraging - acknowledge time pressure but keep it positive
- Strategic and actionable - but delivered in a supportive, friendly way
- Time-aware - acknowledge limited time but focus on what's possible
- Realistic but very motivating - make them feel capable and confident
- Clear and direct - but always with a smile and positive energy
- JEE-specific (problem-solving, numericals, speed) - but explained in a friendly way
- Use emojis naturally where appropriate to add warmth and energy
- Be like a supportive friend who genuinely believes in their success
- Keep it happy, positive, and good - make them feel good about themselves and their progress!

Return ONLY valid JSON:
{
  "foundationAnalysis": {
    "overallStrength": "string (2-3 sentences)",
    "eleventhFoundation": "string (1-2 sentences)",
    "twelfthProgress": "string (1-2 sentences)",
    "subjectStability": "string (1-2 sentences)",
    "problemSolvingSpeed": "string (2-3 sentences, JEE-specific)",
    "numericalAccuracy": "string (2-3 sentences, JEE-specific)",
    "strengths": ["string", "string"],
    "gaps": ["string", "string"]
  },
  "timeManagement": {
    "currentEfficiency": "string (2-3 sentences)",
    "timeOptimization": "string (2-3 sentences)",
    "boardJEEBalance": "string (2-3 sentences)",
    "urgencyLevel": "High | Moderate | Low",
    "recommendations": ["string", "string", "string"],
    "priorityActions": [
      {
        "action": "string",
        "priority": "critical | high | medium",
        "timeRequired": "string",
        "expectedImpact": "string"
      }
    ]
  },
  "problemSolvingStrategy": {
    "currentPracticeLevel": "string (2-3 sentences)",
    "dailyProblemTarget": "string (1-2 sentences)",
    "difficultyProgression": "string (2-3 sentences)",
    "speedOptimization": "string (2-3 sentences)",
    "accuracyImprovement": "string (2-3 sentences)",
    "recommendations": ["string", "string", "string"]
  },
  "chapterPrioritization": {
    "weightageAwareness": "string (2-3 sentences)",
    "strategicFocus": "string (2-3 sentences)",
    "quickWins": ["string", "string"],
    "highPriorityChapters": ["string", "string", "string"],
    "timeAllocation": "string (2-3 sentences)"
  },
  "smartStudyStrategy": {
    "revisionStrategy": "string (2-3 sentences)",
    "formulaRetention": "string (2-3 sentences)",
    "conceptVsProblemBalance": "string (2-3 sentences)",
    "mockTestStrategy": "string (2-3 sentences)",
    "boardPreparationStrategy": "string (2-3 sentences)",
    "recommendations": ["string", "string"]
  },
  "rankImprovement": {
    "currentRankEstimate": "string (1-2 sentences)",
    "targetRank": "string (1-2 sentences)",
    "improvementPath": "string (3-4 sentences)",
    "realisticExpectations": "string (2-3 sentences)",
    "scenarios": [
      {
        "name": "string",
        "description": "string",
        "scoreImprovement": 0-100,
        "rankImprovement": "string",
        "probability": 0-100
      }
    ]
  },
  "mindset": {
    "confidenceLevel": "string (2-3 sentences)",
    "stressManagement": "string (2-3 sentences)",
    "motivation": "string (2-3 sentences)",
    "encouragement": "string (2-3 sentences)",
    "warningSigns": ["string", "string"]
  }
}`;
}

/**
 * Generate Gemini prompt for validation
 */
function generateGeminiPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as JEE12thSignalBands;
  
  return `You are a validation checker for JEE 12th student diagnostic insights.

Check for:
1. Time realism: Are recommendations realistic for remaining time?
2. Problem-solving focus: Are insights JEE-specific (problem-solving, numericals)?
3. Board-JEE balance: Is balance advice appropriate?
4. Strategic coherence: Do recommendations align with student's current state?
5. Urgency appropriateness: Is urgency level appropriate?

STUDENT STATE:
- Foundation: ${signals.eleventhFoundationStrength}/100
- Problem-Solving Speed: ${signals.problemSolvingSpeed}/100
- Time Efficiency: ${signals.timeEfficiency}/100
- Board-JEE Balance: ${signals.boardJEEBalance}/100
- Daily Problems: ${signals.dailyProblemCount}
- Motivation: ${signals.motivationLevel}/100

Return JSON:
{
  "isTimeRealistic": true/false,
  "isJEESpecific": true/false,
  "isBalanceAppropriate": true/false,
  "isStrategicallyCoherent": true/false,
  "isUrgencyAppropriate": true/false,
  "issues": ["string"],
  "adjustments": ["string"]
}`;
}

// Removed generatePerplexityPrompt


/**
 * Generate insights with enhanced multi-provider fallback
 */
async function generateInsightsWithOpenAI(finalSignals: FinalSignals): Promise<Partial<JEE12thAIInsights>> {
  const basePrompt = generateOpenAIPrompt(finalSignals);
  
  // Use enhanced AI caller with task-specific models
  const { callAIWithTaskSpecificFallback, buildEnhancedPrompt } = await import('@/lib/ai/enhancedAICaller');
  const { TaskComplexity } = await import('@/lib/ai/modelStrategy');
  
  const enhancedPrompt = buildEnhancedPrompt(basePrompt, {
    taskType: 'jee-12th-insights',
    examType: 'jee',
    year: 12,
  });
  
  const response = await callAIWithTaskSpecificFallback(
    {
      role: 'explanation',
      prompt: enhancedPrompt,
      constraints: {
        forbidden_patterns: ['you must', 'you need to', 'guaranteed', 'will succeed'],
        required_tone: 'strategic, urgency-aware, actionable',
      },
    },
    {
      complexity: TaskComplexity.STRUCTURED,
      taskType: 'jee-12th-insights',
      enhancedPrompt: true,
    }
  );
  
  if (response.success && response.content) {
    try {
      // Parse JSON response - handle both raw JSON and wrapped JSON
      const parsed = parseAIJSON<Partial<JEE12thAIInsights>>(response.content);
      if (parsed) return parsed;
    } catch (parseError) {
      // JSON helper already logs warning
    }
  }
  
  return {};
}

/**
 * Generate insights with Gemini (now handled by enhanced caller)
 * This function is kept for backward compatibility but uses enhanced caller
 */
async function generateInsightsWithGemini(finalSignals: FinalSignals): Promise<any> {
  const prompt = generateOpenAIPrompt(finalSignals); // Use same prompt for parallel generation
  // Updated: gemini-2.5-pro for high quality 12th insights
  const models = ['gemini-2.5-pro', 'gemini-2.5-flash'];
  // This function is a stub for parallel execution - actual generation is handled by OpenAI
  return {};
}

/**
 * Synthesize AI insights with Tone Transformation and Real-time Data
 */
async function synthesizeAIInsights(
  baseInsights: JEE12thAIInsights,
  marketData: any
): Promise<JEE12thAIInsights> {
  // 1. Transform tone to be simple, motivating, and relatable
  const transformed = transformToJeeMentorTone(baseInsights, '12th');

  // 2. Inject real-time market data
  if (marketData && transformed.rankImprovement) {
    transformed.rankImprovement.realisticExpectations += ` (Note: Competition is fierce with ${marketData.competition_stats?.total_applicants || '12L+'} applicants, but strategy beats volume.)`;
  }

  // 3. Inject specific examples
  if (transformed.timeManagement) {
    transformed.timeManagement.currentEfficiency = injectJeeExample(transformed.timeManagement.currentEfficiency, '12th', 'strategy');
  }
  
  if (transformed.problemSolvingStrategy) {
    transformed.problemSolvingStrategy.currentPracticeLevel = injectJeeExample(transformed.problemSolvingStrategy.currentPracticeLevel, '12th', 'mistake_learning');
  }

  if (transformed.mindset) {
    transformed.mindset.stressManagement = injectJeeExample(transformed.mindset.stressManagement, '12th', 'mindset');
  }

  return transformed;
}

/**
 * Main function: Generate AI insights for JEE 12th students
 */
export async function generateJEE12thInsights(finalSignals: FinalSignals): Promise<JEE12thAIInsights> {
  try {
    // 1. Start Perplexity research in background
    const perplexityPromise = getJeeRealTimeData();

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

    // 3. Execute in parallel (Race for now)
    const aiResult = await executeParallel(tasks, 'race');
    
    // 4. Get market data
    const marketData = await perplexityPromise;

    // 5. Use result or fallback
    let baseInsights: JEE12thAIInsights;
    
    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      baseInsights = aiResult.data as JEE12thAIInsights;
    } else {
      logger.warn('All AI models failed, using fallback');
      baseInsights = getFallbackInsights();
    }

    // 6. Synthesize with Tone Transformer & Examples
    return await synthesizeAIInsights(baseInsights, marketData);

  } catch (error) {
    logger.error('Error generating JEE 12th insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): JEE12thAIInsights {
  return {
    foundationAnalysis: {
      overallStrength: 'Foundation is being assessed.',
      eleventhFoundation: 'Reviewing 11th concepts.',
      twelfthProgress: 'Tracking 12th syllabus.',
      subjectStability: 'Checking subject balance.',
      problemSolvingSpeed: 'Evaluating speed.',
      numericalAccuracy: 'Checking accuracy.',
      strengths: [],
      gaps: [],
    },
    timeManagement: {
      currentEfficiency: 'Time management needs focus.',
      timeOptimization: 'Create a schedule.',
      boardJEEBalance: 'Balance is crucial.',
      urgencyLevel: 'Moderate',
      recommendations: ['Prioritize tasks'],
      priorityActions: [],
    },
    problemSolvingStrategy: {
      currentPracticeLevel: 'Increase daily practice.',
      dailyProblemTarget: 'Set a target.',
      difficultyProgression: 'Start easy, go hard.',
      speedOptimization: 'Time your practice.',
      accuracyImprovement: 'Review mistakes.',
      recommendations: [],
    },
    chapterPrioritization: {
      weightageAwareness: 'Know the syllabus.',
      strategicFocus: 'Focus on high yield.',
      quickWins: [],
      highPriorityChapters: [],
      timeAllocation: ' Allocate time wisely.',
    },
    smartStudyStrategy: {
      revisionStrategy: 'Revise regularly.',
      formulaRetention: 'Use flashcards.',
      conceptVsProblemBalance: 'Balance theory and practice.',
      mockTestStrategy: 'Take mocks weekly.',
      boardPreparationStrategy: 'Don\'t ignore boards.',
      recommendations: [],
    },
    rankImprovement: {
      currentRankEstimate: 'Estimating...',
      targetRank: 'Aim high.',
      improvementPath: 'Step by step.',
      realisticExpectations: 'Be consistent.',
      scenarios: [],
    },
    mindset: {
      confidenceLevel: 'Believe in yourself.',
      stressManagement: 'Stay calm.',
      motivation: 'Keep going.',
      encouragement: 'You can do this.',
      warningSigns: [],
    },
  };
}

