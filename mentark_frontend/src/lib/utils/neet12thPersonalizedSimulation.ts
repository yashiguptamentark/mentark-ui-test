/**
 * NEET 12TH PERSONALIZED SIMULATION GENERATOR
 * 
 * Generates time-aware, strategic future simulations for Class 12 students.
 * Uses Multi-Model architecture (OpenAI + Gemini) for robust, parallel generation.
 * Focus: Next 30 days, Next 3 months, Final run-up to NEET.
 */

import { executeParallel } from "@/lib/ai/parallelExecution";
import { parseAIJSON } from "@/lib/ai/jsonHelper";
import { FinalSignals } from "@/lib/types/signals";
import { Class12thSignalBands } from "./neet12thSignalEngine";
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
    title: "Immediate Action Phase",
    timeframe: "Next 30 Days",
    focusArea: "Optimization & Quick Wins",
    bullets: [
      "Identify and secure 'low-hanging fruit' chapters for quick marks.",
      "Establish a strict daily routine balancing Boards and NEET prep.",
      "Start timed practice for high-weightage topics.",
      "Fix one major concept gap per week."
    ]
  },
  {
    title: "Consolidation Phase",
    timeframe: "Next 3 Months",
    focusArea: "Building Momentum",
    bullets: [
      "Shift focus to full-syllabus mock tests (at least 1 per week).",
      "Deep revision of Class 11th topics alongside 12th completion.",
      "Analyze mock test errors pattern-by-pattern.",
      "Increase problem-solving speed through drill practice."
    ]
  },
  {
    title: "Final Sprint",
    timeframe: "Till NEET Exam",
    focusArea: "Peak Performance",
    bullets: [
      "Daily full-length mock tests with exam-like conditions.",
      "Rapid revision using short notes and flashcards.",
      "Focus purely on accuracy and time management.",
      "Maintain physical and mental stamina for the big day."
    ]
  }
];

export async function generateNEET12thSimulation(
  signals: FinalSignals,
  studentName: string | null
): Promise<PersonalizedDiagnosticSimulation> {
  const signalBands = signals.signalBands as any as Class12thSignalBands;
  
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

function build12thSimulationContext(bands: Class12thSignalBands): string {
  return `
STUDENT PROFILE (NEET 12th):
- Foundation Strength: ${bands.foundationStrength}/100 (${getBandLabel(bands.foundationStrength)})
- Time Efficiency: ${bands.timeEfficiency}/100 (${getBandLabel(bands.timeEfficiency)})
- Gap Awareness: ${bands.gapAwareness}/100 (${getBandLabel(bands.gapAwareness)})
- Strategic Planning: ${bands.strategicPlanning}/100 (${getBandLabel(bands.strategicPlanning)})
- First Attempt Confidence: ${bands.firstAttemptConfidence}/100 (${getBandLabel(bands.firstAttemptConfidence)})
- 11th Retention: ${bands.eleventhRetention}/100
- 12th Progress: ${bands.twelfthProgress}/100
`;
}

function getBandLabel(score: number): string {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Moderate";
  if (score >= 40) return "Developing";
  return "Needs Attention";
}

async function generatePersonalizedSlide12th(
  baseSlide: any,
  context: string,
  studentName: string | null,
  index: number
): Promise<DiagnosticSimulationSlide> {
  const prompt = `
You are a strategic NEET coach for Class 12 students.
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
            { role: 'system', content: 'You are a strategic NEET coach. Return valid JSON.' },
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
Generate a short, inspiring 3-5 word title for a NEET Class 12 preparation journey based on this profile:
${context}
Name: ${studentName || "Student"}

Examples: "Strategic Acceleration Path", "Foundation Rebuilding Journey", "High-Velocity Sprint"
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
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : "Your Personal Preparation Journey";
  } catch {
    return "Your Personal Preparation Journey";
  }
}
