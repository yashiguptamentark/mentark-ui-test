/**
 * B.COM PERPLEXITY RESEARCH MODULE
 * 
 * Real-time commerce market data for B.Com students using Perplexity AI.
 * Provides current salary ranges, CA/CPA path data, Masters vs Job comparison, etc.
 * 
 * Purpose: Ground analytics in real-world, current commerce data
 * Cache: 24h TTL, location-specific
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import { fetchResearchData } from './researchUtils';

export interface CommerceMarketData {
  salary_ranges: {
    entry_level: { min: number; max: number; average: number; currency: string };
    with_ca: { min: number; max: number; average: number; currency: string };
    with_experience: { min: number; max: number; average: number; currency: string };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  ca_path_data?: {
    articleship_stipend: { min: number; max: number; average: number };
    ca_final_pass_rate: number;
    average_completion_time: string;
    post_ca_salary: { min: number; max: number; average: number };
    regional_variations?: Record<string, any>;
  };
  masters_data?: {
    mcom_placement: { average_salary: number; placement_rate: number };
    mba_roi: { average_cost: number; average_salary_post: number; roi_years: number };
    specialized_masters: Array<{ name: string; cost: number; average_salary: number }>;
  };
  in_demand_skills: string[];
  industry_trends: string[];
  job_market_outlook: 'positive' | 'moderate' | 'challenging';
  growth_sectors: string[];
  location_opportunities?: Record<string, {
    opportunities: string[];
    average_salary: number;
    growth_rate: string;
  }>;
  masters_vs_job?: {
    job_immediate_salary: { min: number; max: number; average: number };
    masters_cost: { min: number; max: number; average: number };
    masters_post_salary: { min: number; max: number; average: number };
    break_even_years: number;
  };
  metadata: {
    generated_at: string;
    location?: string;
    year?: number;
  };
}

/**
 * Get real-time commerce market data for B.Com students
 */
export async function getCommerceMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3
): Promise<CommerceMarketData | null> {
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const cacheKey = `perplexity:commerce:market:${location || 'global'}:${year || 'any'}`;

  const prompt = `You are a commerce market research assistant. Provide CURRENT (2024-2025) real-world data about B.Com career opportunities in ${locationName}.

Research and return ONLY factual, current data in JSON format:

{
  "salary_ranges": {
    "entry_level": { "min": number, "max": number, "average": number, "currency": "INR" },
    "with_ca": { "min": number, "max": number, "average": number, "currency": "INR" },
    "with_experience": { "min": number, "max": number, "average": number, "currency": "INR" }
  },
  "ca_path_data": {
    "articleship_stipend": { "min": number, "max": number, "average": number },
    "ca_final_pass_rate": number,
    "average_completion_time": "string (e.g., '3-4 years')",
    "post_ca_salary": { "min": number, "max": number, "average": number }
  },
  "masters_data": {
    "mcom_placement": { "average_salary": number, "placement_rate": number },
    "mba_roi": { "average_cost": number, "average_salary_post": number, "roi_years": number },
    "specialized_masters": [{"name": "M.Fin", "cost": number, "average_salary": number}, ...]
  },
  "in_demand_skills": ["skill1", "skill2", ...],
  "industry_trends": ["trend1", "trend2", ...],
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["sector1", "sector2", ...],
  "masters_vs_job": {
    "job_immediate_salary": { "min": number, "max": number, "average": number },
    "masters_cost": { "min": number, "max": number, "average": number },
    "masters_post_salary": { "min": number, "max": number, "average": number },
    "break_even_years": number
  }
}

CRITICAL:
- Use CURRENT 2024-2025 data only
- Provide REAL salary ranges
- Include CA path data and Masters ROI
- Return ONLY valid JSON, no markdown, no explanations`;

  return fetchResearchData<CommerceMarketData>({
    cacheKey,
    prompt,
    logContext: 'CommercePerplexity',
    fallback: getFallbackMarketData(location, year)
  });
}

/**
 * Fallback market data when Perplexity fails
 */
function getFallbackMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3
): CommerceMarketData {
  const baseSalary = location === 'mumbai' || location === 'bangalore'
    ? { min: 3, max: 6, average: 4.5 }
    : location === 'delhi'
      ? { min: 3, max: 5.5, average: 4 }
      : { min: 2.5, max: 5, average: 3.5 };

  return {
    salary_ranges: {
      entry_level: { ...baseSalary, currency: 'INR' },
      with_ca: {
        min: 8,
        max: 15,
        average: 12,
        currency: 'INR'
      },
      with_experience: {
        min: baseSalary.min * 1.5,
        max: baseSalary.max * 2,
        average: baseSalary.average * 1.75,
        currency: 'INR'
      },
    },
    ca_path_data: {
      articleship_stipend: { min: 2, max: 5, average: 3.5 },
      ca_final_pass_rate: 15, // ~15% pass rate
      average_completion_time: '3-4 years',
      post_ca_salary: { min: 8, max: 15, average: 12 },
    },
    masters_data: {
      mcom_placement: { average_salary: 6, placement_rate: 70 },
      mba_roi: { average_cost: 20, average_salary_post: 12, roi_years: 2.5 },
      specialized_masters: [
        { name: 'M.Fin', cost: 15, average_salary: 10 },
        { name: 'M.Accounting', cost: 12, average_salary: 8 },
      ],
    },
    in_demand_skills: [
      'Excel & Advanced Excel',
      'Tally & Accounting Software',
      'Financial Analysis',
      'Tax Knowledge (GST, Income Tax)',
      'Data Analytics (Excel, SQL)',
      'Communication Skills',
      'CA/CPA (if pursuing)',
    ],
    industry_trends: [
      'Digital transformation in accounting',
      'FinTech growth creating opportunities',
      'E-commerce finance roles increasing',
      'Data analytics in finance',
      'Remote/hybrid work in finance',
    ],
    job_market_outlook: 'moderate',
    growth_sectors: [
      'FinTech',
      'E-commerce Finance',
      'Data Analytics',
      'Corporate Finance',
      'Tax Consulting',
      'Audit & Assurance',
    ],
    masters_vs_job: {
      job_immediate_salary: { min: 3, max: 6, average: 4.5 },
      masters_cost: { min: 12, max: 20, average: 15 },
      masters_post_salary: { min: 6, max: 10, average: 8 },
      break_even_years: 2.5,
    },
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
}

/**
 * Get CA/CPA path specific data
 */
export async function getCAPathMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2'
): Promise<{
  articleship_stipend: { min: number; max: number; average: number };
  pass_rate_by_attempt: Record<string, number>;
  average_completion_time: string;
  salary_progression: Array<{ stage: string; salary: { min: number; max: number; average: number } }>;
  regional_variations?: Record<string, any>;
} | null> {
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const cacheKey = `perplexity:commerce:ca_path:${location || 'global'}`;

  const prompt = `Research current (2024-2025) CA (Chartered Accountant) path data in ${locationName}:

Return JSON:
{
  "articleship_stipend": { "min": number, "max": number, "average": number },
  "pass_rate_by_attempt": { "first": number, "second": number, "third": number },
  "average_completion_time": "string",
  "salary_progression": [
    {"stage": "Articleship", "salary": {...}},
    {"stage": "CA (0-2 years)", "salary": {...}},
    {"stage": "CA (2-5 years)", "salary": {...}}
  ]
}

Focus on realistic data. Return ONLY JSON.`;

  return fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: 'CommercePerplexity:CA',
    fallback: getFallbackCAPathData(location)
  });
}

function getFallbackCAPathData(location?: string) {
  return {
    articleship_stipend: { min: 2, max: 5, average: 3.5 },
    pass_rate_by_attempt: { first: 15, second: 25, third: 30 },
    average_completion_time: '3-4 years',
    salary_progression: [
      { stage: 'Articleship', salary: { min: 2, max: 5, average: 3.5 } },
      { stage: 'CA Final', salary: { min: 0, max: 0, average: 0 } },
      { stage: 'CA (0-2 years)', salary: { min: 8, max: 12, average: 10 } },
      { stage: 'CA (2-5 years)', salary: { min: 12, max: 20, average: 16 } },
    ],
  };
}

/**
 * Get Masters vs Job comparison data
 */
export async function getMastersVsJobData(): Promise<{
  job_immediate: { salary: { min: number; max: number; average: number }; growth_potential: string };
  masters: { cost: { min: number; max: number; average: number }; post_salary: { min: number; max: number; average: number }; roi_years: number };
  comparison: { break_even_years: number; recommendation_framework: string };
} | null> {
  const cacheKey = `perplexity:commerce:masters_vs_job`;

  const prompt = `Research Masters (M.Com/MBA) vs Job decision for B.Com graduates in India (2024-2025):

Return JSON:
{
  "job_immediate": {
    "salary": { "min": number, "max": number, "average": number },
    "growth_potential": "description"
  },
  "masters": {
    "cost": { "min": number, "max": number, "average": number },
    "post_salary": { "min": number, "max": number, "average": number },
    "roi_years": number
  },
  "comparison": {
    "break_even_years": number,
    "recommendation_framework": "description"
  }
}

Return ONLY JSON.`;

  return fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: 'CommercePerplexity:MastersVsJob',
    fallback: {
      job_immediate: {
        salary: { min: 3, max: 6, average: 4.5 },
        growth_potential: 'Moderate growth, 10-15% annual increments',
      },
      masters: {
        cost: { min: 12, max: 20, average: 15 },
        post_salary: { min: 6, max: 10, average: 8 },
        roi_years: 2.5,
      },
      comparison: {
        break_even_years: 2.5,
        recommendation_framework: 'Consider financial constraints, career goals, and immediate needs',
      },
    }
  });
}

/**
 * Get specific career path data (e.g., accounting, finance, banking, e-commerce)
 */
export async function getCommerceCareerPathMarketData(
  careerPath: 'accounting' | 'finance' | 'banking' | 'ecommerce' | 'data_analytics' | 'tax_consulting',
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2'
): Promise<{
  salary_range: { min: number; max: number; average: number };
  skills_required: string[];
  growth_outlook: string;
  typical_companies: string[];
  ca_advantage?: boolean;
} | null> {
  const cacheKey = `perplexity:commerce:career:${careerPath}:${location || 'global'}`;

  const prompt = `Research current (2024-2025) market data for B.Com graduates in ${careerPath} roles in ${location || 'India'}.

Return JSON:
{
  "salary_range": { "min": number, "max": number, "average": number },
  "skills_required": ["skill1", "skill2", ...],
  "growth_outlook": "description",
  "typical_companies": ["company1", "company2", ...],
  "ca_advantage": boolean
}

Focus on entry-level and 2-3 years experience roles. Return ONLY JSON.`;

  return fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: 'CommercePerplexity:Career',
    fallback: getFallbackCareerPathData(careerPath)
  });
}

function getFallbackCareerPathData(careerPath: string) {
  const fallbacks: Record<string, any> = {
    accounting: {
      salary_range: { min: 3, max: 6, average: 4.5 },
      skills_required: ['Tally', 'Excel', 'Accounting Principles', 'GST Knowledge'],
      growth_outlook: 'Stable growth, CA advantage significant',
      typical_companies: ['Accounting Firms', 'Mid-size Companies', 'Startups'],
      ca_advantage: true,
    },
    finance: {
      salary_range: { min: 4, max: 8, average: 6 },
      skills_required: ['Financial Analysis', 'Excel Advanced', 'Financial Modeling', 'Accounting'],
      growth_outlook: 'Strong growth, CA or MBA advantage',
      typical_companies: ['Corporate Finance', 'Financial Services', 'Consulting'],
      ca_advantage: true,
    },
    banking: {
      salary_range: { min: 3.5, max: 7, average: 5 },
      skills_required: ['Banking Operations', 'Customer Service', 'Financial Products', 'Communication'],
      growth_outlook: 'Moderate growth, stable career',
      typical_companies: ['Public Banks', 'Private Banks', 'NBFCs'],
      ca_advantage: false,
    },
    ecommerce: {
      salary_range: { min: 4, max: 8, average: 6 },
      skills_required: ['E-commerce Finance', 'Data Analysis', 'Excel', 'Business Acumen'],
      growth_outlook: 'Strong growth in digital commerce',
      typical_companies: ['E-commerce Companies', 'Marketplaces', 'D2C Brands'],
      ca_advantage: false,
    },
    data_analytics: {
      salary_range: { min: 5, max: 10, average: 7.5 },
      skills_required: ['Excel Advanced', 'SQL', 'Python Basics', 'Data Visualization'],
      growth_outlook: 'Very strong growth, high demand',
      typical_companies: ['Tech Companies', 'E-commerce', 'FinTech'],
      ca_advantage: false,
    },
    tax_consulting: {
      salary_range: { min: 4, max: 9, average: 6.5 },
      skills_required: ['Tax Knowledge', 'GST', 'Income Tax', 'CA Advantage'],
      growth_outlook: 'Strong growth, CA almost mandatory',
      typical_companies: ['CA Firms', 'Tax Consultancies', 'Big 4'],
      ca_advantage: true,
    },
  };

  return fallbacks[careerPath] || fallbacks.accounting;
}
