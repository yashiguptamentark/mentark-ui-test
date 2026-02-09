import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface JeePossibilityMarketData {
  current_cutoffs: {
    jee_main_nit_cs: string;
    jee_main_iiit_cs: string;
    jee_adv_iit_entry: string;
    state_govt_top_colleges: string;
  };
  tech_trends: {
    ai_ml_demand: string;
    robotics_growth: string;
    full_stack_salary: string;
    core_engineering_scope: string;
  };
  success_stories: string[];
}

export async function getJeePossibilityRealTimeData(): Promise<JeePossibilityMarketData> {
  const cacheKey = 'perplexity:research:jee:possibility';

  const prompt = `Provide valid JSON data for JEE 2025/2026 context:
  1. Current expected cutoffs (Percentile/Rank) for: NIT CS (General), IIIT CS, IIT Entry (Rank), Top State Colleges.
  2. Salary/Growth for: AI/ML, Robotics, Full Stack Dev (Entry Level), Core Engineering (VLSI/Mech).
  3. Two short (1 sentence) success stories of non-IIT engineers in big tech.
  
  Return ONLY JSON:
  {
    "current_cutoffs": { "jee_main_nit_cs": "99.5+ %ile", ... },
    "tech_trends": { "ai_ml_demand": "High", ... },
    "success_stories": ["Story 1", "Story 2"]
  }

  Return ONLY valid JSON.`;

  return fetchResearchData<JeePossibilityMarketData>({
    cacheKey,
    prompt,
    logContext: 'JeePossibility:Market',
    fallback: getFallbackData()
  });
}

function getFallbackData(): JeePossibilityMarketData {
  return {
    current_cutoffs: {
      jee_main_nit_cs: "99.2 - 99.8 %ile",
      jee_main_iiit_cs: "98.5 - 99.2 %ile",
      jee_adv_iit_entry: "Top 15k Ranks",
      state_govt_top_colleges: "95 - 98 %ile"
    },
    tech_trends: {
      ai_ml_demand: "Explosive Growth (CAGR 30%+) ",
      robotics_growth: "Rising in Manufacturing/Defense",
      full_stack_salary: "₹5L - ₹12L PA (Entry)",
      core_engineering_scope: "Steady in Auto/VLSI"
    },
    success_stories: [
      "Satya Nadella led Microsoft to a trillion-dollar valuation with a degree from Manipal.",
      "Thousands of engineers from Tier-2 colleges crack Amazon/Google roles via off-campus coding contests."
    ]
  };
}
