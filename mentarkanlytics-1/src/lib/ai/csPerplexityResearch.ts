/**
 * Computer Science-Specific Perplexity Research Integration
 * Fetches real-time market data for CS careers in India
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface CSMarketData {
  salaries: {
    bsc_direct: string;
    mtech_starting: string;
    top_companies: string;
    startup_range: string;
  };
  in_demand_skills: string[];
  tech_stack_demand: string[];
  placement_trends: string[];
  top_recruiters: string[];
  location_factors: {
    bangalore: string;
    hyderabad: string;
    delhi: string;
    mumbai: string;
  };
}

export interface PlacementData {
  average_packages: string;
  company_wise_breakdown: string;
  role_distributions: string;
  success_rate: string;
  interview_process: string;
}

export interface SpecializationMarketData {
  specialization: string;
  industry_demand: string;
  salary_range: string;
  required_skills: string[];
  growth_trajectory: string;
}

export interface HigherStudiesData {
  mtech_roi: string;
  gate_cutoffs: string;
  top_institutes: string[];
  preparation_timeline: string;
  salary_increase: string;
}

/**
 * Get general CS market data
 */
export async function getCSMarketData(
  context?: string,
  year?: 1 | 2 | 3
): Promise<CSMarketData | null> {
  const cacheKey = `perplexity:research:cs:market:${year || 'any'}`;

  const prompt = `Research current job market for B.Sc. Computer Science graduates in India 2024-2025.
  
  Return ONLY JSON in this format:
  {
    "salaries": {
      "bsc_direct": "range (e.g. ₹4-8 LPA)",
      "mtech_starting": "range",
      "top_companies": "range",
      "startup_range": "range"
    },
    "in_demand_skills": ["skill1", "skill2", ...],
    "tech_stack_demand": ["stack1", "stack2", ...],
    "placement_trends": ["trend1", "trend2", ...],
    "top_recruiters": ["company1", "company2", ...],
    "location_factors": {
      "bangalore": "brief description",
      "hyderabad": "brief description",
      "delhi": "brief description",
      "mumbai": "brief description"
    }
  }

  ${context ? `Context: ${context}` : ''}
  Return ONLY valid JSON. Focus on REAL salary data.`;

  return fetchResearchData<CSMarketData>({
    cacheKey,
    prompt,
    logContext: 'CSPerplexity:Market',
    fallback: getFallbackMarketData()
  });
}

/**
 * Get placement-specific data
 */
export async function getPlacementData(): Promise<PlacementData | null> {
  const cacheKey = 'perplexity:research:cs:placement';

  const prompt = `Research B.Sc. Computer Science placement statistics India 2024-2025.
  
  Return ONLY JSON in this format:
  {
    "average_packages": "summary string",
    "company_wise_breakdown": "summary string",
    "role_distributions": "summary string",
    "success_rate": "percentage string",
    "interview_process": "brief overview"
  }

  Focus on realistic data for Indian CS students. Return ONLY JSON.`;

  return fetchResearchData<PlacementData>({
    cacheKey,
    prompt,
    logContext: 'CSPerplexity:Placement',
    fallback: getFallbackPlacementData()
  });
}

/**
 * Get specialization-specific market data
 */
export async function getSpecializationMarketData(
  specialization: 'frontend' | 'backend' | 'fullstack' | 'data' | 'cloud' | 'security' | 'ml'
): Promise<SpecializationMarketData | null> {
  const specializationNames = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    fullstack: 'Fullstack Development',
    data: 'Data Science',
    cloud: 'Cloud/DevOps',
    security: 'Cybersecurity',
    ml: 'Machine Learning/AI',
  };

  const cacheKey = `perplexity:research:cs:spec:${specialization}`;

  const prompt = `Research ${specializationNames[specialization]} career prospects in India 2024-2025.
  
  Return ONLY JSON in this format:
  {
    "specialization": "${specializationNames[specialization]}",
    "industry_demand": "summary",
    "salary_range": "range",
    "required_skills": ["skill1", "skill2", ...],
    "growth_trajectory": "description"
  }

  Focus on Indian job market. Return ONLY JSON.`;

  return fetchResearchData<SpecializationMarketData>({
    cacheKey,
    prompt,
    logContext: `CSPerplexity:${specialization}`,
    fallback: getFallbackSpecializationData(specialization)
  });
}

/**
 * Get higher studies (M.Tech) data
 */
export async function getHigherStudiesData(): Promise<HigherStudiesData | null> {
  const cacheKey = 'perplexity:research:cs:higher_studies';

  const prompt = `M.Tech Computer Science in India 2024-2025 analysis.
  
  Return ONLY JSON in this format:
  {
    "mtech_roi": "summary",
    "gate_cutoffs": "range",
    "top_institutes": ["IIT Bombay", ...],
    "preparation_timeline": "description",
    "salary_increase": "approximate increase or range"
  }

  Focus on honest, data-driven analysis for Indian students. Return ONLY JSON.`;

  return fetchResearchData<HigherStudiesData>({
    cacheKey,
    prompt,
    logContext: 'CSPerplexity:HigherStudies',
    fallback: getFallbackHigherStudiesData(),
    model: 'sonar-deep-research'
  });
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(): CSMarketData {
  return {
    salaries: {
      bsc_direct: '₹4-8 LPA',
      mtech_starting: '₹12-18 LPA',
      top_companies: '₹20-35 LPA',
      startup_range: '₹6-15 LPA',
    },
    in_demand_skills: ['React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker', 'Machine Learning'],
    tech_stack_demand: ['React/Next.js', 'Node.js/Express', 'Python/Django', 'Java/Spring', 'Cloud (AWS/Azure)'],
    placement_trends: ['AI/ML growth', 'Cloud adoption', 'Remote work increase', 'Startup ecosystem expansion'],
    top_recruiters: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Swiggy', 'Zomato', 'Razorpay'],
    location_factors: {
      bangalore: 'Tech hub, highest salaries, best opportunities',
      hyderabad: 'Growing tech ecosystem, competitive packages',
      delhi: 'Strong startup scene, good opportunities',
      mumbai: 'Financial tech focus, moderate packages',
    },
  };
}

function getFallbackPlacementData(): PlacementData {
  return {
    average_packages: '₹4-8 LPA for B.Sc. direct, ₹12-18 LPA for M.Tech graduates',
    company_wise_breakdown: 'FAANG: ₹20-35 LPA, Indian Unicorns: ₹12-25 LPA, Startups: ₹6-15 LPA',
    role_distributions: 'Software Engineer: 60%, Data Scientist: 15%, Product Manager: 10%',
    success_rate: '70-85% for top colleges, 40-60% for regular colleges',
    interview_process: 'Online test → Technical interview → System design → HR round',
  };
}

function getFallbackSpecializationData(spec: string): SpecializationMarketData {
  const names: Record<string, string> = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    fullstack: 'Fullstack Development',
    data: 'Data Science',
    cloud: 'Cloud/DevOps',
    security: 'Cybersecurity',
    ml: 'Machine Learning/AI',
  };

  return {
    specialization: names[spec] || spec,
    industry_demand: 'High demand in tech companies and startups',
    salary_range: '₹6-15 LPA for entry level positions',
    required_skills: ['Programming languages', 'Frameworks', 'Tools', 'System design'],
    growth_trajectory: 'Strong growth with 20-30% salary increase every 2-3 years',
  };
}

function getFallbackHigherStudiesData(): HigherStudiesData {
  return {
    mtech_roi: 'M.Tech increases packages by 2-3x but costs ₹5-10 lakhs. ROI positive after 3-4 years',
    gate_cutoffs: '30-50 marks for IIT admissions (varies by category)',
    top_institutes: ['IIT Bombay', 'IIT Delhi', 'IIT Kanpur', 'IIT Madras', 'IISc Bangalore'],
    preparation_timeline: '10-12 months of focused preparation',
    salary_increase: 'M.Tech graduates earn 2-3x more than B.Sc. direct placements',
  };
}

/**
 * Add market data insights to description
 */
export function addCSMarketDataInsights(
  description: string,
  marketData: CSMarketData | null
): string {
  if (!marketData) return description;

  let enhanced = description;

  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Current Market Reality: B.Sc. CS direct jobs pay ${marketData.salaries.bsc_direct}, while M.Tech graduates start at ${marketData.salaries.mtech_starting}. Top companies offer ${marketData.salaries.top_companies}.`;
  }

  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔧 Skills companies are hiring for right now: ${marketData.in_demand_skills.slice(0, 3).join(', ')}.`;
  }

  return enhanced;
}
