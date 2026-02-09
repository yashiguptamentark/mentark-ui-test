import { logger } from '../utils/logger';

export interface NeetPossibilityMarketData {
  current_cutoffs: {
    govt_mbbs_general: string;
    govt_mbbs_obc: string;
    private_mbbs_min: string;
    bds_govt: string;
  };
  alternative_careers: {
    bds_salary_range: string;
    biotech_growth_rate: string;
    clinical_psychology_demand: string;
    pharma_entry_salary: string;
  };
  success_stories: string[]; // Short snippets of non-MBBS success
}

/**
 * Fetches real-time market data for NEET and alternative careers using Perplexity.
 * Returns cached/fallback data if API fails.
 */
export async function getNeetPossibilityRealTimeData(): Promise<NeetPossibilityMarketData> {
  try {
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY || ''}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'sonar-reasoning-pro',
        messages: [
          {
            role: 'system',
            content: 'You are a career data analyst for Indian medical aspirants. Provide current year (2025/2026) data.'
          },
          {
            role: 'user',
            content: `Provide valid JSON data for NEET 2025/2026 context:
            1. Current expected cutoffs for Govt MBBS (General/OBC), Private MBBS min score, Govt BDS.
            2. Salary range/Growth for: BDS, Biotechnology, Clinical Psychology, Pharma.
            3. Two short (1 sentence) real-world success stories of people who did NOT do MBBS but succeeded in healthcare.
            
            Return ONLY JSON:
            {
              "current_cutoffs": { "govt_mbbs_general": "650+", ... },
              "alternative_careers": { "bds_salary_range": "4-8 LPA", ... },
              "success_stories": ["Story 1", "Story 2"]
            }`
          }
        ]
      })
    });

    if (!response.ok) {
      logger.warn('Perplexity API failed for Possibility Data, using fallback');
      return getFallbackData();
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) return getFallbackData();

    // Parse JSON from content
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return getFallbackData();

  } catch (error) {
    logger.error('Error fetching NEET Possibility Real-Time Data', error);
    return getFallbackData();
  }
}

function getFallbackData(): NeetPossibilityMarketData {
  return {
    current_cutoffs: {
      govt_mbbs_general: "655-660+",
      govt_mbbs_obc: "650-655+",
      private_mbbs_min: "250-300 (Qualifying)",
      bds_govt: "580-600+"
    },
    alternative_careers: {
      bds_salary_range: "₹3.5L - ₹8L PA (Entry)",
      biotech_growth_rate: "12-15% Annual Growth",
      clinical_psychology_demand: "High (Mental Health Focus)",
      pharma_entry_salary: "₹3L - ₹6L PA"
    },
    success_stories: [
      "Kiran Mazumdar-Shaw built Biocon into a global giant with a Zoology degree, not MBBS.",
      "Many top hospital CEOs hold degrees in Hospital Administration, leading doctors without being one."
    ]
  };
}
