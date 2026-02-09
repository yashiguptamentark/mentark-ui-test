/**
 * Computer Science Tone Transformer
 * Converts formal AI responses into conversational big-brother/sister style
 * CS-specific: Uses coding humor, tech culture references, debugging empathy
 */

import { logger } from '../utils/logger';
import { getCSExample, formatCSExample, type CSExample } from './csExamples';
import { type CSMarketData } from './csPerplexityResearch';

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
export function transformToCSMentorTone(
  structuredDescription: StructuredDescription,
  context: {
    year: 1 | 2 | 3;
    category?: string;
    studentArchetype?: string;
    financialPressure?: 'low' | 'moderate' | 'high';
  },
  example?: CSExample
): TransformedDescription {
  try {
    // Get opening line based on year and context
    const opening = getOpeningLine(context.year, context.category);
    
    // Conversationalize the core message
    const core_message = conversationalize(structuredDescription, context);
    
    // Transform advice section
    const advice = transformAdvice(structuredDescription.what_to_be_mindful_of, context);
    
    // Make actionable with CS-specific suggestions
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
    logger.error('[CSTone] Transformation failed', error);
    // Return simple fallback
    return {
      opening: 'Here\'s what your pattern shows:',
      core_message: structuredDescription.what_this_means.join(' '),
      advice: structuredDescription.what_to_be_mindful_of.join(' '),
      interactive_element: 'Talk to your seniors and professors about CS careers.',
      call_to_action: 'Keep coding and learning.',
    };
  }
}

/**
 * Get conversational opening based on context
 */
function getOpeningLine(year: 1 | 2 | 3, category?: string): string {
  const openings: Record<number, Record<string, string[]>> = {
    1: {
      computational_foundation: [
        'Hey, so you\'re wondering if you\'re "good enough" for CS?',
        'Look, every developer has asked themselves "am I cut out for this?"',
        'First year confusion about coding is TOTALLY normal - here\'s why:',
      ],
      debugging_problem_solving: [
        'Okay, let\'s talk about debugging - that moment when your code finally compiles...',
        'So you\'ve spent hours fixing one semicolon? Welcome to CS. Here\'s what I see:',
      ],
      career_awareness: [
        'Want to know the truth about CS careers? Here it is:',
        'Let me show you what CS graduates are ACTUALLY doing right now:',
      ],
      default: [
        'Alright, here\'s what your pattern is telling me:',
      ],
    },
    2: {
      specialization_profile: [
        'Time to talk specialization - frontend, backend, fullstack, or data science?',
        'Your Year 2 pattern shows something interesting about your CS direction:',
      ],
      pivot_feasibility: [
        'So you\'re thinking about pivoting away from pure coding...',
        'Let\'s be honest about the CS vs other career decision:',
      ],
      default: [
        'Year 2 is when things get real - here\'s where you stand:',
      ],
    },
    3: {
      placement_readiness: [
        'Placement season - let\'s talk about where you actually are:',
        'Decision time. Here\'s the honest truth about your placement readiness:',
      ],
      masters_vs_job: [
        'M.Tech or job? This is THE question for Year 3. Here\'s the reality:',
        'Let\'s break down the M.Tech vs direct job decision based on YOUR situation:',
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
  if (description.what_it_typically_indicates && description.what_it_typically_indicates.length > 0) {
    const indication = description.what_it_typically_indicates[0];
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
  
  // CS-specific conversational replacements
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
    'debugging': 'that debugging nightmare',
    'compilation error': 'that moment when you add one semicolon and everything works',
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
    return 'Keep coding and stay curious about technology.';
  }
  
  const advice = mindful_items[0];
  
  // Make it direct and action-oriented
  let actionable = advice;
  
  // Add CS-specific context
  if (context.year === 1) {
    actionable += ' Remember, every successful developer started exactly where you are. Stack Overflow becomes your best friend.';
  } else if (context.year === 2) {
    actionable += ' Year 2 is when you build the skills that actually matter for your career. Git, projects, internships - focus on these.';
  } else if (context.year === 3) {
    actionable += ' You\'ve got limited time - focus on what matters most for YOUR path. LeetCode, projects, interviews - prioritize.';
  }
  
  return actionable;
}

/**
 * Get interactive element based on year and category
 */
function getInteractiveElement(year: 1 | 2 | 3, category?: string): string {
  const elements: Record<number, Record<string, string[]>> = {
    1: {
      computational_foundation: [
        '💭 This week: Talk to 2 CS seniors about their journey. Ask them about their first-year debugging nightmares.',
        '🔬 Try this: Solve one LeetCode easy problem daily. Notice if you actually enjoy problem-solving.',
      ],
      debugging_problem_solving: [
        '🐛 Quick check: How do you feel when you spend hours debugging one error? That tells you a lot.',
        '💻 Stack Overflow: When you\'re stuck, do you Google it or give up? That\'s the difference.',
      ],
      career_awareness: [
        '🎯 Action: Google "CS careers India 2024" - see what\'s actually out there beyond coding.',
        '💼 Real talk: Visit the college placement cell, ask about CS graduates from last year.',
      ],
      default: [
        '📚 This week: Build one simple project (calculator, todo app). That\'s your starting point.',
      ],
    },
    2: {
      specialization_profile: [
        '🔍 Decision time: Which project do you actually look forward to working on? That\'s your sign.',
        '💡 Try this: Build one project in each specialization - frontend, backend, data science. See what clicks.',
      ],
      pivot_feasibility: [
        '💻 Reality check: If you\'re thinking product management, learn the basics THIS WEEK. YouTube has great resources.',
        '📊 Test it: Do a simple product analysis of your favorite app. Does it excite you more than coding?',
      ],
      default: [
        '🎓 Year 2 move: Start contributing to open source. It\'ll clarify so much about your interests.',
      ],
    },
    3: {
      placement_readiness: [
        '📅 Truth time: Take ONE full coding interview mock test this week. Score doesn\'t matter - just see the reality.',
        '📖 Honest audit: How many LeetCode problems have you ACTUALLY solved? (Not bookmarked, actually solved)',
      ],
      masters_vs_job: [
        '💰 Numbers game: Calculate actual costs - M.Tech fees vs 2 years of job salary. Be brutal.',
        '🎯 Clarity exercise: Write down what you want in 5 years. Does that need M.Tech or just experience?',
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
      'Take it one bug at a time. CS reveals itself slowly.',
      'Don\'t expect to have everything figured out in Year 1. That comes later.',
      'Focus on building strong basics now - they\'ll matter more than you think.',
    ],
    2: [
      'Year 2 is action time - pick a specialization direction and dive deep.',
      'Build projects outside assignments. Companies hire skills, not just grades.',
      'If you\'re thinking pivot, START NOW. Don\'t wait for Year 3.',
    ],
    3: [
      'Placement deadline is real. Make a choice and commit to it.',
      'Interviews are brutal but everyone goes through it. You will too.',
      'Whatever you choose - M.Tech, job, or startup - go all in. Half-measures don\'t work in Year 3.',
    ],
  };
  
  return actions[year][Math.floor(Math.random() * actions[year].length)];
}

/**
 * Inject CS example into description
 */
export function injectCSExample(
  description: string,
  year: 1 | 2 | 3,
  category?: string,
  path?: string
): string {
  const example = getCSExample(year, category, path);
  if (!example) return description;
  
  const formatted = formatCSExample(example);
  
  // Insert example naturally into description
  return `${description}\n\n🌟 ${formatted}`;
}

/**
 * Add market data insights to make description grounded
 */
export function addCSMarketDataInsights(
  description: string,
  marketData: CSMarketData | null
): string {
  if (!marketData) return description;
  
  let enhanced = description;
  
  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Real numbers: B.Sc. CS direct jobs pay around ${marketData.salaries.bsc_direct}, while M.Tech grads start at ${marketData.salaries.mtech_starting}. Top companies offer ${marketData.salaries.top_companies}. That's the reality.`;
  }
  
  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔧 Skills tech companies are hiring for RIGHT NOW: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Learn these.`;
  }
  
  // Inject tech stack demand
  if (marketData.tech_stack_demand && marketData.tech_stack_demand.length > 0) {
    enhanced += `\n\n🚀 Hot tech stacks: ${marketData.tech_stack_demand.slice(0, 2).join(' and ')} are in high demand. Keep an eye on these.`;
  }
  
  return enhanced;
}

/**
 * Combine transformed description into final narrative
 */
export function combineTransformedDescription(transformed: TransformedDescription): string {
  return `${transformed.opening}\n\n${transformed.core_message}\n\n${transformed.advice}\n\n${transformed.interactive_element}\n\n✨ ${transformed.call_to_action}`;
}
