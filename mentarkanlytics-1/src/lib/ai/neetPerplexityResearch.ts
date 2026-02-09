/**
 * NEET PERPLEXITY RESEARCH MODULE
 * 
 * Real-time data about NEET exam trends, cutoffs, and strategies.
 * Used to ground the AI insights in current reality.
 */

import { fetchResearchData } from './researchUtils';

export interface NeetMarketData {
  cutoffs: {
    general: string;
    obc: string;
    sc_st: string;
    trend: 'increasing' | 'stable' | 'decreasing';
  };
  competition_stats: {
    total_applicants: string;
    seats_available: string;
    selection_ratio: string;
  };
  important_dates: {
    exam_date?: string;
    application_start?: string;
    counseling_start?: string;
  };
  recent_news: string[];
}

export interface NEETMarketData {
  salary_ranges: {
    mbbs_fresher: { min: number; max: number; average: number; currency: string };
    md_ms: { min: number; max: number; average: number; currency: string };
    specialist: { min: number; max: number; average: number; currency: string };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  college_placement_data: {
    aiims: { average_package: number; placement_rate: number };
    top_government: { average_package: number; placement_rate: number };
    private: { average_package: number; placement_rate: number };
  };
  in_demand_specializations: string[];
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
 * Get real-time NEET data (with caching)
 */
export async function getNeetRealTimeData(): Promise<NeetMarketData | null> {
  const cacheKey = 'perplexity:research:neet';

  const prompt = `
    Provide the latest available data for the NEET UG exam (current year or upcoming).
    I need:
    1. Expected or actual cutoffs for Government Medical Colleges (General, OBC, SC/ST).
    2. Total number of applicants vs seats (approximate).
    3. Important upcoming dates (Exam date, etc.).
    4. Any major recent news or changes in the exam pattern/syllabus.

    Return ONLY valid JSON in this format:
    {
      "cutoffs": { "general": "range", "obc": "range", "sc_st": "range", "trend": "increasing|stable|decreasing" },
      "competition_stats": { "total_applicants": "number", "seats_available": "number", "selection_ratio": "ratio" },
      "important_dates": { "exam_date": "date", "application_start": "date", "counseling_start": "date" },
      "recent_news": ["news item 1", "news item 2"]
    }
  `;

  return fetchResearchData<NeetMarketData>({
    cacheKey,
    prompt,
    logContext: 'NeetPerplexity',
    fallback: getFallbackNeetData(),
    ttl: 604800 // 7 days
  });
}

/**
 * Fallback data if API fails
 */
function getFallbackNeetData(): NeetMarketData {
  return {
    cutoffs: {
      general: "610-620+",
      obc: "600-610+",
      sc_st: "480-500+",
      trend: "increasing"
    },
    competition_stats: {
      total_applicants: "~24-25 Lakhs",
      seats_available: "~1 Lakh (MBBS)",
      selection_ratio: "Approx 4-5%"
    },
    important_dates: {
      exam_date: "First Sunday of May (Typically)",
    },
    recent_news: [
      "Competition is increasing every year.",
      "Syllabus has been rationalized (reduced) recently."
    ]
  };
}

/**
 * Get real-time medical market data for NEET students (with caching)
 */
export async function getNEETMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'chennai' | 'kolkata' | 'tier2'
): Promise<NEETMarketData | null> {
  const locationKey = location || 'pan-india';
  const cacheKey = `perplexity:research:neet_market:${locationKey}`;
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';

  const prompt = `You are a medical career research assistant. Provide CURRENT (2024-2025) real-world data about medical career opportunities in ${locationName}.

Research and return ONLY factual, current data in JSON format:

{
  "salary_ranges": {
    "mbbs_fresher": { "min": number, "max": number, "average": number, "currency": "INR" },
    "md_ms": { "min": number, "max": number, "average": number, "currency": "INR" },
    "specialist": { "min": number, "max": number, "average": number, "currency": "INR" },
    "location_breakdown": { "${locationName}": { "min": number, "max": number, "average": number } }
  },
  "college_placement_data": {
    "aiims": { "average_package": number, "placement_rate": number },
    "top_government": { "average_package": number, "placement_rate": number },
    "private": { "average_package": number, "placement_rate": number }
  },
  "in_demand_specializations": ["Cardiology", "Neurology", "Radiology", ...],
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["Telemedicine", "Healthcare IT", "Medical Research", ...],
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

  return fetchResearchData<NEETMarketData>({
    cacheKey,
    prompt,
    logContext: 'NEETPerplexity',
    fallback: getFallbackMedicalMarketData(location)
  });
}

/**
 * Fallback medical market data when Perplexity fails
 */
function getFallbackMedicalMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'chennai' | 'kolkata' | 'tier2'
): NEETMarketData {
  const baseSalary = location === 'mumbai' || location === 'bangalore' || location === 'delhi'
    ? { min: 6, max: 12, average: 9 }
    : location === 'chennai' || location === 'kolkata'
      ? { min: 5, max: 10, average: 7.5 }
      : { min: 4, max: 8, average: 6 };

  return {
    salary_ranges: {
      mbbs_fresher: { ...baseSalary, currency: 'INR' },
      md_ms: {
        min: baseSalary.min * 2,
        max: baseSalary.max * 3,
        average: baseSalary.average * 2.5,
        currency: 'INR'
      },
      specialist: {
        min: baseSalary.min * 4,
        max: baseSalary.max * 6,
        average: baseSalary.average * 5,
        currency: 'INR'
      },
    },
    college_placement_data: {
      aiims: { average_package: 15, placement_rate: 100 },
      top_government: { average_package: 12, placement_rate: 95 },
      private: { average_package: 8, placement_rate: 85 },
    },
    in_demand_specializations: [
      'Cardiology',
      'Neurology',
      'Radiology',
      'Anesthesiology',
      'Dermatology',
      'Orthopedics',
      'Emergency Medicine',
    ],
    job_market_outlook: 'positive',
    growth_sectors: [
      'Telemedicine',
      'Healthcare IT',
      'Medical Research',
      'Public Health',
      'Preventive Medicine',
      'Geriatric Care',
    ],
    metadata: {
      generated_at: new Date().toISOString(),
      location,
    },
  };
}
