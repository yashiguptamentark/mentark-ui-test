/**
 * Biology Tone Transformer
 * Converts formal AI responses into conversational big-brother/sister style
 * Biology-specific: Uses lab humor, medical backup sensitivity, research reality
 */

import { logger } from '../utils/logger';
import { getBiologyExample, formatBiologyExample, type BiologyExample } from './biologyExamples';
import { type BiologyMarketData } from './biologyPerplexityResearch';

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface TransformedDescription {
  opening: string;
  core_message: string;
  advice: string;
  interactive_element: string;
  call_to_action: string;
}

/**
 * Main transformation function
 */
export function transformToBiologyMentorTone(
  structuredDescription: StructuredDescription,
  context: {
    year: 1 | 2 | 3;
    category?: string;
    studentArchetype?: string;
    financialPressure?: 'low' | 'moderate' | 'high';
    medicalBackup?: boolean;
  },
  example?: BiologyExample
): TransformedDescription {
  try {
    // Get opening line based on year and context
    const opening = getBiologyOpeningLine(context.year, context.category, context.medicalBackup);

    // Conversationalize the core message
    const core_message = conversationalizeBiology(structuredDescription, context);

    // Transform advice section
    const advice = transformBiologyAdvice(structuredDescription.what_to_be_mindful_of, context);

    // Make actionable with biology-specific suggestions
    const interactive_element = getBiologyInteractiveElement(context.year, context.category);

    // Add call-to-action
    const call_to_action = getBiologyCallToAction(context.year, context.category);

    return {
      opening,
      core_message,
      advice,
      interactive_element,
      call_to_action,
    };
  } catch (error) {
    logger.error('[BiologyTone] Transformation failed', error);
    // Return simple fallback
    return {
      opening: 'Here\'s what your biology pattern shows:',
      core_message: structuredDescription.what_this_means.join(' '),
      advice: structuredDescription.what_to_be_mindful_of.join(' '),
      interactive_element: 'Talk to your biology professors and seniors about career options.',
      call_to_action: 'Keep exploring biology - it\'s a vast field.',
    };
  }
}

/**
 * Get biology-specific opening based on context
 */
function getBiologyOpeningLine(year: 1 | 2 | 3, category?: string, medicalBackup?: boolean): string {
  const openings: Record<number, Record<string, string[]>> = {
    1: {
      identity_clarity: [
        'So you\'re navigating the "biology as backup" feelings?',
        'Medical didn\'t work out, and now you\'re wondering about biology?',
        'Look, every great biologist started somewhere - including as a medical backup.',
      ],
      biology_triangle: [
        'Let\'s talk about your biology learning style...',
        'So you\'ve got a unique approach to biology - here\'s what I see:',
      ],
      career_awareness: [
        'Want to know the truth about biology careers? Here it is:',
        'Let me show you what biology graduates are ACTUALLY doing right now:',
      ],
      default: [
        'Alright, here\'s what your biology pattern is telling me:',
      ],
    },
    2: {
      specialization_discovery: [
        'Time to talk specialization - molecular, genetics, ecology, or microbiology?',
        'Your Year 2 biology pattern shows something interesting about your direction:',
      ],
      pivot_feasibility: [
        'So you\'re thinking about pivoting from pure biology...',
        'Let\'s be honest about the biology vs other science careers:',
      ],
      default: [
        'Year 2 is when biology gets real - here\'s where you stand:',
      ],
    },
    3: {
      gate_csir_readiness: [
        'GATE/CSIR-NET preparation - let\'s talk about where you actually are:',
        'Decision time. Here\'s the honest truth about your exam readiness:',
      ],
      masters_vs_job: [
        'M.Sc. or biotech job? This is THE question for Year 3 biology. Here\'s the reality:',
        'Let\'s break down the M.Sc. vs direct job decision based on YOUR biology background:',
      ],
      default: [
        'Final year - decision time. Here\'s what you need to know about biology careers:',
      ],
    },
  };

  const yearOpenings = openings[year] || openings[1];
  const categoryOpenings = category ? (yearOpenings[category] || yearOpenings.default) : yearOpenings.default;
  return categoryOpenings[Math.floor(Math.random() * categoryOpenings.length)];
}

/**
 * Conversationalize structured description with biology context
 */
function conversationalizeBiology(description: StructuredDescription, context: any): string {
  let message = '';

  // What this means
  if (description.what_this_means && description.what_this_means.length > 0) {
    message += description.what_this_means
      .map(item => makeBiologyConversational(item, context.year))
      .join(' ');
  }

  // Who shows this (biology-specific)
  if (description.who_typically_shows_this && description.who_typically_shows_this.length > 0) {
    const example = description.who_typically_shows_this[0];
    if (context.medicalBackup) {
      message += ` You\'re not alone - many medical backups discover biology is actually more interesting.`;
    } else {
      message += ` This pattern is common among ${example.toLowerCase()}.`;
    }
  }

  // What it indicates
  if (description.what_it_typically_indicates && description.what_it_typically_indicates.length > 0) {
    const indication = description.what_it_typically_indicates[0];
    message += ` This usually means ${indication.charAt(0).toLowerCase() + indication.slice(1)}.`;
  }

  return message;
}

/**
 * Make individual statement biology-conversational
 */
function makeBiologyConversational(statement: string, year: number): string {
  // Replace formal language with conversational
  let conversational = statement;

  // Biology-specific conversational replacements
  const replacements: Record<string, string> = {
    'requires': 'needs',
    'indicates': 'means',
    'demonstrates': 'shows',
    'suggests': 'hints that',
    'typically': 'usually',
    'often': 'a lot of times',
    'generally': 'most of the time',
    'should consider': 'might want to think about',
    'it is important': 'it matters',
    'recommended': 'I\'d suggest',
    'laboratory': 'lab',
    'experimental': 'hands-on',
    'theoretical': 'conceptual',
  };

  Object.entries(replacements).forEach(([formal, casual]) => {
    conversational = conversational.replace(new RegExp(formal, 'gi'), casual);
  });

  // Add year-specific biology flavor
  if (year === 1) {
    conversational = conversational.replace(/first year/gi, 'Year 1');
  } else if (year === 2) {
    conversational = conversational.replace(/second year/gi, 'Year 2');
  } else if (year === 3) {
    conversational = conversational.replace(/third year|final year/gi, 'Year 3');
  }

  return conversational;
}

/**
 * Transform advice into actionable guidance with biology context
 */
function transformBiologyAdvice(mindful_items: string[], context: any): string {
  if (!mindful_items || mindful_items.length === 0) {
    return 'Keep learning biology basics - they\'ll serve you well regardless of path.';
  }

  const advice = mindful_items[0];

  // Make it direct and action-oriented
  let actionable = advice;

  // Add biology-specific context
  if (context.year === 1) {
    actionable += ' Remember, every successful biologist started exactly where you are.';
    if (context.medicalBackup) {
      actionable += ' Biology might surprise you - it\'s more than just "backup".';
    }
  } else if (context.year === 2) {
    actionable += ' Year 2 is when you build the biology skills that actually matter for jobs.';
  } else if (context.year === 3) {
    actionable += ' You\'ve got limited time - focus on what matters most for YOUR biology path.';
  }

  return actionable;
}

/**
 * Get biology-specific interactive element
 */
function getBiologyInteractiveElement(year: 1 | 2 | 3, category?: string): string {
  const elements: Record<number, Record<string, string[]>> = {
    1: {
      identity_clarity: [
        '💭 This week: Talk to 2 biology seniors about their journey. Ask them about their first-year doubts.',
        '🧬 Try this: Spend extra time in one biology lab session. Notice if you actually enjoy the hands-on work.',
      ],
      biology_triangle: [
        '🧫 Quick check: Do you prefer studying concepts (theory) or doing experiments (practical)?',
        '🔬 Lab vs Theory: Which feels more natural to you? That tells you a lot about your biology path.',
      ],
      career_awareness: [
        '🎯 Action: Google "biology careers India 2024" - see what\'s actually out there beyond teaching.',
        '🏥 Real talk: Visit the college biology department, ask about alumni in different fields.',
      ],
      default: [
        '📚 This week: Read one biology research article (ask your professor for recommendations).',
      ],
    },
    2: {
      specialization_discovery: [
        '🔍 Decision time: Which biology practical do you actually look forward to? That\'s your sign.',
        '🧬 Try this: Attend one seminar/webinar on each specialization - molecular, genetics, microbiology.',
      ],
      pivot_feasibility: [
        '💻 Reality check: If you\'re thinking other sciences, try bioinformatics basics this week.',
        '📊 Test it: Do a simple biology data analysis project. Does it excite you more than lab work?',
      ],
      default: [
        '🧪 Year 2 move: Start working on ONE biology professor\'s research project. It\'ll clarify so much.',
      ],
    },
    3: {
      gate_csir_readiness: [
        '📅 Truth time: Take ONE full GATE mock test this week. Score doesn\'t matter - just see the reality.',
        '📖 Honest audit: How many hours are you ACTUALLY studying biology? (Not planning, actually studying)',
      ],
      masters_vs_job: [
        '💰 Numbers game: Calculate actual costs - M.Sc. fees vs 2 years of biotech job salary. Be brutal.',
        '🎯 Clarity exercise: Write down what you want in 5 years. Does that need M.Sc. or just experience?',
      ],
      default: [
        '⏰ Final year urgency: Make a decision timeline. Biology applications don\'t wait for clarity.',
      ],
    },
  };

  const yearElements = elements[year] || elements[1];
  const categoryElements = category ? (yearElements[category] || yearElements.default) : yearElements.default;
  return categoryElements[Math.floor(Math.random() * categoryElements.length)];
}

/**
 * Get biology-specific call-to-action
 */
function getBiologyCallToAction(year: 1 | 2 | 3, category?: string): string {
  const actions: Record<number, string[]> = {
    1: [
      'Take it one semester at a time. Biology reveals itself slowly through lab work.',
      'Don\'t expect to have everything figured out in Year 1. That comes with more experiments.',
      'Focus on building strong lab skills now - biotech companies hire for hands-on ability.',
    ],
    2: [
      'Year 2 is action time - pick a biology specialization direction and dive deep.',
      'Build skills outside textbooks. Biology companies hire practical skills, not just theory.',
      'If you\'re thinking pivot, START NOW. Biology + other skills = very valuable.',
    ],
    3: [
      'Decision deadline is real. Make a choice and commit to your biology path.',
      'GATE/CSIR applications are brutal but everyone goes through it. You will too.',
      'Whatever you choose - M.Sc., biotech job, or pivot - go all in. Half-measures don\'t work in Year 3.',
    ],
  };

  return actions[year][Math.floor(Math.random() * actions[year].length)];
}

/**
 * Inject biology example into description
 */
export function injectBiologyExample(
  description: string,
  year: 1 | 2 | 3,
  category?: string,
  path?: string
): string {
  const example = getBiologyExample(year, category, path);
  if (!example) return description;

  const formatted = formatBiologyExample(example);

  // Insert example naturally into description
  return `${description}\n\n🌟 ${formatted}`;
}

/**
 * Add market data insights to make description grounded
 */
export function addBiologyMarketDataInsights(
  description: string,
  marketData: BiologyMarketData | null
): string {
  if (!marketData) return description;

  let enhanced = description;

  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Real numbers: Biotech jobs pay around ${marketData.salaries.bsc_direct} for B.Sc. biology graduates, while M.Sc. starts at ${marketData.salaries.msc_starting}. That's the reality.`;
  }

  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔬 Skills biotech companies are hiring for RIGHT NOW: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Learn these.`;
  }

  // Inject emerging fields
  if (marketData.emerging_fields && marketData.emerging_fields.length > 0) {
    enhanced += `\n\n🚀 Hot biology fields: ${marketData.emerging_fields.slice(0, 2).join(' and ')} are growing fast. Keep an eye on these.`;
  }

  return enhanced;
}

/**
 * Combine transformed description into final narrative
 */
export function combineBiologyTransformedDescription(transformed: TransformedDescription): string {
  return `${transformed.opening}\n\n${transformed.core_message}\n\n${transformed.advice}\n\n${transformed.interactive_element}\n\n✨ ${transformed.call_to_action}`;
}
