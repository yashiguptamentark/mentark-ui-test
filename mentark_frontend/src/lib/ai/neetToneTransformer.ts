/**
 * NEET TONE TRANSFORMER
 * 
 * Transforms formal AI outputs into simple, motivating, "big brother/sister" language.
 * Injects relatable examples and interactive checks.
 */

import { NeetStudentExample, getRelevantNeetExample } from './neetStudentExamples';

// Generic interface for the structured output we want to transform
// We'll adapt this to the specific 11th/12th/Repeater interfaces in the language layers
export interface BaseStructuredOutput {
  [key: string]: any;
}

/**
 * Main transformation function
 */
export function transformToNeetMentorTone(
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
export function injectNeetExample(
  text: string,
  context: '11th' | '12th' | 'repeater',
  category?: NeetStudentExample['category']
): string {
  const example = getRelevantNeetExample(context, category);
  if (!example) return text;

  // Append example naturally
  return `${text} 

Example: ${example.story} (Lesson: ${example.lesson})`;
}

/**
 * Get a motivating opening line
 */
export function getNeetOpeningLine(context: '11th' | '12th' | 'repeater', sentiment: 'positive' | 'neutral' | 'concerned'): string {
  const openers = {
    '11th': {
      positive: "You're off to a great start! Class 11 is where the dream begins.",
      neutral: "Class 11 can feel like a big jump from Class 10, right? That's totally normal.",
      concerned: "Hey, it looks like things are a bit tough right now. Don't worry, we can fix this."
    },
    '12th': {
      positive: "You're handling the pressure well! Keep this momentum going.",
      neutral: "Balancing Boards and NEET is a juggling act, but you've got this.",
      concerned: "I know the clock is ticking and it feels stressful. Let's take a deep breath and prioritize."
    },
    'repeater': {
      positive: "Your experience is your biggest weapon this time. You're showing great progress!",
      neutral: "Taking a drop year is a brave decision. Let's make it count.",
      concerned: "It's tough when scores don't move, I get it. But you've come this far, let's not give up now."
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
 * Simplifies formal language to simple, mentorship tone
 */
function simplifyLanguage(text: string, context: '11th' | '12th' | 'repeater'): string {
  let simple = text;

  // Dictionary of formal -> simple replacements
  const replacements = [
    { formal: /This indicates that/gi, simple: "This means" },
    { formal: /It is important to note that/gi, simple: "Here's the thing:" },
    { formal: /It is recommended to/gi, simple: "You should try to" },
    { formal: /utilize/gi, simple: "use" },
    { formal: /facilitate/gi, simple: "help" },
    { formal: /commence/gi, simple: "start" },
    { formal: /regarding/gi, simple: "about" },
    { formal: /fundamental/gi, simple: "basic" },
    { formal: /subsequently/gi, simple: "then" },
    { formal: /approximately/gi, simple: "around" },
    { formal: /demonstrates/gi, simple: "shows" },
    { formal: /requires/gi, simple: "needs" },
    { formal: /essential/gi, simple: "key" },
    { formal: /optimize/gi, simple: "improve" },
    { formal: /strategic approach/gi, simple: "smart plan" },
    { formal: /academic performance/gi, simple: "marks" },
    { formal: /conceptual understanding/gi, simple: "understanding of concepts" },
    { formal: /mitigate/gi, simple: "reduce" },
    { formal: /prioritize/gi, simple: "focus on" },
    { formal: /Students are advised to/gi, simple: "I'd suggest you" },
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
    simple = simple.replace(/failure/gi, "setback");
    simple = simple.replace(/failed/gi, "didn't make it last time");
  }

  return simple;
}
