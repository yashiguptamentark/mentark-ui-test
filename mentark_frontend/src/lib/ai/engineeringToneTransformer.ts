/**
 * ENGINEERING TONE TRANSFORMER
 *
 * Transforms formal/academic language to big-brother/sister conversational tone.
 * Adds interactive elements, real-life examples, and engaging language.
 */

import { StructuredDescription } from './commerceY2AILanguageLayer';
import {
  EngineeringExample,
  getRelevantEngineeringExample,
} from './engineeringExamples';

export type EngineeringBranchContext = 'CSE' | 'ME' | 'ECE' | 'EE' | 'Mechanical' | 'Electronics' | 'Electrical';

export interface TransformedDescription extends StructuredDescription {
  opening_line?: string;
  real_life_example?: string;
  interactive_element?: string;
  closing_action?: string;
}

export function transformToBigBrotherTone(
  description: StructuredDescription,
  year: 1 | 2 | 3 | 4,
  context?: {
    category?: string;
    location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2';
    confidence_band?: 'low' | 'moderate' | 'high';
    branch?: EngineeringBranchContext;
  }
): TransformedDescription {
  const transformed: TransformedDescription = { ...description };

  transformed.opening_line = getOpeningLine(
    year,
    context?.confidence_band
  );

  const example = getRelevantEngineeringExample(
    year,
    context?.category as EngineeringExample['category'],
    context?.location
  );
  if (example) {
    transformed.real_life_example = example.story;
  }

  transformed.what_this_means = description.what_this_means.map((item) =>
    conversationalize(item, year)
  );
  transformed.what_to_be_mindful_of =
    description.what_to_be_mindful_of.map((item) =>
      transformAdvice(item, year)
    );
  transformed.how_it_can_evolve = description.how_it_can_evolve.map((item) =>
    makeActionable(item, year)
  );

  transformed.interactive_element = getInteractiveElement(
    year,
    context?.category
  );
  transformed.closing_action = getClosingAction(year, context?.category);

  return transformed;
}

function getOpeningLine(
  year: 1 | 2 | 3 | 4,
  confidence?: 'low' | 'moderate' | 'high'
): string {
  const openers: Record<string, string[]> = {
    year1: [
      "Look, here's the thing about Year 1...",
      "Let me be straight with you...",
      "I've seen students like you, and here's what I've learned...",
      "You know what? This is totally normal...",
    ],
    year2: [
      "Here's the reality check you need...",
      "Let me tell you what's actually happening...",
      "I know someone who was in your position...",
      "Here's what I'd do if I were you...",
    ],
    year3: [
      "Let's talk about the elephant in the room...",
      "Here's the honest truth...",
      "I've seen this pattern before, and here's what works...",
      "Time for some real talk...",
    ],
    year4: [
      "Final year — here's what matters now...",
      "You're almost there. Here's the real picture...",
      "I've seen grads in your spot. Here's what helps...",
      "Let's cut to what actually moves the needle...",
    ],
  };
  const key =
    year === 1 ? 'year1' : year === 2 ? 'year2' : year === 3 ? 'year3' : 'year4';
  const arr = openers[key] ?? openers.year1;
  return arr[Math.floor(Math.random() * arr.length)];
}

function conversationalize(text: string, year: 1 | 2 | 3 | 4): string {
  let t = text;
  const pairs: Array<[RegExp, string]> = [
    [/This indicates that/gi, 'This means'],
    [/It is important to note that/gi, "Here's the thing"],
    [/Students typically/gi, "I've seen students"],
    [/Furthermore/gi, 'Also'],
    [/Additionally/gi, 'Plus'],
    [/Moreover/gi, 'And'],
  ];
  for (const [re, sub] of pairs) t = t.replace(re, sub);
  return t;
}

function transformAdvice(text: string, _year: 1 | 2 | 3 | 4): string {
  return text
    .replace(/should/gi, 'could')
    .replace(/must/gi, "it helps to")
    .replace(/critical/gi, 'important');
}

function makeActionable(text: string, _year: 1 | 2 | 3 | 4): string {
  let t = text;
  t = t.replace(/improve/gi, 'build').replace(/develop/gi, 'work on');
  return t;
}

function getInteractiveElement(
  year: 1 | 2 | 3 | 4,
  _category?: string
): string | undefined {
  const el: Record<string, string[]> = {
    year1: [
      'Quick check: On a scale of 1–10, how settled do you feel in college?',
      "Here's a thought: If you had to master ONE skill this semester, what would it be?",
    ],
    year2: [
      'Scenario: You get two internship offers — startup vs MNC. Which do you choose and why?',
      'Quick test: Can you explain your career goal in 30 seconds?',
    ],
    year3: [
      "Decision simulation: Job offer vs higher studies. What's your framework?",
      "Reality check: What's your backup plan if Plan A doesn't work out?",
    ],
    year4: [
      'Final-year check: How ready do you feel for placements or further studies?',
      "Quick audit: What's the one gap you still want to close before graduating?",
    ],
  };
  const key =
    year === 1 ? 'year1' : year === 2 ? 'year2' : year === 3 ? 'year3' : 'year4';
  const arr = el[key] ?? el.year1;
  return arr[Math.floor(Math.random() * arr.length)];
}

function getClosingAction(
  year: 1 | 2 | 3 | 4,
  _category?: string
): string | undefined {
  const actions: Record<string, string[]> = {
    year1: [
      'This week, pick ONE thing from above and do it.',
      'Your homework: Reflect on what you learned. Write down 3 insights.',
    ],
    year2: [
      'This month, focus on building ONE skill from the list above.',
      'Action item: Update your LinkedIn. Add projects and skills.',
    ],
    year3: [
      'This week, make ONE decision — job or higher studies? Start preparing.',
      'Next step: Network with 3 people in your target industry.',
    ],
    year4: [
      'Focus on one concrete action this week — application, skill, or network.',
      'Before you graduate: Fix the single biggest gap you still have.',
    ],
  };
  const key =
    year === 1 ? 'year1' : year === 2 ? 'year2' : year === 3 ? 'year3' : 'year4';
  const arr = actions[key] ?? actions.year1;
  return arr[Math.floor(Math.random() * arr.length)];
}

export function injectEngineeringExample(
  summary: string,
  example: { story: string } | null
): string {
  if (!example?.story) return summary;
  const sentences = summary.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length > 1) {
    return `${sentences[0]}. ${example.story} ${sentences.slice(1).join('. ')}.`;
  }
  return `${summary} ${example.story}`;
}

export interface EngineeringMarketData {
  salary_ranges?: {
    entry_level?: { min?: number; max?: number };
    with_experience?: { min?: number; max?: number };
  };
  in_demand_skills?: string[];
  growth_sectors?: string[];
}

export function addMarketDataInsights(
  description: TransformedDescription,
  marketData: EngineeringMarketData | null
): TransformedDescription {
  if (!marketData) return description;
  const enhanced = { ...description };

  if (marketData.salary_ranges?.entry_level) {
    const e = marketData.salary_ranges.entry_level;
    const msg = `Real talk: Entry-level engineering roles often pay ₹${e.min ?? 4}-${e.max ?? 8}LPA. With 2–3 years, that can go to ₹${marketData.salary_ranges.with_experience?.min ?? 8}-${marketData.salary_ranges.with_experience?.max ?? 15}LPA.`;
    const arr = enhanced.what_it_typically_indicates ?? [];
    if (!enhanced.what_it_typically_indicates) enhanced.what_it_typically_indicates = [];
    enhanced.what_it_typically_indicates = [...arr, msg];
  }

  if (
    marketData.in_demand_skills &&
    Array.isArray(marketData.in_demand_skills) &&
    marketData.in_demand_skills.length > 0
  ) {
    const skills = marketData.in_demand_skills.slice(0, 3).join(', ');
    const msg = `Right now, companies are hiring for: ${skills}. Focus on these to stand out.`;
    const arr = enhanced.how_it_can_evolve ?? [];
    enhanced.how_it_can_evolve = [...arr, msg];
  }

  return enhanced;
}
