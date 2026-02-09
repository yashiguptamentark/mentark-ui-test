/**
 * JMC TONE TRANSFORMER
 * 
 * Transforms formal/academic language to big-brother/sister conversational tone.
 * Adds interactive elements, real-life examples, and engaging language for journalism/media students.
 */

import { StructuredDescription } from './commerceY2AILanguageLayer';
import { JMCExample, getRelevantJMCExample } from './jmcExamples';

export interface TransformedDescription extends StructuredDescription {
  opening_line?: string; // Big-brother/sister opener
  real_life_example?: string; // Injected example
  interactive_element?: string; // Simulation or question
  closing_action?: string; // Actionable next step
}

/**
 * Transform structured description to big-brother/sister tone
 */
export function transformToBigBrotherTone(
  description: StructuredDescription,
  year: 1 | 2 | 3,
  context?: {
    category?: string;
    location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2';
    confidence_band?: 'low' | 'moderate' | 'high';
  }
): TransformedDescription {
  const transformed: TransformedDescription = { ...description };

  // Add opening line (big-brother/sister style)
  transformed.opening_line = getOpeningLine(year, context?.confidence_band);

  // Inject real-life example
  const example = getRelevantJMCExample(
    year,
    context?.category as any,
    context?.location
  );
  if (example) {
    transformed.real_life_example = example.story;
  }

  // Transform "what_this_means" to conversational
  transformed.what_this_means = description.what_this_means.map(item =>
    conversationalize(item, year)
  );

  // Transform "what_to_be_mindful_of" to supportive advice
  transformed.what_to_be_mindful_of = description.what_to_be_mindful_of.map(item =>
    transformAdvice(item, year)
  );

  // Transform "how_it_can_evolve" to actionable steps
  transformed.how_it_can_evolve = description.how_it_can_evolve.map(item =>
    makeActionable(item, year)
  );

  // Add interactive element
  transformed.interactive_element = getInteractiveElement(year, context?.category);

  // Add closing action
  transformed.closing_action = getClosingAction(year, context?.category);

  return transformed;
}

/**
 * Get big-brother/sister opening line
 */
function getOpeningLine(
  year: 1 | 2 | 3,
  confidence?: 'low' | 'moderate' | 'high'
): string {
  const openers = {
    year1: [
      "Look, here's the thing about Year 1 in media...",
      "Let me be straight with you about journalism...",
      "I've seen JMC students like you, and here's what I've learned...",
      "You know what? This is totally normal in media...",
      "Here's the reality about starting in journalism...",
    ],
    year2: [
      "Here's the reality check you need in Year 2...",
      "Let me tell you what's actually happening in media...",
      "I know someone who was in your position...",
      "Here's what I'd do if I were you in media...",
      "Time to get real about your media career...",
    ],
    year3: [
      "Let's talk about the elephant in the room...",
      "Here's the honest truth about media careers...",
      "I've seen this pattern before, and here's what works...",
      "Time for some real talk about journalism...",
      "Here's what successful media professionals do...",
    ],
  };

  const yearOpeners = year === 1 ? openers.year1 : year === 2 ? openers.year2 : openers.year3;
  return yearOpeners[Math.floor(Math.random() * yearOpeners.length)];
}

/**
 * Conversationalize text
 */
function conversationalize(text: string, year: 1 | 2 | 3): string {
  // Replace formal language with conversational
  let result = text
    .replace(/This indicates that/g, "This means")
    .replace(/It is important to/g, "You should")
    .replace(/One should/g, "You can")
    .replace(/It is recommended that/g, "I'd suggest")
    .replace(/Students typically/g, "Most students")
    .replace(/Individuals who/g, "People who");

  // Add year-specific tone
  if (year === 1) {
    result = result.replace(/must/g, "should");
    result = result.replace(/need to/g, "can start to");
  }

  return result;
}

/**
 * Transform advice to supportive tone
 */
function transformAdvice(text: string, year: 1 | 2 | 3): string {
  let result = text
    .replace(/Warning:/g, "Heads up:")
    .replace(/Caution:/g, "Just be aware:")
    .replace(/Avoid/g, "Try not to")
    .replace(/Do not/g, "Don't")
    .replace(/It is crucial/g, "It's important");

  // Add supportive language
  if (year === 1) {
    result = "Remember, you're just starting out. " + result;
  } else if (year === 2) {
    result = "You're building momentum now. " + result;
  } else {
    result = "You've come a long way. " + result;
  }

  return result;
}

/**
 * Make text actionable
 */
function makeActionable(text: string, year: 1 | 2 | 3): string {
  let result = text;

  // Add action verbs
  if (!result.toLowerCase().startsWith('start') && 
      !result.toLowerCase().startsWith('try') &&
      !result.toLowerCase().startsWith('build') &&
      !result.toLowerCase().startsWith('create')) {
    result = "Start by " + result.toLowerCase();
  }

  // Add year-specific actions
  if (year === 1) {
    result = result.replace(/can/g, "can start to");
  } else if (year === 2) {
    result = result.replace(/can/g, "should");
  } else {
    result = result.replace(/can/g, "must");
  }

  return result;
}

/**
 * Get interactive element
 */
function getInteractiveElement(year: 1 | 2 | 3, category?: string): string {
  const elements = {
    year1: [
      "Quick check: What's one story you've read this week that made you think? That's your starting point.",
      "Try this: Write one paragraph about something happening in your city. Don't overthink it - just write.",
      "Here's a challenge: Find 3 news stories from different sources about the same topic. Notice the differences?",
    ],
    year2: [
      "Quick assessment: Do you have 3 pieces of work you're proud of? If not, that's your Year 2 goal.",
      "Try this: Create a simple portfolio website (even on free platforms). Start with 3-5 pieces of work.",
      "Here's a challenge: Reach out to one media professional on LinkedIn. Ask for advice, not a job.",
    ],
    year3: [
      "Quick check: What's your strongest piece of work? That's your calling card.",
      "Try this: Apply to 5 media houses this week. Even if you don't get in, you'll learn the process.",
      "Here's a challenge: Create a 30-second video introducing yourself. Use it in applications.",
    ],
  };

  const yearElements = year === 1 ? elements.year1 : year === 2 ? elements.year2 : elements.year3;
  return yearElements[Math.floor(Math.random() * yearElements.length)];
}

/**
 * Get closing action
 */
function getClosingAction(year: 1 | 2 | 3, category?: string): string {
  const actions = {
    year1: [
      "Start building your portfolio - even one article or video counts.",
      "Follow 5 media professionals on social media. Learn from their work.",
      "Read/watch news from 3 different sources daily. Notice the differences.",
    ],
    year2: [
      "Build a portfolio with at least 5 pieces of work. Quality over quantity.",
      "Do one internship or freelance project this semester. Experience matters.",
      "Network with 3 media professionals. Build relationships, not just connections.",
    ],
    year3: [
      "Polish your portfolio. Make it your best work, not all your work.",
      "Apply to 10 media houses. Rejection is part of the process.",
      "Build a personal brand. Your social media is your portfolio too.",
    ],
  };

  const yearActions = year === 1 ? actions.year1 : year === 2 ? actions.year2 : actions.year3;
  return yearActions[Math.floor(Math.random() * yearActions.length)];
}

/**
 * Inject JMC example into text
 */
export function injectJMCExample(
  text: string,
  year: 1 | 2 | 3,
  category?: string,
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2'
): string {
  const example = getRelevantJMCExample(year, category as any, location);
  if (example) {
    return `${text}\n\nHere's a real example: ${example.story}\n\n${example.lesson}`;
  }
  return text;
}

/**
 * Add market data insights
 */
export function addMarketDataInsights(
  text: string,
  marketData: any
): string {
  if (!marketData) return text;

  let insights = text;

  if (marketData.salary_ranges?.entry_level) {
    insights += `\n\nSalary reality check: Entry-level positions in media typically pay ₹${marketData.salary_ranges.entry_level.min.toLocaleString()}-${marketData.salary_ranges.entry_level.max.toLocaleString()} per month.`;
  }

  if (marketData.in_demand_skills?.length > 0) {
    insights += `\n\nIn-demand skills right now: ${marketData.in_demand_skills.slice(0, 3).join(', ')}.`;
  }

  if (marketData.portfolio_importance?.portfolio_required) {
    insights += `\n\nPortfolio tip: ${marketData.portfolio_importance.portfolio_impact_on_salary}`;
  }

  return insights;
}
