/**
 * MENTARK — JEE 12th Personalized Simulation Generator
 * 
 * Uses AI (OpenAI + Gemini) to personalize base simulations based on analytics.
 * Multi-Model Strategy: OpenAI (Primary), Gemini (Enrichment).
 */

import { executeParallel } from "@/lib/ai/parallelExecution";
import { parseAIJSON } from "@/lib/ai/jsonHelper";
import { logger } from "@/lib/utils/logger";
import type {
  JEEPossibilityOutput,
  JEEPossibilityCategoryId,
  JEESimulation,
  SimulationSlide,
  DomainScore,
  BuiltCapabilityCard,
} from "./types";
import { JEE_SIMULATIONS, JEE_CATEGORY_LABELS } from "./content";
import { buildEngineeringPossibilityContext } from "./ai-discovery";

export interface PersonalizedSimulation extends JEESimulation {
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
}

export async function generatePersonalizedSimulation(
  categoryId: JEEPossibilityCategoryId,
  analyticsData: JEEPossibilityOutput,
  studentName: string | null
): Promise<PersonalizedSimulation> {
  // Get base simulation with fallback
  const categorySimulations = JEE_SIMULATIONS[categoryId];
  if (!categorySimulations) {
    throw new Error(`No simulations found for category: ${categoryId}`);
  }
  
  // Map attemptType to simulation key (12th -> first_time)
  const simulationKey = analyticsData.attemptType === '12th' ? 'first_time' : analyticsData.attemptType;
  
  let simulation = categorySimulations[simulationKey];
  if (!simulation) {
    // Fallback to first_time if specific simulation is missing
    simulation = categorySimulations['first_time'] || categorySimulations['repeater'];
    if (!simulation) {
      throw new Error(`No simulation found for attemptType: ${analyticsData.attemptType}`);
    }
    logger.warn(`Using fallback simulation for ${categoryId}/${analyticsData.attemptType}`);
  }
  
  const categoryLabel = JEE_CATEGORY_LABELS[categoryId].label;

  // Collect all signals from domain scores
  const allSignals: Record<string, number> = {};
  Object.values(analyticsData.domainScores).forEach((domainScore) => {
    Object.entries(domainScore.signals).forEach(([signal, value]) => {
      allSignals[signal] = value;
    });
  });

  // Build context for AI
  const confidenceScore = (analyticsData.metadata as any)?.confidence_score ?? 0.7;
  const context = buildEngineeringPossibilityContext(
    analyticsData.domainScores,
    allSignals,
    analyticsData.attemptType,
    confidenceScore
  );

  // Get category alignment
  const category = analyticsData.categories.find((c) => c.id === categoryId);
  const alignment = category?.alignment || "moderate";
  const alignmentScore = category?.alignmentScore || 50;

  // Try to generate personalized content, with fallback to base content
  let personalizedSlides: PersonalizedSimulationSlide[];
  
  try {
    // Generate personalized content for each slide
    personalizedSlides = await Promise.all(
      simulation.slides.map(async (baseSlide, index) => {
        try {
          return await generatePersonalizedSlide(
            baseSlide,
            analyticsData.domainScores,
            analyticsData.builtCards,
            { ...context, attemptType: analyticsData.attemptType },
            categoryId,
            categoryLabel,
            alignment,
            alignmentScore,
            studentName,
            index
          );
        } catch (slideError) {
          logger.warn(`Failed to personalize slide ${index}, using fallback`);
          return createFallbackSlide(baseSlide, analyticsData.domainScores, alignment, studentName);
        }
      })
    );
  } catch (error) {
    logger.warn("Failed to generate personalized slides, using fallback");
    // Create fallback slides based on profile
    personalizedSlides = simulation.slides.map((baseSlide) => 
      createFallbackSlide(baseSlide, analyticsData.domainScores, alignment, studentName)
    );
  }

  // Generate personalized title
  const personalizedTitle = await generatePersonalizedTitle(
    simulation.title,
    categoryLabel,
    alignment,
    studentName
  );

  return {
    ...simulation,
    personalizedTitle,
    personalizedSlides: personalizedSlides as [
      PersonalizedSimulationSlide,
      PersonalizedSimulationSlide,
      PersonalizedSimulationSlide
    ],
  };
}

// Fallback function when AI fails
function createFallbackSlide(
  baseSlide: SimulationSlide,
  domainScores: Record<string, DomainScore>,
  alignment: "strong" | "moderate" | "exploratory",
  studentName: string | null
): PersonalizedSimulationSlide {
  const endurance = domainScores.preparation_endurance;
  const learning = domainScores.engineering_learning_alignment;
  const pressure = domainScores.pressure_identity_load;
  
  // Create personalized bullets based on domain scores
  const personalizedBullets = baseSlide.bullets.map((bullet) => {
    // Add personalization based on profile
    if (studentName && Math.random() > 0.7) {
      return bullet.replace(/Students/i, studentName).replace(/student/i, "you");
    }
    return bullet;
  });
  
  // Create key insights based on profile (elder brother tone)
  const name = studentName ? studentName.split(' ')[0] : 'there';
  const keyInsights: string[] = [];
  
  if (endurance?.band === 'strong' || endurance?.band === 'stable') {
    keyInsights.push(`Your 2-year prep journey shows solid stamina, ${name} - that's valuable for any technical path you choose.`);
  } else if (endurance?.band === 'fragile' || endurance?.band === 'strained') {
    keyInsights.push("Building sustainable routines will be important - I've seen students who improved by focusing on consistency over intensity.");
  }
  
  if (learning?.band === 'strong') {
    keyInsights.push("Your engineering thinking style from JEE prep aligns well with technical careers - many successful engineers I know had similar profiles.");
  }
  
  if (pressure?.band === 'fragile' || pressure?.band === 'strained') {
    keyInsights.push("Focus on building confidence gradually - most engineers didn't crack IIT, but they found their path and are doing great.");
  }
  
  if (alignment === 'strong') {
    keyInsights.push("This alternative path aligns strongly with what your prep journey reveals - you have strengths that can work here.");
  }
  
  return {
    title: baseSlide.title,
    bullets: baseSlide.bullets,
    personalizedBullets: personalizedBullets.slice(0, 5),
    keyInsights: keyInsights.slice(0, 3),
  };
}

async function generatePersonalizedSlide(
  baseSlide: SimulationSlide,
  domainScores: Record<string, DomainScore>,
  builtCards: BuiltCapabilityCard[],
  context: any,
  categoryId: JEEPossibilityCategoryId,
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
            { role: 'system', content: 'You are an elder sibling mentor for JEE students. Return valid JSON only, no markdown, no explanations.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          response_format: { type: "json_object" }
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

  const name = studentName ? studentName.split(' ')[0] : 'there';
  const attemptContext = context?.attemptType === 'repeater' ? 'Repeater/Dropper' : 
                         context?.attemptType === '12th' ? 'Class 12' : 'student';
  
  return `You are an elder brother/sister talking to a JEE ${attemptContext} student who couldn't crack JEE Main/Advanced. They've spent 2 years preparing, and now we're exploring alternative career paths based on what their preparation journey reveals about their thinking style, interests, and capabilities.

CONTEXT: This student didn't crack JEE, but their 2-year prep journey shows valuable insights about their learning style, interests, and strengths. We're showing them alternative engineering/technical career paths that align with their profile.

STUDENT: ${name || "Student"}
PHASE: ${phaseName} (${baseSlide.title})
ALTERNATIVE CAREER PATH: ${categoryLabel}
ALIGNMENT WITH THEIR PROFILE: ${alignment} (${alignmentScore}% - based on their prep journey signals)

WHAT THEIR 2-YEAR PREP JOURNEY REVEALS:
- Preparation Endurance: ${domainScores.preparation_endurance?.score || 50}/100 (${domainScores.preparation_endurance?.band || "developing"}) - Shows their stamina for long-term learning
- Engineering Learning Alignment: ${domainScores.engineering_learning_alignment?.score || 50}/100 (${domainScores.engineering_learning_alignment?.band || "developing"}) - How their thinking style aligns with technical learning
- Pressure & Identity Load: ${domainScores.pressure_identity_load?.score || 50}/100 (${domainScores.pressure_identity_load?.band || "developing"}) - Their ability to handle pressure
- Execution Stability: ${domainScores.execution_stability?.score || 50}/100 (${domainScores.execution_stability?.band || "developing"}) - Their consistency and execution ability
- Career & Technical Orientation: ${domainScores.career_technical_orientation?.score || 50}/100 (${domainScores.career_technical_orientation?.band || "developing"}) - Their natural inclination towards technical careers

CAPABILITIES BUILT DURING PREP:
${builtCards.map((card, i) => `${i + 1}. ${card.title}: ${card.description}`).join("\n")}

BASE CAREER PATH GUIDANCE (${phaseName}):
Title: ${baseSlide.title}
${baseSlide.bullets.map((b, i) => `${i + 1}. ${b}`).join("\n")}

TONE REQUIREMENTS (Elder Brother/Sister):
- Acknowledge their journey: "I know JEE didn't work out, but your 2-year prep taught you something valuable..."
- Be empathetic but forward-looking: "Many successful engineers didn't crack IIT, but they found their path..."
- Use real-life examples: "My friend who couldn't crack JEE but went to a state college is now at Google...", "Most engineers I know didn't go to IIT, but they're doing great..."
- Reference Indian context: State colleges, tier-2/tier-3 engineering, alternative paths, real career stories
- Make it personal: Address them by name, use "you" not "students"
- For ${attemptContext}: Acknowledge their specific situation (first attempt vs repeater)
- Focus on their strengths from prep journey, not failures

CRITICAL RULES:
- Do NOT recommend, predict outcomes, or guarantee success
- Explain what typically happens in this alternative career path phase
- Personalize based on their domain scores and what their prep journey reveals
- Focus on how their prep journey strengths align with this alternative path
- Be factual, neutral, and respectful

TASK:
1. Generate 5 personalized bullet points showing how this alternative career path aligns with their prep journey strengths
2. Generate 2-3 key insights connecting their 2-year prep experience to this career path
3. Use elder brother/sister conversational tone with real-life examples from Indian engineering context

OUTPUT JSON (keep it conversational and real):
{
  "personalizedBullets": [
    "point 1 connecting their prep journey strengths to this alternative path with real example",
    "point 2",
    "point 3",
    "point 4",
    "point 5"
  ],
  "keyInsights": [
    "insight 1 connecting their prep experience to this career path",
    "insight 2 with real-life reference",
    "insight 3"
  ]
}`;
}

async function generatePersonalizedTitle(
  baseTitle: string,
  categoryLabel: string,
  alignment: "strong" | "moderate" | "exploratory",
  studentName: string | null
): Promise<string> {
  const name = studentName ? studentName.split(' ')[0] : null;
  const prompt = `
Generate a short, inspiring 3-5 word title for a JEE student exploring alternative engineering career paths after not cracking JEE, in elder brother/sister tone.

STUDENT: ${name || "Student"}
CATEGORY: ${categoryLabel}
ALIGNMENT: ${alignment}

Make it personal and encouraging, like an elder sibling would say. Examples: "Your Engineering Journey", "Finding Your Path", "Alternative Routes Forward"

Output just the title string, no quotes.
`;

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
            { role: 'system', content: 'You are an elder sibling mentor. Return just the title string.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7
        })
      }).then(res => res.json()).then(data => data.choices?.[0]?.message?.content)
    }
  ];

  try {
    const result = await executeParallel(tasks, 'race');
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : `${baseTitle} - Your Path Forward`;
  } catch (e) {
    logger.warn('Failed to generate personalized title, using fallback', { error: e });
    return `${baseTitle} - Your Path Forward`;
  }
}
