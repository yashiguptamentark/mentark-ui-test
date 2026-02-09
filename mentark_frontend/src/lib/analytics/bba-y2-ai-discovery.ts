/**
 * BBA YEAR-2 AI DISCOVERY
 * 
 * AI prompt templates for career intention discovery.
 * AI is used ONLY for explanation, not decision-making.
 */

import { 
  CareerIntention, 
  BBAY2Indices,
  BBAY2Signals,
  SkillType,
} from './bba-y2-analytics';
import { logger } from '@/lib/utils/logger';

// =====================================================
// AI DISCOVERY OUTPUT TYPE
// =====================================================

export interface BBAY2AIIntentionDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

export interface BBAY2DiscoveryContext {
  intention: CareerIntention;
  indices: BBAY2Indices;
  signals: BBAY2Signals;
  skills: SkillType[];
  fitScore: number;
  alignment: 'strong' | 'moderate' | 'exploratory';
  blocked: boolean;
}

export function buildBBAY2DiscoveryContext(
  intention: CareerIntention,
  indices: BBAY2Indices,
  signals: BBAY2Signals,
  skills: SkillType[],
  fitScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory',
  blocked: boolean
): BBAY2DiscoveryContext {
  return {
    intention,
    indices,
    signals,
    skills,
    fitScore,
    alignment,
    blocked,
  };
}

// =====================================================
// PROMPT GENERATION
// =====================================================

export function generateBBAY2DiscoveryPrompt(context: BBAY2DiscoveryContext): string {
  const intentionLabels: Record<CareerIntention, string> = {
    internship: 'Internship & Work Experience',
    mba: 'MBA & Business School',
    job: 'Direct Job Placement',
    pg: 'Postgraduate Studies',
    entrepreneurship: 'Entrepreneurship & Business Creation',
    government: 'Government Exams & Public Service',
    exploring: 'Exploring Options',
    unsure: 'Unsure / Still Deciding',
  };
  
  const intentionLabel = intentionLabels[context.intention];
  
  const skillNames: Record<SkillType, string> = {
    excel_data: 'Excel/Data Analysis',
    presentation: 'Presentation/Communication',
    digital_marketing: 'Digital Marketing',
    financial_modeling: 'Financial Modeling',
    programming: 'Programming',
    design: 'Design',
    content_writing: 'Content Writing',
    project_management: 'Project Management',
    networking: 'Networking',
    research_analysis: 'Research & Analysis',
    leadership: 'Leadership',
    none: 'None',
  };
  
  const currentSkillsList = context.skills.map(s => skillNames[s] || s).join(', ') || 'None';
  
  return `You are a Career Path Advisor helping BBA Year 2 students understand career intentions and next steps in India.

STUDENT PROFILE:
- Career Intention: ${intentionLabel}
- Fit Score: ${(context.fitScore * 100).toFixed(0)}/100
- Alignment: ${context.alignment}
- Blocked: ${context.blocked ? 'Yes' : 'No'}
- Current Skills: ${currentSkillsList}

TRAJECTORY INDICES (0-1 scale):
- Execution Consistency: ${(context.indices.execution_consistency * 100).toFixed(0)}%
- Directional Clarity: ${(context.indices.directional_clarity * 100).toFixed(0)}%
- Opportunity Awareness: ${(context.indices.opportunity_awareness * 100).toFixed(0)}%
- Confidence Stability: ${(context.indices.confidence_stability * 100).toFixed(0)}%
- Risk Appetite: ${(context.indices.risk_appetite * 100).toFixed(0)}%
- Motivation Source: ${(context.indices.motivation_source * 100).toFixed(0)}%
- Analytical/Operational Fit: ${(context.indices.analytical_operational_fit * 100).toFixed(0)}%

TASK:
Generate a structured explanation about this career intention for a BBA Year 2 student. Focus on:
1. What this path involves (Year 2 context - skill building and preparation)
2. Who typically feels comfortable pursuing this path
3. What it typically demands (skills, traits, commitments for Year 2)
4. What to be mindful of (challenges, trade-offs, preparation requirements)
5. How it can evolve (typical progression from Year 2 to Year 3 and beyond)

IMPORTANT:
- This is Year 2 - focus on PREPARATION and SKILL BUILDING, not just outcomes
- Be factual and neutral, avoid motivational language
- Focus on what students need to do NOW in Year 2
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

export function parseAIDiscoveryResponse(jsonString: string): BBAY2AIIntentionDiscovery | null {
  try {
    const parsed = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
    
    if (!parsed || typeof parsed !== 'object') return null;
    
    const discovery: BBAY2AIIntentionDiscovery = {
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
    logger.warn('[BBA Y2 AI Discovery] Parse error', { error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

// =====================================================
// RESPONSE FILTERING
// =====================================================

export function filterAIDiscovery(discovery: BBAY2AIIntentionDiscovery): BBAY2AIIntentionDiscovery {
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

export const FALLBACK_DISCOVERIES: Record<CareerIntention, BBAY2AIIntentionDiscovery> = {
  internship: {
    what_this_path_is: [
      'Internships provide work experience and skill building in Year 2',
      'Focus on gaining exposure to different business functions and industries',
      'Build professional network and understand workplace dynamics',
    ],
    who_usually_feels_comfortable: [
      'Students with consistent execution and follow-through',
      'Those comfortable with learning through experience',
      'Students with opportunity awareness and networking skills',
    ],
    what_it_typically_demands: [
      'Consistent execution and application efforts',
      'Basic business skills (Excel, presentation, communication)',
      'Networking and professional relationship building',
      'Time management and commitment',
    ],
    what_to_be_mindful_of: [
      'Internships require consistent effort and follow-through',
      'Competition can be high, especially for top companies',
      'Balance between internship and academic commitments',
    ],
    how_it_can_evolve: [
      'Year 2: Secure internships, build skills and network',
      'Year 3: Convert internships to job offers or use experience for applications',
      'Post-graduation: Leverage internship experience for career launch',
    ],
  },
  mba: {
    what_this_path_is: [
      'MBA preparation involves building business skills and preparing for entrance exams',
      'Focus on developing clear career goals and building strong profile',
      'Requires consistent study, exam preparation, and application work',
    ],
    who_usually_feels_comfortable: [
      'Students with strong execution consistency and directional clarity',
      'Those with clear career goals and business interests',
      'Students comfortable with competitive exam preparation',
    ],
    what_it_typically_demands: [
      'Consistent study and exam preparation',
      'Clear career goals and direction',
      'Business and analytical skills',
      'Strong academic performance and profile building',
    ],
    what_to_be_mindful_of: [
      'MBA preparation requires consistent study and discipline',
      'Competition is high, especially for top business schools',
      'Requires significant time and financial investment',
    ],
    how_it_can_evolve: [
      'Year 2: Build skills, prepare for exams, strengthen profile',
      'Year 3: Take entrance exams, apply to business schools',
      'Post-graduation: Pursue MBA or use preparation for career advancement',
    ],
  },
  job: {
    what_this_path_is: [
      'Direct job placement involves preparing for job applications and interviews',
      'Focus on building job-ready skills, portfolio, and professional presence',
      'Requires consistent application efforts and interview preparation',
    ],
    who_usually_feels_comfortable: [
      'Students with consistent execution and confidence stability',
      'Those with clear job goals and relevant skills',
      'Students comfortable with networking and professional interactions',
    ],
    what_it_typically_demands: [
      'Consistent job application efforts',
      'Confidence and interview preparation',
      'Communication and networking skills',
      'Portfolio and professional presence',
    ],
    what_to_be_mindful_of: [
      'Job applications require consistent effort and follow-through',
      'Competition can be high, especially for desirable roles',
      'Requires building strong professional presence and skills',
    ],
    how_it_can_evolve: [
      'Year 2: Build skills, create portfolio, start networking',
      'Year 3: Apply for jobs, attend interviews, secure offers',
      'Post-graduation: Launch career with job placement',
    ],
  },
  pg: {
    what_this_path_is: [
      'Postgraduate studies involve preparing for advanced academic programs',
      'Focus on building research skills, academic performance, and program applications',
      'Requires consistent study, research experience, and application work',
    ],
    who_usually_feels_comfortable: [
      'Students with strong analytical thinking and research interests',
      'Those comfortable with academic work and research',
      'Students with consistent study habits and academic performance',
    ],
    what_it_typically_demands: [
      'Consistent study and research work',
      'Analytical thinking and research skills',
      'Strong academic performance',
      'Research experience and academic writing',
    ],
    what_to_be_mindful_of: [
      'Postgraduate preparation requires consistent study and research',
      'Requires strong academic performance and research experience',
      'Competition can be high for top programs',
    ],
    how_it_can_evolve: [
      'Year 2: Build research skills, maintain academic performance',
      'Year 3: Apply to postgraduate programs, secure admission',
      'Post-graduation: Pursue advanced studies',
    ],
  },
  entrepreneurship: {
    what_this_path_is: [
      'Entrepreneurship involves exploring business ideas and building ventures',
      'Focus on market validation, business development, and risk management',
      'Requires comfort with risk, execution, and business building',
    ],
    who_usually_feels_comfortable: [
      'Students with high risk appetite and execution consistency',
      'Those comfortable with uncertainty and business building',
      'Students with networking and business development skills',
    ],
    what_it_typically_demands: [
      'Comfort with risk and uncertainty',
      'Consistent execution and business building',
      'Networking and business development skills',
      'Market validation and business planning',
    ],
    what_to_be_mindful_of: [
      'Entrepreneurship involves significant financial and career risk',
      'Requires consistent execution and business building',
      'Success varies and requires persistence',
    ],
    how_it_can_evolve: [
      'Year 2: Explore business ideas, validate markets, build skills',
      'Year 3: Launch ventures or pivot based on learning',
      'Post-graduation: Pursue entrepreneurship or use experience for career',
    ],
  },
  government: {
    what_this_path_is: [
      'Government exams involve preparing for competitive public service exams',
      'Focus on consistent study, exam preparation, and subject knowledge',
      'Requires discipline, routine, and exam-specific preparation',
    ],
    who_usually_feels_comfortable: [
      'Students with consistent execution and discipline',
      'Those comfortable with structured exam preparation',
      'Students with strong study habits and routine',
    ],
    what_it_typically_demands: [
      'Consistent study and exam preparation',
      'Discipline and routine',
      'Subject knowledge and exam skills',
      'Long-term commitment to preparation',
    ],
    what_to_be_mindful_of: [
      'Government exam preparation requires consistent study and discipline',
      'Competition is very high, success rates are low',
      'Requires long-term commitment and patience',
    ],
    how_it_can_evolve: [
      'Year 2: Start exam preparation, build subject knowledge',
      'Year 3: Continue preparation, take preliminary exams',
      'Post-graduation: Continue preparation and take main exams',
    ],
  },
  exploring: {
    what_this_path_is: [
      'Exploring options involves trying different paths and building clarity',
      'Focus on gaining exposure, building skills, and understanding interests',
      'Requires openness to different experiences and learning',
    ],
    who_usually_feels_comfortable: [
      'Students who prefer exploring before committing',
      'Those comfortable with uncertainty and learning',
      'Students with diverse interests and curiosity',
    ],
    what_it_typically_demands: [
      'Openness to different experiences',
      'Building foundational skills across areas',
      'Gaining exposure through internships or projects',
      'Reflection and clarity building',
    ],
    what_to_be_mindful_of: [
      'Exploring is valuable but requires intentional learning',
      'Balance exploration with skill building',
      'Work toward clarity over time',
    ],
    how_it_can_evolve: [
      'Year 2: Explore options, build skills, gain exposure',
      'Year 3: Narrow down options, build clarity',
      'Post-graduation: Make informed decisions based on exploration',
    ],
  },
  unsure: {
    what_this_path_is: [
      'Being unsure involves taking time to understand interests and options',
      'Focus on building foundational skills and gaining exposure',
      'Requires patience and exploration without pressure',
    ],
    who_usually_feels_comfortable: [
      'Students who need time to understand themselves',
      'Those comfortable with taking time to decide',
      'Students who prefer guidance and mentorship',
    ],
    what_it_typically_demands: [
      'Patience and self-reflection',
      'Building foundational skills',
      'Exploring options without pressure',
      'Seeking guidance and mentorship',
    ],
    what_to_be_mindful_of: [
      'Being unsure is okay, but work toward clarity over time',
      'Balance exploration with skill building',
      'Seek guidance and mentorship to understand options',
    ],
    how_it_can_evolve: [
      'Year 2: Build skills, explore options, seek guidance',
      'Year 3: Develop clarity, make informed decisions',
      'Post-graduation: Pursue path based on clarity and interests',
    ],
  },
};

// =====================================================
// GET DISCOVERY OR FALLBACK
// =====================================================

export function getDiscoveryOrFallback(
  intention: CareerIntention,
  aiDiscovery: BBAY2AIIntentionDiscovery | null
): BBAY2AIIntentionDiscovery {
  if (aiDiscovery) {
    return filterAIDiscovery(aiDiscovery);
  }
  
  return FALLBACK_DISCOVERIES[intention];
}


