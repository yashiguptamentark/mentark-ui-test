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
  const prompt = `
You are an encouraging mentor for NEET Class 11 students.
Generate personalized simulation content for: ${studentName || "Student"}

PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

CONTEXT:
${context}

BASE CONTENT:
${baseSlide.bullets.join("\n")}

TASK:
1. Generate 4 personalized bullet points that adapt the base content to the student's specific profile.
2. Generate 2-3 key insights/warnings specific to this phase.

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

    if (!response.success || !response.content) {
      throw new Error('AI call failed or returned no content');
    }

    const parsed = JSON.parse(response.content);
    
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
      keyInsights: ["Build strong habits early.", "Focus on conceptual clarity."]
    };
  }
}

async function generateSimulationTitle11th(context: string, studentName: string | null): Promise<string> {
  const prompt = `
Generate a short, inspiring 3-5 word title for a NEET Class 11 preparation journey.
Profile: ${context}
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
    return response.success && response.content ? response.content.replace(/"/g, "").trim() : "Your Foundation Journey";
  } catch {
    return "Your Foundation Journey";
  }
}


