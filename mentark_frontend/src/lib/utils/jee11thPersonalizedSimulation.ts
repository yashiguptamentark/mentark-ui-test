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
  const prompt = `
You are a mentor for Class 11 JEE students.
Generate personalized simulation content for: ${studentName || "Student"}

PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

CONTEXT:
${context}

BASE CONTENT:
${baseSlide.bullets.join("\n")}

TASK:
1. Generate 4 personalized bullet points that adapt the base content to the student's specific profile.
2. Generate 2-3 key insights/warnings specific to this phase for this student.

OUTPUT JSON:
{
  "personalizedBullets": ["point 1", "point 2", "point 3", "point 4"],
  "keyInsights": ["insight 1", "insight 2"]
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
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: baseSlide.bullets,
      keyInsights: ["Focus on building strong concepts.", "Avoid backlogs at all costs."]
    };
  }
}

async function generateSimulationTitle11th(context: string, studentName: string | null): Promise<string> {
  const prompt = `
Generate a short, inspiring 3-5 word title for a JEE Class 11 foundation journey based on this profile:
${context}
Name: ${studentName || "Student"}
Output just the string.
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
  } catch {
    return "Your Foundation Journey";
  }
}


