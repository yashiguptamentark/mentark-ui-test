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
  const name = studentName ? studentName.split(' ')[0] : 'there';
  const prompt = `
You are an elder brother/sister talking to a Class 12 NEET student. Use a warm, conversational, supportive tone with real-life references and examples from Indian NEET preparation context.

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
- For Class 12: emphasize time management, board-NEET balance, exam strategy, NCERT mastery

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
            { role: 'system', content: 'You are an elder sibling mentor for NEET students. Return valid JSON only, no markdown, no explanations.' },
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
        "Focus on consistency - I've seen students who improved by 100+ marks just by being consistent.",
        "Track your progress daily - it helps you see how far you've come."
      ]
    };
  }
}

async function generateSimulationTitle12th(context: string, studentName: string | null): Promise<string> {
  const name = studentName ? studentName.split(' ')[0] : null;
  const prompt = `
Generate a short, inspiring 3-5 word title for a NEET Class 12 preparation journey in elder brother/sister tone.

STUDENT PROFILE:
${context}
Name: ${name || "Student"}

Make it personal and encouraging, like an elder sibling would say. Examples: "Your Strategic Journey", "Your Final Push", "Your 6-Month Roadmap"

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
    return result.success && result.data ? result.data.replace(/"/g, "").trim() : "Your Strategic Journey";
  } catch (e) {
    logger.warn('Failed to generate personalized simulation title, using fallback', { error: e });
    return "Your Strategic Journey";
  }
}
