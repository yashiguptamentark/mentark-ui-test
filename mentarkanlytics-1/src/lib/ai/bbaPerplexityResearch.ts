/**
 * BBA PERPLEXITY RESEARCH MODULE
 * 
 * Real-time business market data for BBA students using Perplexity AI.
 * Provides current salary ranges, job market trends, MBA placement data, etc.
 * 
 * Purpose: Ground analytics in real-world, current business data
 * Cache: 7d TTL (via fetchResearchData)
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface BBAMarketData {
  salary_ranges: {
    entry_level: { min: number; max: number; average: number; currency: string };
    with_experience: { min: number; max: number; average: number; currency: string };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  in_demand_skills: string[];
  industry_trends: string[];
  mba_placement_data?: {
    top_schools: Array<{ name: string; average_salary: number; placement_rate: number }>;
    average_salary: number;
  };
  job_market_outlook: 'positive' | 'moderate' | 'challenging';
  growth_sectors: string[];
  location_opportunities?: Record<string, {
    opportunities: string[];
    average_salary: number;
    growth_rate: string;
  }>;
  metadata: {
    generated_at: string;
    location?: string;
    year?: number;
  };
}

/**
 * Get real-time business market data for BBA students
 */
export async function getBBAMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3
): Promise<BBAMarketData | null> {
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const cacheKey = `perplexity:research:bba:market:${location || 'india'}:${year || 'any'}`;

  const prompt = `You are a business market research assistant. Provide CURRENT (2024-2025) real-world data about BBA career opportunities in ${locationName}.

Return ONLY JSON:
{
  "salary_ranges": {
    "entry_level": { "min": number, "max": number, "average": number, "currency": "INR" },
    "with_experience": { "min": number, "max": number, "average": number, "currency": "INR" },
    "location_breakdown": { "${locationName}": { "min": number, "max": number, "average": number } }
  },
  "in_demand_skills": ["skill1", "skill2", ...],
  "industry_trends": ["trend1", "trend2", ...],
  "mba_placement_data": {
    "top_schools": [{"name": "IIM A", "average_salary": number, "placement_rate": number}, ...],
    "average_salary": number
  },
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["sector1", "sector2", ...],
  "location_opportunities": {
    "${locationName}": {
      "opportunities": ["opportunity1", ...],
      "average_salary": number,
      "growth_rate": "X%"
    }
  }
}

CRITICAL:
- Use CURRENT 2024-2025 data only. Focus on BBA-relevant roles (marketing, finance, operations, HR, sales, consulting).
- Return ONLY valid JSON, no markdown, no explanations.`;

  return fetchResearchData<BBAMarketData>({
    cacheKey,
    prompt,
    logContext: 'BBAPerplexity:Market',
    fallback: getFallbackMarketData(location, year)
  });
}

/**
 * Get specific career path data (e.g., marketing, finance, operations)
 */
export async function getCareerPathMarketData(
  careerPath: 'marketing' | 'finance' | 'operations' | 'hr' | 'sales' | 'consulting',
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2'
): Promise<{
  salary_range: { min: number; max: number; average: number };
  skills_required: string[];
  growth_outlook: string;
  typical_companies: string[];
} | null> {
  const cacheKey = `perplexity:research:bba:path:${careerPath}:${location || 'india'}`;

  const prompt = `Research current (2024-2025) market data for BBA graduates in ${careerPath} roles in ${location || 'India'}.

Return ONLY JSON:
{
  "salary_range": { "min": number, "max": number, "average": number },
  "skills_required": ["skill1", "skill2", ...],
  "growth_outlook": "description",
  "typical_companies": ["company1", "company2", ...]
}

Return ONLY JSON. Focus on entry-level and 2-3 years experience.`;

  return fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: `BBAPerplexityPath:${careerPath}`,
    fallback: getFallbackCareerPathData(careerPath)
  });
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3
): BBAMarketData {
  const baseSalary = location === 'mumbai' || location === 'bangalore'
    ? { min: 4, max: 8, average: 6 }
    : location === 'delhi'
      ? { min: 3.5, max: 7, average: 5.5 }
      : { min: 3, max: 6, average: 4.5 };

  return {
    salary_ranges: {
      entry_level: { ...baseSalary, currency: 'INR' },
      with_experience: {
        min: baseSalary.min * 1.5,
        max: baseSalary.max * 2,
        average: baseSalary.average * 1.75,
        currency: 'INR'
      },
    },
    in_demand_skills: ['Excel & Data Analysis', 'Digital Marketing', 'Financial Modeling', 'Communication'],
    industry_trends: ['Digital transformation', 'Data-driven decision making', 'Startup ecosystem growth'],
    mba_placement_data: {
      top_schools: [
        { name: 'IIM Ahmedabad', average_salary: 35, placement_rate: 100 },
        { name: 'IIM Bangalore', average_salary: 33, placement_rate: 100 },
      ],
      average_salary: 25,
    },
    job_market_outlook: 'moderate',
    growth_sectors: ['FinTech', 'E-commerce', 'Digital Marketing', 'Data Analytics'],
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
}

function getFallbackCareerPathData(careerPath: string) {
  const fallbacks: Record<string, any> = {
    marketing: {
      salary_range: { min: 4, max: 8, average: 6 },
      skills_required: ['Digital Marketing', 'Content Creation', 'Analytics'],
      growth_outlook: 'Strong growth',
      typical_companies: ['Agencies', 'E-commerce', 'Tech Startups'],
    },
    finance: {
      salary_range: { min: 5, max: 10, average: 7 },
      skills_required: ['Financial Modeling', 'Excel', 'Accounting'],
      growth_outlook: 'Stable',
      typical_companies: ['Banks', 'Financial Services'],
    }
  };

  return fallbacks[careerPath] || fallbacks.marketing;
}
