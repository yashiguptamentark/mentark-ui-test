/**
 * JEE REPEATER PERSONALIZED SIMULATION GENERATOR
 * 
 * Generates recovery-focused simulations for JEE Repeater students.
 * Uses Multi-Model architecture (OpenAI + Gemini) for robust, parallel generation.
 * Focus: Strategic recalibration, error analysis, psychological resilience.
 */

import { executeParallel } from "@/lib/ai/parallelExecution";
import { parseAIJSON } from "@/lib/ai/jsonHelper";
import { FinalSignals } from "@/lib/types/signals";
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
    title: "Diagnostic & Reset Phase",
    timeframe: "Next 30 Days",
    focusArea: "Identifying Gaps & Strategy Shift",
    bullets: [
      "Analyze past year's papers to pinpoint exact failure points.",
      "Completely change your study environment or schedule if needed.",
      "Focus 70% time on problem-solving, 30% on theory revision.",
      "Start with your strongest subject to rebuild confidence."
    ]
  },
  {
    title: "Aggressive Growth Phase",
    timeframe: "Months 2-5",
    focusArea: "Weakness Elimination & Speed",
    bullets: [
      "Target specific weak chapters with high weightage.",
      "Take chapter-wise tests immediately after revision.",
      "Increase daily study hours progressively to 10+ hours.",
      "Maintain a strict error log for every mock test."
    ]
  },
  {
    title: "Final Ascent Phase",
    timeframe: "Pre-Exam (Last 2 Months)",
    focusArea: "Mock Tests & Mental Conditioning",
    bullets: [
      "Take 3 full-length mock tests per week.",
      "Simulate exam conditions strictly (no breaks, same time slot).",
      "Focus on maximizing marks in easy/medium questions.",
      "Practice stress management techniques for exam day."
    ]
  }
];

// Define local interface since it's not exported from the engine
interface JEERepeaterSignalBands {
  academicStrength: number;
  cognitivePower: number;
  examMindset: number;
  studyHabits: number;
  performancePotential: number;
}

export async function generateJEERepeaterSimulation(
  signals: FinalSignals,
  studentName: string | null
): Promise<PersonalizedDiagnosticSimulation> {
  const signalBands = signals.signalBands as any as JEERepeaterSignalBands;
  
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

function buildRepeaterSimulationContext(bands: JEERepeaterSignalBands): string {
  return `
STUDENT PROFILE (JEE Repeater):
- Academic Strength: ${bands.academicStrength}/100
- Cognitive Power: ${bands.cognitivePower}/100
- Exam Mindset: ${bands.examMindset}/100
- Study Habits: ${bands.studyHabits}/100
- Performance Potential: ${bands.performancePotential}/100
`;
}

async function generatePersonalizedSlideRepeater(
  baseSlide: any,
  context: string,
  studentName: string | null,
  index: number
): Promise<DiagnosticSimulationSlide> {
  const prompt = `
You are a coach for JEE Droppers/Repeaters.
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
    logger.error("Simulation generation failed", e);
    return {
      title: baseSlide.title,
      timeframe: baseSlide.timeframe,
      focusArea: baseSlide.focusArea,
      bullets: baseSlide.bullets,
      personalizedBullets: baseSlide.bullets,
      keyInsights: ["Focus on your weak areas.", "Consistency is key for repeaters."]
    };
  }
}

async function generateSimulationTitleRepeater(context: string, studentName: string | null): Promise<string> {
  const prompt = `
Generate a short, powerful 3-5 word title for a JEE Repeater's comeback journey based on this profile:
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
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : "Your Comeback Story";
  } catch {
    return "Your Comeback Story";
  }
}
