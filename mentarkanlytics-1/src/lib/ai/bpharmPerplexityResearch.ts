/**
 * B.PHARM PERPLEXITY RESEARCH MODULE
 * 
 * Real-time pharmacy market data for B.Pharm students using Perplexity AI.
 * Provides current salary ranges, job market trends, M.Pharm placement data, GPAT trends, etc.
 * 
 * Purpose: Ground analytics in real-world, current pharmacy industry data
 * Cache: 7d TTL (via fetchResearchData)
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface PharmacyMarketData {
  salary_ranges: {
    entry_level: { min: number; max: number; average: number; currency: string };
    with_experience: { min: number; max: number; average: number; currency: string };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  in_demand_skills: string[];
  industry_trends: string[];
  mpharm_placement_data?: {
    top_specializations: Array<{ name: string; average_salary: number; placement_rate: number }>;
    average_salary: number;
  };
  gpat_trends?: {
    average_cutoff: number;
    top_colleges: string[];
    placement_rate: number;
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
 * Get real-time pharmacy market data for B.Pharm students
 */
export async function getPharmacyMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3 | 4
): Promise<PharmacyMarketData | null> {
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const cacheKey = `perplexity:research:pharmacy:market:${location || 'india'}:${year || 'any'}`;

  const prompt = `You are a pharmacy market research assistant. Provide CURRENT (2024-2025) real-world data about B.Pharm career opportunities in ${locationName}.

Return ONLY JSON:
{
  "salary_ranges": {
    "entry_level": { "min": number, "max": number, "average": number, "currency": "INR" },
    "with_experience": { "min": number, "max": number, "average": number, "currency": "INR" },
    "location_breakdown": { "${locationName}": { "min": number, "max": number, "average": number } }
  },
  "in_demand_skills": ["skill1", "skill2", ...],
  "industry_trends": ["trend1", "trend2", ...],
  "mpharm_placement_data": {
    "top_specializations": [{"name": "specialization", "average_salary": number, "placement_rate": number}, ...],
    "average_salary": number
  },
  "gpat_trends": {
    "average_cutoff": number,
    "top_colleges": ["college1", ...],
    "placement_rate": number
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
- Use CURRENT 2024-2025 data only
- Return ONLY valid JSON, no markdown, no explanations. 
Focus on: B.Pharm roles (QA/QC, Production, Regulatory Affairs, Clinical Research, Medical Sales, Hospital Pharmacy).`;

  return fetchResearchData<PharmacyMarketData>({
    cacheKey,
    prompt,
    logContext: 'PharmacyPerplexity:Market',
    fallback: getFallbackMarketData(location, year)
  });
}

/**
 * Get specific career path data (e.g., QA/QC, Regulatory, Clinical Research)
 */
export async function getCareerPathMarketData(
  careerPath: 'pharma_industry' | 'regulatory_compliance' | 'clinical_healthcare' | 'commercial_communication' | 'research_higher_studies',
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2'
): Promise<{
  salary_range: { min: number; max: number; average: number };
  skills_required: string[];
  growth_outlook: string;
  typical_companies: string[];
} | null> {
  const pathNames: Record<string, string> = {
    pharma_industry: 'QA/QC and Production roles in pharmaceutical manufacturing',
    regulatory_compliance: 'Regulatory Affairs and Compliance roles',
    clinical_healthcare: 'Clinical Research and Hospital Pharmacy roles',
    commercial_communication: 'Medical Sales and Scientific Writing roles',
    research_higher_studies: 'M.Pharm and Research roles',
  };

  const cacheKey = `perplexity:research:pharmacy:path:${careerPath}:${location || 'india'}`;

  const prompt = `Research current (2024-2025) market data for B.Pharm graduates in ${pathNames[careerPath]} in ${location || 'India'}.

Return JSON:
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
    logContext: `PharmacyPerplexity:Path:${careerPath}`,
    fallback: getFallbackCareerPathData(careerPath)
  });
}

/**
 * Get M.Pharm and higher studies data
 */
export async function getHigherStudiesData(
  program?: 'mpharm' | 'phd' | 'pharmd'
): Promise<{
  average_salary: number;
  placement_rate: number;
  top_specializations: Array<{ name: string; average_salary: number }>;
  admission_trends: string;
} | null> {
  const programName = program === 'mpharm' ? 'M.Pharm' : program === 'phd' ? 'PhD' : program === 'pharmd' ? 'Pharm.D' : 'M.Pharm';
  const cacheKey = `perplexity:research:pharmacy:higher:${program || 'mpharm'}`;

  const prompt = `Research current (2024-2025) data for ${programName} programs in India for B.Pharm graduates.

Return JSON:
{
  "average_salary": number,
  "placement_rate": number,
  "top_specializations": [{"name": "specialization", "average_salary": number}, ...],
  "admission_trends": "description"
}

Return ONLY JSON.`;

  return fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: `PharmacyPerplexity:Higher:${program || 'mpharm'}`,
    fallback: getFallbackHigherStudiesData(program)
  });
}

/**
 * Get GPAT market data
 */
export async function getGPATMarketData(): Promise<{
  average_cutoff: number;
  top_colleges: string[];
  placement_rate: number;
  trends: string;
} | null> {
  const cacheKey = 'perplexity:research:pharmacy:gpat';

  const prompt = `Research current (2024-2025) GPAT trends and data for M.Pharm admissions in India.

Return JSON:
{
  "average_cutoff": number,
  "top_colleges": ["college1", ...],
  "placement_rate": number,
  "trends": "description"
}

Return ONLY JSON.`;

  return fetchResearchData<any>({
    cacheKey,
    prompt,
    logContext: 'PharmacyPerplexity:GPAT',
    fallback: {
      average_cutoff: 75,
      top_colleges: ['NIPER', 'BITS Pilani', 'Manipal', 'JSS', 'PES'],
      placement_rate: 80,
      trends: 'GPAT cutoffs range from 60-90 percentile',
    }
  });
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3 | 4
): PharmacyMarketData {
  const baseSalary = location === 'mumbai' || location === 'bangalore'
    ? { min: 3, max: 5.5, average: 4.25 }
    : location === 'delhi'
      ? { min: 2.8, max: 5, average: 4 }
      : { min: 2.5, max: 4.5, average: 3.5 };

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
    in_demand_skills: ['GMP/GDP Compliance', 'Data Analysis', 'Medical Communication', 'Drug Regulatory Affairs'],
    industry_trends: ['Generic drug growth', 'Clinical research expansion', 'Regulatory compliance focus'],
    job_market_outlook: 'moderate',
    growth_sectors: ['Clinical Research', 'Regulatory Affairs', 'Pharma Manufacturing'],
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
}

function getFallbackCareerPathData(careerPath: string) {
  const fallbacks: Record<string, any> = {
    pharma_industry: {
      salary_range: { min: 3, max: 5.5, average: 4.25 },
      skills_required: ['GMP Compliance', 'Quality Systems', 'SOPs'],
      growth_outlook: 'Stable',
      typical_companies: ['Sun Pharma', 'Dr. Reddy\'s', 'Cipla'],
    },
    regulatory_compliance: {
      salary_range: { min: 4, max: 8, average: 6 },
      skills_required: ['Regulatory Writing', 'ICH Guidelines'],
      growth_outlook: 'Strong',
      typical_companies: ['Pharma Companies', 'CROs'],
    }
  };

  return fallbacks[careerPath] || fallbacks.pharma_industry;
}

function getFallbackHigherStudiesData(program?: string) {
  const fallbacks: Record<string, any> = {
    mpharm: {
      average_salary: 6.5,
      placement_rate: 80,
      top_specializations: [{ name: 'Regulatory Affairs', average_salary: 8 }],
      admission_trends: 'GPAT cutoffs 60-90 percentile',
    }
  };

  return fallbacks[program || 'mpharm'] || fallbacks.mpharm;
}
