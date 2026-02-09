/**
 * Biotechnology-Specific Perplexity Research Integration
 * Fetches real-time market data for biotechnology careers in India
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface BioTechMarketData {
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

export interface GateBiotechData {
  recent_cutoffs: string;
  success_rate: string;
  top_institutes: string[];
  preparation_timeline: string;
  exam_pattern: string;
}

export interface CsirNetBiotechData {
  jrf_cutoff: string;
  ls_cutoff: string;
  success_rate: string;
  stipend_amount: string;
  fellowship_duration: string;
}

export interface BiotechSpecializationMarketData {
  specialization: string;
  industry_demand: string;
  academic_opportunities: string;
  salary_range: string;
  required_skills: string[];
}

/**
 * Get general biotechnology market data
 */
export async function getBioTechMarketData(
  context?: string,
  year?: 1 | 2 | 3
): Promise<BioTechMarketData | null> {
  const cacheKey = `perplexity:research:biotech:market:${year || 'any'}`;

  const prompt = `Research current job market for B.Sc. Biotechnology graduates in India 2024-2025.
  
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
  Return ONLY valid JSON. Focus on REAL salary data.`;

  return fetchResearchData<BioTechMarketData>({
    cacheKey,
    prompt,
    logContext: 'BioTechPerplexity:Market',
    fallback: getFallbackMarketData()
  });
}

/**
 * Get GATE Biotechnology specific data
 */
export async function getGateBiotechData(): Promise<GateBiotechData | null> {
  const cacheKey = 'perplexity:research:biotech:gate';

  const prompt = `GATE Biotechnology exam 2024-2025 India analysis.
  
  Return ONLY JSON:
  {
    "recent_cutoffs": "summary",
    "success_rate": "percentage or ratio",
    "top_institutes": ["IIT Kanpur", ...],
    "preparation_timeline": "description",
    "exam_pattern": "brief overview"
  }

  Return ONLY JSON.`;

  return fetchResearchData<GateBiotechData>({
    cacheKey,
    prompt,
    logContext: 'BioTechPerplexity:GATE',
    fallback: getFallbackGateData()
  });
}

/**
 * Get CSIR-NET Life Sciences data (relevant for biotechnology)
 */
export async function getCsirNetBiotechData(): Promise<CsirNetBiotechData | null> {
  const cacheKey = 'perplexity:research:biotech:csir';

  const prompt = `CSIR-NET Life Sciences exam 2024-2025 India (for biotech) analysis.
  
  Return ONLY JSON:
  {
    "jrf_cutoff": "range/value",
    "ls_cutoff": "range/value",
    "success_rate": "percentage",
    "stipend_amount": "value in INR",
    "fellowship_duration": "years"
  }

  Return ONLY JSON.`;

  return fetchResearchData<CsirNetBiotechData>({
    cacheKey,
    prompt,
    logContext: 'BioTechPerplexity:CSIR',
    fallback: getFallbackCsirNetData()
  });
}

/**
 * Get specialization-specific market data
 */
export async function getBioTechSpecializationMarketData(
  specialization: 'industrial_biotech' | 'medical_biotech' | 'agricultural_biotech' | 'environmental_biotech' | 'pharmaceutical_biotech'
): Promise<BiotechSpecializationMarketData | null> {
  const specializationNames = {
    industrial_biotech: 'Industrial Biotechnology',
    medical_biotech: 'Medical Biotechnology',
    agricultural_biotech: 'Agricultural Biotechnology',
    environmental_biotech: 'Environmental Biotechnology',
    pharmaceutical_biotech: 'Pharmaceutical Biotechnology',
  };

  const cacheKey = `perplexity:research:biotech:spec:${specialization}`;

  const prompt = `Research ${specializationNames[specialization]} career prospects in India 2024-2025.
  
  Return ONLY JSON:
  {
    "specialization": "${specializationNames[specialization]}",
    "industry_demand": "summary",
    "academic_opportunities": "M.Tech/PhD programs",
    "salary_range": "range",
    "required_skills": ["skill1", "skill2", ...]
  }

  Return ONLY JSON.`;

  return fetchResearchData<BiotechSpecializationMarketData>({
    cacheKey,
    prompt,
    logContext: `BioTechPerplexity:${specialization}`,
    fallback: getFallbackSpecializationData(specialization)
  });
}

/**
 * Get Masters vs Job market analysis for Biotechnology
 */
export async function getBioTechMastersVsJobData(): Promise<string> {
  const cacheKey = 'perplexity:research:biotech:masters_vs_job';

  // For narrative text that is used directly in UI, we can still use fetchResearchData with a string fallback
  // but we should probably request Markdown
  const prompt = `B.Sc. Biotechnology graduates in India - M.Tech./M.Sc. vs direct job comparison 2024-2025.
  Provide honest, data-driven comparison in Markdown format.
  Focus on salaries, growth, and ROI.`;

  const response = await fetchResearchData<{ analysis: string }>({
    cacheKey,
    prompt: `${prompt}\nReturn ONLY JSON: { "analysis": "markdown_string" }`,
    logContext: 'BioTechPerplexity:MastersVsJob',
    fallback: { analysis: getFallbackMastersVsJobData() }
  });

  return response?.analysis || getFallbackMastersVsJobData();
}

/**
 * Get biotech industry specific data
 */
export async function getBiotechIndustryData(): Promise<string> {
  const cacheKey = 'perplexity:research:biotech:industry';

  const prompt = `Biotech industry in India 2024-2025 for B.Sc. Biotechnology graduates.
  Provide realistic expectations, salary ranges, and company listings in Markdown.`;

  const response = await fetchResearchData<{ analysis: string }>({
    cacheKey,
    prompt: `${prompt}\nReturn ONLY JSON: { "analysis": "markdown_string" }`,
    logContext: 'BioTechPerplexity:Industry',
    fallback: { analysis: getFallbackBiotechData() }
  });

  return response?.analysis || getFallbackBiotechData();
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(): BioTechMarketData {
  return {
    salaries: {
      bsc_direct: '₹2.5-4.5 LPA',
      msc_starting: '₹4-6.5 LPA',
      phd_starting: '₹6-9 LPA',
      industry_range: '₹3-6.5 LPA based on role',
    },
    in_demand_skills: ['Fermentation Technology', 'Downstream Processing', 'Bioprocess Engineering', 'Cell Culture', 'GMP Compliance'],
    industry_trends: ['Biotech sector expansion', 'Pharma R&D growth', 'Industrial biotechnology growth', 'Medical biotechnology'],
    emerging_fields: ['Industrial Biotechnology', 'Medical Biotechnology', 'Agricultural Biotechnology', 'Environmental Biotechnology'],
    top_recruiters: ['Biocon', 'Serum Institute', 'Dr. Reddy\'s', 'Novo Nordisk', 'Bharat Biotech', 'CSIR Institutes', 'ICMR Labs'],
  };
}

function getFallbackGateData(): GateBiotechData {
  return {
    recent_cutoffs: '30-40 marks for IIT M.Tech. admissions (varies by category and institute)',
    success_rate: '10-15% for top tier institutes',
    top_institutes: ['IIT Delhi', 'IIT Bombay', 'IIT Kharagpur', 'IIT Madras', 'IISc Bangalore'],
    preparation_timeline: '9-12 months of focused preparation',
    exam_pattern: 'Biochemistry 20%, Microbiology 20%, Molecular Biology 20%, Bioprocess Engineering 20%, Genetics 10%, Immunology 10%',
  };
}

function getFallbackCsirNetData(): CsirNetBiotechData {
  return {
    jrf_cutoff: '50-60% marks for JRF qualification',
    ls_cutoff: '40-50% marks for LS qualification',
    success_rate: '8-12% for JRF, 15-20% for LS',
    stipend_amount: '₹31,000/month for JRF',
    fellowship_duration: '5 years (2 years JRF + 3 years SRF)',
  };
}

function getFallbackSpecializationData(spec: string): BiotechSpecializationMarketData {
  const names: Record<string, string> = {
    industrial_biotech: 'Industrial Biotechnology',
    medical_biotech: 'Medical Biotechnology',
    agricultural_biotech: 'Agricultural Biotechnology',
    environmental_biotech: 'Environmental Biotechnology',
    pharmaceutical_biotech: 'Pharmaceutical Biotechnology',
  };

  return {
    specialization: names[spec] || spec,
    industry_demand: 'Moderate to high demand in relevant sectors',
    academic_opportunities: 'Available in IITs, IISc, central universities, and research institutes',
    salary_range: '₹3-6.5 LPA based on experience and role',
    required_skills: ['Bioprocess engineering', 'Fermentation technology', 'Research methodology', 'Data analysis', 'Scientific writing'],
  };
}

function getFallbackMastersVsJobData(): string {
  return `B.Sc. Biotechnology Graduates - M.Tech./M.Sc. vs Direct Job Comparison:

**Direct Job After B.Sc.:**
- Starting: ₹2.5-4.5 LPA
- Roles: Lab Technician, Research Assistant, Quality Control Analyst, Production Assistant
- Growth: ₹5-7 LPA after 3-5 years

**M.Tech./M.Sc. Path:**
- During M.Tech./M.Sc.: ₹15,000-25,000/month stipend
- After M.Tech./M.Sc.: ₹4-6.5 LPA starting

**Financial Reality:**
- M.Tech./M.Sc. with CSIR/GATE fellowship = ₹31,000/month stipend
- Long-term: M.Tech./M.Sc. graduates earn 25-35% more over career`;
}

function getFallbackBiotechData(): string {
  return `Biotech Industry Overview for B.Sc. Biotechnology Graduates:

**Top Companies Hiring:**
- Biocon, Serum Institute, Dr. Reddy's, Novo Nordisk, Panacea Biotec, Bharat Biotech

**Entry-Level Roles:**
- Lab Technician: ₹2.5-3.5 LPA
- Research Assistant: ₹3-4.5 LPA
- Quality Control Analyst: ₹3-4.5 LPA

**Required Skills:**
- Bioprocess engineering basics, Lab techniques, Documentation and GMP compliance`;
}

/**
 * Add market data insights to description
 */
export function addBioTechMarketDataInsights(
  description: string,
  marketData: BioTechMarketData | null
): string {
  if (!marketData) return description;

  let enhanced = description;

  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Real numbers: Biotech/pharma jobs pay around ${marketData.salaries.bsc_direct} for B.Sc. Biotechnology graduates, while M.Tech./M.Sc. starts at ${marketData.salaries.msc_starting}.`;
  }

  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔬 Skills biotech companies want: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Master these.`;
  }

  // Inject emerging fields
  if (marketData.emerging_fields && marketData.emerging_fields.length > 0) {
    enhanced += `\n\n🚀 Hot biotechnology fields: ${marketData.emerging_fields.slice(0, 2).join(' and ')} are growing fast.`;
  }

  return enhanced;
}
