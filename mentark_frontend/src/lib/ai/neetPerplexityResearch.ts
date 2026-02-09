/**
 * NEET PERPLEXITY RESEARCH MODULE
 * 
 * Real-time data about NEET exam trends, cutoffs, and strategies.
 * Used to ground the AI insights in current reality.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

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

/**
 * Get real-time NEET data
 */
export async function getNeetRealTimeData(): Promise<NeetMarketData | null> {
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

  try {
    const gateway = new AIGateway();
    
    // Using perplexity via the gateway if available, or falling back to a mock if not configured yet
    // Assuming gateway supports 'perplexity' provider and 'sonar-deep-research' or similar model
    const response = await gateway.callAI({
      role: 'explanation', // Using a generic role that fits
      prompt,
      provider: 'perplexity', 
      model: 'sonar-pro', // Using sonar-pro for faster factual checks
    } as any);

    if (!response.success || !response.content) {
      logger.warn('[NeetPerplexity] Failed to get data, using fallback');
      return getFallbackNeetData();
    }

    // Clean up response
    let content = response.content.trim();
    if (content.startsWith('```json')) {
      content = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (content.startsWith('```')) {
      content = content.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    return JSON.parse(content);
  } catch (error) {
    logger.error('[NeetPerplexity] Error fetching data', error);
    return getFallbackNeetData();
  }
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
