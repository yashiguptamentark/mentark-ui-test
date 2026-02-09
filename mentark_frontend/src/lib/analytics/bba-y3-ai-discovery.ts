/**
 * BBA YEAR-3 AI DISCOVERY
 * 
 * AI prompt templates for career cluster discovery.
 * AI is used ONLY for explanation, not decision-making.
 */

import { 
  BBAY3Indices,
  BBAY3Signals,
  SubjectInterest,
  ExtracurricularActivity,
  Strength,
} from './bba-y3-analytics';
import { logger } from '@/lib/utils/logger';

export type BBAY3ClusterId = 
  | 'corporate_management'
  | 'sales_growth'
  | 'marketing_brand_roles'
  | 'operations_program_mgmt'
  | 'startup_early_stage'
  | 'consulting_advisory'
  | 'safe_corporate';

// =====================================================
// AI DISCOVERY OUTPUT TYPE
// =====================================================

export interface BBAY3AIClusterDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
  salary_reality: string[];
  mba_relevance: string[];
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

export interface BBAY3DiscoveryContext {
  clusterId: BBAY3ClusterId;
  indices: BBAY3Indices;
  signals: BBAY3Signals;
  subjectInterests: SubjectInterest[];
  strengths: Strength[];
  fitScore: number;
  alignment: 'strong' | 'moderate' | 'exploratory';
  blocked: boolean;
  accessFriction: 'low' | 'medium' | 'high';
}

export function buildBBAY3DiscoveryContext(
  clusterId: BBAY3ClusterId,
  indices: BBAY3Indices,
  signals: BBAY3Signals,
  subjectInterests: SubjectInterest[],
  strengths: Strength[],
  fitScore: number,
  alignment: 'strong' | 'moderate' | 'exploratory',
  blocked: boolean,
  accessFriction: 'low' | 'medium' | 'high'
): BBAY3DiscoveryContext {
  return {
    clusterId,
    indices,
    signals,
    subjectInterests,
    strengths,
    fitScore,
    alignment,
    blocked,
    accessFriction,
  };
}

// =====================================================
// PROMPT GENERATION
// =====================================================

export function generateBBAY3DiscoveryPrompt(context: BBAY3DiscoveryContext): string {
  const clusterLabels: Record<BBAY3ClusterId, string> = {
    corporate_management: 'Corporate Management Track',
    sales_growth: 'Sales, Growth & Business Development',
    marketing_brand_roles: 'Marketing & Brand Roles',
    operations_program_mgmt: 'Operations & Program Management',
    startup_early_stage: 'Startup / Early-Stage Roles',
    consulting_advisory: 'Consulting / Advisory',
    safe_corporate: 'Safe Corporate / Admin Track',
  };
  
  const clusterLabel = clusterLabels[context.clusterId];
  const strengthsList = context.strengths.map(s => s.name).join(', ') || 'None';
  const interestsList = context.subjectInterests.slice(0, 3).join(', ') || 'None';
  
  return `You are a Career Path Advisor helping BBA Year 3 students understand career clusters and job vs MBA decisions in India.

STUDENT PROFILE:
- Career Cluster: ${clusterLabel}
- Fit Score: ${(context.fitScore * 100).toFixed(0)}/100
- Alignment: ${context.alignment}
- Blocked: ${context.blocked ? 'Yes' : 'No'}
- Access Friction: ${context.accessFriction}
- Strengths: ${strengthsList}
- Subject Interests: ${interestsList}

POSITIONING INDICES (0-1 scale):
- Execution Consistency: ${(context.indices.execution_consistency * 100).toFixed(0)}%
- Directional Clarity: ${(context.indices.directional_clarity * 100).toFixed(0)}%
- Confidence Stability: ${(context.indices.confidence_stability * 100).toFixed(0)}%
- Risk Appetite: ${(context.indices.risk_appetite * 100).toFixed(0)}%
- Opportunity Awareness: ${(context.indices.opportunity_awareness * 100).toFixed(0)}%
- Analytical/Operational Fit: ${(context.indices.analytical_operational_fit * 100).toFixed(0)}%

TASK:
Generate a structured explanation about this career cluster for a BBA Year 3 student. Focus on:
1. What this path involves (Year 3 context - job vs MBA decisions, placement, career launch)
2. Who usually feels comfortable pursuing this path
3. What it typically demands (skills, traits, commitments for Year 3 and beyond)
4. What to be mindful of (challenges, trade-offs, access barriers, salary reality)
5. How it can evolve (typical progression from Year 3 to first job and beyond)
6. Salary reality (realistic salary expectations for this path in India)
7. MBA relevance (whether MBA helps, when to consider, alternatives)

IMPORTANT:
- This is Year 3 - focus on JOB vs MBA DECISIONS and CAREER LAUNCH
- Be factual and neutral, avoid motivational language
- Include realistic salary information for India
- Address MBA relevance honestly (when it helps, when it doesn't)
- Return ONLY valid JSON with this structure:
{
  "what_this_path_is": ["array of 3-4 strings"],
  "who_usually_feels_comfortable": ["array of 3-4 strings"],
  "what_it_typically_demands": ["array of 3-4 strings"],
  "what_to_be_mindful_of": ["array of 3-4 strings"],
  "how_it_can_evolve": ["array of 3-4 strings"],
  "salary_reality": ["array of 2-3 strings"],
  "mba_relevance": ["array of 2-3 strings"]
}`;
}

// =====================================================
// RESPONSE PARSING
// =====================================================

export function parseAIDiscoveryResponse(jsonString: string): BBAY3AIClusterDiscovery | null {
  try {
    const parsed = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
    
    if (!parsed || typeof parsed !== 'object') return null;
    
    const discovery: BBAY3AIClusterDiscovery = {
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
      salary_reality: Array.isArray(parsed.salary_reality)
        ? parsed.salary_reality.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
      mba_relevance: Array.isArray(parsed.mba_relevance)
        ? parsed.mba_relevance.filter((s: any) => typeof s === 'string' && s.trim().length > 0)
        : [],
    };
    
    // Validate all arrays have at least 2 items
    if (
      discovery.what_this_path_is.length < 2 ||
      discovery.who_usually_feels_comfortable.length < 2 ||
      discovery.what_it_typically_demands.length < 2 ||
      discovery.what_to_be_mindful_of.length < 2 ||
      discovery.how_it_can_evolve.length < 2 ||
      discovery.salary_reality.length < 1 ||
      discovery.mba_relevance.length < 1
    ) {
      return null;
    }
    
    return discovery;
  } catch (error) {
    logger.warn('[BBA Y3 AI Discovery] Parse error', { error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

// =====================================================
// RESPONSE FILTERING
// =====================================================

export function filterAIDiscovery(discovery: BBAY3AIClusterDiscovery): BBAY3AIClusterDiscovery {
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
    salary_reality: filterArray(discovery.salary_reality),
    mba_relevance: filterArray(discovery.mba_relevance),
  };
}

// =====================================================
// FALLBACK DISCOVERIES
// =====================================================

export const FALLBACK_DISCOVERIES: Record<BBAY3ClusterId, BBAY3AIClusterDiscovery> = {
  corporate_management: {
    what_this_path_is: [
      'Corporate management involves leading teams and managing business operations in structured organizations',
      'Year 3 focus: Job placement in management trainee programs or entry-level management roles',
      'Career progression follows organizational hierarchy with steady growth',
    ],
    who_usually_feels_comfortable: [
      'Students with strong execution consistency and clear direction',
      'Those comfortable with structured environments and hierarchies',
      'Students with relevant subject interests (finance, HR, operations)',
    ],
    what_it_typically_demands: [
      'Strong execution consistency and follow-through',
      'Clear directional thinking and goal-setting',
      'Building professional network and relationships',
      'Developing leadership and management skills',
    ],
    what_to_be_mindful_of: [
      'Corporate management requires strong execution consistency',
      'Access may be limited depending on college tier and network',
      'Career growth follows organizational structure, may feel slow',
    ],
    how_it_can_evolve: [
      'Year 3: Secure management trainee or entry-level management role',
      'Year 1-2 post-graduation: Build experience, take on more responsibility',
      'Year 3-5: Advance to mid-level management, consider MBA for acceleration',
    ],
    salary_reality: [
      'Entry-level: ₹3-6 LPA (varies by company and location)',
      'Mid-level (3-5 years): ₹8-15 LPA',
      'Management roles: ₹15-30+ LPA (with experience and MBA)',
    ],
    mba_relevance: [
      'MBA helps accelerate career progression in corporate management',
      'Consider MBA after 2-3 years of work experience for better ROI',
      'Top-tier MBA opens access to better companies and faster growth',
    ],
  },
  sales_growth: {
    what_this_path_is: [
      'Sales and business development involves building client relationships and driving revenue growth',
      'Year 3 focus: Job placement in sales roles or business development positions',
      'Career progression is performance-based with variable compensation',
    ],
    who_usually_feels_comfortable: [
      'Students with high confidence and comfort with risk',
      'Those with strong opportunity awareness and networking skills',
      'Students comfortable with performance-based work',
    ],
    what_it_typically_demands: [
      'High confidence and comfort with risk',
      'Strong opportunity awareness and networking',
      'Building sales and business development skills',
      'Developing resilience and performance mindset',
    ],
    what_to_be_mindful_of: [
      'Sales roles require confidence and stability',
      'Performance-based risk and uncertainty',
      'Income can vary significantly based on performance',
    ],
    how_it_can_evolve: [
      'Year 3: Secure sales or business development role',
      'Year 1-2: Build client base, achieve targets, earn commissions',
      'Year 3-5: Advance to senior sales or move to sales management',
    ],
    salary_reality: [
      'Entry-level: ₹2-5 LPA base + variable (total can be ₹4-10 LPA)',
      'Mid-level (3-5 years): ₹6-12 LPA base + variable (total can be ₹10-25 LPA)',
      'Senior sales: ₹15-30+ LPA (highly variable based on performance)',
    ],
    mba_relevance: [
      'MBA less critical for sales - performance matters more than credentials',
      'Consider MBA only if moving to sales management or strategic roles',
      'Work experience and results more valuable than MBA in sales',
    ],
  },
  marketing_brand_roles: {
    what_this_path_is: [
      'Marketing and brand roles involve understanding consumers and creating brand strategies',
      'Year 3 focus: Job placement in marketing roles, digital marketing, or brand management',
      'Career progression can be fast in digital marketing, steady in brand management',
    ],
    who_usually_feels_comfortable: [
      'Students with strong marketing interests and communication skills',
      'Those comfortable with trends and creative work',
      'Students with opportunity awareness and consumer understanding',
    ],
    what_it_typically_demands: [
      'Staying updated with trends and opportunities',
      'Building creative and analytical marketing skills',
      'Creating portfolio of marketing work',
      'Understanding consumer behavior and markets',
    ],
    what_to_be_mindful_of: [
      'Marketing requires staying aware of trends and opportunities',
      'Success depends on results and portfolio, not just credentials',
      'Digital marketing changes rapidly, requires continuous learning',
    ],
    how_it_can_evolve: [
      'Year 3: Secure marketing role or digital marketing position',
      'Year 1-2: Build portfolio, learn tools, see campaign results',
      'Year 3-5: Specialize in digital or brand management, consider MBA for brand roles',
    ],
    salary_reality: [
      'Entry-level: ₹3-6 LPA (digital marketing) to ₹4-8 LPA (brand management)',
      'Mid-level (3-5 years): ₹8-15 LPA',
      'Senior/Manager: ₹15-30+ LPA (varies by company and specialization)',
    ],
    mba_relevance: [
      'MBA helps for brand management and strategic marketing roles',
      'Less critical for digital marketing - skills and portfolio matter more',
      'Consider MBA after 2-3 years if moving to brand management or strategy',
    ],
  },
  operations_program_mgmt: {
    what_this_path_is: [
      'Operations and program management involves managing processes and ensuring efficient execution',
      'Year 3 focus: Job placement in operations roles or program management positions',
      'Career progression is steady and process-oriented',
    ],
    who_usually_feels_comfortable: [
      'Students with strong execution consistency and process thinking',
      'Those comfortable with detail-oriented and organized work',
      'Students with operations or supply chain interests',
    ],
    what_it_typically_demands: [
      'Strong execution consistency and process thinking',
      'Building analytical and operational skills',
      'Developing project management capabilities',
      'Understanding business operations and efficiency',
    ],
    what_to_be_mindful_of: [
      'Operations roles require strong execution consistency',
      'Career growth is steady but may feel slow',
      'Work can be detail-oriented and process-focused',
    ],
    how_it_can_evolve: [
      'Year 3: Secure operations or program management role',
      'Year 1-2: Build process expertise, manage projects, improve efficiency',
      'Year 3-5: Advance to senior operations or program management, consider MBA for acceleration',
    ],
    salary_reality: [
      'Entry-level: ₹3-6 LPA',
      'Mid-level (3-5 years): ₹8-15 LPA',
      'Senior/Manager: ₹15-25+ LPA (with experience and MBA)',
    ],
    mba_relevance: [
      'MBA helps accelerate career progression in operations',
      'Consider MBA after 2-3 years for better growth opportunities',
      'Operations + MBA opens doors to strategic operations roles',
    ],
  },
  startup_early_stage: {
    what_this_path_is: [
      'Startup and early-stage roles involve working in fast-paced, resource-constrained environments',
      'Year 3 focus: Job placement in startups or early-stage companies',
      'Career progression is fast but variable, depends on startup success',
    ],
    who_usually_feels_comfortable: [
      'Students with high risk appetite and execution consistency',
      'Those comfortable with uncertainty and fast-paced work',
      'Students with self-initiative and adaptability',
    ],
    what_it_typically_demands: [
      'High risk appetite and comfort with uncertainty',
      'Strong execution and self-initiative',
      'Building versatile business skills',
      'Developing adaptability and resource management',
    ],
    what_to_be_mindful_of: [
      'Startups involve significant financial and career risk',
      'Job stability can be uncertain, startups can pivot or fail',
      'Work-life balance can be challenging',
    ],
    how_it_can_evolve: [
      'Year 3: Secure startup role or join early-stage company',
      'Year 1-2: Build versatile skills, contribute to growth, learn fast',
      'Year 3-5: Advance within startup, move to larger startup, or pivot to corporate',
    ],
    salary_reality: [
      'Entry-level: ₹2-6 LPA (varies significantly, equity may be part of compensation)',
      'Mid-level (3-5 years): ₹6-15 LPA (if startup succeeds)',
      'Senior: ₹15-30+ LPA (if startup grows, equity can add significant value)',
    ],
    mba_relevance: [
      'MBA less critical for startup roles - execution and results matter more',
      'Consider MBA only if moving to startup leadership or strategic roles',
      'Work experience in startups more valuable than MBA for startup careers',
    ],
  },
  consulting_advisory: {
    what_this_path_is: [
      'Consulting and advisory involves solving business problems and providing strategic advice',
      'Year 3 focus: Job placement in consulting firms (high access barriers) or advisory roles',
      'Career progression is fast in top firms, steady in smaller firms',
    ],
    who_usually_feels_comfortable: [
      'Students with strong analytical thinking and confidence',
      'Those comfortable with strategic problem-solving',
      'Students from top-tier colleges (high access barriers)',
    ],
    what_it_typically_demands: [
      'Strong analytical and strategic thinking',
      'Building confidence and communication skills',
      'Developing problem-solving and research capabilities',
      'Understanding business strategy and operations',
    ],
    what_to_be_mindful_of: [
      'Consulting requires strong analytical thinking',
      'Top consulting firms have high access barriers (college tier, network)',
      'Work-life balance can be challenging, especially in top firms',
    ],
    how_it_can_evolve: [
      'Year 3: Secure consulting role (if access available) or build toward consulting',
      'Year 1-2: Work on projects, build analytical skills, consider MBA for top firms',
      'Year 3-5: Advance in consulting or use consulting experience for other roles',
    ],
    salary_reality: [
      'Entry-level (top firms): ₹12-20 LPA',
      'Entry-level (smaller firms): ₹4-8 LPA',
      'Mid-level (3-5 years): ₹15-30+ LPA (top firms) to ₹8-15 LPA (smaller firms)',
    ],
    mba_relevance: [
      'MBA critical for top consulting firms - opens access to MBB and tier-1 firms',
      'Consider MBA from top-tier school for best consulting opportunities',
      'MBA from average school may not open top consulting doors',
    ],
  },
  safe_corporate: {
    what_this_path_is: [
      'Safe corporate and admin track involves stable, predictable work in established organizations',
      'Year 3 focus: Job placement in stable corporate roles or administrative positions',
      'Career progression is steady and predictable',
    ],
    who_usually_feels_comfortable: [
      'Students with preference for stability over growth',
      'Those comfortable with structured, predictable environments',
      'Students with consistent execution and reliability',
    ],
    what_it_typically_demands: [
      'Consistent execution and reliability',
      'Building comfort with structured environments',
      'Developing administrative and process skills',
      'Understanding corporate operations and stability',
    ],
    what_to_be_mindful_of: [
      'Safe corporate paths may feel limiting if you prefer risk and growth',
      'Career growth may be slower than high-growth paths',
      'Salary progression is steady but may be lower than performance-based roles',
    ],
    how_it_can_evolve: [
      'Year 3: Secure stable corporate or administrative role',
      'Year 1-2: Build reliability, understand processes, maintain stability',
      'Year 3-5: Steady progression, consider specialization or MBA for growth',
    ],
    salary_reality: [
      'Entry-level: ₹2-5 LPA',
      'Mid-level (3-5 years): ₹6-12 LPA',
      'Senior: ₹12-20+ LPA (steady but slower growth)',
    ],
    mba_relevance: [
      'MBA can help accelerate growth in safe corporate paths',
      'Consider MBA if seeking faster progression or better opportunities',
      'Not critical - stability and reliability matter more than credentials',
    ],
  },
};

// =====================================================
// GET DISCOVERY OR FALLBACK
// =====================================================

export function getDiscoveryOrFallback(
  clusterId: BBAY3ClusterId,
  aiDiscovery: BBAY3AIClusterDiscovery | null
): BBAY3AIClusterDiscovery {
  if (aiDiscovery) {
    return filterAIDiscovery(aiDiscovery);
  }
  
  return FALLBACK_DISCOVERIES[clusterId];
}


