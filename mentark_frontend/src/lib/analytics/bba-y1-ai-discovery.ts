/**
 * BBA YEAR-1 AI DISCOVERY
 * 
 * AI prompt templates for career path discovery.
 * AI is used ONLY for explanation, not decision-making.
 */

import { 
  BBAY1CareerPathId, 
  BBAY1Indices,
  BBAY1Signals,
} from './bba-y1-analytics';
import { logger } from '@/lib/utils/logger';

// =====================================================
// AI DISCOVERY OUTPUT TYPE
// =====================================================

export interface BBAY1AIPathDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

export interface BBAY1DiscoveryContext {
  pathId: BBAY1CareerPathId;
  indices: BBAY1Indices;
  signals: BBAY1Signals;
  fitScore: number;
  alignment: 'strong' | 'moderate' | 'exploratory';
  blocked: boolean;
}

export function buildBBAY1DiscoveryContext(
  pathId: BBAY1CareerPathId,
  indices: BBAY1Indices,
  signals: BBAY1Signals,
  fitScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory',
  blocked: boolean
): BBAY1DiscoveryContext {
  return {
    pathId,
    indices,
    signals,
    fitScore,
    alignment,
    blocked,
  };
}

// =====================================================
// PROMPT GENERATION
// =====================================================

export function generateBBAY1DiscoveryPrompt(context: BBAY1DiscoveryContext): string {
  const pathLabels: Record<BBAY1CareerPathId, string> = {
    corporate_management: 'Corporate Management',
    marketing_brand_roles: 'Marketing & Brand Roles',
    sales_growth: 'Sales, Growth & Business Development',
    consulting_advisory: 'Consulting & Advisory',
    startup_early_stage: 'Startup / Early-Stage Roles',
    operations_program_mgmt: 'Operations & Program Management',
    hr_management: 'HR Management',
    safe_corporate: 'Safe Corporate / Admin Track',
  };
  
  const pathLabel = pathLabels[context.pathId];
  
  return `You are a Career Path Advisor helping BBA Year 1 students understand early career exploration paths in India.

STUDENT PROFILE:
- Path: ${pathLabel}
- Fit Score: ${(context.fitScore * 100).toFixed(0)}/100
- Alignment: ${context.alignment}
- Blocked: ${context.blocked ? 'Yes' : 'No'}

FOUNDATION INDICES (0-1 scale):
- Routine Formation: ${(context.indices.routine_formation * 100).toFixed(0)}%
- Learning Engagement: ${(context.indices.learning_engagement * 100).toFixed(0)}%
- Consistency Seed: ${(context.indices.consistency_seed * 100).toFixed(0)}%
- Autonomy Comfort: ${(context.indices.autonomy_comfort * 100).toFixed(0)}%
- Confidence Formation: ${(context.indices.confidence_formation * 100).toFixed(0)}%
- Curiosity Openness: ${(context.indices.curiosity_openness * 100).toFixed(0)}%
- Reflection Habit: ${(context.indices.reflection_habit * 100).toFixed(0)}%
- Exploration Readiness: ${(context.indices.exploration_readiness * 100).toFixed(0)}%

TASK:
Generate a structured explanation about this career path for a BBA Year 1 student. Focus on:
1. What this path involves (early exploration phase)
2. Who typically feels comfortable exploring this path
3. What it typically demands (skills, traits, commitments)
4. What to be mindful of (challenges, trade-offs)
5. How it can evolve (typical progression over 1-2 years)

IMPORTANT:
- This is Year 1 - focus on EXPLORATION, not commitment
- Be factual and neutral, avoid motivational language
- Focus on early career exploration, not long-term outcomes
- Return ONLY valid JSON with this structure:
{
  "what_this_path_is": ["array of 3-4 strings"],
  "who_usually_feels_comfortable": ["array of 3-4 strings"],
  "what_it_typically_demands": ["array of 3-4 strings"],
  "what_to_be_mindful_of": ["array of 3-4 strings"],
  "how_it_can_evolve": ["array of 3-4 strings"]
}`;
}

// =====================================================
// RESPONSE PARSING
// =====================================================

export function parseAIDiscoveryResponse(jsonString: string): BBAY1AIPathDiscovery | null {
  try {
    const parsed = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
    
    if (!parsed || typeof parsed !== 'object') return null;
    
    const discovery: BBAY1AIPathDiscovery = {
      what_this_path_is: Array.isArray(parsed.what_this_path_is) 
        ? parsed.what_this_path_is.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
      who_usually_feels_comfortable: Array.isArray(parsed.who_usually_feels_comfortable)
        ? parsed.who_usually_feels_comfortable.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
      what_it_typically_demands: Array.isArray(parsed.what_it_typically_demands)
        ? parsed.what_it_typically_demands.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
      what_to_be_mindful_of: Array.isArray(parsed.what_to_be_mindful_of)
        ? parsed.what_to_be_mindful_of.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
      how_it_can_evolve: Array.isArray(parsed.how_it_can_evolve)
        ? parsed.how_it_can_evolve.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
    };
    
    // Validate all arrays have at least 2 items
    if (
      discovery.what_this_path_is.length < 2 ||
      discovery.who_usually_feels_comfortable.length < 2 ||
      discovery.what_it_typically_demands.length < 2 ||
      discovery.what_to_be_mindful_of.length < 2 ||
      discovery.how_it_can_evolve.length < 2
    ) {
      return null;
    }
    
    return discovery;
  } catch (error) {
    logger.warn('[BBA Y1 AI Discovery] Parse error', { error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

// =====================================================
// RESPONSE FILTERING
// =====================================================

export function filterAIDiscovery(discovery: BBAY1AIPathDiscovery): BBAY1AIPathDiscovery {
  // Remove motivational language patterns
  const motivationalPatterns = [
    /you should/i,
    /you must/i,
    /you need to/i,
    /don't worry/i,
    /believe in yourself/i,
    /you can do it/i,
    /just follow/i,
  ];
  
  const filterArray = (arr: string[]): string[] => {
    return arr
      .map(item => {
        // Remove motivational patterns
        for (const pattern of motivationalPatterns) {
          if (pattern.test(item)) {
            return null;
          }
        }
        return item.trim();
      })
      .filter((item): item is string => item !== null && item.length > 0);
  };
  
  return {
    what_this_path_is: filterArray(discovery.what_this_path_is),
    who_usually_feels_comfortable: filterArray(discovery.who_usually_feels_comfortable),
    what_it_typically_demands: filterArray(discovery.what_it_typically_demands),
    what_to_be_mindful_of: filterArray(discovery.what_to_be_mindful_of),
    how_it_can_evolve: filterArray(discovery.how_it_can_evolve),
  };
}

// =====================================================
// FALLBACK DISCOVERIES
// =====================================================

export const FALLBACK_DISCOVERIES: Record<BBAY1CareerPathId, BBAY1AIPathDiscovery> = {
  corporate_management: {
    what_this_path_is: [
      'Corporate management involves leading teams and managing business operations in structured organizations',
      'Early exploration includes internships in corporate settings, understanding business processes',
      'Focuses on building leadership, analytical, and operational skills',
    ],
    who_usually_feels_comfortable: [
      'Students who enjoy structured environments and clear hierarchies',
      'Those who can maintain consistent routines and discipline',
      'Students comfortable with analytical problem-solving',
    ],
    what_it_typically_demands: [
      'Consistent routines and discipline',
      'Analytical thinking and problem-solving skills',
      'Comfort with structured corporate environments',
      'Building confidence in leadership situations',
    ],
    what_to_be_mindful_of: [
      'Corporate environments may feel restrictive if you prefer high autonomy',
      'Growth can feel slow in hierarchical structures',
      'Requires patience with structured learning processes',
    ],
    how_it_can_evolve: [
      'Year 1: Explore corporate internships, understand business operations',
      'Year 2: Build leadership skills, take on more responsibility',
      'Year 3: Consider management trainee programs or entry-level management roles',
    ],
  },
  marketing_brand_roles: {
    what_this_path_is: [
      'Marketing involves understanding consumer behavior and creating brand strategies',
      'Early exploration includes content creation, social media projects, brand campaigns',
      'Focuses on creativity, consumer insights, and digital marketing skills',
    ],
    who_usually_feels_comfortable: [
      'Students with high curiosity and creative interests',
      'Those comfortable with exploration and trying new things',
      'Students who stay aware of trends and opportunities',
    ],
    what_it_typically_demands: [
      'Curiosity about consumer behavior and trends',
      'Creative exploration and content creation',
      'Staying updated with marketing trends and platforms',
      'Building portfolio of marketing-related work',
    ],
    what_to_be_mindful_of: [
      'Marketing requires staying aware of trends and opportunities',
      'Constant change in platforms and consumer preferences',
      'Balance between creativity and data-driven decisions',
    ],
    how_it_can_evolve: [
      'Year 1: Explore creative projects, build content portfolio',
      'Year 2: Specialize in digital marketing or brand management',
      'Year 3: Consider marketing internships or brand management roles',
    ],
  },
  sales_growth: {
    what_this_path_is: [
      'Sales involves building client relationships and driving business growth',
      'Early exploration includes sales internships, customer interaction projects',
      'Focuses on confidence, autonomy, and performance-based work',
    ],
    who_usually_feels_comfortable: [
      'Students with growing confidence in interactions',
      'Those comfortable with autonomy and independent work',
      'Students with appetite for risk and performance-based outcomes',
    ],
    what_it_typically_demands: [
      'Confidence in client-facing interactions',
      'Comfort with risk and uncertainty',
      'Autonomy and independent work skills',
      'Building sales experience through internships or projects',
    ],
    what_to_be_mindful_of: [
      'Sales roles require confidence in client interactions',
      'Performance-based risk and uncertainty',
      'Requires building resilience to rejection',
    ],
    how_it_can_evolve: [
      'Year 1: Explore sales internships, build confidence in interactions',
      'Year 2: Develop sales skills, take on more responsibility',
      'Year 3: Consider sales roles or business development positions',
    ],
  },
  consulting_advisory: {
    what_this_path_is: [
      'Consulting involves solving business problems and providing strategic advice',
      'Early exploration includes case studies, business analysis projects',
      'Focuses on analytical thinking, reflection, and strategic problem-solving',
    ],
    who_usually_feels_comfortable: [
      'Students with strong reflection habits and analytical thinking',
      'Those comfortable with strategic problem-solving',
      'Students with clear directional thinking',
    ],
    what_it_typically_demands: [
      'Analytical thinking and reflection habits',
      'Strategic problem-solving skills',
      'Clear directional thinking',
      'Building case study and business analysis experience',
    ],
    what_to_be_mindful_of: [
      'Consulting requires deep analytical reflection',
      'Strong analytical thinking is essential',
      'Competitive field, especially at top firms',
    ],
    how_it_can_evolve: [
      'Year 1: Explore case studies, build analytical skills',
      'Year 2: Develop strategic thinking, work on business problems',
      'Year 3: Consider consulting internships or case competition participation',
    ],
  },
  startup_early_stage: {
    what_this_path_is: [
      'Startup roles involve working in early-stage companies with high autonomy',
      'Early exploration includes startup internships, entrepreneurial projects',
      'Focuses on risk-taking, autonomy, and fast-paced learning',
    ],
    who_usually_feels_comfortable: [
      'Students with high autonomy comfort and risk appetite',
      'Those comfortable with exploration and uncertainty',
      'Students who prefer independent work and fast-paced environments',
    ],
    what_it_typically_demands: [
      'Comfort with risk and uncertainty',
      'High autonomy and independent initiative',
      'Exploration and adaptability skills',
      'Building startup experience through internships or projects',
    ],
    what_to_be_mindful_of: [
      'Startups involve significant financial and career risk',
      'High autonomy and independent work required',
      'Job stability can be uncertain',
    ],
    how_it_can_evolve: [
      'Year 1: Explore startup internships, build autonomy skills',
      'Year 2: Take on more responsibility, learn fast',
      'Year 3: Consider startup roles or entrepreneurial ventures',
    ],
  },
  operations_program_mgmt: {
    what_this_path_is: [
      'Operations involves managing processes and ensuring efficient execution',
      'Early exploration includes operations internships, process improvement projects',
      'Focuses on routine, consistency, and process-oriented thinking',
    ],
    who_usually_feels_comfortable: [
      'Students with strong routine formation and consistency',
      'Those comfortable with process-oriented work',
      'Students who value execution and discipline',
    ],
    what_it_typically_demands: [
      'Strong routines and consistency',
      'Process-oriented thinking',
      'Execution and discipline skills',
      'Building operations experience through internships',
    ],
    what_to_be_mindful_of: [
      'Operations roles require strong routine and process discipline',
      'Consistent execution is essential',
      'May feel repetitive if you prefer variety',
    ],
    how_it_can_evolve: [
      'Year 1: Explore operations internships, build routine skills',
      'Year 2: Develop process thinking, take on more responsibility',
      'Year 3: Consider operations roles or program management positions',
    ],
  },
  hr_management: {
    what_this_path_is: [
      'HR involves managing people, talent, and organizational development',
      'Early exploration includes HR internships, people-related projects',
      'Focuses on learning engagement, reflection, and people dynamics',
    ],
    who_usually_feels_comfortable: [
      'Students with high learning engagement and reflection habits',
      'Those interested in people dynamics and development',
      'Students with growing confidence in people interactions',
    ],
    what_it_typically_demands: [
      'Learning engagement and curiosity about people',
      'Reflection habits about people dynamics',
      'Confidence in people interactions',
      'Building HR experience through internships or projects',
    ],
    what_to_be_mindful_of: [
      'HR requires engagement with people development and learning',
      'Reflection on people dynamics is important',
      'Requires building empathy and communication skills',
    ],
    how_it_can_evolve: [
      'Year 1: Explore HR internships, build people skills',
      'Year 2: Develop understanding of people dynamics',
      'Year 3: Consider HR roles or talent management positions',
    ],
  },
  safe_corporate: {
    what_this_path_is: [
      'Safe corporate roles involve stable, predictable work in established organizations',
      'Early exploration includes corporate internships in stable departments',
      'Focuses on routine, consistency, and stability',
    ],
    who_usually_feels_comfortable: [
      'Students with strong routines and consistency',
      'Those who prefer stability over risk',
      'Students comfortable with structured, predictable environments',
    ],
    what_it_typically_demands: [
      'Consistent routines and stability',
      'Comfort with structured environments',
      'Reliability and consistency',
      'Building experience in stable corporate roles',
    ],
    what_to_be_mindful_of: [
      'Safe corporate paths may feel limiting if you prefer risk and growth',
      'Stable roles may feel restrictive if you prefer exploration',
      'Growth pace can be slower than high-growth paths',
    ],
    how_it_can_evolve: [
      'Year 1: Explore stable corporate internships, build consistency',
      'Year 2: Develop reliability, take on more responsibility',
      'Year 3: Consider stable corporate roles or administrative positions',
    ],
  },
};

// =====================================================
// GET DISCOVERY OR FALLBACK
// =====================================================

export function getDiscoveryOrFallback(
  pathId: BBAY1CareerPathId,
  aiDiscovery: BBAY1AIPathDiscovery | null
): BBAY1AIPathDiscovery {
  if (aiDiscovery) {
    return filterAIDiscovery(aiDiscovery);
  }
  
  return FALLBACK_DISCOVERIES[pathId];
}


