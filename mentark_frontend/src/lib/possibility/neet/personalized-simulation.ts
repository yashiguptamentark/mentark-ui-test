/**
 * NEET 12th Personalized Simulation Generator
 * 
 * Uses AI (OpenAI + Gemini) to personalize base simulations based on analytics.
 * Multi-Model Strategy: OpenAI (Primary), Gemini (Enrichment).
 */

import { executeParallel } from "@/lib/ai/parallelExecution";
import { parseAIJSON } from "@/lib/ai/jsonHelper";
import { logger } from "@/lib/utils/logger";
import type {
  NEETPossibilityOutput,
  NEETPossibilityCategoryId,
  NEETSimulation,
  SimulationSlide,
  DomainScore,
  BuiltCapabilityCard,
} from "./types";
import { NEET_SIMULATIONS, NEET_CATEGORY_LABELS } from "./content";
import { buildMedicalPossibilityContext } from "./ai-discovery";

export interface PersonalizedSimulation extends NEETSimulation {
  personalizedTitle: string;
  personalizedSlides: [
    PersonalizedSimulationSlide,
    PersonalizedSimulationSlide,
    PersonalizedSimulationSlide
  ];
}

export interface PersonalizedSimulationSlide extends SimulationSlide {
  personalizedBullets: string[]; // Personalized bullets based on user profile
  keyInsights: string[]; // Key insights specific to user's profile
  timeframe?: string; // Optional timeframe for display (e.g., "Next 30 Days")
  focusArea?: string; // Optional focus area for display (e.g., "Optimization & Quick Wins")
}

export async function generatePersonalizedSimulation(
  categoryId: NEETPossibilityCategoryId,
  analyticsData: NEETPossibilityOutput,
  studentName: string | null
): Promise<PersonalizedSimulation> {
  // Get base simulation
  const baseSimulation = NEET_SIMULATIONS[categoryId][analyticsData.attemptType];
  const categoryLabel = NEET_CATEGORY_LABELS[categoryId].label;

  // Collect all signals from domain scores
  const allSignals: Record<string, number> = {};
  Object.values(analyticsData.domainScores).forEach((domainScore) => {
    Object.entries(domainScore.signals).forEach(([signal, value]) => {
      allSignals[signal] = value;
    });
  });

  // Build context for AI
  const context = buildMedicalPossibilityContext(
    analyticsData.domainScores,
    allSignals,
    analyticsData.attemptType,
    analyticsData.metadata.confidence_score
  );

  // Get category alignment
  const category = analyticsData.categories.find((c) => c.id === categoryId);
  const alignment = category?.alignment || "moderate";
  const alignmentScore = category?.alignmentScore || 50;

  // Generate personalized content for each slide
  const personalizedSlides: PersonalizedSimulationSlide[] = await Promise.all(
    baseSimulation.slides.map(async (baseSlide, index) => {
      return await generatePersonalizedSlide(
        baseSlide,
        analyticsData.domainScores,
        analyticsData.builtCards,
        context,
        categoryId,
        categoryLabel,
        alignment,
        alignmentScore,
        studentName,
        index
      );
    })
  );

  // Generate personalized title
  const personalizedTitle = await generatePersonalizedTitle(
    baseSimulation.title,
    categoryLabel,
    alignment,
    studentName
  );

  return {
    ...baseSimulation,
    personalizedTitle,
    personalizedSlides: personalizedSlides as [
      PersonalizedSimulationSlide,
      PersonalizedSimulationSlide,
      PersonalizedSimulationSlide
    ],
  };
}

async function generatePersonalizedSlide(
  baseSlide: SimulationSlide,
  domainScores: Record<string, DomainScore>,
  builtCards: BuiltCapabilityCard[],
  context: any,
  categoryId: NEETPossibilityCategoryId,
  categoryLabel: string,
  alignment: "strong" | "moderate" | "exploratory",
  alignmentScore: number,
  studentName: string | null,
  slideIndex: number
): Promise<PersonalizedSimulationSlide> {
  const prompt = buildSlidePersonalizationPrompt(
    baseSlide,
    domainScores,
    builtCards,
    context,
    categoryLabel,
    alignment,
    alignmentScore,
    studentName,
    slideIndex
  );

  const tasks = [
    {
      name: 'gpt-4o',
      execute: () => fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            { role: 'system', content: 'You are a career strategist. Return valid JSON.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7
        })
      }).then(res => res.json()).then(data => data.choices?.[0]?.message?.content)
    },
    {
      name: 'gemini-2.5-flash',
      execute: () => fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }).then(res => res.json()).then(data => data.candidates?.[0]?.content?.parts?.[0]?.text)
    }
  ];

  try {
    const result = await executeParallel(tasks, 'race');

    if (!result.success || !result.data) {
      throw new Error('All AI models failed');
    }

    const parsed = parseAIJSON<{ personalizedBullets: string[], keyInsights: string[] }>(result.data);

    return {
      title: baseSlide.title,
      bullets: baseSlide.bullets,
      personalizedBullets: (parsed?.personalizedBullets || baseSlide.bullets).slice(0, 5),
      keyInsights: (parsed?.keyInsights || []).slice(0, 3),
    };
  } catch (error) {
    logger.error("Failed to generate personalized slide", error as Error);
    return {
      title: baseSlide.title,
      bullets: baseSlide.bullets,
      personalizedBullets: baseSlide.bullets,
      keyInsights: [],
      timeframe: (baseSlide as any).timeframe || undefined,
      focusArea: (baseSlide as any).focusArea || undefined,
    };
  }
}

function buildSlidePersonalizationPrompt(
  baseSlide: SimulationSlide,
  domainScores: Record<string, DomainScore>,
  builtCards: BuiltCapabilityCard[],
  context: any,
  categoryLabel: string,
  alignment: "strong" | "moderate" | "exploratory",
  alignmentScore: number,
  studentName: string | null,
  slideIndex: number
): string {
  const phaseNames = ["Early Phase", "Mid Phase", "Longer View"];
  const phaseName = phaseNames[slideIndex] || "Phase";
  
  return `You are helping a NEET student understand how a healthcare career path might unfold for them.

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what typically happens in this phase, personalized to their profile
- Use neutral, factual, non-promotional language
- Focus on typical patterns, not predictions
- Personalize based on their domain scores and capabilities

STUDENT CONTEXT:
${studentName ? `- Name: ${studentName}` : "- NEET student"}
- Category: ${categoryLabel}
- Alignment: ${alignment} (${alignmentScore}% alignment score)
- Preparation Endurance: ${domainScores.preparation_endurance?.score || 50}/100 (${domainScores.preparation_endurance?.band || "developing"})
- Medical Learning Alignment: ${domainScores.medical_learning_alignment?.score || 50}/100 (${domainScores.medical_learning_alignment?.band || "developing"})
- Pressure & Identity Load: ${domainScores.pressure_identity_load?.score || 50}/100 (${domainScores.pressure_identity_load?.band || "developing"})
- Execution Stability: ${domainScores.execution_stability?.score || 50}/100 (${domainScores.execution_stability?.band || "developing"})
- Human & Career Orientation: ${domainScores.human_career_orientation?.score || 50}/100 (${domainScores.human_career_orientation?.band || "developing"})

BUILT CAPABILITIES:
${builtCards.map((card, i) => `${i + 1}. ${card.title}: ${card.description}`).join("\n")}

BASE SIMULATION CONTENT (${phaseName}):
Title: ${baseSlide.title}
Base Bullets:
${baseSlide.bullets.map((b, i) => `${i + 1}. ${b}`).join("\n")}

YOUR TASK:
Generate personalized bullets and insights for this phase that:
1. Reference the student's domain scores and capabilities
2. Personalize the base content based on their alignment and profile
3. Explain what typically happens in this phase for someone with their profile
4. Include 2-3 key insights specific to their profile

Return ONLY valid JSON:
{
  "personalizedBullets": [
    "bullet point 1 (personalized based on their profile)",
    "bullet point 2",
    "bullet point 3",
    "bullet point 4",
    "bullet point 5"
  ],
  "keyInsights": [
    "insight 1 specific to their profile",
    "insight 2",
    "insight 3"
  ]
}

Be factual, neutral, and respectful. No predictions, no guarantees, no prescriptive language.`;
}

async function generatePersonalizedTitle(
  baseTitle: string,
  categoryLabel: string,
  alignment: "strong" | "moderate" | "exploratory",
  studentName: string | null
): Promise<string> {
  const alignmentText =
    alignment === "strong"
      ? "Strong Alignment"
      : alignment === "moderate"
      ? "Moderate Alignment"
      : "Exploratory Path";
  return `${baseTitle} - ${alignmentText}`;
}
