/**
 * JEE 11TH PERSONALIZED SIMULATION GENERATOR
 * 
 * Generates future simulations for Class 11 JEE students.
 * Focus: Foundation building, conceptual depth, avoiding backlogs.
 */

import { AIGateway } from "@/lib/orchestration/aiGateway";
import { selectAIModel, AITaskType } from "@/lib/ai/aiModelRouter";
import { FinalSignals } from "@/lib/types/signals";
import { Class11thJEESignalBands } from "./jee11thSignalEngine";
import { logger } from "./logger";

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
    title: "Foundation Phase",
    timeframe: "Next 3 Months",
    focusArea: "Concept Clarity & Habits",
    bullets: [
      "Master the basics of Mechanics and Mole Concept.",
      "Build a consistent 4-hour self-study routine.",
      "Identify and fix any gaps from Class 10th Math.",
      "Start creating your own short notes for revision."
    ]
  },
  {
    title: "Momentum Phase",
    timeframe: "Next 6 Months",
    focusArea: "Depth & Problem Solving",
    bullets: [
      "Increase difficulty level to JEE Advanced problems.",
      "Regularly attend mock tests to build exam temperament.",
      "Ensure no backlogs are created in new chapters.",
      "Analyze test performance to identify weak areas."
    ]
  },
  {
    title: "Consolidation Phase",
    timeframe: "End of Class 11",
    focusArea: "Revision & Class 12 Readiness",
    bullets: [
      "Complete revision of the entire Class 11 syllabus.",
      "Strengthen weak topics before moving to Class 12.",
      "Take full syllabus mock tests for Class 11.",
      "Plan a smooth transition to Class 12 topics."
    ]
  }
];

export async function generateJEE11thSimulation(
  signals: FinalSignals,
  studentName: string | null
): Promise<PersonalizedDiagnosticSimulation> {
  const signalBands = signals.signalBands as any as Class11thJEESignalBands;
  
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

function build11thSimulationContext(bands: Class11thJEESignalBands): string {
  return `
STUDENT PROFILE (JEE 11th):
- 10th Foundation: ${bands.tenthFoundationStrength}/100
- Critical Thinking: ${bands.criticalThinkingAbility}/100
- Dedication: ${bands.dedicationLevel}/100
- Study Strategy: ${bands.studyStrategyQuality}/100
- Advancement Desire: ${bands.advancementDesire}/100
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
You are an elder brother/sister talking to a Class 11 JEE student. Use a warm, conversational, supportive tone with real-life references and examples from Indian JEE preparation context.

STUDENT: ${name || "Student"}
PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

STUDENT PROFILE:
${context}

BASE GUIDANCE:
${baseSlide.bullets.join("\n")}

TONE REQUIREMENTS:
- Write like an elder sibling who's been through JEE preparation
- Use conversational language: "Look, here's the thing...", "I've seen students who...", "Trust me on this..."
- Include real-life examples: "My friend who cracked IIT Delhi did this...", "Most students struggle with...", "The toppers I know always..."
- Be encouraging but realistic: "This might feel tough, but...", "I'm not going to sugarcoat it..."
- Use Indian context: reference coaching institutes, common mistakes, real scenarios
- Make it personal: address them by name when possible, use "you" not "students"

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

    const parsed = JSON.parse(response.content || '{}');
    
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: parsed.personalizedBullets || baseSlide.bullets,
      keyInsights: parsed.keyInsights || []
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
        "Focus on building strong concepts - this foundation will help you in Class 12.",
        "Avoid backlogs at all costs - I've seen too many students struggle because of this."
      ]
    };
  }
}

async function generateSimulationTitle11th(context: string, studentName: string | null): Promise<string> {
  const name = studentName ? studentName.split(' ')[0] : null;
  const prompt = `
Generate a short, inspiring 3-5 word title for a JEE Class 11 foundation journey in elder brother/sister tone.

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
    return (response.content || "Your Foundation Journey").replace(/"/g, "").trim();
  } catch (e) {
    logger.warn('Failed to generate personalized simulation title, using fallback', { error: e });
    return "Your Foundation Journey";
  }
}


