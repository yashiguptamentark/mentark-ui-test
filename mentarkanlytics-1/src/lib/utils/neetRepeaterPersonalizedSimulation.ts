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
  const name = studentName ? studentName.split(' ')[0] : 'there';
  const prompt = `
You are an elder brother/sister talking to a NEET Repeater/Dropper. Use a warm, empathetic, supportive tone with real-life references and examples from Indian NEET preparation context.

STUDENT: ${name || "Student"}
PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

STUDENT PROFILE:
${context}

BASE GUIDANCE:
${baseSlide.bullets.join("\n")}

TONE REQUIREMENTS:
- Write like an elder sibling who understands the repeater journey
- Use empathetic, encouraging language: "I know this is tough, but...", "Many successful doctors were repeaters...", "Your experience is valuable..."
- Include real-life examples: "My friend who took a drop year and cracked AIIMS...", "Most repeaters struggle with...", "The comeback stories I've seen..."
- Be realistic but hopeful: "This isn't easy, but you've learned what doesn't work...", "Your second attempt gives you an edge..."
- Use Indian context: reference coaching institutes, common repeater mistakes, real scenarios
- Make it personal: address them by name when possible, acknowledge their courage
- For Repeaters: emphasize learning from past mistakes, strategic recalibration, psychological resilience, NCERT mastery

TASK:
1. Generate 4 personalized bullet points in elder brother/sister conversational tone with real-life references
2. Generate 2-3 key insights/warnings in the same tone, with practical examples

OUTPUT JSON (keep it conversational and real):
{
  "personalizedBullets": ["conversational point 1 with real example", "conversational point 2", "conversational point 3", "conversational point 4"],
  "keyInsights": ["insight 1 with real-life reference", "insight 2 with practical example"]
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
            { role: 'system', content: 'You are an elder sibling mentor for NEET repeaters. Return valid JSON only, no markdown, no explanations.' },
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
        "Trust the process - I've seen repeaters who improved by 200+ marks just by fixing weak topics.",
        "Focus on daily improvements - your experience gives you an edge, use it wisely."
      ]
    };
  }
}

async function generateSimulationTitleRepeater(context: string, studentName: string | null): Promise<string> {
  const name = studentName ? studentName.split(' ')[0] : null;
  const prompt = `
Generate a short, powerful 3-5 word title for a NEET Repeater's comeback journey in elder brother/sister tone.

STUDENT PROFILE:
${context}
Name: ${name || "Student"}

Make it encouraging and personal, like an elder sibling would say. Examples: "Your Comeback Story", "Your Second Chance", "Your Redemption Journey"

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
  } catch (e) {
    logger.warn('Failed to generate personalized simulation title, using fallback', { error: e });
    return "Your Comeback Journey";
  }
}
