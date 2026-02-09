/**
 * Chemistry Tone Transformer
 * Converts formal AI responses into conversational big-brother/sister style
 * Chemistry-specific: Uses lab humor, chemistry analogies, relatable scenarios
 */

import { logger } from '../utils/logger';
import { getChemistryExample, formatChemistryExample, type ChemistryExample } from './chemistryExamples';
import { type ChemistryMarketData } from './chemistryPerplexityResearch';

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_indicates: string[];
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
export function transformToChemistryMentorTone(
  structuredDescription: StructuredDescription,
  context: {
    year: 1 | 2 | 3;
    category?: string;
    studentArchetype?: string;
    financialPressure?: 'low' | 'moderate' | 'high';
  },
  example?: ChemistryExample
): TransformedDescription {
  try {
    // Get opening line based on year and context
    const opening = getOpeningLine(context.year, context.category);
    
    // Conversationalize the core message
    const core_message = conversationalize(structuredDescription, context);
    
    // Transform advice section
    const advice = transformAdvice(structuredDescription.what_to_be_mindful_of, context);
    
    // Make actionable with chemistry-specific suggestions
    const interactive_element = getInteractiveElement(context.year, context.category);
    
    // Add call-to-action
    const call_to_action = getCallToAction(context.year, context.category);
    
    return {
      opening,
      core_message,
      advice,
      interactive_element,
      call_to_action,
    };
  } catch (error) {
    logger.error('[ChemistryTone] Transformation failed', error);
    // Return simple fallback
    return {
      opening: 'Here\'s what your pattern shows:',
      core_message: structuredDescription.what_this_means.join(' '),
      advice: structuredDescription.what_to_be_mindful_of.join(' '),
      interactive_element: 'Talk to your professors and seniors about chemistry careers.',
      call_to_action: 'Keep exploring and learning.',
    };
  }
}

/**
 * Get conversational opening based on context
 */
function getOpeningLine(year: 1 | 2 | 3, category?: string): string {
  const openings: Record<number, Record<string, string[]>> = {
    1: {
      identity_clarity: [
        'Hey, so you\'re wondering if chemistry is really your thing?',
        'Look, every chemist has asked themselves "did I make the right choice?"',
        'First year confusion about chemistry is TOTALLY normal - here\'s why:',
      ],
      chemistry_triangle: [
        'Okay, let\'s talk about your chemistry learning style...',
        'So you\'ve got a unique way of approaching chemistry - here\'s what I see:',
      ],
      career_awareness: [
        'Want to know the truth about chemistry careers? Here it is:',
        'Let me show you what chemistry graduates are ACTUALLY doing right now:',
      ],
      default: [
        'Alright, here\'s what your pattern is telling me:',
      ],
    },
    2: {
      specialization_discovery: [
        'Time to talk specialization - organic, inorganic, physical, or analytical?',
        'Your Year 2 pattern shows something interesting about your chemistry direction:',
      ],
      pivot_feasibility: [
        'So you\'re thinking about pivoting away from pure chemistry...',
        'Let\'s be honest about the chemistry vs tech decision:',
      ],
      default: [
        'Year 2 is when things get real - here\'s where you stand:',
      ],
    },
    3: {
      gate_csir_readiness: [
        'GATE/CSIR-NET preparation - let\'s talk about where you actually are:',
        'Decision time. Here\'s the honest truth about your exam readiness:',
      ],
      masters_vs_job: [
        'M.Sc. or job? This is THE question for Year 3. Here\'s the reality:',
        'Let\'s break down the M.Sc. vs direct job decision based on YOUR situation:',
      ],
      default: [
        'Final year - decision time. Here\'s what you need to know:',
      ],
    },
  };
  
  const yearOpenings = openings[year] || openings[1];
  const categoryOpenings = category ? (yearOpenings[category] || yearOpenings.default) : yearOpenings.default;
  return categoryOpenings[Math.floor(Math.random() * categoryOpenings.length)];
}

/**
 * Conversationalize structured description
 */
function conversationalize(description: StructuredDescription, context: any): string {
  let message = '';
  
  // What this means
  if (description.what_this_means && description.what_this_means.length > 0) {
    message += description.what_this_means
      .map(item => makeConversational(item, context.year))
      .join(' ');
  }
  
  // Who shows this
  if (description.who_typically_shows_this && description.who_typically_shows_this.length > 0) {
    message += ` You\'re not alone here - ${description.who_typically_shows_this[0].toLowerCase()}.`;
  }
  
  // What it indicates
  if (description.what_it_indicates && description.what_it_indicates.length > 0) {
    const indication = description.what_it_indicates[0];
    message += ` This usually means ${indication.charAt(0).toLowerCase() + indication.slice(1)}.`;
  }
  
  return message;
}

/**
 * Make individual statement conversational
 */
function makeConversational(statement: string, year: number): string {
  // Replace formal language with conversational
  let conversational = statement;
  
  // Chemistry-specific conversational replacements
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
  };
  
  Object.entries(replacements).forEach(([formal, casual]) => {
    conversational = conversational.replace(new RegExp(formal, 'gi'), casual);
  });
  
  // Add year-specific flavor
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
 * Transform advice into actionable guidance
 */
function transformAdvice(mindful_items: string[], context: any): string {
  if (!mindful_items || mindful_items.length === 0) {
    return 'Keep learning and stay curious about chemistry.';
  }
  
  const advice = mindful_items[0];
  
  // Make it direct and action-oriented
  let actionable = advice;
  
  // Add chemistry-specific context
  if (context.year === 1) {
    actionable += ' Remember, every successful chemist started exactly where you are.';
  } else if (context.year === 2) {
    actionable += ' Year 2 is when you build the skills that actually matter for your career.';
  } else if (context.year === 3) {
    actionable += ' You\'ve got limited time - focus on what matters most for YOUR path.';
  }
  
  return actionable;
}

/**
 * Get interactive element based on year and category
 */
function getInteractiveElement(year: 1 | 2 | 3, category?: string): string {
  const elements: Record<number, Record<string, string[]>> = {
    1: {
      identity_clarity: [
        '💭 This week: Talk to 2 chemistry seniors about their journey. Ask them about their first-year doubts.',
        '🔬 Try this: Spend extra time in one lab session. Notice if you actually enjoy the hands-on work.',
      ],
      chemistry_triangle: [
        '📊 Quick check: Do you prefer solving numerical problems (Physical Chem) or understanding reactions (Organic)?',
        '⚗️ Lab vs Theory: Which feels more natural to you? That tells you a lot.',
      ],
      career_awareness: [
        '🎯 Action: Google "chemistry careers India 2024" - see what\'s actually out there beyond teaching.',
        '💼 Real talk: Visit the college placement cell, ask about chemistry graduates from last year.',
      ],
      default: [
        '📚 This week: Read one chemistry research paper (ask your professor for recommendations).',
      ],
    },
    2: {
      specialization_discovery: [
        '🔍 Decision time: Which chemistry lab practical do you actually look forward to? That\'s your sign.',
        '💡 Try this: Attend one seminar/webinar on each specialization - organic, physical, analytical.',
      ],
      pivot_feasibility: [
        '💻 Reality check: If you\'re thinking tech, learn Python THIS WEEK. YouTube has great chemistry + Python tutorials.',
        '📊 Test it: Do a simple data analysis project using chemistry data. Does it excite you more than lab work?',
      ],
      default: [
        '🎓 Year 2 move: Start working on ONE professor\'s research project. It\'ll clarify so much.',
      ],
    },
    3: {
      gate_csir_readiness: [
        '📅 Truth time: Take ONE full GATE mock test this week. Score doesn\'t matter - just see the reality.',
        '📖 Honest audit: How many hours are you ACTUALLY studying? (Not planning, actually studying)',
      ],
      masters_vs_job: [
        '💰 Numbers game: Calculate actual costs - M.Sc. fees vs 2 years of job salary. Be brutal.',
        '🎯 Clarity exercise: Write down what you want in 5 years. Does that need M.Sc. or just experience?',
      ],
      default: [
        '⏰ Final year urgency: Make a decision timeline. Applications don\'t wait for clarity.',
      ],
    },
  };
  
  const yearElements = elements[year] || elements[1];
  const categoryElements = category ? (yearElements[category] || yearElements.default) : yearElements.default;
  return categoryElements[Math.floor(Math.random() * categoryElements.length)];
}

/**
 * Get call-to-action based on year
 */
function getCallToAction(year: 1 | 2 | 3, category?: string): string {
  const actions: Record<number, string[]> = {
    1: [
      'Take it one semester at a time. Chemistry reveals itself slowly.',
      'Don\'t expect to have everything figured out in Year 1. That comes later.',
      'Focus on building strong basics now - they\'ll matter more than you think.',
    ],
    2: [
      'Year 2 is action time - pick a specialization direction and dive deep.',
      'Build skills outside textbooks. Companies hire skills, not just grades.',
      'If you\'re thinking pivot, START NOW. Don\'t wait for Year 3.',
    ],
    3: [
      'Decision deadline is real. Make a choice and commit to it.',
      'Applications are brutal but everyone goes through it. You will too.',
      'Whatever you choose - M.Sc., job, or pivot - go all in. Half-measures don\'t work in Year 3.',
    ],
  };
  
  return actions[year][Math.floor(Math.random() * actions[year].length)];
}

/**
 * Inject chemistry example into description
 */
export function injectChemistryExample(
  description: string,
  year: 1 | 2 | 3,
  category?: string,
  path?: string
): string {
  const example = getChemistryExample(year, category, path);
  if (!example) return description;
  
  const formatted = formatChemistryExample(example);
  
  // Insert example naturally into description
  return `${description}\n\n🌟 ${formatted}`;
}

/**
 * Add market data insights to make description grounded
 */
export function addMarketDataInsights(
  description: string,
  marketData: ChemistryMarketData | null
): string {
  if (!marketData) return description;
  
  let enhanced = description;
  
  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Real numbers: B.Sc. chemistry direct jobs pay around ${marketData.salaries.bsc_direct}, while M.Sc. grads start at ${marketData.salaries.msc_starting}. That's the reality.`;
  }
  
  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔧 Skills pharma companies are hiring for RIGHT NOW: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Learn these.`;
  }
  
  // Inject emerging fields
  if (marketData.emerging_fields && marketData.emerging_fields.length > 0) {
    enhanced += `\n\n🚀 Hot fields: ${marketData.emerging_fields.slice(0, 2).join(' and ')} are growing fast. Keep an eye on these.`;
  }
  
  return enhanced;
}

/**
 * Combine transformed description into final narrative
 */
export function combineTransformedDescription(transformed: TransformedDescription): string {
  return `${transformed.opening}\n\n${transformed.core_message}\n\n${transformed.advice}\n\n${transformed.interactive_element}\n\n✨ ${transformed.call_to_action}`;
}
