/**
 * JEE TONE TRANSFORMER
 * 
 * Transforms formal AI outputs into analytical, motivating, and strategy-focused language.
 * Injects relatable examples and interactive checks.
 */

import { JeeStudentExample, getRelevantJeeExample } from './jeeStudentExamples';

/**
 * Main transformation function
 */
export function transformToJeeMentorTone(
  content: any,
  context: '11th' | '12th' | 'repeater',
  sentiment: 'positive' | 'neutral' | 'concerned' = 'neutral'
): any {
  // Deep copy to avoid mutating original
  const transformed = JSON.parse(JSON.stringify(content));

  // Recursively transform strings in the object
  transformStringsRecursive(transformed, context);

  return transformed;
}

/**
 * Inject a specific example into a text block
 */
export function injectJeeExample(
  text: string,
  context: '11th' | '12th' | 'repeater',
  category?: JeeStudentExample['category']
): string {
  const example = getRelevantJeeExample(context, category);
  if (!example) return text;

  // Append example naturally
  return `${text} 

Real Life Example: ${example.story} (Lesson: ${example.lesson})`;
}

/**
 * Get a motivating opening line
 */
export function getJeeOpeningLine(context: '11th' | '12th' | 'repeater', sentiment: 'positive' | 'neutral' | 'concerned'): string {
  const openers = {
    '11th': {
      positive: "You've got a great head start! Class 11 is where engineers are made.",
      neutral: "Class 11 Physics and Math can hit hard, I know. But it's all about logic.",
      concerned: "It looks like the transition to JEE level is tough right now. Let's break it down."
    },
    '12th': {
      positive: "You're balancing things well! Keep pushing for that IIT seat.",
      neutral: "Managing Boards and JEE Mains is tricky, but you're in the game.",
      concerned: "Time is tight, but don't panic. A strategic plan is all you need."
    },
    'repeater': {
      positive: "You're showing the maturity of a topper. Your experience is paying off.",
      neutral: "Taking a drop is a strategic investment. Let's maximize your ROI.",
      concerned: "I know it's frustrating when scores stall. But we can debug this."
    }
  };

  return openers[context][sentiment] || openers[context]['neutral'];
}

/**
 * Recursive function to walk through the object and simple-fy strings
 */
function transformStringsRecursive(obj: any, context: '11th' | '12th' | 'repeater') {
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      obj[key] = simplifyLanguage(obj[key], context);
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      transformStringsRecursive(obj[key], context);
    }
  }
}

/**
 * Simplifies formal language to mentor tone (Analytical/Strategic)
 */
function simplifyLanguage(text: string, context: '11th' | '12th' | 'repeater'): string {
  let simple = text;

  // Dictionary of formal -> simple replacements (Tailored for JEE)
  const replacements = [
    { formal: /This indicates that/gi, simple: "This shows that" },
    { formal: /It is important to note that/gi, simple: "Key point:" },
    { formal: /It is recommended to/gi, simple: "I recommend you" },
    { formal: /utilize/gi, simple: "use" },
    { formal: /facilitate/gi, simple: "help" },
    { formal: /commence/gi, simple: "start" },
    { formal: /regarding/gi, simple: "about" },
    { formal: /fundamental/gi, simple: "core" },
    { formal: /subsequently/gi, simple: "then" },
    { formal: /approximately/gi, simple: "roughly" },
    { formal: /demonstrates/gi, simple: "shows" },
    { formal: /requires/gi, simple: "needs" },
    { formal: /essential/gi, simple: "crucial" },
    { formal: /optimize/gi, simple: "maximize" },
    { formal: /strategic approach/gi, simple: "game plan" },
    { formal: /academic performance/gi, simple: "scores" },
    { formal: /conceptual understanding/gi, simple: "grasp of concepts" },
    { formal: /mitigate/gi, simple: "minimize" },
    { formal: /prioritize/gi, simple: "target" },
    { formal: /Students are advised to/gi, simple: "You should" },
    { formal: /One must/gi, simple: "You need to" },
    { formal: /Therefore/gi, simple: "So," },
    { formal: /However/gi, simple: "But," },
    { formal: /Furthermore/gi, simple: "Also," },
    { formal: /Additionally/gi, simple: "Plus," },
    { formal: /Consequently/gi, simple: "As a result," }
  ];

  replacements.forEach(r => {
    simple = simple.replace(r.formal, r.simple);
  });

  // Specific context adjustments
  if (context === 'repeater') {
    simple = simple.replace(/failure/gi, "learning opportunity");
    simple = simple.replace(/failed/gi, "missed the mark");
  }

  return simple;
}
