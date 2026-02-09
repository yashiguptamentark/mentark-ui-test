/**
 * JEE PERPLEXITY RESEARCH MODULE
 * 
 * Real-time data about JEE Main/Advanced trends, cutoffs, and strategies.
 * Used to ground the AI insights in current reality.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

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

/**
 * Get real-time JEE data
 */
export async function getJeeRealTimeData(): Promise<JeeMarketData | null> {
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

  try {
    const gateway = new AIGateway();
    
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity', 
      model: 'sonar-pro', // Using sonar-pro for faster factual checks
    } as any);

    if (!response.success || !response.content) {
      logger.warn('[JeePerplexity] Failed to get data, using fallback');
      return getFallbackJeeData();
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
    logger.error('[JeePerplexity] Error fetching data', error);
    return getFallbackJeeData();
  }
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
