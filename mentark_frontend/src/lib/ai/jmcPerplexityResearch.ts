/**
 * JMC (JOURNALISM & MASS COMMUNICATION) PERPLEXITY RESEARCH MODULE
 * 
 * Real-time journalism and media market data for JMC students using Perplexity AI.
 * Provides current salary ranges, job market trends, media industry data, etc.
 * 
 * Purpose: Ground analytics in real-world, current journalism/media data
 * Cache: 24h TTL, location-specific
 */

import { AIGateway } from '../orchestration/aiGateway';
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
  const yearContext = year === 1 ? 'entry-level and internships' : year === 2 ? 'early career and portfolio building' : year === 3 ? 'post-graduation and job placement' : 'general';
  
  const prompt = `You are a journalism and media market research assistant. Provide CURRENT (2024-2025) real-world data about JMC (Journalism & Mass Communication) career opportunities in ${locationName}.

Research and return ONLY factual, current data in JSON format:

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
- Use CURRENT 2024-2025 data only
- Provide REAL salary ranges (not aspirational)
- Include location-specific data if available
- Focus on JMC-relevant roles (print journalism, broadcast, digital media, PR, advertising)
- Consider portfolio importance and freelancing opportunities
- Return ONLY valid JSON, no markdown, no explanations

Focus on: Current job market, salary reality, skill demand, portfolio importance, location-specific opportunities, media industry trends.`;

  try {
    const gateway = new AIGateway();
    
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-deep-research',
    } as any);

    if (!response.success || !response.content) {
      logger.warn('[JMCPerplexity] Failed to get market data, using fallback');
      return getFallbackMarketData(location, year);
    }

    // Extract JSON from response
    let jsonString = response.content.trim();
    if (jsonString.startsWith('```')) {
      jsonString = jsonString.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    const parsed = JSON.parse(jsonString);
    
    // Validate and structure
    return {
      salary_ranges: parsed.salary_ranges || getFallbackMarketData(location, year)?.salary_ranges!,
      in_demand_skills: Array.isArray(parsed.in_demand_skills) ? parsed.in_demand_skills : [],
      industry_trends: Array.isArray(parsed.industry_trends) ? parsed.industry_trends : [],
      media_industry_data: parsed.media_industry_data,
      job_market_outlook: parsed.job_market_outlook || 'moderate',
      growth_sectors: Array.isArray(parsed.growth_sectors) ? parsed.growth_sectors : [],
      location_opportunities: parsed.location_opportunities,
      higher_studies_data: parsed.higher_studies_data,
      portfolio_importance: parsed.portfolio_importance || {
        portfolio_required: true,
        typical_portfolio_items: ['Articles', 'Videos', 'Photography', 'Social Media Content'],
        portfolio_impact_on_salary: 'High - portfolio quality directly impacts starting salary'
      },
      metadata: {
        generated_at: new Date().toISOString(),
        location,
        year,
      },
    };
  } catch (error) {
    logger.error('[JMCPerplexity] Error getting market data', error as Error);
    return getFallbackMarketData(location, year);
  }
}

/**
 * Fallback market data when Perplexity fails
 */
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
      },
      print_journalism: { min: 18000, max: 35000, average: 25000 },
      broadcast_media: { min: 25000, max: 50000, average: 35000 },
      digital_media: { min: 22000, max: 45000, average: 32000 },
      public_relations: { min: 20000, max: 40000, average: 28000 },
      advertising: { min: 25000, max: 50000, average: 35000 },
      location_breakdown: location ? {
        [location]: baseSalary
      } : undefined,
    },
    in_demand_skills: [
      'Digital Content Creation',
      'Video Editing',
      'Social Media Management',
      'SEO Writing',
      'Data Journalism',
      'Multimedia Storytelling',
      'Photojournalism',
      'Podcast Production'
    ],
    industry_trends: [
      'Digital media growth',
      'Video content demand',
      'Podcast industry expansion',
      'Social media journalism',
      'Data-driven storytelling',
      'Mobile-first content'
    ],
    media_industry_data: {
      print_media_outlook: 'declining',
      digital_media_growth: '15-20%',
      broadcast_opportunities: ['News channels', 'OTT platforms', 'Radio', 'Podcasting'],
      freelancing_viability: 'high'
    },
    job_market_outlook: 'moderate',
    growth_sectors: ['Digital Media', 'Content Creation', 'Social Media', 'Video Production', 'Podcasting'],
    location_opportunities: location ? {
      [location]: {
        opportunities: ['Media houses', 'Digital agencies', 'PR firms', 'Advertising agencies'],
        average_salary: baseSalary.average,
        growth_rate: '10-15%',
        media_hubs: location === 'mumbai' ? ['Bandra', 'Andheri'] : location === 'delhi' ? ['Connaught Place', 'Gurgaon'] : ['Koramangala', 'Indiranagar']
      }
    } : undefined,
    higher_studies_data: {
      mjmc_placement: { average_salary: 40000, placement_rate: 70 },
      phd_opportunities: ['Media Studies', 'Communication Research', 'Journalism'],
      specialized_courses: [
        { name: 'Digital Journalism', cost: 200000, average_salary: 45000 },
        { name: 'Broadcast Journalism', cost: 250000, average_salary: 50000 }
      ]
    },
    portfolio_importance: {
      portfolio_required: true,
      typical_portfolio_items: ['Published Articles', 'Video Reels', 'Photography', 'Social Media Campaigns', 'Podcast Episodes'],
      portfolio_impact_on_salary: 'High - strong portfolio can increase starting salary by 30-50%'
    },
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
}
