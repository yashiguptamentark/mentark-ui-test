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
  const name = studentName ? studentName.split(' ')[0] : 'there';
  const prompt = `
You are an elder brother/sister talking to a JEE Repeater/Dropper. Use a warm, empathetic, supportive tone with real-life references and examples from Indian JEE preparation context.

STUDENT: ${name || "Student"}
PHASE: ${baseSlide.title} (${baseSlide.timeframe})
FOCUS: ${baseSlide.focusArea}

STUDENT PROFILE:
${context}

BASE GUIDANCE:
${baseSlide.bullets.join("\n")}

TONE REQUIREMENTS:
- Write like an elder sibling who understands the repeater journey
- Use empathetic, encouraging language: "I know this is tough, but...", "Many successful IITians were repeaters...", "Your experience is valuable..."
- Include real-life examples: "My friend who took a drop year and cracked IIT...", "Most repeaters struggle with...", "The comeback stories I've seen..."
- Be realistic but hopeful: "This isn't easy, but you've learned what doesn't work...", "Your second attempt gives you an edge..."
- Use Indian context: reference coaching institutes, common repeater mistakes, real scenarios
- Make it personal: address them by name when possible, acknowledge their courage
- For Repeaters: emphasize learning from past mistakes, strategic recalibration, psychological resilience

TASK:
1. Generate 4 personalized bullet points in elder brother/sister conversational tone with real-life references
2. Generate 2-3 key insights/warnings in the same tone, with practical examples

OUTPUT JSON (keep it conversational and real):
{
  "personalizedBullets": ["conversational point 1 with real example", "conversational point 2", "conversational point 3", "conversational point 4"],
  "keyInsights": ["insight 1 with real-life reference", "insight 2 with practical example"]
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
        "Focus on your weak areas - I've seen repeaters who improved by 200+ marks just by fixing weak topics.",
        "Consistency is key for repeaters - your experience gives you an edge, use it wisely."
      ]
    };
  }
}

async function generateSimulationTitleRepeater(context: string, studentName: string | null): Promise<string> {
  const name = studentName ? studentName.split(' ')[0] : null;
  const prompt = `
Generate a short, powerful 3-5 word title for a JEE Repeater's comeback journey in elder brother/sister tone.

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
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : "Your Comeback Story";
  } catch (e) {
    logger.warn('Failed to generate personalized simulation title, using fallback', { error: e });
    return "Your Comeback Story";
  }
}
