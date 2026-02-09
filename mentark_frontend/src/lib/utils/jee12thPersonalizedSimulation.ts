/**
 * JEE 12TH PERSONALIZED SIMULATION GENERATOR
 * 
 * Generates time-aware, strategic future simulations for Class 12 JEE students.
 * Uses Multi-Model architecture (OpenAI + Gemini) for robust, parallel generation.
 * Focus: Next 30 days, Next 3 months, Final run-up to JEE Main/Advanced.
 */

import { executeParallel } from "@/lib/ai/parallelExecution";
import { parseAIJSON } from "@/lib/ai/jsonHelper";
import { FinalSignals } from "@/lib/types/signals";
import { JEE12thSignalBands } from "./jee12thSignalEngine";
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

const BASE_SLIDES_12TH = [
  {
    title: "Velocity Phase",
    timeframe: "Next 30 Days",
    focusArea: "Speed & Accuracy Optimization",
    bullets: [
      "Identify speed-killer topics where you spend too much time.",
      "Implement a strict daily routine balancing Boards and JEE prep.",
      "Start timed drills for Chemistry to maximize score/minute.",
      "Fix one major conceptual blocker in Math per week."
    ]
  },
  {
    title: "Integration Phase",
    timeframe: "Next 3 Months",
    focusArea: "Mock Strategy & Board Balance",
    bullets: [
      "Shift to full-syllabus mock tests (at least 2 per week).",
      "Analyze errors to distinguish between conceptual vs. calculation mistakes.",
      "Deep revision of high-weightage Class 11 Physics topics.",
      "Refine your exam attempting strategy (e.g., C-P-M order)."
    ]
  },
  {
    title: "Peak Performance Phase",
    timeframe: "Till JEE Main",
    focusArea: "Exam Temperament",
    bullets: [
      "Daily full-length mock tests with exam-like conditions.",
      "Rapid revision using short notes and formula sheets.",
      "Focus purely on accuracy and mental stamina.",
      "Simulate exam day biological clock (9-12 / 3-6)."
    ]
  }
];

export async function generateJEE12thSimulation(
  signals: FinalSignals,
  studentName: string | null
): Promise<PersonalizedDiagnosticSimulation> {
  const signalBands = signals.signalBands as any as JEE12thSignalBands;
  
  // Build context for AI
  const context = build12thSimulationContext(signalBands);
  
  // Generate personalized content
  const personalizedSlides = await Promise.all(
    BASE_SLIDES_12TH.map((slide, index) => 
      generatePersonalizedSlide12th(slide, context, studentName, index)
    )
  );

  // Generate title
  const title = await generateSimulationTitle12th(context, studentName);

  return {
    studentName,
    personalizedTitle: title,
    slides: personalizedSlides as [DiagnosticSimulationSlide, DiagnosticSimulationSlide, DiagnosticSimulationSlide]
  };
}

function build12thSimulationContext(bands: JEE12thSignalBands): string {
  return `
STUDENT PROFILE (JEE 12th):
- 11th Foundation: ${bands.eleventhFoundationStrength}/100
- Problem Solving Speed: ${bands.problemSolvingSpeed}/100
- Time Efficiency: ${bands.timeEfficiency}/100
- Strategic Focus: ${bands.strategicFocus}/100
- Study Efficiency: ${bands.studyEfficiency}/100
`;
}

async function generatePersonalizedSlide12th(
  baseSlide: any,
  context: string,
  studentName: string | null,
  index: number
): Promise<DiagnosticSimulationSlide> {
  const prompt = `
You are a strategic JEE coach for Class 12 students.
Generate personalized simulation content for: ${studentName || "Student"}

PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

CONTEXT:
${context}

BASE CONTENT:
${baseSlide.bullets.join("\n")}

TASK:
1. Generate 4 personalized bullet points that adapt the base content to the student's specific profile (strengths/weaknesses).
2. Generate 2-3 key insights/warnings specific to this phase for this student.

OUTPUT JSON:
{
  "personalizedBullets": ["point 1", "point 2", "point 3", "point 4"],
  "keyInsights": ["insight 1", "insight 2"]
}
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
            { role: 'system', content: 'You are a strategic JEE coach. Return valid JSON.' },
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
    logger.error("Simulation generation failed", e);
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: baseSlide.bullets,
      keyInsights: ["Focus on consistency.", "Track your progress daily."]
    };
  }
}

async function generateSimulationTitle12th(context: string, studentName: string | null): Promise<string> {
  const prompt = `
Generate a short, inspiring 3-5 word title for a JEE Class 12 preparation journey based on this profile:
${context}
Name: ${studentName || "Student"}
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
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : "Your Strategic Journey";
  } catch {
    return "Your Strategic Journey";
  }
}
