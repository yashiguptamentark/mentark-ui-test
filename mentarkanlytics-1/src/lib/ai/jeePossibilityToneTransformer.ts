import { JEE_POSSIBILITY_EXAMPLES } from './jeePossibilityStudentExamples';

/**
 * Injects a relevant example into the AI response based on context.
 */
export function injectJeePossibilityExample(
  text: string,
  context: '12th' | 'repeater' | 'all',
  category?: 'tier2_success' | 'pivot_to_tech' | 'skill_over_college' | 'resilience'
): string {
  if (Math.random() > 0.7) return text;

  const relevantExamples = JEE_POSSIBILITY_EXAMPLES.filter(
    ex => (ex.context === context || ex.context === 'all') && 
          (!category || ex.category === category)
  );

  if (relevantExamples.length === 0) return text;

  const randomExample = relevantExamples[Math.floor(Math.random() * relevantExamples.length)];
  
  return `${text}\n\n**Real World Insight:** ${randomExample.story} *${randomExample.lesson}*`;
}

/**
 * Transforms formal AI text into an Analytical & Strategic mentor tone.
 */
export function transformToJeePossibilityTone(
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
      obj[key] = simplifyAndStrategize(obj[key], context);
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      transformStringsRecursive(obj[key], context);
    }
  }
}

function simplifyAndStrategize(text: string, context: '12th' | 'repeater'): string {
  let simple = text;

  const replacements = [
    { formal: /This indicates/gi, simple: "The data shows" },
    { formal: /It is important to note/gi, simple: "Critical point:" },
    { formal: /Furthermore,/gi, simple: "Plus," },
    { formal: /Consequently,/gi, simple: "Therefore," },
    { formal: /suboptimal/gi, simple: "needs optimization" },
    { formal: /deficiency/gi, simple: "logic gap" },
    { formal: /mitigate/gi, simple: "debug" },
    { formal: /exhibit/gi, simple: "show" },
    { formal: /commence/gi, simple: "start" },
    { formal: /utilize/gi, simple: "leverage" },
    { formal: /strategic alignment/gi, simple: "product-market fit" },
  ];

  replacements.forEach(r => {
    simple = simple.replace(r.formal, r.simple);
  });

  if (context === 'repeater') {
    simple = simple.replace(/failure/gi, "iteration");
    simple = simple.replace(/failed/gi, "missed the target");
    simple = simple.replace(/waste/gi, "sunk cost");
    simple = simple.replace(/lagging/gi, "processing");
  } else {
    simple = simple.replace(/failure/gi, "feedback loop");
    simple = simple.replace(/end of the road/gi, "pivot point");
  }

  return simple;
}
