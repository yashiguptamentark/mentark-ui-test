/**
 * B.COM TONE TRANSFORMER
 * 
 * Transforms formal/academic language to big-brother/sister conversational tone.
 * Adds interactive elements, real-life examples, and engaging language.
 * 
 * Focus: CA/CPA paths, Masters vs Job, Commerce careers
 */

import { StructuredDescription } from './commerceY2AILanguageLayer';
import { CommerceExample, getRelevantCommerceExample } from './commerceBusinessExamples';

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
    ca_path?: boolean; // If student is considering CA path
  }
): TransformedDescription {
  const transformed: TransformedDescription = { ...description };

  // Add opening line (big-brother/sister style)
  transformed.opening_line = getOpeningLine(year, context?.confidence_band, context?.ca_path);

  // Inject real-life example
  const example = getRelevantCommerceExample(
    year,
    context?.category as any,
    context?.location
  );
  if (example) {
    transformed.real_life_example = example.story;
  }

  // Transform "what_this_means" to conversational
  transformed.what_this_means = description.what_this_means.map(item =>
    conversationalize(item, year, context?.ca_path)
  );

  // Transform "what_to_be_mindful_of" to supportive advice
  transformed.what_to_be_mindful_of = description.what_to_be_mindful_of.map(item =>
    transformAdvice(item, year, context?.ca_path)
  );

  // Transform "how_it_can_evolve" to actionable steps
  transformed.how_it_can_evolve = description.how_it_can_evolve.map(item =>
    makeActionable(item, year, context?.ca_path)
  );

  // Add interactive element
  transformed.interactive_element = getInteractiveElement(year, context?.category, context?.ca_path);

  // Add closing action
  transformed.closing_action = getClosingAction(year, context?.category, context?.ca_path);

  return transformed;
}

/**
 * Get big-brother/sister opening line
 */
function getOpeningLine(
  year: 1 | 2 | 3,
  confidence?: 'low' | 'moderate' | 'high',
  caPath?: boolean
): string {
  const openers = {
    year1: [
      "Look, here's the thing about Year 1...",
      "Let me be straight with you...",
      "I've seen B.Com students like you, and here's what I've learned...",
      "You know what? This is totally normal...",
      caPath ? "CA is a 3-4 year journey. You have time to explore..." : "B.Com Year 1 is about exploration...",
    ],
    year2: [
      "Here's the reality check you need...",
      "Let me tell you what's actually happening...",
      "I know someone who was in your position...",
      "Here's what I'd do if I were you...",
      caPath ? "CA decision time. Here's the honest truth..." : "Decision time. Here's what matters...",
    ],
    year3: [
      "Let's talk about the elephant in the room...",
      "Here's the honest truth...",
      "I've seen this pattern before, and here's what works...",
      "Time for some real talk...",
      caPath ? "CA final or job? Here's how to decide..." : "Transition time. Here's what you need to know...",
    ],
  };

  const yearOpeners = year === 1 ? openers.year1 : year === 2 ? openers.year2 : openers.year3;
  return yearOpeners[Math.floor(Math.random() * yearOpeners.length)];
}

/**
 * Conversationalize formal language
 */
function conversationalize(text: string, year: 1 | 2 | 3, caPath?: boolean): string {
  let transformed = text;

  // Replace formal phrases
  const replacements: Array<[RegExp, string]> = [
    [/This indicates that/gi, "This means"],
    [/It is important to note that/gi, "Here's the thing"],
    [/Students typically/gi, "I've seen students"],
    [/It is common for/gi, "Most students"],
    [/Research suggests that/gi, "From what I've seen"],
    [/Studies show that/gi, "In my experience"],
    [/It is recommended that/gi, "Here's what I'd suggest"],
    [/One should/gi, "You could"],
    [/It is essential to/gi, "You need to"],
    [/Furthermore/gi, "Also"],
    [/Additionally/gi, "Plus"],
    [/Moreover/gi, "And"],
    [/However/gi, "But"],
    [/Therefore/gi, "So"],
  ];

  replacements.forEach(([pattern, replacement]) => {
    transformed = transformed.replace(pattern, replacement);
  });

  // Add CA/CPA context if relevant
  if (caPath && transformed.toLowerCase().includes('career') || transformed.toLowerCase().includes('path')) {
    // Already has context, keep as is
  }

  return transformed;
}

/**
 * Transform advice to supportive big-brother/sister tone
 */
function transformAdvice(text: string, year: 1 | 2 | 3, caPath?: boolean): string {
  let transformed = text;

  // Remove urgency for Year 1
  if (year === 1) {
    transformed = transformed
      .replace(/you must/gi, "you might want to")
      .replace(/you should/gi, "consider")
      .replace(/urgent/gi, "important")
      .replace(/immediately/gi, "soon")
      .replace(/right now/gi, "when you're ready");
  }

  // Make it supportive
  transformed = transformed
    .replace(/avoid/gi, "be mindful of")
    .replace(/don't/gi, "try not to")
    .replace(/never/gi, "avoid")
    .replace(/critical/gi, "important")
    .replace(/must not/gi, "should avoid");

  // CA path specific advice
  if (caPath && transformed.toLowerCase().includes('ca') || transformed.toLowerCase().includes('accountant')) {
    transformed = transformed.replace(/difficult/gi, "challenging but doable");
  }

  return transformed;
}

/**
 * Make evolution steps actionable
 */
function makeActionable(text: string, year: 1 | 2 | 3, caPath?: boolean): string {
  let transformed = text;

  // Add action verbs
  if (!transformed.toLowerCase().includes("start") && !transformed.toLowerCase().includes("build") && !transformed.toLowerCase().includes("focus")) {
    transformed = transformed.replace(/can/gi, "you can start to");
  }

  // Make it specific
  transformed = transformed
    .replace(/improve/gi, "build")
    .replace(/develop/gi, "work on")
    .replace(/enhance/gi, "strengthen")
    .replace(/increase/gi, "grow");

  // CA path specific actions
  if (caPath && transformed.toLowerCase().includes('ca') || transformed.toLowerCase().includes('accountant')) {
    transformed = transformed.replace(/prepare/gi, "start preparing for");
  }

  return transformed;
}

/**
 * Get interactive element (simulation, question, or checklist)
 */
function getInteractiveElement(
  year: 1 | 2 | 3,
  category?: string,
  caPath?: boolean
): string | undefined {
  const elements = {
    year1: [
      "Quick check: On a scale of 1-10, how settled do you feel in B.Com? If it's below 5, focus on routine first.",
      "Here's a thought experiment: If you had to pick ONE skill to master this semester, what would it be? Why?",
      "Let's do a quick audit: What's your biggest challenge right now - time management, clarity, or confidence?",
      caPath ? "CA exploration: Rate your interest in numbers (1-10). If >7, CA might be worth exploring. If <5, maybe not for you." : "Quick test: Can you explain your career goal in 30 seconds? If not, that's your focus area.",
    ],
    year2: [
      "Scenario time: You get two options - CA articleship (₹2-5k/month, 3 years) vs job (₹4-8LPA now). Which do you choose and why?",
      "Quick test: Can you explain your career goal in 30 seconds? If not, that's your focus area.",
      "Let's play a game: If you had ₹50k to invest in skill-building, what would you spend it on? This reveals your priorities.",
      caPath ? "CA decision framework: Articleship (low income, 3-4 years) vs Job (immediate income). What matters more - long-term earning or immediate income?" : "Decision simulation: Masters (₹15L cost, 2 years) vs Job (₹5LPA now). Calculate your ROI. Break-even in 2.5 years. Worth it?",
    ],
    year3: [
      "Decision simulation: You get a job offer (₹6LPA) but also get into Masters (₹15L cost). What's your decision framework?",
      "Reality check: What's your backup plan if CA final doesn't work out? Having one reduces anxiety.",
      "Quick assessment: Rate your job readiness (1-10). If it's below 7, here's what to fix: [specific areas].",
      caPath ? "CA final decision: Job offer (₹6LPA) vs CA final attempt (6 months, ₹0 income). What's your priority - immediate income or CA completion?" : "Final decision: Job (₹6LPA) vs Masters (₹15L, 2 years) vs CA final. What's your framework?",
    ],
  };

  const yearElements = year === 1 ? elements.year1 : year === 2 ? elements.year2 : elements.year3;
  return yearElements[Math.floor(Math.random() * yearElements.length)];
}

/**
 * Get closing actionable step
 */
function getClosingAction(
  year: 1 | 2 | 3,
  category?: string,
  caPath?: boolean
): string | undefined {
  const actions = {
    year1: [
      "This week, pick ONE thing from above and do it. Small steps compound.",
      "Your homework: Reflect on what you learned today. Write down 3 insights.",
      "Next step: Set up a simple routine. Start with just waking up at the same time.",
      caPath ? "CA exploration: Start CA foundation (low commitment) or do an accounting internship. One month, then reflect." : "Action item: Explore one career path this month. Do a small project or internship.",
    ],
    year2: [
      "This month, focus on building ONE skill from the list above. Depth beats breadth.",
      "Action item: Update your LinkedIn profile. Add your projects and skills.",
      "Your mission: Do one thing that scares you this week - apply for an internship, reach out to a senior, start a project.",
      caPath ? "CA decision: Start articleship (if committed) OR focus on job skills (if not). Make a decision this month." : "Decision time: CA vs Job vs Masters. Pick one path, start preparing this month.",
    ],
    year3: [
      "This week, make ONE decision - job or Masters or CA final? Start preparing for whichever path you choose.",
      "Action plan: Build your portfolio. Add 2-3 projects that showcase your skills.",
      "Next step: Network with 3 people in your target industry. Ask for advice, not jobs.",
      caPath ? "CA final: If attempting, create a study plan. If not, focus on job applications. Decide this week." : "Final decision: Job vs Masters vs CA. Pick one, start preparing. No more delays.",
    ],
  };

  const yearActions = year === 1 ? actions.year1 : year === 2 ? actions.year2 : actions.year3;
  return yearActions[Math.floor(Math.random() * yearActions.length)];
}

/**
 * Inject commerce example into summary
 */
export function injectCommerceExample(
  summary: string,
  example: CommerceExample | null
): string {
  if (!example) return summary;

  // Add example after first sentence
  const sentences = summary.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > 1) {
    return `${sentences[0]}. ${example.story} ${sentences.slice(1).join('. ')}.`;
  }

  return `${summary} ${example.story}`;
}

/**
 * Add market data insights to description
 */
export function addMarketDataInsights(
  description: TransformedDescription,
  marketData: {
    salary_ranges?: any;
    ca_path_data?: any;
    masters_data?: any;
    masters_vs_job?: any;
    in_demand_skills?: string[];
    growth_sectors?: string[];
  }
): TransformedDescription {
  const enhanced = { ...description };

  // Add salary reality if available
  if (marketData.salary_ranges) {
    const salaryInfo = `Real talk: Entry-level B.Com roles pay ₹${marketData.salary_ranges.entry_level.min}-${marketData.salary_ranges.entry_level.max}LPA on average. With CA, that jumps to ₹${marketData.salary_ranges.with_ca?.min || 8}-${marketData.salary_ranges.with_ca?.max || 15}LPA.`;
    if (!enhanced.what_it_typically_indicates) {
      enhanced.what_it_typically_indicates = [];
    }
    enhanced.what_it_typically_indicates.push(salaryInfo);
  }

  // Add CA path data if available
  if (marketData.ca_path_data) {
    const caInfo = `CA path reality: Articleship pays ₹${marketData.ca_path_data.articleship_stipend.min}-${marketData.ca_path_data.articleship_stipend.max}k/month. CA final pass rate: ~${marketData.ca_path_data.ca_final_pass_rate}%. Average completion: ${marketData.ca_path_data.average_completion_time}. Post-CA salary: ₹${marketData.ca_path_data.post_ca_salary.min}-${marketData.ca_path_data.post_ca_salary.max}LPA.`;
    if (!enhanced.what_it_typically_indicates) {
      enhanced.what_it_typically_indicates = [];
    }
    enhanced.what_it_typically_indicates.push(caInfo);
  }

  // Add Masters vs Job data if available
  if (marketData.masters_vs_job) {
    const mastersInfo = `Masters vs Job: Job pays ₹${marketData.masters_vs_job.job_immediate_salary.min}-${marketData.masters_vs_job.job_immediate_salary.max}LPA now. Masters costs ₹${marketData.masters_vs_job.masters_cost.min}-${marketData.masters_vs_job.masters_cost.max}L, pays ₹${marketData.masters_vs_job.masters_post_salary.min}-${marketData.masters_vs_job.masters_post_salary.max}LPA after. Break-even: ${marketData.masters_vs_job.break_even_years} years.`;
    if (!enhanced.what_it_typically_indicates) {
      enhanced.what_it_typically_indicates = [];
    }
    enhanced.what_it_typically_indicates.push(mastersInfo);
  }

  // Add in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    const skillsInfo = `Right now, companies are hiring for: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Focus on these if you want to stand out.`;
    if (!enhanced.how_it_can_evolve) {
      enhanced.how_it_can_evolve = [];
    }
    enhanced.how_it_can_evolve.push(skillsInfo);
  }

  return enhanced;
}
