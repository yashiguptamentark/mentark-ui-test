/**
 * MENTARK — BA GENERAL YEAR 3 (AI DISCOVERY)
 * 
 * AI prompt templates for category discovery.
 * AI is used ONLY for explanation, not decision-making.
 */

import { 
  BACategoryId, 
  BADomainId, 
  BADomainScore,
  BAY3ReadinessIndicators,
} from './types';
import { logger } from '@/lib/utils/logger';

// =====================================================
// AI DISCOVERY OUTPUT TYPE
// =====================================================

export interface BAAICategoryDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

export interface BADiscoveryContext {
  categoryId: BACategoryId;
  categoryLabel: string;
  domainScores: Record<BADomainId, BADomainScore>;
  readinessIndicators: BAY3ReadinessIndicators;
  stabilityPreference: boolean;
  financialPressure: 'low' | 'moderate' | 'high';
  initiativeBand: 'low' | 'moderate' | 'high';
}

export function buildBADiscoveryContext(
  categoryId: BACategoryId,
  categoryLabel: string,
  domainScores: Record<BADomainId, BADomainScore>,
  readinessIndicators: BAY3ReadinessIndicators,
  financialPressureSignal: number,
  initiativeSignal: number
): BADiscoveryContext {
  // Determine financial pressure band
  let financialPressure: 'low' | 'moderate' | 'high' = 'moderate';
  if (financialPressureSignal >= 3) financialPressure = 'high';
  else if (financialPressureSignal <= 1) financialPressure = 'low';
  
  // Determine initiative band
  let initiativeBand: 'low' | 'moderate' | 'high' = 'moderate';
  if (initiativeSignal >= 3) initiativeBand = 'high';
  else if (initiativeSignal <= 1) initiativeBand = 'low';
  
  return {
    categoryId,
    categoryLabel,
    domainScores,
    readinessIndicators,
    stabilityPreference: readinessIndicators.stability_preference === 'Present',
    financialPressure,
    initiativeBand,
  };
}

// =====================================================
// CATEGORY NAMES FOR PROMPTS
// =====================================================

const CATEGORY_NAMES: Record<BACategoryId, string> = {
  government_public_service: 'Government & Public Service (competitive exams, public sector roles)',
  postgraduation_academia: 'Postgraduation & Academia (MA, research, teaching, policy research)',
  content_writing_communication: 'Content, Writing & Communication (journalism, content creation, media)',
  policy_ngo_development: 'Policy, NGO & Development (social sector, development organizations, policy work)',
  management_transition: 'Management & Transition Paths (MBA, LLB, professional pivots)',
};

// =====================================================
// PROMPT GENERATOR
// =====================================================

export function generateAIDiscoveryPrompt(context: BADiscoveryContext): string {
  const categoryName = CATEGORY_NAMES[context.categoryId];
  
  // Build meta-capability summary
  const metaCapabilities: string[] = [];
  
  // Thinking & Expression
  const thinkingScore = context.domainScores.thinking_expression?.band || 'developing';
  metaCapabilities.push(`Thinking & Expression: ${thinkingScore}`);
  
  // Structure & Discipline
  const structureScore = context.domainScores.structure_discipline?.band || 'developing';
  metaCapabilities.push(`Structure Capacity: ${structureScore}`);
  
  // Uncertainty Handling
  const uncertaintyScore = context.domainScores.uncertainty_risk?.band || 'developing';
  metaCapabilities.push(`Uncertainty Handling: ${uncertaintyScore}`);
  
  // Initiative
  metaCapabilities.push(`Initiative Level: ${context.initiativeBand}`);
  
  // Financial Pressure
  metaCapabilities.push(`Financial Pressure: ${context.financialPressure}`);
  
  const prompt = `You are explaining an educational and career path in India. 

STRICT RULES:
- Do not recommend or predict outcomes
- Do not rank options
- Do not use motivational language
- Do not promise salary or success
- Use neutral, factual language
- Focus on patterns, not predictions

EXPLAIN THIS PATH: ${categoryName}

STUDENT PROFILE (for context only, do not reference directly):
${metaCapabilities.join('\n')}
Stability Preference: ${context.stabilityPreference ? 'Present' : 'Not primary'}
Decision Readiness: ${context.readinessIndicators.decision_readiness}
Risk Appetite: ${context.readinessIndicators.risk_appetite}

GENERATE 5 SECTIONS (3-4 bullet points each):

1. WHAT THIS PATH IS
- Explain the actual career direction in practical terms
- What types of roles and organizations exist
- How this path typically unfolds in India

2. WHO USUALLY FEELS COMFORTABLE HERE
- What patterns of thinking/working align with this path
- What preferences tend to match
- What backgrounds commonly succeed here

3. WHAT IT TYPICALLY DEMANDS
- Time investment required
- Financial considerations
- Effort and discipline needed
- Common challenges

4. WHAT TO BE MINDFUL OF
- Common misconceptions
- Potential friction points
- What often surprises people

5. HOW IT CAN EVOLVE
- Common career progressions
- Related paths this can lead to
- How this foundation can be leveraged

Keep each bullet point concise (1-2 sentences max).
Be honest and realistic, not encouraging or discouraging.`;

  return prompt;
}

// =====================================================
// RESPONSE PARSER
// =====================================================

export function parseAIDiscoveryResponse(response: string): BAAICategoryDiscovery | null {
  try {
    // Try to parse as JSON first
    if (response.trim().startsWith('{')) {
      return JSON.parse(response);
    }
    
    // Parse structured text response
    const sections: BAAICategoryDiscovery = {
      what_this_path_is: [],
      who_usually_feels_comfortable: [],
      what_it_typically_demands: [],
      what_to_be_mindful_of: [],
      how_it_can_evolve: [],
    };
    
    const lines = response.split('\n');
    let currentSection: keyof BAAICategoryDiscovery | null = null;
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      
      if (trimmedLine.toLowerCase().includes('what this path is')) {
        currentSection = 'what_this_path_is';
      } else if (trimmedLine.toLowerCase().includes('who usually feels comfortable')) {
        currentSection = 'who_usually_feels_comfortable';
      } else if (trimmedLine.toLowerCase().includes('what it typically demands')) {
        currentSection = 'what_it_typically_demands';
      } else if (trimmedLine.toLowerCase().includes('what to be mindful of')) {
        currentSection = 'what_to_be_mindful_of';
      } else if (trimmedLine.toLowerCase().includes('how it can evolve')) {
        currentSection = 'how_it_can_evolve';
      } else if (currentSection && trimmedLine.startsWith('-')) {
        const bulletContent = trimmedLine.substring(1).trim();
        if (bulletContent) {
          sections[currentSection].push(bulletContent);
        }
      }
    }
    
    // Validate we got some content
    const totalBullets = Object.values(sections).reduce((sum, arr) => sum + arr.length, 0);
    if (totalBullets < 5) {
      return null;
    }
    
    return sections;
  } catch (error) {
    logger.error('Failed to parse AI discovery response', error as Error);
    return null;
  }
}

// =====================================================
// FALLBACK STATIC CONTENT
// =====================================================

export const FALLBACK_DISCOVERIES: Record<BACategoryId, BAAICategoryDiscovery> = {
  government_public_service: {
    what_this_path_is: [
      'Competitive examination-based entry into central and state government services',
      'Roles in administration, policy implementation, and public sector management',
      'Structured career progression through seniority and departmental exams',
    ],
    who_usually_feels_comfortable: [
      'Those who prefer defined structures and predictable progression',
      'People comfortable with hierarchy and formal systems',
      'Those seeking long-term stability over rapid change',
    ],
    what_it_typically_demands: [
      '1-3 years of focused exam preparation with uncertain outcomes',
      'Consistent study routines and discipline over extended periods',
      'Patience with slow initial progress and multiple attempt scenarios',
    ],
    what_to_be_mindful_of: [
      'Multiple attempts are common—first-attempt success is not the norm',
      'Posting locations may not be in preferred cities initially',
      'Career flexibility is limited within the government structure',
    ],
    how_it_can_evolve: [
      'Specialization in specific departments or policy domains',
      'Movement into senior administrative and policy-making roles',
      'Lateral opportunities into policy consulting or public sector advisory',
    ],
  },
  postgraduation_academia: {
    what_this_path_is: [
      'Advanced study through MA/M.Phil/PhD programs in humanities and social sciences',
      'Research, teaching, and academic writing as core activities',
      'Building expertise and credibility in specialized domains',
    ],
    who_usually_feels_comfortable: [
      'Those who enjoy deep engagement with ideas and concepts',
      'People comfortable with delayed financial returns for intellectual growth',
      'Those who find satisfaction in expertise building over quick recognition',
    ],
    what_it_typically_demands: [
      '2-6 years of additional education with limited income during study',
      'Sustained reading, writing, and independent research capability',
      'Building networks in academic and research communities',
    ],
    what_to_be_mindful_of: [
      'Academic job market is competitive in India',
      'Income stabilizes later compared to corporate paths',
      'Publication and research pressure is ongoing',
    ],
    how_it_can_evolve: [
      'University teaching and research positions',
      'Policy research and think tank roles',
      'Consulting and advisory based on domain expertise',
    ],
  },
  content_writing_communication: {
    what_this_path_is: [
      'Careers built on creating, curating, and communicating content',
      'Roles in journalism, content writing, social media, and communications',
      'Building personal brand and portfolio as career capital',
    ],
    who_usually_feels_comfortable: [
      'Those with natural inclination toward expression and communication',
      'People comfortable with self-promotion and visibility',
      'Those who can work independently without heavy structure',
    ],
    what_it_typically_demands: [
      'Consistent output and willingness to share work publicly',
      'Building portfolio and online presence over time',
      'Handling rejection and variable income in early stages',
    ],
    what_to_be_mindful_of: [
      'Income is inconsistent in early years',
      'Success depends heavily on self-discipline and networking',
      'The field is competitive and constantly evolving',
    ],
    how_it_can_evolve: [
      'Senior editorial and content strategy roles',
      'Corporate communications and brand consulting',
      'Independent consulting or entrepreneurship',
    ],
  },
  policy_ngo_development: {
    what_this_path_is: [
      'Working in NGOs, development organizations, and policy institutions',
      'Focus on social impact, community development, and systems change',
      'Roles in program management, research, and field operations',
    ],
    who_usually_feels_comfortable: [
      'Those motivated by social impact over financial returns',
      'People comfortable with field work and ground-level engagement',
      'Those who connect with purpose-driven work environments',
    ],
    what_it_typically_demands: [
      'Acceptance of lower initial salaries compared to corporate roles',
      'Comfort with ambiguity and resource constraints',
      'Building networks in social sector and development communities',
    ],
    what_to_be_mindful_of: [
      'Funding and organizational stability can be variable',
      'Work can be emotionally demanding',
      'Career progression paths are less defined than corporate',
    ],
    how_it_can_evolve: [
      'Senior program and leadership roles in established NGOs',
      'Policy advisory and research positions',
      'International development organizations and multilaterals',
    ],
  },
  management_transition: {
    what_this_path_is: [
      'Transitioning through professional degrees like MBA or LLB',
      'Pivoting into corporate, legal, or management roles',
      'Reframing identity while leveraging BA foundation',
    ],
    who_usually_feels_comfortable: [
      'Those willing to invest time and money for career reset',
      'People comfortable with competitive entrance processes',
      'Those who see their BA as a foundation, not a limitation',
    ],
    what_it_typically_demands: [
      '2-3 years of additional education with significant financial investment',
      'Competitive entrance preparation alongside other commitments',
      'Willingness to start fresh in a new domain',
    ],
    what_to_be_mindful_of: [
      'Quality of program significantly affects outcomes',
      'Not all professional degrees guarantee placement',
      'Integration of BA background with new skills takes time',
    ],
    how_it_can_evolve: [
      'Corporate management and leadership roles',
      'Legal practice or corporate law careers',
      'Consulting and advisory combining multiple expertise areas',
    ],
  },
};

// =====================================================
// GET DISCOVERY (WITH FALLBACK)
// =====================================================

export function getDiscoveryOrFallback(
  categoryId: BACategoryId,
  aiDiscovery: BAAICategoryDiscovery | null
): BAAICategoryDiscovery {
  if (aiDiscovery && Object.values(aiDiscovery).every(arr => arr.length > 0)) {
    return aiDiscovery;
  }
  return FALLBACK_DISCOVERIES[categoryId];
}

// =====================================================
// FILTER AI RESPONSE
// =====================================================

export function filterAIDiscovery(discovery: BAAICategoryDiscovery): BAAICategoryDiscovery {
  // Filter out any motivational or promise-based language
  const filterBullet = (text: string): boolean => {
    const bannedPhrases = [
      'you should',
      'you will',
      'guaranteed',
      'definitely',
      'best choice',
      'perfect for',
      'ideal for',
      'success awaits',
      'you can achieve',
      'follow your passion',
    ];
    
    const lowerText = text.toLowerCase();
    return !bannedPhrases.some(phrase => lowerText.includes(phrase));
  };
  
  return {
    what_this_path_is: discovery.what_this_path_is.filter(filterBullet),
    who_usually_feels_comfortable: discovery.who_usually_feels_comfortable.filter(filterBullet),
    what_it_typically_demands: discovery.what_it_typically_demands.filter(filterBullet),
    what_to_be_mindful_of: discovery.what_to_be_mindful_of.filter(filterBullet),
    how_it_can_evolve: discovery.how_it_can_evolve.filter(filterBullet),
  };
}


