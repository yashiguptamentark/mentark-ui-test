/**
 * JEE 11TH STUDENTS AI LANGUAGE LAYER
 * 
 * Foundation-building, early advantage AI insights for Class 11 JEE students.
 * Focus: Building strong foundation, critical thinking development, smart study,
 * early preparation, and getting ahead in the race for JEE Main and Advanced.
 * 
 * Multi-model AI: OpenAI, Gemini, Perplexity
 */

import { FinalSignals } from '../types/signals';
import { Class11thJEESignalBands } from './jee11thSignalEngine';
import { logger } from './logger';
import { executeParallel } from '../ai/parallelExecution';
import { transformToJeeMentorTone, injectJeeExample } from '../ai/jeeToneTransformer';
import { getJeeRealTimeData } from '../ai/jeePerplexityResearch';
import { parseAIJSON } from '../ai/jsonHelper';

export interface Class11thJEEAIInsights {
  // Foundation analysis
  foundationAnalysis: {
    tenthBaseStrength: string;
    foundationGaps: string[];
    foundationStrengths: string[];
    buildingStrategy: string;
  };
  
  // Critical thinking insights
  criticalThinking: {
    currentAbility: string;
    developmentAreas: string[];
    improvementStrategies: string[];
    thinkingStyle: string;
  };
  
  // Psychology & dedication
  psychology: {
    seriousnessAssessment: string;
    dedicationLevel: string;
    motivationAnalysis: string;
    resilienceBuilding: string;
    competitiveness: string;
  };
  
  // Subject understanding (11th) - Math/Physics/Chemistry
  subjectUnderstanding: {
    mathStatus: string;
    physicsStatus: string;
    chemistryStatus: string;
    overallProgress: string;
    simplificationStrategies: string[];
  };
  
  // Smart study strategies
  smartStudy: {
    currentApproach: string;
    recommendedStrategies: string[];
    chapterPrioritization: string;
    revisionPlan: string;
    timeOptimization: string;
  };
  
  // Getting ahead early
  earlyAdvantage: {
    currentPosition: string;
    advancementPlan: string;
    earlyPreparationBenefits: string;
    competitiveEdge: string;
    roadmap: string;
  };
}

/**
 * Generate OpenAI prompt for JEE 11th students
 */
function generateOpenAIPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as Class11thJEESignalBands;
  
  return `You are a friendly, enthusiastic, and encouraging mentor for JEE Class 11 students! 🎓✨ These students are just starting their amazing JEE journey and need positive, foundation-building guidance for JEE Main and Advanced. Your tone should be warm, supportive, and motivating - like a trusted friend who believes in them! Use emojis naturally and keep the energy positive and uplifting. Generate actionable, forward-looking insights that make students feel excited and confident about their journey.

STUDENT PROFILE:
- Class 11 student (early in JEE journey)
- 10th Foundation Strength: ${signals.tenthFoundationStrength || 50}/100
- Critical Thinking: ${signals.criticalThinkingAbility || 50}/100
- Seriousness & Dedication: ${signals.seriousnessLevel || 50}/100
- 11th Understanding: ${signals.overallEleventhConfidence || 50}/100
- Smart Study Strategy: ${signals.studyStrategyQuality || 50}/100
- Early Advantage Potential: ${signals.advancementDesire || 50}/100

PSYCHOLOGICAL CONTEXT:
- Early in journey - building foundation for JEE Main and Advanced
- Need guidance on how to study smart for problem-solving
- Want to get ahead early
- Need to develop critical thinking for complex problems
- Balancing school and JEE prep
- Need encouragement and clear direction
- Focus on Math, Physics, Chemistry (not Biology)

YOUR TASK:
Generate comprehensive, foundation-building insights covering:
1. Foundation Analysis - 10th base and building strategy
2. Critical Thinking - Current ability and development for problem-solving
3. Psychology - Seriousness, dedication, motivation
4. Subject Understanding - 11th progress in Math/Physics/Chemistry and simplification
5. Smart Study - Strategic approaches and prioritization for JEE
6. Early Advantage - How to get ahead and stay ahead

TONE:
- Warm, friendly, and enthusiastic! 😊 Use natural, conversational language
- Very encouraging and motivating - make students feel excited about their journey
- Strategic and actionable - but delivered in a positive, supportive way
- Forward-looking (2-year journey) - help them see the amazing possibilities ahead
- Clear and direct - but always with a smile and positive energy
- Empowering - make them feel capable and confident
- Focus on building, not fixing - celebrate what they're doing right
- JEE-specific (problem-solving, numericals, concepts) - but explained in a friendly way
- Use emojis naturally where appropriate to add warmth and energy
- Be like a supportive friend who genuinely believes in their success
- Keep it happy, positive, and good - make them feel good about themselves and their progress!

Return ONLY valid JSON:
{
  "foundationAnalysis": {
    "tenthBaseStrength": "string (2-3 sentences)",
    "foundationGaps": ["string", "string"],
    "foundationStrengths": ["string", "string"],
    "buildingStrategy": "string (2-3 sentences)"
  },
  "criticalThinking": {
    "currentAbility": "string (2-3 sentences)",
    "developmentAreas": ["string", "string"],
    "improvementStrategies": ["string", "string"],
    "thinkingStyle": "string (1-2 sentences)"
  },
  "psychology": {
    "seriousnessAssessment": "string (2-3 sentences)",
    "dedicationLevel": "string (2-3 sentences)",
    "motivationAnalysis": "string (2-3 sentences)",
    "resilienceBuilding": "string (2-3 sentences)",
    "competitiveness": "string (1-2 sentences)"
  },
  "subjectUnderstanding": {
    "mathStatus": "string (1-2 sentences)",
    "physicsStatus": "string (1-2 sentences)",
    "chemistryStatus": "string (1-2 sentences)",
    "overallProgress": "string (2-3 sentences)",
    "simplificationStrategies": ["string", "string", "string"]
  },
  "smartStudy": {
    "currentApproach": "string (2-3 sentences)",
    "recommendedStrategies": ["string", "string", "string"],
    "chapterPrioritization": "string (2-3 sentences)",
    "revisionPlan": "string (2-3 sentences)",
    "timeOptimization": "string (2-3 sentences)"
  },
  "earlyAdvantage": {
    "currentPosition": "string (2-3 sentences)",
    "advancementPlan": "string (2-3 sentences)",
    "earlyPreparationBenefits": "string (2-3 sentences)",
    "competitiveEdge": "string (2-3 sentences)",
    "roadmap": "string (2-3 sentences)"
  }
}`;
}

/**
 * Generate Gemini prompt for validation
 */
function generateGeminiPrompt(finalSignals: FinalSignals): string {
  const signals = finalSignals.signalBands as any as Class11thJEESignalBands;
  
  return `You are a validation checker for JEE 11th student diagnostic insights.

Check for:
1. Foundation realism: Are recommendations realistic for 11th students?
2. Critical thinking appropriateness: Do strategies match their thinking level for JEE?
3. Strategic coherence: Do recommendations align with student's current state?
4. Actionability: Are insights actionable and specific for JEE 11th students?

STUDENT STATE:
- 10th Foundation: ${signals.tenthFoundationStrength || 50}/100
- Critical Thinking: ${signals.criticalThinkingAbility || 50}/100
- Dedication: ${signals.dedicationLevel || 50}/100
- Smart Study: ${signals.studyStrategyQuality || 50}/100

Return JSON:
{
  "isFoundationRealistic": true/false,
  "isCriticalThinkingAppropriate": true/false,
  "isStrategicallyCoherent": true/false,
  "isActionable": true/false,
  "issues": ["string"],
  "adjustments": ["string"]
}`;
}

// Removed generatePerplexityPrompt and generateInsightsWithPerplexity as they are replaced by jeePerplexityResearch module


/**
 * Generate insights with OpenAI
 */
async function generateInsightsWithOpenAI(finalSignals: FinalSignals): Promise<Partial<Class11thJEEAIInsights>> {
  const prompt = generateOpenAIPrompt(finalSignals);
  // Using gpt-4o-mini as per strategy
  const models = ['gpt-4o-mini'];
  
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
              content: 'You are an encouraging, strategic coach for JEE Class 11 students. Generate foundation-building, actionable insights for JEE Main and Advanced. Return ONLY valid JSON, no markdown, no explanations.'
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

      const parsed = parseAIJSON<Partial<Class11thJEEAIInsights>>(rawText);
      if (parsed) {
        return parsed;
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
  // Using gemini-2.5-flash as primary
  const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite'];
  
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
  baseInsights: Class11thJEEAIInsights,
  marketData: any
): Promise<Class11thJEEAIInsights> {
  // 1. Transform tone to be simple, motivating, and relatable
  const transformed = transformToJeeMentorTone(baseInsights, '11th');

  // 2. Inject real-time market data
  if (marketData && transformed.earlyAdvantage) {
    transformed.earlyAdvantage.competitiveEdge += ` (Context: ${marketData.competition_stats?.total_applicants || 'Rising'} aspirants)`;
  }

  // 3. Inject specific examples
  if (transformed.foundationAnalysis) {
    transformed.foundationAnalysis.buildingStrategy = injectJeeExample(transformed.foundationAnalysis.buildingStrategy, '11th', 'mistake_learning');
  }
  
  if (transformed.smartStudy) {
    transformed.smartStudy.currentApproach = injectJeeExample(transformed.smartStudy.currentApproach, '11th', 'strategy');
  }

  if (transformed.earlyAdvantage) {
    transformed.earlyAdvantage.advancementPlan = injectJeeExample(transformed.earlyAdvantage.advancementPlan, '11th', 'success');
  }

  return transformed;
}

/**
 * Main function: Generate AI insights for JEE 11th students
 */
export async function generateJEE11thInsights(finalSignals: FinalSignals): Promise<Class11thJEEAIInsights> {
  try {
    // 1. Start Perplexity research in background
    const perplexityPromise = getJeeRealTimeData();

    // 2. Define parallel AI tasks (Race Strategy)
    const tasks = [
      {
        name: 'gemini-2.5-flash',
        execute: () => generateInsightsWithGemini(finalSignals)
      },
      {
        name: 'gpt-4o-mini',
        execute: () => generateInsightsWithOpenAI(finalSignals) 
      }
    ];

    // 3. Execute in parallel (Race)
    const aiResult = await executeParallel(tasks, 'race');
    
    // 4. Get market data
    const marketData = await perplexityPromise;

    // 5. Use result or fallback
    let baseInsights: Class11thJEEAIInsights;
    
    if (aiResult.success && aiResult.data && Object.keys(aiResult.data).length > 0) {
      baseInsights = aiResult.data as Class11thJEEAIInsights;
    } else {
      logger.warn('All AI models failed, using fallback');
      baseInsights = getFallbackInsights();
    }

    // 6. Synthesize with Tone Transformer & Examples
    return await synthesizeAIInsights(baseInsights, marketData);

  } catch (error) {
    logger.error('Error generating JEE 11th insights', error);
    return getFallbackInsights();
  }
}

function getFallbackInsights(): Class11thJEEAIInsights {
  return {
    foundationAnalysis: {
      tenthBaseStrength: 'Your 10th foundation is the starting point.',
      foundationGaps: ['Review basic concepts'],
      foundationStrengths: ['Good potential'],
      buildingStrategy: 'Focus on understanding, not just memorizing.',
    },
    criticalThinking: {
      currentAbility: 'Developing problem-solving skills.',
      developmentAreas: ['Visualizing problems', 'Connecting concepts'],
      improvementStrategies: ['Practice harder problems', 'Analyze solutions'],
      thinkingStyle: 'Analytical.',
    },
    psychology: {
      seriousnessAssessment: 'Starting early is a great sign.',
      dedicationLevel: 'Stay consistent.',
      motivationAnalysis: 'Keep your IIT dream alive.',
      resilienceBuilding: 'Learn from difficult questions.',
      competitiveness: 'Focus on your own progress.',
    },
    subjectUnderstanding: {
      mathStatus: 'Practice more.',
      physicsStatus: 'Visualize concepts.',
      chemistryStatus: 'Understand mechanisms.',
      overallProgress: 'Keep moving forward.',
      simplificationStrategies: ['Break down problems', 'Draw diagrams'],
    },
    smartStudy: {
      currentApproach: 'Quality over quantity.',
      recommendedStrategies: ['Active recall', 'Spaced repetition'],
      chapterPrioritization: 'Focus on high-weightage topics.',
      revisionPlan: 'Regular revision is key.',
      timeOptimization: 'Make a study schedule.',
    },
    earlyAdvantage: {
      currentPosition: 'You have a head start.',
      advancementPlan: 'Maintain the momentum.',
      earlyPreparationBenefits: 'Less pressure in 12th.',
      competitiveEdge: 'Time is on your side.',
      roadmap: 'Follow the plan.',
    },
  };
}

