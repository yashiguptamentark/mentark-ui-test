/**
 * NEET REPEATER PERSONALIZED SIMULATION GENERATOR
 * 
 * Generates psychology-aware, recovery-focused simulations for Repeater students.
 * Uses Multi-Model architecture (OpenAI + Gemini) for robust, parallel generation.
 * Focus: Next 30 days (Recovery), Next 3 Months (Momentum), Till NEET (Peak).
 */

import { executeParallel } from "@/lib/ai/parallelExecution";
import { parseAIJSON } from "@/lib/ai/jsonHelper";
import { FinalSignals } from "@/lib/types/signals";
import { RepeaterSignalBands } from "./neetRepeaterSignalEngine";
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

const BASE_SLIDES_REPEATER = [
  {
    title: "Reset & Recovery Phase",
    timeframe: "Next 30 Days",
    focusArea: "Psychology & Strategy Shift",
    bullets: [
      "Completely analyze previous attempt's errors without judgment.",
      "Establish a sustainable routine that avoids burnout.",
      "Reconnect with 'why' you started this journey.",
      "Identify 3 key strategic changes from last year."
    ]
  },
  {
    title: "Momentum Building Phase",
    timeframe: "Next 3 Months",
    focusArea: "Mastery & Gap Filling",
    bullets: [
      "Aggressive coverage of weak chapters identified in diagnostics.",
      "Consistent mock testing (part-syllabus) to track improvement.",
      "Maintain emotional stability through small wins.",
      "Deepen conceptual understanding where rote learning failed."
    ]
  },
  {
    title: "Peak Performance Phase",
    timeframe: "Till NEET Exam",
    focusArea: "Execution & Confidence",
    bullets: [
      "Exam simulation matching biological clock (2-5 PM).",
      "Error log revision to prevent repeating mistakes.",
      "Focus on accuracy over attempting everything.",
      "Visualize success to build subconscious confidence."
    ]
  }
];

export async function generateNEETRepeaterSimulation(
  signals: FinalSignals,
  studentName: string | null
): Promise<PersonalizedDiagnosticSimulation> {
  const signalBands = signals.signalBands as any as RepeaterSignalBands;
  
  // Build context for AI
  const context = buildRepeaterSimulationContext(signalBands);
  
  // Generate personalized content
  const personalizedSlides = await Promise.all(
    BASE_SLIDES_REPEATER.map((slide, index) => 
      generatePersonalizedSlideRepeater(slide, context, studentName, index)
    )
  );

  // Generate title
  const title = await generateSimulationTitleRepeater(context, studentName);

  return {
    studentName,
    personalizedTitle: title,
    slides: personalizedSlides as [DiagnosticSimulationSlide, DiagnosticSimulationSlide, DiagnosticSimulationSlide]
  };
}

function buildRepeaterSimulationContext(bands: RepeaterSignalBands): string {
  return `
STUDENT PROFILE (NEET Repeater):
- Emotional Recovery: ${bands.emotionalRecovery}/100
- Strategy Effectiveness: ${bands.strategyEffectiveness}/100
- Mock Score Trend: ${bands.mockScoreImprovement > 0 ? "Improving" : "Stagnant/Declining"}
- Revision Effectiveness: ${bands.revisionEffectiveness}/100
- Current Motivation: ${bands.motivationLevel}/100
- Confidence Recovery: ${bands.confidenceRecovery}/100
`;
}

async function generatePersonalizedSlideRepeater(
  baseSlide: any,
  context: string,
  studentName: string | null,
  index: number
): Promise<DiagnosticSimulationSlide> {
  const prompt = `
You are an empathetic yet strategic coach for NEET Repeater students.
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

  // Define Parallel Tasks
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
            { role: 'system', content: 'You are an empathetic coach. Return valid JSON.' },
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
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: parsed?.personalizedBullets || baseSlide.bullets,
      keyInsights: parsed?.keyInsights || []
    };
  } catch (e) {
    logger.error("Repeater simulation generation failed", e);
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: baseSlide.bullets,
      keyInsights: ["Trust the process.", "Focus on daily improvements."]
    };
  }
}

async function generateSimulationTitleRepeater(context: string, studentName: string | null): Promise<string> {
  const prompt = `
Generate a short, inspiring 3-5 word title for a NEET Repeater's comeback journey.
Profile: ${context}
Output just the string.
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
            { role: 'system', content: 'You are an inspiring coach.' },
            { role: 'user', content: prompt }
          ]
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
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : "Your Comeback Journey";
  } catch {
    return "Your Comeback Journey";
  }
}
