/**
 * Biology-Specific Perplexity Research Integration
 * Fetches real-time market data for biology careers in India
 */

import { fetchResearchData } from './researchUtils';
import { logger } from '../utils/logger';

export interface BiologyMarketData {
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

export interface GateLifeSciencesData {
  recent_cutoffs: string;
  success_rate: string;
  top_institutes: string[];
  preparation_timeline: string;
  exam_pattern: string;
}

export interface CsirNetLifeSciencesData {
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
 * Get general biology market data
 */
export async function getBiologyMarketData(
  context?: string,
  year?: 1 | 2 | 3
): Promise<BiologyMarketData | null> {
  const cacheKey = `perplexity:research:biology:market:${year || 'any'}`;

  const prompt = `Research current job market for B.Sc. Biology graduates in India 2024-2025.
  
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

  return fetchResearchData<BiologyMarketData>({
    cacheKey,
    prompt,
    logContext: 'BiologyPerplexity:Market',
    fallback: getFallbackMarketData()
  });
}

/**
 * Get GATE Life Sciences specific data
 */
export async function getGateLifeSciencesData(): Promise<GateLifeSciencesData | null> {
  const cacheKey = 'perplexity:research:biology:gate';

  const prompt = `GATE Life Sciences exam 2024-2025 India analysis.
  
  Return ONLY JSON:
  {
    "recent_cutoffs": "summary",
    "success_rate": "percentage",
    "top_institutes": ["IISc Bangalore", ...],
    "preparation_timeline": "description",
    "exam_pattern": "brief overview"
  }

  Return ONLY JSON.`;

  return fetchResearchData<GateLifeSciencesData>({
    cacheKey,
    prompt,
    logContext: 'BiologyPerplexity:GATE',
    fallback: getFallbackGateData()
  });
}

/**
 * Get CSIR-NET Life Sciences data
 */
export async function getCsirNetLifeSciencesData(): Promise<CsirNetLifeSciencesData | null> {
  const cacheKey = 'perplexity:research:biology:csir';

  const prompt = `CSIR-NET Life Sciences exam 2024-2025 India analysis.
  
  Return ONLY JSON:
  {
    "jrf_cutoff": "value/range",
    "ls_cutoff": "value/range",
    "success_rate": "percentage",
    "stipend_amount": "value in INR",
    "fellowship_duration": "years"
  }

  Return ONLY JSON.`;

  return fetchResearchData<CsirNetLifeSciencesData>({
    cacheKey,
    prompt,
    logContext: 'BiologyPerplexity:CSIR',
    fallback: getFallbackCsirNetData()
  });
}

/**
 * Get specialization-specific market data
 */
export async function getBiologySpecializationMarketData(
  specialization: 'molecular_biology' | 'genetics' | 'ecology' | 'microbiology' | 'biotechnology'
): Promise<SpecializationMarketData | null> {
  const specializationNames = {
    molecular_biology: 'Molecular Biology',
    genetics: 'Genetics',
    ecology: 'Ecology',
    microbiology: 'Microbiology',
    biotechnology: 'Biotechnology',
  };

  const cacheKey = `perplexity:research:biology:spec:${specialization}`;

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
    logContext: `BiologyPerplexity:${specialization}`,
    fallback: getFallbackSpecializationData(specialization)
  });
}

/**
 * Get Masters vs Job market analysis for Biology
 */
export async function getBiologyMastersVsJobData(): Promise<string> {
  const cacheKey = 'perplexity:research:biology:masters_vs_job';

  const prompt = `B.Sc. Biology graduates in India - M.Sc. vs direct job comparison 2024-2025 analysis in Markdown.
  Return ONLY JSON: { "analysis": "markdown_string" }`;

  const response = await fetchResearchData<{ analysis: string }>({
    cacheKey,
    prompt,
    logContext: 'BiologyPerplexity:MastersVsJob',
    fallback: { analysis: getFallbackMastersVsJobData() }
  });

  return response?.analysis || getFallbackMastersVsJobData();
}

/**
 * Get biotech industry specific data
 */
export async function getBiotechIndustryData(): Promise<string> {
  const cacheKey = 'perplexity:research:biology:biotech_industry';

  const prompt = `Biotech industry in India 2024-2025 for B.Sc. Biology graduates analysis in Markdown.
  Return ONLY JSON: { "analysis": "markdown_string" }`;

  const response = await fetchResearchData<{ analysis: string }>({
    cacheKey,
    prompt,
    logContext: 'BiologyPerplexity:BiotechIndustry',
    fallback: { analysis: getFallbackBiotechData() }
  });

  return response?.analysis || getFallbackBiotechData();
}

// =====================================================
// FALLBACK DATA
// =====================================================

function getFallbackMarketData(): BiologyMarketData {
  return {
    salaries: {
      bsc_direct: '₹2.5-4 LPA',
      msc_starting: '₹4-6 LPA',
      phd_starting: '₹6-9 LPA',
      industry_range: '₹3-6 LPA based on role',
    },
    in_demand_skills: ['Molecular Biology Techniques', 'Microscopy', 'Cell Culture', 'PCR', 'Data Analysis'],
    industry_trends: ['Biotech sector expansion', 'Pharma R&D growth', 'Environmental regulations', 'Personalized medicine'],
    emerging_fields: ['Synthetic Biology', 'Bioinformatics', 'Environmental Biotech', 'Agricultural Biotechnology'],
    top_recruiters: ['Biocon', 'Serum Institute', 'Dr. Reddy\'s', 'Novo Nordisk', 'CSIR Institutes', 'ICMR Labs'],
  };
}

function getFallbackGateData(): GateLifeSciencesData {
  return {
    recent_cutoffs: '25-35 marks for IIT admissions (varies by category and institute)',
    success_rate: '12-18% for top tier institutes',
    top_institutes: ['IISc Bangalore', 'IIT Bombay', 'IIT Delhi', 'IIT Kanpur', 'JNU Delhi'],
    preparation_timeline: '9-12 months of focused preparation',
    exam_pattern: 'Biochemistry 25%, Botany 25%, Microbiology 20%, Zoology 20%, Food Technology 10%',
  };
}

function getFallbackCsirNetData(): CsirNetLifeSciencesData {
  return {
    jrf_cutoff: '50-60% marks for JRF qualification',
    ls_cutoff: '40-50% marks for LS qualification',
    success_rate: '8-12% for JRF, 15-20% for LS',
    stipend_amount: '₹31,000/month for JRF',
    fellowship_duration: '5 years (2 years JRF + 3 years SRF)',
  };
}

function getFallbackSpecializationData(spec: string): SpecializationMarketData {
  const names: Record<string, string> = {
    molecular_biology: 'Molecular Biology',
    genetics: 'Genetics',
    ecology: 'Ecology',
    microbiology: 'Microbiology',
    biotechnology: 'Biotechnology',
  };

  return {
    specialization: names[spec] || spec,
    industry_demand: 'Moderate to high demand in relevant sectors',
    academic_opportunities: 'Available in IITs, IISc, central universities, and research institutes',
    salary_range: '₹3-6 LPA based on experience and role',
    required_skills: ['Laboratory techniques', 'Research methodology', 'Data analysis', 'Scientific writing'],
  };
}

function getFallbackMastersVsJobData(): string {
  return `B.Sc. Biology Graduates - M.Sc. vs Direct Job Comparison:

**Direct Job After B.Sc.:**
- Starting: ₹2.5-4 LPA
- Roles: Lab Technician, Research Assistant, Quality Control Analyst
- Growth: ₹5-7 LPA after 3-5 years

**M.Sc. Path:**
- During M.Sc.: ₹15,000-25,000/month stipend
- After M.Sc.: ₹4-6 LPA starting

**Financial Reality:**
- M.Sc. with CSIR/GATE fellowship = ₹31,000/month stipend
- Long-term: M.Sc. graduates earn 25-35% more over career`;
}

function getFallbackBiotechData(): string {
  return `Biotech Industry Overview for B.Sc. Biology Graduates:

**Top Companies Hiring:**
- Biocon, Serum Institute, Dr. Reddy's, Novo Nordisk, Panacea Biotec

**Entry-Level Roles:**
- Lab Technician: ₹2.5-3.5 LPA
- Research Assistant: ₹3-4 LPA
- Quality Control Analyst: ₹3-4.5 LPA

**Required Skills:**
- Basic lab techniques, Documentation and GMP compliance, Basic microbiology`;
}

/**
 * Add market data insights to description
 */
export function addBiologyMarketDataInsights(
  description: string,
  marketData: BiologyMarketData | null
): string {
  if (!marketData) return description;

  let enhanced = description;

  // Inject salary reality
  if (marketData.salaries) {
    enhanced += `\n\n💰 Real numbers: Biotech/pharma jobs pay around ${marketData.salaries.bsc_direct} for B.Sc. graduates, while M.Sc. starts at ${marketData.salaries.msc_starting}.`;
  }

  // Inject in-demand skills
  if (marketData.in_demand_skills && marketData.in_demand_skills.length > 0) {
    enhanced += `\n\n🔬 Skills biotech companies want: ${marketData.in_demand_skills.slice(0, 3).join(', ')}. Master these.`;
  }

  // Inject emerging fields
  if (marketData.emerging_fields && marketData.emerging_fields.length > 0) {
    enhanced += `\n\n🚀 Hot biology fields: ${marketData.emerging_fields.slice(0, 2).join(' and ')} are growing fast.`;
  }

  return enhanced;
}
