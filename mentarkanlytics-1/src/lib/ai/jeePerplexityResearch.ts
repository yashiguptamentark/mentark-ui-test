/**
 * JEE PERPLEXITY RESEARCH MODULE
 * 
 * Real-time data about JEE Main/Advanced trends, cutoffs, and strategies.
 * Used to ground the AI insights in current reality.
 */

import { fetchResearchData } from './researchUtils';

export interface JeeMarketData {
  cutoffs: {
    jee_main_percentile: string;
    jee_advanced_marks: string;
    trend: 'increasing' | 'stable' | 'decreasing';
  };
  competition_stats: {
    total_applicants: string;
    iit_seats: string;
    nit_seats: string;
    selection_ratio: string;
  };
  important_dates: {
    jee_main_session_1?: string;
    jee_main_session_2?: string;
    jee_advanced?: string;
  };
  recent_news: string[];
}

export interface EngineeringMarketData {
  salary_ranges: {
    tier1_fresher: { min: number; max: number; average: number; currency: string };
    tier2_fresher: { min: number; max: number; average: number; currency: string };
    experienced_3yr: { min: number; max: number; average: number; currency: string };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  placement_data: {
    top_iits: { average_package: number; highest_package: number; placement_rate: number };
    top_nits: { average_package: number; highest_package: number; placement_rate: number };
    private_universities: { average_package: number; highest_package: number; placement_rate: number };
  };
  in_demand_branches: string[];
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
  };
}

/**
 * Get real-time JEE data (with caching)
 */
export async function getJeeRealTimeData(): Promise<JeeMarketData | null> {
  const cacheKey = 'perplexity:research:jee';

  const prompt = `
    Provide the latest available data for the JEE Main and JEE Advanced exams (current year or upcoming).
    I need:
    1. Expected or actual cutoffs/percentiles for JEE Main (General, OBC, SC/ST) to qualify for Advanced.
    2. Total number of applicants vs seats in IITs and NITs.
    3. Important upcoming dates (Session 1, Session 2, Advanced).
    4. Any major recent news or changes in the exam pattern/syllabus.

    Return ONLY valid JSON in this format:
    {
      "cutoffs": { "jee_main_percentile": "range", "jee_advanced_marks": "range", "trend": "increasing|stable|decreasing" },
      "competition_stats": { "total_applicants": "number", "iit_seats": "number", "nit_seats": "number", "selection_ratio": "ratio" },
      "important_dates": { "jee_main_session_1": "date", "jee_main_session_2": "date", "jee_advanced": "date" },
      "recent_news": ["news item 1", "news item 2"]
    }
  `;

  return fetchResearchData<JeeMarketData>({
    cacheKey,
    prompt,
    logContext: 'JeePerplexity',
    fallback: getFallbackJeeData(),
    ttl: 604800 // 7 days
  });
}

/**
 * Fallback data if API fails
 */
function getFallbackJeeData(): JeeMarketData {
  return {
    cutoffs: {
      jee_main_percentile: "90-91+ (General)",
      jee_advanced_marks: "90-100+ (out of 360)",
      trend: "increasing"
    },
    competition_stats: {
      total_applicants: "~12-13 Lakhs",
      iit_seats: "~17,000",
      nit_seats: "~24,000",
      selection_ratio: "Approx 1-2% for IITs"
    },
    important_dates: {
      jee_main_session_1: "January",
      jee_main_session_2: "April",
      jee_advanced: "May/June"
    },
    recent_news: [
      "Number of aspirants is at an all-time high.",
      "Focus on NCERT for Chemistry remains critical."
    ]
  };
}

/**
 * Get real-time engineering market data for JEE students (with caching)
 */
export async function getEngineeringMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'pune' | 'hyderabad' | 'tier2'
): Promise<EngineeringMarketData | null> {
  const locationKey = location || 'pan-india';
  const cacheKey = `perplexity:research:engineering:jee:${locationKey}`;
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';

  const prompt = `You are an engineering career research assistant. Provide CURRENT (2024-2025) real-world data about engineering career opportunities (B.Tech/BE) in ${locationName}.

Research and return ONLY factual, current data in JSON format:

{
  "salary_ranges": {
    "tier1_fresher": { "min": number, "max": number, "average": number, "currency": "INR" },
    "tier2_fresher": { "min": number, "max": number, "average": number, "currency": "INR" },
    "experienced_3yr": { "min": number, "max": number, "average": number, "currency": "INR" },
    "location_breakdown": { "${locationName}": { "min": number, "max": number, "average": number } }
  },
  "placement_data": {
    "top_iits": { "average_package": number, "highest_package": number, "placement_rate": number },
    "top_nits": { "average_package": number, "highest_package": number, "placement_rate": number },
    "private_universities": { "average_package": number, "highest_package": number, "placement_rate": number }
  },
  "in_demand_branches": ["Computer Science (AI/ML)", "Electronics & VLSI", "Data Science", ...],
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["FinTech", "EV/Automotive", "Semiconductors", "SaaS", ...],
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
- Provide REAL salary ranges in INR lakhs per annum
- Return ONLY valid JSON, no markdown, no explanations`;

  return fetchResearchData<EngineeringMarketData>({
    cacheKey,
    prompt,
    logContext: 'EngineeringPerplexity',
    fallback: getFallbackEngineeringMarketData(location)
  });
}

/**
 * Fallback engineering market data when Perplexity fails
 */
function getFallbackEngineeringMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'pune' | 'hyderabad' | 'tier2'
): EngineeringMarketData {
  return {
    salary_ranges: {
      tier1_fresher: { min: 12, max: 45, average: 20, currency: 'INR' },
      tier2_fresher: { min: 5, max: 12, average: 8, currency: 'INR' },
      experienced_3yr: { min: 15, max: 60, average: 25, currency: 'INR' },
    },
    placement_data: {
      top_iits: { average_package: 22, highest_package: 120, placement_rate: 90 },
      top_nits: { average_package: 14, highest_package: 55, placement_rate: 85 },
      private_universities: { average_package: 6, highest_package: 40, placement_rate: 75 },
    },
    in_demand_branches: [
      'Computer Science (AI/ML)',
      'Electronics & Communication',
      'Data Science & Analytics',
      'Software Engineering',
      'Robotics & Automation',
      'Mechanical (EV/Smart Design)',
    ],
    job_market_outlook: 'positive',
    growth_sectors: [
      'FinTech',
      'SaaS & Product Companies',
      'Artificial Intelligence',
      'Electric Vehicles (EV)',
      'Semiconductor Design',
      'Cloud Infrastructure',
    ],
    metadata: {
      generated_at: new Date().toISOString(),
      location,
    },
  };
}
