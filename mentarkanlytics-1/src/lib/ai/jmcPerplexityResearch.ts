/**
 * JMC (JOURNALISM & MASS COMMUNICATION) PERPLEXITY RESEARCH MODULE
 * 
 * Real-time journalism and media market data for JMC students using Perplexity AI.
 * Provides current salary ranges, job market trends, media industry data, etc.
 * 
 * Purpose: Ground analytics in real-world, current journalism/media data
 * Cache: 7d TTL (via fetchResearchData)
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface JMCMarketData {
  salary_ranges: {
    entry_level: { min: number; max: number; average: number; currency: string };
    with_experience: { min: number; max: number; average: number; currency: string };
    print_journalism?: { min: number; max: number; average: number };
    broadcast_media?: { min: number; max: number; average: number };
    digital_media?: { min: number; max: number; average: number };
    public_relations?: { min: number; max: number; average: number };
    advertising?: { min: number; max: number; average: number };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  in_demand_skills: string[];
  industry_trends: string[];
  media_industry_data?: {
    print_media_outlook: 'declining' | 'stable' | 'growing';
    digital_media_growth: string;
    broadcast_opportunities: string[];
    freelancing_viability: 'high' | 'moderate' | 'low';
  };
  job_market_outlook: 'positive' | 'moderate' | 'challenging';
  growth_sectors: string[];
  location_opportunities?: Record<string, {
    opportunities: string[];
    average_salary: number;
    growth_rate: string;
    media_hubs?: string[];
  }>;
  higher_studies_data?: {
    mjmc_placement: { average_salary: number; placement_rate: number };
    phd_opportunities: string[];
    specialized_courses: Array<{ name: string; cost: number; average_salary: number }>;
  };
  portfolio_importance: {
    portfolio_required: boolean;
    typical_portfolio_items: string[];
    portfolio_impact_on_salary: string;
  };
  metadata: {
    generated_at: string;
    location?: string;
    year?: number;
  };
}

/**
 * Get real-time journalism and media market data for JMC students
 */
export async function getJMCMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3
): Promise<JMCMarketData | null> {
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const cacheKey = `perplexity:research:jmc:market:${location || 'india'}:${year || 'any'}`;

  const prompt = `You are a journalism and media market research assistant. Provide CURRENT (2024-2025) real-world data about JMC (Journalism & Mass Communication) career opportunities in ${locationName}.

Return ONLY JSON:
{
  "salary_ranges": {
    "entry_level": { "min": number, "max": number, "average": number, "currency": "INR" },
    "with_experience": { "min": number, "max": number, "average": number, "currency": "INR" },
    "print_journalism": { "min": number, "max": number, "average": number },
    "broadcast_media": { "min": number, "max": number, "average": number },
    "digital_media": { "min": number, "max": number, "average": number },
    "public_relations": { "min": number, "max": number, "average": number },
    "advertising": { "min": number, "max": number, "average": number },
    "location_breakdown": { "${locationName}": { "min": number, "max": number, "average": number } }
  },
  "in_demand_skills": ["skill1", "skill2", ...],
  "industry_trends": ["trend1", "trend2", ...],
  "media_industry_data": {
    "print_media_outlook": "declining" | "stable" | "growing",
    "digital_media_growth": "X%",
    "broadcast_opportunities": ["opportunity1", ...],
    "freelancing_viability": "high" | "moderate" | "low"
  },
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["sector1", "sector2", ...],
  "location_opportunities": {
    "${locationName}": {
      "opportunities": ["opportunity1", ...],
      "average_salary": number,
      "growth_rate": "X%",
      "media_hubs": ["hub1", ...]
    }
  },
  "higher_studies_data": {
    "mjmc_placement": { "average_salary": number, "placement_rate": number },
    "phd_opportunities": ["opportunity1", ...],
    "specialized_courses": [{"name": "course1", "cost": number, "average_salary": number}, ...]
  },
  "portfolio_importance": {
    "portfolio_required": boolean,
    "typical_portfolio_items": ["item1", ...],
    "portfolio_impact_on_salary": "description"
  }
}

CRITICAL:
- Use CURRENT 2024-2025 data only. Focus on JMC roles (print, broadcast, digital, PR, advertising).
- Return ONLY valid JSON, no markdown, no explanations.`;

  return fetchResearchData<JMCMarketData>({
    cacheKey,
    prompt,
    logContext: 'JMCPerplexity:Market',
    fallback: getFallbackMarketData(location, year)
  });
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3
): JMCMarketData {
  const baseSalary = location === 'mumbai' || location === 'delhi' || location === 'bangalore'
    ? { min: 20000, max: 40000, average: 28000 }
    : { min: 15000, max: 30000, average: 22000 };

  return {
    salary_ranges: {
      entry_level: { ...baseSalary, currency: 'INR' },
      with_experience: {
        min: baseSalary.min * 2,
        max: baseSalary.max * 3,
        average: baseSalary.average * 2.5,
        currency: 'INR'
      }
    },
    in_demand_skills: ['Digital Content Creation', 'Video Editing', 'Social Media Management', 'SEO Writing'],
    industry_trends: ['Digital media growth', 'Video content demand', 'Podcast expansion'],
    job_market_outlook: 'moderate',
    growth_sectors: ['Digital Media', 'Content Creation', 'Social Media', 'Video Production'],
    portfolio_importance: {
      portfolio_required: true,
      typical_portfolio_items: ['Articles', 'Videos', 'Photography'],
      portfolio_impact_on_salary: 'High'
    },
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
}
