import { NEET_POSSIBILITY_EXAMPLES } from './neetPossibilityStudentExamples';

/**
 * Injects a relevant example into the AI response based on context.
 */
export function injectNeetPossibilityExample(
  text: string,
  context: '12th' | 'repeater' | 'all',
  category?: 'pivot_success' | 'gap_year_strategy' | 'alternative_career' | 'resilience'
): string {
  // 30% chance to NOT inject an example to avoid repetition if called frequently
  if (Math.random() > 0.7) return text;

  const relevantExamples = NEET_POSSIBILITY_EXAMPLES.filter(
    ex => (ex.context === context || ex.context === 'all') && 
          (!category || ex.category === category)
  );

  if (relevantExamples.length === 0) return text;

  const randomExample = relevantExamples[Math.floor(Math.random() * relevantExamples.length)];
  
  return `${text}\n\n**Real Story:** ${randomExample.story} *${randomExample.lesson}*`;
}

/**
 * Transforms formal AI text into a supportive, "Life Beyond NEET" mentor tone.
 */
export function transformToNeetPossibilityTone(
  content: any,
  context: '12th' | 'repeater'
): any {
  const transformed = JSON.parse(JSON.stringify(content));
  transformStringsRecursive(transformed, context);
  return transformed;
}

function transformStringsRecursive(obj: any, context: '12th' | 'repeater') {
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      obj[key] = simplifyAndHumanize(obj[key], context);
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      transformStringsRecursive(obj[key], context);
    }
  }
}

function simplifyAndHumanize(text: string, context: '12th' | 'repeater'): string {
  let simple = text;

  // Replacements for formal/academic language
  const replacements = [
    { formal: /This indicates that/gi, simple: "This shows" },
    { formal: /It is important to note that/gi, simple: "Here's the truth:" },
    { formal: /Furthermore,/gi, simple: "Also," },
    { formal: /Consequently,/gi, simple: "So," },
    { formal: /In conclusion,/gi, simple: "Bottom line:" },
    { formal: /utilize/gi, simple: "use" },
    { formal: /demonstrate/gi, simple: "show" },
    { formal: /facilitate/gi, simple: "help" },
    { formal: /suboptimal/gi, simple: "needs work" },
    { formal: /deficiency/gi, simple: "gap" },
    { formal: /mitigate/gi, simple: "reduce" },
    { formal: /exhibit/gi, simple: "show" },
    { formal: /commence/gi, simple: "start" },
    { formal: /terminate/gi, simple: "end" },
    { formal: /endeavor/gi, simple: "try" },
    { formal: /career trajectory/gi, simple: "career path" },
    { formal: /strategic alignment/gi, simple: "good fit" },
  ];

  replacements.forEach(r => {
    simple = simple.replace(r.formal, r.simple);
  });

  // Context-specific softening
  if (context === 'repeater') {
    simple = simple.replace(/failure/gi, "setback");
    simple = simple.replace(/failed/gi, "didn't clear it this time");
    simple = simple.replace(/waste/gi, "learning experience");
    simple = simple.replace(/lagging behind/gi, "taking a different path");
  } else {
    // 12th specific
    simple = simple.replace(/failure/gi, "learning curve");
    simple = simple.replace(/end of the road/gi, "just the beginning");
  }

  return simple;
}
