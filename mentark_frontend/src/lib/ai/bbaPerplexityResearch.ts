/**
 * BBA PERPLEXITY RESEARCH MODULE
 * 
 * Real-time business market data for BBA students using Perplexity AI.
 * Provides current salary ranges, job market trends, MBA placement data, etc.
 * 
 * Purpose: Ground analytics in real-world, current business data
 * Cache: 24h TTL, location-specific
 */

import { AIGateway } from '../orchestration/aiGateway';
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
  const yearContext = year === 1 ? 'entry-level' : year === 2 ? 'internship and early career' : year === 3 ? 'post-graduation' : 'general';
  
  const prompt = `You are a business market research assistant. Provide CURRENT (2024-2025) real-world data about BBA career opportunities in ${locationName}.

Research and return ONLY factual, current data in JSON format:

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
- Use CURRENT 2024-2025 data only
- Provide REAL salary ranges (not aspirational)
- Include location-specific data if available
- Focus on BBA-relevant roles (marketing, finance, operations, HR, sales, consulting)
- Return ONLY valid JSON, no markdown, no explanations

Focus on: Current job market, salary reality, skill demand, MBA ROI, location-specific opportunities.`;

  try {
    const gateway = new AIGateway();
    
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-deep-research',
    } as any);

    if (!response.success || !response.content) {
      logger.warn('[BBAPerplexity] Failed to get market data, using fallback');
      return getFallbackMarketData(location, year);
    }

    let cleaned = response.content.trim();
    if (cleaned.startsWith('```json')) {
      cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/m, '');
    } else if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/m, '');
    }
    cleaned = cleaned.trim();

    let parsed: Record<string, unknown>;
    try {
      const first = cleaned.indexOf('{');
      const last = cleaned.lastIndexOf('}');
      const candidate = first >= 0 && last > first ? cleaned.slice(first, last + 1) : cleaned;
      parsed = JSON.parse(candidate) as Record<string, unknown>;
    } catch (parseErr) {
      const err = parseErr instanceof Error ? parseErr : new Error(String(parseErr));
      const snippet = cleaned.length > 500 ? cleaned.slice(0, 500) + '... [truncated]' : cleaned;
      logger.error('[BBAPerplexity] JSON parse failed for market data', {
        error: err.message,
        position: (parseErr as SyntaxError & { position?: number })?.position,
        snippet,
      });
      return getFallbackMarketData(location, year);
    }
    
    // Validate and structure
    const fallback = getFallbackMarketData(location, year)!;
    return {
      salary_ranges: (parsed.salary_ranges as typeof fallback.salary_ranges) || fallback.salary_ranges,
      in_demand_skills: Array.isArray(parsed.in_demand_skills) ? parsed.in_demand_skills : [],
      industry_trends: Array.isArray(parsed.industry_trends) ? parsed.industry_trends : [],
      mba_placement_data: parsed.mba_placement_data as typeof fallback.mba_placement_data,
      job_market_outlook: (parsed.job_market_outlook as 'positive' | 'moderate' | 'challenging') || 'moderate',
      growth_sectors: Array.isArray(parsed.growth_sectors) ? parsed.growth_sectors : [],
      location_opportunities: parsed.location_opportunities as typeof fallback.location_opportunities,
      metadata: {
        generated_at: new Date().toISOString(),
        location,
        year,
      },
    };
  } catch (error) {
    logger.error('[BBAPerplexity] Error getting market data', error as Error);
    return getFallbackMarketData(location, year);
  }
}

/**
 * Fallback market data when Perplexity fails
 */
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
    in_demand_skills: [
      'Excel & Data Analysis',
      'Digital Marketing',
      'Financial Modeling',
      'Presentation Skills',
      'Project Management',
      'Communication',
      'Python/SQL (for analytics roles)',
    ],
    industry_trends: [
      'Digital transformation across industries',
      'Data-driven decision making',
      'Remote/hybrid work models',
      'Sustainability and ESG focus',
      'Startup ecosystem growth',
    ],
    mba_placement_data: {
      top_schools: [
        { name: 'IIM Ahmedabad', average_salary: 35, placement_rate: 100 },
        { name: 'IIM Bangalore', average_salary: 33, placement_rate: 100 },
        { name: 'IIM Calcutta', average_salary: 32, placement_rate: 100 },
      ],
      average_salary: 25,
    },
    job_market_outlook: 'moderate',
    growth_sectors: [
      'FinTech',
      'EdTech',
      'HealthTech',
      'E-commerce',
      'Digital Marketing',
      'Data Analytics',
    ],
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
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
  const prompt = `Research current (2024-2025) market data for BBA graduates in ${careerPath} roles in ${location || 'India'}.

Return JSON:
{
  "salary_range": { "min": number, "max": number, "average": number },
  "skills_required": ["skill1", "skill2", ...],
  "growth_outlook": "description",
  "typical_companies": ["company1", "company2", ...]
}

Focus on entry-level and 2-3 years experience roles. Return ONLY JSON.`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-pro',
    } as any);

    if (!response.success || !response.content) {
      return getFallbackCareerPathData(careerPath);
    }

    let cleaned = response.content.trim();
    if (cleaned.startsWith('```json')) {
      cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/m, '');
    } else if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/m, '');
    }
    cleaned = cleaned.trim();

    try {
      const first = cleaned.indexOf('{');
      const last = cleaned.lastIndexOf('}');
      const candidate = first >= 0 && last > first ? cleaned.slice(first, last + 1) : cleaned;
      return JSON.parse(candidate) as {
        salary_range: { min: number; max: number; average: number };
        skills_required: string[];
        growth_outlook: string;
        typical_companies: string[];
      };
    } catch (parseErr) {
      const err = parseErr instanceof Error ? parseErr : new Error(String(parseErr));
      const snippet = cleaned.length > 500 ? cleaned.slice(0, 500) + '... [truncated]' : cleaned;
      logger.error('[BBAPerplexity] JSON parse failed for career path data', {
        error: err.message,
        position: (parseErr as SyntaxError & { position?: number })?.position,
        snippet,
      });
      return getFallbackCareerPathData(careerPath);
    }
  } catch (error) {
    logger.error('[BBAPerplexity] Error getting career path data', error as Error);
    return getFallbackCareerPathData(careerPath);
  }
}

function getFallbackCareerPathData(careerPath: string) {
  const fallbacks: Record<string, any> = {
    marketing: {
      salary_range: { min: 4, max: 8, average: 6 },
      skills_required: ['Digital Marketing', 'Content Creation', 'Analytics', 'SEO/SEM'],
      growth_outlook: 'Strong growth in digital marketing roles',
      typical_companies: ['Agencies', 'E-commerce', 'Tech Startups'],
    },
    finance: {
      salary_range: { min: 5, max: 10, average: 7 },
      skills_required: ['Financial Modeling', 'Excel', 'Accounting', 'Analysis'],
      growth_outlook: 'Stable with good growth potential',
      typical_companies: ['Banks', 'Financial Services', 'Consulting'],
    },
    operations: {
      salary_range: { min: 4, max: 7, average: 5.5 },
      skills_required: ['Process Optimization', 'Project Management', 'Analytics'],
      growth_outlook: 'Moderate growth',
      typical_companies: ['Manufacturing', 'Logistics', 'E-commerce'],
    },
  };

  return fallbacks[careerPath] || fallbacks.marketing;
}
