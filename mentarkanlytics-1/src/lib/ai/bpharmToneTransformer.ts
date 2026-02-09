/**
 * B.PHARM TONE TRANSFORMER
 * 
 * Transforms formal/academic language to big-brother/sister conversational tone.
 * Adds interactive elements, real-life examples, and engaging language.
 */

import { StructuredDescription } from './commerceY2AILanguageLayer';
import { PharmacyExample, getRelevantPharmacyExample } from './bpharmPharmacyExamples';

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
  year: 1 | 2 | 3 | 4,
  context?: {
    category?: string;
    location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2';
    confidence_band?: 'low' | 'moderate' | 'high';
    career_cluster?: 'pharma_industry' | 'research_higher_studies' | 'clinical_healthcare' | 'regulatory_compliance' | 'commercial_communication' | 'transition_pivot';
  }
): TransformedDescription {
  const transformed: TransformedDescription = { ...description };

  // Add opening line (big-brother/sister style)
  transformed.opening_line = getOpeningLine(year, context?.confidence_band);

  // Inject real-life example
  const example = getRelevantPharmacyExample(
    year,
    context?.category as any,
    context?.location,
    context?.career_cluster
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
  transformed.interactive_element = getInteractiveElement(year, context?.category, context?.career_cluster);

  // Add closing action
  transformed.closing_action = getClosingAction(year, context?.category, context?.career_cluster);

  return transformed;
}

/**
 * Get big-brother/sister opening line
 */
function getOpeningLine(
  year: 1 | 2 | 3 | 4,
  confidence?: 'low' | 'moderate' | 'high'
): string {
  const openers = {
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
      "Time for some real talk...",
      "Here's what I've seen work...",
      "Let me be straight with you about Year 4...",
      "Here's the honest truth about your transition...",
    ],
  };

  const yearOpeners = 
    year === 1 ? openers.year1 : 
    year === 2 ? openers.year2 : 
    year === 3 ? openers.year3 : 
    openers.year4;
  return yearOpeners[Math.floor(Math.random() * yearOpeners.length)];
}

/**
 * Conversationalize formal language
 */
function conversationalize(text: string, year: 1 | 2 | 3 | 4): string {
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
    [/Pharmaceutical/gi, "Pharma"],
    [/Pharmacological/gi, "Pharma"],
  ];

  replacements.forEach(([pattern, replacement]) => {
    transformed = transformed.replace(pattern, replacement);
  });

  return transformed;
}

/**
 * Transform advice to supportive big-brother/sister tone
 */
function transformAdvice(text: string, year: 1 | 2 | 3 | 4): string {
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

  return transformed;
}

/**
 * Make evolution steps actionable
 */
function makeActionable(text: string, year: 1 | 2 | 3 | 4): string {
  let transformed = text;

  // Add action verbs
  if (!transformed.toLowerCase().includes("start") && !transformed.toLowerCase().includes("build") && !transformed.toLowerCase().includes("focus")) {
    // Add action framing
    transformed = transformed.replace(/can/gi, "you can start to");
  }

  // Make it specific
  transformed = transformed
    .replace(/improve/gi, "build")
    .replace(/develop/gi, "work on")
    .replace(/enhance/gi, "strengthen")
    .replace(/increase/gi, "grow");

  return transformed;
}

/**
 * Get interactive element (simulation, question, or checklist)
 */
function getInteractiveElement(
  year: 1 | 2 | 3 | 4,
  category?: string,
  career_cluster?: string
): string | undefined {
  const elements = {
    year1: [
      "Quick check: On a scale of 1-10, how settled do you feel in B.Pharm? If it's below 5, focus on understanding drug mechanisms first.",
      "Here's a thought experiment: If you had to pick ONE subject area to master this semester (Pharma Chemistry, Pharmacology, or Pharmaceutics), what would it be? Why?",
      "Let's do a quick audit: What's your biggest challenge right now - understanding mechanisms, lab work, or time management?",
    ],
    year2: [
      "Scenario time: You get two internship offers - one at a pharma company (QA role, ₹5k/month) and one at a CRO (Clinical Research, ₹8k/month). Which do you choose and why?",
      "Quick test: Can you explain your career interest in 30 seconds? If not, that's your focus area - explore more.",
      "Let's play a game: If you had ₹50k to invest in skill-building, what would you spend it on? Regulatory writing course, clinical research certification, or QA training? This reveals your priorities.",
    ],
    year3: [
      "Decision simulation: You get a job offer (₹4.5LPA QA role) but also get into a tier-2 M.Pharm program (₹8L cost). What's your decision framework?",
      "Reality check: What's your backup plan if M.Pharm doesn't work out? Having one reduces anxiety.",
      "Quick assessment: Rate your career readiness (1-10). If it's below 7, here's what to fix: [specific areas - regulatory knowledge, lab skills, communication].",
    ],
    year4: [
      "Decision simulation: You get a job offer (₹4.5LPA) but also get into M.Pharm (₹8L cost). What's your decision framework? Consider: financial situation, career goals, family support.",
      "Reality check: What's your commitment level to your chosen path? Job, M.Pharm, or something else? Being honest with yourself helps.",
      "Quick assessment: Rate your transition readiness (1-10). If it's below 7, here's what to fix: [specific areas - portfolio, skills, networking].",
    ],
  };

  const yearElements = 
    year === 1 ? elements.year1 : 
    year === 2 ? elements.year2 : 
    year === 3 ? elements.year3 : 
    elements.year4;
  return yearElements[Math.floor(Math.random() * yearElements.length)];
}

/**
 * Get closing actionable step
 */
function getClosingAction(
  year: 1 | 2 | 3 | 4,
  category?: string,
  career_cluster?: string
): string | undefined {
  const actions = {
    year1: [
      "This week, pick ONE thing from above and do it. Small steps compound - master one drug mechanism, improve one lab technique, or explore one career area.",
      "Your homework: Reflect on what you learned today. Write down 3 insights about your interests or challenges.",
      "Next step: Set up a simple routine. Start with just reviewing one subject daily or practicing one lab technique.",
    ],
    year2: [
      "This month, focus on building ONE skill from the list above. Depth beats breadth - regulatory writing, QA documentation, or clinical research basics.",
      "Action item: Update your LinkedIn profile. Add your projects, skills, and internship experiences.",
      "Your mission: Do one thing that scares you this week - apply for an internship, reach out to a senior in your target field, or start a small project.",
    ],
    year3: [
      "This week, make ONE decision - job or M.Pharm? Start preparing for whichever path you choose - build portfolio for jobs or prepare for GPAT.",
      "Action plan: Build your portfolio. Add 2-3 projects that showcase your skills - QA documentation, regulatory writing, or research experience.",
      "Next step: Network with 3 people in your target field. Ask for advice, not jobs - learn about their journey.",
    ],
    year4: [
      "This week, make ONE commitment - job, M.Pharm, or another path. Start preparing for whichever you choose - finalize portfolio, prepare for GPAT, or apply for jobs.",
      "Action plan: Finalize your portfolio. Add 2-3 strong projects that showcase your skills - QA, regulatory, clinical research, or sales experience.",
      "Next step: Network with 3 people in your target field. Ask for advice about transition, not just jobs - learn about their journey and challenges.",
    ],
  };

  const yearActions = 
    year === 1 ? actions.year1 : 
    year === 2 ? actions.year2 : 
    year === 3 ? actions.year3 : 
    actions.year4;
  return yearActions[Math.floor(Math.random() * yearActions.length)];
}

/**
 * Inject pharmacy example into summary
 */
export function injectPharmacyExample(
  summary: string,
  example: PharmacyExample | null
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
    in_demand_skills?: string[];
    growth_sectors?: string[];
  }
): TransformedDescription {
  const enhanced = { ...description };

  // Add salary reality if available
  if (marketData.salary_ranges) {
    const salaryInfo = `Real talk: Entry-level B.Pharm roles (QA/QC, Production) pay ₹${marketData.salary_ranges.entry_level.min}-${marketData.salary_ranges.entry_level.max}LPA on average. With 2-3 years experience, that jumps to ₹${marketData.salary_ranges.with_experience.min}-${marketData.salary_ranges.with_experience.max}LPA.`;
    if (!enhanced.what_it_typically_indicates) {
      enhanced.what_it_typically_indicates = [];
    }
    enhanced.what_it_typically_indicates.push(salaryInfo);
  }

  // Add in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    const skillsInfo = `Right now, pharma companies are hiring for: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Focus on these if you want to stand out.`;
    if (!enhanced.how_it_can_evolve) {
      enhanced.how_it_can_evolve = [];
    }
    enhanced.how_it_can_evolve.push(skillsInfo);
  }

  return enhanced;
}
