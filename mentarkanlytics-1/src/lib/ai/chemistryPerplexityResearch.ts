/**
 * Chemistry-Specific Perplexity Research Integration
 * Fetches real-time market data for chemistry careers in India
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface ChemistryMarketData {
  salaries: {
    bsc_direct: string;
    msc_starting: string;
    phd_starting: string;
    industry_range: string;
  };
  in_demand_skills: string[];
  industry_trends: string[];
  emerging_fields: string[];
  top_recruiters: string[];
}

export interface GateChemistryData {
  recent_cutoffs: string;
  success_rate: string;
  top_institutes: string[];
  preparation_timeline: string;
  exam_pattern: string;
}

export interface CsirNetData {
  jrf_cutoff: string;
  ls_cutoff: string;
  success_rate: string;
  stipend_amount: string;
  fellowship_duration: string;
}

export interface SpecializationMarketData {
  specialization: string;
  industry_demand: string;
  academic_opportunities: string;
  salary_range: string;
  required_skills: string[];
}

/**
 * Get general chemistry market data
 */
export async function getChemistryMarketData(
  context?: string,
  year?: 1 | 2 | 3
): Promise<ChemistryMarketData | null> {
  const cacheKey = `perplexity:research:chemistry:market:${year || 'any'}`;

  const prompt = `Research current job market for B.Sc. Chemistry graduates in India 2024-2025.
  
  Return ONLY JSON:
  {
    "salaries": {
      "bsc_direct": "range (e.g. ₹2.5-4 LPA)",
      "msc_starting": "range",
      "phd_starting": "range",
      "industry_range": "range"
    },
    "in_demand_skills": ["skill1", "skill2", ...],
    "industry_trends": ["trend1", "trend2", ...],
    "emerging_fields": ["field1", "field2", ...],
    "top_recruiters": ["company1", "company2", ...]
  }

  ${context ? `Context: ${context}` : ''}
  Return ONLY JSON. Focus on REAL salary data.`;

  return fetchResearchData<ChemistryMarketData>({
    cacheKey,
    prompt,
    logContext: 'ChemistryPerplexity:Market',
    fallback: getFallbackMarketData()
  });
}

/**
 * Get GATE Chemistry specific data
 */
export async function getGateChemistryData(): Promise<GateChemistryData | null> {
  const cacheKey = 'perplexity:research:chemistry:gate';

  const prompt = `GATE Chemistry exam 2024-2025 India analysis.
  
  Return ONLY JSON:
  {
    "recent_cutoffs": "summary",
    "success_rate": "percentage",
    "top_institutes": ["IIT Bombay", ...],
    "preparation_timeline": "description",
    "exam_pattern": "brief overview"
  }

  Return ONLY JSON.`;

  return fetchResearchData<GateChemistryData>({
    cacheKey,
    prompt,
    logContext: 'ChemistryPerplexity:GATE',
    fallback: getFallbackGateData()
  });
}

/**
 * Get CSIR-NET Chemical Sciences data
 */
export async function getCsirNetData(): Promise<CsirNetData | null> {
  const cacheKey = 'perplexity:research:chemistry:csir';

  const prompt = `CSIR-NET Chemical Sciences exam 2024-2025 India analysis.
  
  Return ONLY JSON:
  {
    "jrf_cutoff": "value/range",
    "ls_cutoff": "value/range",
    "success_rate": "percentage",
    "stipend_amount": "value in INR",
    "fellowship_duration": "years"
  }

  Return ONLY JSON.`;

  return fetchResearchData<CsirNetData>({
    cacheKey,
    prompt,
    logContext: 'ChemistryPerplexity:CSIR',
    fallback: getFallbackCsirNetData()
  });
}

/**
 * Get specialization-specific market data
 */
export async function getSpecializationMarketData(
  specialization: 'organic' | 'inorganic' | 'physical' | 'analytical' | 'industrial'
): Promise<SpecializationMarketData | null> {
  const specializationNames = {
    organic: 'Organic Chemistry',
    inorganic: 'Inorganic Chemistry',
    physical: 'Physical Chemistry',
    analytical: 'Analytical Chemistry',
    industrial: 'Industrial Chemistry',
  };

  const cacheKey = `perplexity:research:chemistry:spec:${specialization}`;

  const prompt = `Research ${specializationNames[specialization]} career prospects in India 2024-2025.
  
  Return ONLY JSON:
  {
    "specialization": "${specializationNames[specialization]}",
    "industry_demand": "summary",
    "academic_opportunities": "M.Sc./PhD programs",
    "salary_range": "range",
    "required_skills": ["skill1", "skill2", ...]
  }

  Return ONLY JSON.`;

  return fetchResearchData<SpecializationMarketData>({
    cacheKey,
    prompt,
    logContext: `ChemistryPerplexity:${specialization}`,
    fallback: getFallbackSpecializationData(specialization)
  });
}

/**
 * Get Masters vs Job market analysis
 */
export async function getMastersVsJobData(): Promise<string> {
  const cacheKey = 'perplexity:research:chemistry:masters_vs_job';

  const prompt = `B.Sc. Chemistry graduates in India - M.Sc. vs direct job comparison 2024-2025 analysis in Markdown.
  Return ONLY JSON: { "analysis": "markdown_string" }`;

  const response = await fetchResearchData<{ analysis: string }>({
    cacheKey,
    prompt,
    logContext: 'ChemistryPerplexity:MastersVsJob',
    fallback: { analysis: getFallbackMastersVsJobData() }
  });

  return response?.analysis || getFallbackMastersVsJobData();
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(): ChemistryMarketData {
  return {
    salaries: {
      bsc_direct: '₹2.5-4 LPA',
      msc_starting: '₹4-7 LPA',
      phd_starting: '₹6-10 LPA',
      industry_range: '₹3-8 LPA based on role',
    },
    in_demand_skills: ['HPLC', 'GC-MS', 'Spectroscopy', 'Quality Control', 'Analytical Methods'],
    industry_trends: ['Pharma growth', 'Green chemistry adoption', 'Quality control demand'],
    emerging_fields: ['Green Chemistry', 'Nanotechnology', 'Computational Chemistry', 'Pharmaceutical Research'],
    top_recruiters: ['Cipla', 'Dr. Reddy\'s', 'Sun Pharma', 'Lupin', 'Biocon', 'Tata Chemicals'],
  };
}

function getFallbackGateData(): GateChemistryData {
  return {
    recent_cutoffs: '25-35 marks for IIT admissions (varies by category and institute)',
    success_rate: '15-20% for top tier institutes',
    top_institutes: ['IIT Bombay', 'IIT Delhi', 'IIT Kanpur', 'IISc Bangalore', 'IIT Madras'],
    preparation_timeline: '8-10 months of focused preparation',
    exam_pattern: 'Physical 30%, Organic 35%, Inorganic 35%',
  };
}

function getFallbackCsirNetData(): CsirNetData {
  return {
    jrf_cutoff: '55-60% marks for JRF qualification',
    ls_cutoff: '45-50% marks for LS qualification',
    success_rate: '10-15% for JRF, 20-25% for LS',
    stipend_amount: '₹31,000/month for JRF',
    fellowship_duration: '5 years (2 years JRF + 3 years SRF)',
  };
}

function getFallbackSpecializationData(spec: string): SpecializationMarketData {
  const names: Record<string, string> = {
    organic: 'Organic Chemistry',
    inorganic: 'Inorganic Chemistry',
    physical: 'Physical Chemistry',
    analytical: 'Analytical Chemistry',
    industrial: 'Industrial Chemistry',
  };

  return {
    specialization: names[spec] || spec,
    industry_demand: 'Moderate to high demand in relevant sectors',
    academic_opportunities: 'Available in IITs, IISc, central and state universities',
    salary_range: '₹3-7 LPA based on experience and role',
    required_skills: ['Laboratory techniques', 'Analytical methods', 'Research methodology', 'Scientific writing'],
  };
}

function getFallbackMastersVsJobData(): string {
  return `M.Sc. vs Job Comparison for B.Sc. Chemistry:

**Direct Job After B.Sc.:**
- Starting: ₹2.5-4 LPA
- Roles: QC Analyst, Lab Technician, Production Assistant
- Growth: ₹5-7 LPA after 3-5 years

**M.Sc. Path:**
- During M.Sc.: ₹12,000-15,000/month stipend
- After M.Sc.: ₹4-7 LPA starting

**Financial Reality:**
- M.Sc. with GATE/CSIR-NET JRF = ₹31,000/month stipend
- Long-term: M.Sc. graduates earn 30-40% more over career`;
}

/**
 * Add market data insights to description
 */
export function addMarketDataInsights(
  description: string,
  marketData: ChemistryMarketData | null
): string {
  if (!marketData) return description;

  let enhanced = description;

  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Current Market Reality: B.Sc. direct jobs pay ${marketData.salaries.bsc_direct}, while M.Sc. graduates start at ${marketData.salaries.msc_starting}.`;
  }

  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔧 Skills companies are hiring for right now: ${marketData.in_demand_skills.slice(0, 3).join(', ')}.`;
  }

  return enhanced;
}
