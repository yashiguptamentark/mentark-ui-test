/**
 * NEET 11TH PERSONALIZED SIMULATION GENERATOR
 * 
 * Generates foundation-focused, long-term simulations for Class 11 students.
 * Focus: Next 3 months, Next 6 months, End of 11th Grade.
 */

import { AIGateway } from "@/lib/orchestration/aiGateway";
import { selectAIModel, AITaskType } from "@/lib/ai/aiModelRouter";
import { FinalSignals } from "@/lib/types/signals";
import { Class11thSignalBands } from "./neet11thSignalEngine";
import { logger } from "./logger";
import { parseAIJSON } from "@/lib/ai/jsonHelper";

export interface DiagnosticSimulationSlide {
  title: string;
  timeframe: string;
  bullets: string[];
  personalizedBullets: string[];
  keyInsights: string[];
  focusArea: string;
}

export interface PersonalizedDiagnosticSimulation {
  studentName: string | null;
  personalizedTitle: string;
  slides: [DiagnosticSimulationSlide, DiagnosticSimulationSlide, DiagnosticSimulationSlide];
}

const BASE_SLIDES_11TH = [
  {
    title: "Foundation Building Phase",
    timeframe: "Next 3 Months",
    focusArea: "Habit Formation & Concept Clarity",
    bullets: [
      "Establish a consistent daily study routine (4-6 hours self-study).",
      "Focus deeply on NCERT for Biology and Chemistry.",
      "Master basic mathematical tools required for Physics.",
      "Identify and fill any gaps from 10th-grade foundation."
    ]
  },
  {
    title: "Acceleration Phase",
    timeframe: "Next 6 Months",
    focusArea: "Problem Solving & Application",
    bullets: [
      "Increase problem-solving frequency (50+ questions daily).",
      "Start taking part-syllabus tests regularly.",
      "Analyze errors to understand conceptual misunderstandings.",
      "Begin interconnecting concepts across chapters."
    ]
  },
  {
    title: "Class 11 Completion Phase",
    timeframe: "End of 11th Grade",
    focusArea: "Consolidation & 12th Readiness",
    bullets: [
      "Ensure zero backlogs in high-weightage 11th chapters.",
      "Complete a full revision of Class 11 syllabus.",
      "Start early reading of Class 12 NCERT Biology.",
      "Maintain high physical and mental energy levels."
    ]
  }
];

export async function generateNEET11thSimulation(
  signals: FinalSignals,
  studentName: string | null
): Promise<PersonalizedDiagnosticSimulation> {
  const signalBands = signals.signalBands as any as Class11thSignalBands;
  
  // Build context for AI
  const context = build11thSimulationContext(signalBands);
  
  // Generate personalized content
  const personalizedSlides = await Promise.all(
    BASE_SLIDES_11TH.map((slide, index) => 
      generatePersonalizedSlide11th(slide, context, studentName, index)
    )
  );

  // Generate title
  const title = await generateSimulationTitle11th(context, studentName);

  return {
    studentName,
    personalizedTitle: title,
    slides: personalizedSlides as [DiagnosticSimulationSlide, DiagnosticSimulationSlide, DiagnosticSimulationSlide]
  };
}

function build11thSimulationContext(bands: Class11thSignalBands): string {
  return `
STUDENT PROFILE (NEET 11th):
- 10th Foundation: ${bands.tenthFoundationStrength}/100
- Critical Thinking: ${bands.criticalThinkingAbility}/100
- Dedication: ${bands.dedicationLevel}/100
- Smart Study: ${bands.studyStrategyQuality}/100
- Early Advantage: ${bands.advancementDesire}/100
- Physics Progress: ${bands.eleventhPhysicsProgress}/100
`;
}

async function generatePersonalizedSlide11th(
  baseSlide: any,
  context: string,
  studentName: string | null,
  index: number
): Promise<DiagnosticSimulationSlide> {
  const name = studentName ? studentName.split(' ')[0] : 'there';
  const prompt = `
You are an elder brother/sister talking to a Class 11 NEET student. Use a warm, conversational, supportive tone with real-life references and examples from Indian NEET preparation context.

STUDENT: ${name || "Student"}
PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

STUDENT PROFILE:
${context}

BASE GUIDANCE:
${baseSlide.bullets.join("\n")}

TONE REQUIREMENTS:
- Write like an elder sibling who's been through NEET preparation
- Use conversational language: "Look, here's the thing...", "I've seen students who...", "Trust me on this..."
- Include real-life examples: "My friend who cracked AIIMS did this...", "Most students struggle with...", "The toppers I know always..."
- Be encouraging but realistic: "This might feel tough, but...", "I'm not going to sugarcoat it..."
- Use Indian context: reference coaching institutes, common mistakes, real scenarios
- Make it personal: address them by name when possible, use "you" not "students"
- For Class 11: emphasize foundation building, habit formation, NCERT focus

TASK:
1. Generate 4 personalized bullet points in elder brother/sister conversational tone with real-life references
2. Generate 2-3 key insights/warnings in the same tone, with practical examples

OUTPUT JSON (keep it conversational and real):
{
  "personalizedBullets": ["conversational point 1 with real example", "conversational point 2", "conversational point 3", "conversational point 4"],
  "keyInsights": ["insight 1 with real-life reference", "insight 2 with practical example"]
}
`;

  const aiGateway = new AIGateway();
  const model = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);

  try {
    const response = await aiGateway.callAI({
      role: "explanation",
      prompt,
      provider: "openai",
      model: model.model
    } as any);

    if (!response.success || !response.content) {
      throw new Error('AI call failed or returned no content');
    }

    const parsed = parseAIJSON<{ personalizedBullets: string[], keyInsights: string[] }>(response.content);
    
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: parsed?.personalizedBullets || baseSlide.bullets,
      keyInsights: parsed?.keyInsights || []
    };
  } catch (e) {
    logger.warn('Failed to generate personalized slide content, using fallback', { 
      phase: baseSlide.title, 
      error: e 
    });
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: baseSlide.bullets,
      keyInsights: [
        "Build strong habits early - I've seen students who improved dramatically just by being consistent.",
        "Focus on conceptual clarity - NCERT is your Bible, master it first."
      ]
    };
  }
}

async function generateSimulationTitle11th(context: string, studentName: string | null): Promise<string> {
  const name = studentName ? studentName.split(' ')[0] : null;
  const prompt = `
Generate a short, inspiring 3-5 word title for a NEET Class 11 preparation journey in elder brother/sister tone.

STUDENT PROFILE:
${context}
Name: ${name || "Student"}

Make it personal and encouraging, like an elder sibling would say. Examples: "Your Foundation Journey", "Building Your Path", "Your 2-Year Roadmap"

Output just the title string, no quotes.
`;

  const aiGateway = new AIGateway();
  const model = selectAIModel(AITaskType.CAREER_PATH_EXPLANATION);

  try {
    const response = await aiGateway.callAI({
      role: "explanation",
      prompt,
      provider: "openai",
      model: model.model
    } as any);
    return response.success && response.content ? response.content.replace(/"/g, "").trim() : "Your Foundation Journey";
  } catch (e) {
    logger.warn('Failed to generate personalized simulation title, using fallback', { error: e });
    return "Your Foundation Journey";
  }
}


