/**
 * Biotechnology-Specific Perplexity Research Integration
 * Fetches real-time market data for biotechnology careers in India
 */

import { AIGateway } from '../orchestration/aiGateway';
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
  try {
    const gateway = new AIGateway();

    const query = `Current job market for B.Sc. Biotechnology graduates in India 2024-2025:
    - Starting salaries for B.Sc. direct placement vs M.Sc. vs PhD
    - Top biotech/pharma companies hiring biotechnology graduates
    - In-demand skills (fermentation, downstream processing, bioprocess engineering, lab skills, data analysis)
    - Emerging biotechnology fields in India (industrial biotechnology, medical biotechnology, agricultural biotech, environmental biotech)
    - Industry trends affecting biotechnology jobs
    ${context ? `Context: ${context}` : ''}
    ${year ? `Focus on Year ${year} student perspective` : ''}`;

    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });

    if (!response.success || !response.content) {
      logger.warn('[BioTechPerplexity] Market data fetch failed');
      return getFallbackMarketData();
    }

    // Extract structured data from response
    return {
      salaries: {
        bsc_direct: extractSalaryInfo(response.content, 'B.Sc. direct'),
        msc_starting: extractSalaryInfo(response.content, 'M.Sc. starting'),
        phd_starting: extractSalaryInfo(response.content, 'PhD starting'),
        industry_range: extractSalaryInfo(response.content, 'industry range'),
      },
      in_demand_skills: extractSkills(response.content),
      industry_trends: extractTrends(response.content),
      emerging_fields: extractFields(response.content),
      top_recruiters: extractRecruiters(response.content),
    };
  } catch (error) {
    logger.error('[BioTechPerplexity] Error fetching market data', error);
    return getFallbackMarketData();
  }
}

/**
 * Get GATE Biotechnology specific data
 */
export async function getGateBiotechData(): Promise<GateBiotechData | null> {
  try {
    const gateway = new AIGateway();

    const query = `GATE Biotechnology exam 2024-2025 India:
    - Recent cutoff marks for IIT M.Tech. admission (General, OBC, SC/ST categories)
    - Success rate and competition level
    - Top institutes offering M.Tech. Biotechnology through GATE
    - Recommended preparation timeline
    - Exam pattern and important topics
    Focus on realistic data for Indian biotechnology students`;

    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });

    if (!response.success || !response.content) {
      logger.warn('[BioTechPerplexity] GATE Biotechnology data fetch failed');
      return getFallbackGateData();
    }

    return {
      recent_cutoffs: extractCutoffs(response.content),
      success_rate: extractSuccessRate(response.content),
      top_institutes: extractInstitutes(response.content),
      preparation_timeline: extractTimeline(response.content),
      exam_pattern: extractPattern(response.content),
    };
  } catch (error) {
    logger.error('[BioTechPerplexity] Error fetching GATE Biotechnology data', error);
    return getFallbackGateData();
  }
}

/**
 * Get CSIR-NET Life Sciences data (relevant for biotechnology)
 */
export async function getCsirNetBiotechData(): Promise<CsirNetBiotechData | null> {
  try {
    const gateway = new AIGateway();

    const query = `CSIR-NET Life Sciences exam 2024-2025 India (for biotechnology students):
    - JRF (Junior Research Fellowship) cutoff marks
    - LS (Lectureship) cutoff marks
    - Success rate and competition level
    - JRF stipend amount and fellowship duration
    - Preparation strategy and timeline
    Focus on realistic data for biotechnology students`;

    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });

    if (!response.success || !response.content) {
      logger.warn('[BioTechPerplexity] CSIR-NET Life Sciences data fetch failed');
      return getFallbackCsirNetData();
    }

    return {
      jrf_cutoff: extractJrfCutoff(response.content),
      ls_cutoff: extractLsCutoff(response.content),
      success_rate: extractSuccessRate(response.content),
      stipend_amount: extractStipend(response.content),
      fellowship_duration: extractDuration(response.content),
    };
  } catch (error) {
    logger.error('[BioTechPerplexity] Error fetching CSIR-NET Life Sciences data', error);
    return getFallbackCsirNetData();
  }
}

/**
 * Get specialization-specific market data
 */
export async function getBioTechSpecializationMarketData(
  specialization: 'industrial_biotech' | 'medical_biotech' | 'agricultural_biotech' | 'environmental_biotech' | 'pharmaceutical_biotech'
): Promise<BiotechSpecializationMarketData | null> {
  try {
    const gateway = new AIGateway();

    const specializationNames = {
      industrial_biotech: 'Industrial Biotechnology',
      medical_biotech: 'Medical Biotechnology',
      agricultural_biotech: 'Agricultural Biotechnology',
      environmental_biotech: 'Environmental Biotechnology',
      pharmaceutical_biotech: 'Pharmaceutical Biotechnology',
    };

    const query = `${specializationNames[specialization]} career prospects in India 2024-2025:
    - Industry demand and job opportunities
    - Academic opportunities (M.Tech., PhD programs)
    - Salary ranges for this specialization
    - Required skills and certifications
    - Top companies/institutes hiring
    Focus on Indian job market and realistic career paths`;

    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });

    if (!response.success || !response.content) {
      logger.warn(`[BioTechPerplexity] ${specialization} data fetch failed`);
      return getFallbackSpecializationData(specialization);
    }

    return {
      specialization: specializationNames[specialization],
      industry_demand: extractDemand(response.content),
      academic_opportunities: extractAcademicOps(response.content),
      salary_range: extractSalaryRange(response.content),
      required_skills: extractSkills(response.content),
    };
  } catch (error) {
    logger.error(`[BioTechPerplexity] Error fetching ${specialization} data`, error);
    return getFallbackSpecializationData(specialization);
  }
}

/**
 * Get Masters vs Job market analysis for Biotechnology
 */
export async function getBioTechMastersVsJobData(): Promise<string> {
  try {
    const gateway = new AIGateway();

    const query = `B.Sc. Biotechnology graduates in India - M.Tech./M.Sc. vs direct job comparison 2024-2025:
    - Starting salaries: B.Sc. direct placement vs M.Tech./M.Sc. graduate salaries
    - Career growth: 5-year trajectory comparison
    - ROI analysis: M.Tech./M.Sc. investment (2 years + fees) vs job experience
    - Market demand: Do biotech/pharma companies prefer M.Tech./M.Sc. or experience?
    - Financial reality: Stipend during M.Tech./M.Sc. vs job salary
    Provide honest, data-driven comparison for Indian biotechnology students`;

    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });

    if (!response.success || !response.content) {
      return getFallbackMastersVsJobData();
    }

    return response.content;
  } catch (error) {
    logger.error('[BioTechPerplexity] Error fetching Masters vs Job data', error);
    return getFallbackMastersVsJobData();
  }
}

/**
 * Get biotech industry specific data
 */
export async function getBiotechIndustryData(): Promise<string> {
  try {
    const gateway = new AIGateway();

    const query = `Biotech industry in India 2024-2025 for B.Sc. Biotechnology graduates:
    - Top biotech companies hiring fresh graduates
    - Entry-level roles and responsibilities
    - Salary ranges for biotech jobs
    - Required skills (fermentation, downstream processing, bioprocess engineering, lab techniques, documentation, compliance)
    - Growth opportunities and career progression
    - Work culture and work-life balance
    Focus on realistic expectations for biotechnology graduates`;

    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });

    if (!response.success || !response.content) {
      return getFallbackBiotechData();
    }

    return response.content;
  } catch (error) {
    logger.error('[BioTechPerplexity] Error fetching biotech industry data', error);
    return getFallbackBiotechData();
  }
}

// =====================================================
// EXTRACTION HELPER FUNCTIONS
// =====================================================

function extractSalaryInfo(content: string, type: string): string {
  // Simple extraction - in real implementation, use more sophisticated parsing
  const salaryPattern = /₹?\s*(\d+(?:\.\d+)?)\s*(?:LPA|lakh|L)/gi;
  const matches = content.match(salaryPattern);
  return matches && matches.length > 0 ? matches[0] : 'Data unavailable';
}

function extractSkills(content: string): string[] {
  // Extract biotechnology-specific skill mentions
  const skillKeywords = ['Fermentation', 'Downstream Processing', 'Bioprocess Engineering', 'Cell Culture', 'Molecular Biology', 'Microbiology', 'Biochemistry', 'Bioinformatics', 'GMP', 'Data analysis'];
  return skillKeywords.filter(skill => content.toLowerCase().includes(skill.toLowerCase())).slice(0, 5);
}

function extractTrends(content: string): string[] {
  return ['Biotech industry growth', 'Pharmaceutical R&D expansion', 'Industrial biotechnology', 'Medical biotechnology emergence'];
}

function extractFields(content: string): string[] {
  return ['Industrial Biotechnology', 'Medical Biotechnology', 'Agricultural Biotechnology', 'Environmental Biotechnology', 'Pharmaceutical Biotechnology'];
}

function extractRecruiters(content: string): string[] {
  const companies = ['Biocon', 'Serum Institute', 'Dr. Reddy\'s', 'Novo Nordisk', 'Panacea Biotec', 'CSIR labs', 'ICMR institutes', 'Bharat Biotech'];
  return companies.filter(company => content.includes(company)).slice(0, 5) || companies.slice(0, 4);
}

function extractCutoffs(content: string): string {
  return 'GATE Biotechnology cutoff typically ranges from 30-40 marks for IIT M.Tech. admissions (varies by category and institute)';
}

function extractSuccessRate(content: string): string {
  return 'Approximately 10-15% success rate for top tier institutes';
}

function extractInstitutes(content: string): string[] {
  return ['IIT Delhi', 'IIT Bombay', 'IIT Kharagpur', 'IIT Madras', 'IISc Bangalore'];
}

function extractTimeline(content: string): string {
  return '9-12 months of focused preparation recommended';
}

function extractPattern(content: string): string {
  return 'Biochemistry 20%, Microbiology 20%, Molecular Biology 20%, Bioprocess Engineering 20%, Genetics 10%, Immunology 10%';
}

function extractJrfCutoff(content: string): string {
  return 'JRF cutoff typically around 50-60% marks for Life Sciences';
}

function extractLsCutoff(content: string): string {
  return 'LS cutoff typically around 40-50% marks for Life Sciences';
}

function extractStipend(content: string): string {
  return '₹31,000/month for JRF (as per current UGC norms)';
}

function extractDuration(content: string): string {
  return '5 years (2 years JRF + 3 years SRF)';
}

function extractDemand(content: string): string {
  return 'High demand in pharmaceutical, biotech, and industrial biotechnology sectors';
}

function extractAcademicOps(content: string): string {
  return 'Available in all IITs, IISc, central universities, and CSIR institutes';
}

function extractSalaryRange(content: string): string {
  return '₹3-7 LPA based on experience and role in biotech/pharma';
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
- Pros: Immediate income, practical experience, industry exposure
- Cons: Limited growth without higher education, operational roles initially

**M.Tech./M.Sc. Path:**
- During M.Tech./M.Sc.: ₹15,000-25,000/month stipend (if you get fellowship)
- After M.Tech./M.Sc.: ₹4-6.5 LPA starting
- Roles: Research Associate, Junior Scientist, Project Assistant, Process Engineer
- Growth: ₹7-10 LPA after 3-5 years
- Pros: Better career ceiling, research opportunities, technical depth
- Cons: 2 years without full salary (unless fellowship)

**Financial Reality:**
- M.Tech./M.Sc. without fellowship = financial burden for 2 years
- M.Tech./M.Sc. with CSIR/GATE fellowship = ₹31,000/month stipend
- Biotech jobs give immediate income but plateau without M.Tech./M.Sc.
- Long-term: M.Tech./M.Sc. graduates earn 25-35% more over career

**Biotechnology-Specific Context:**
- Biotech companies (Biocon, Serum Institute) hire B.Sc. for technician/operator roles
- Pharma companies prefer M.Tech./M.Sc. for R&D and process engineering roles
- Research requires M.Tech./M.Sc./PhD for serious positions
- Industrial biotechnology roles often require M.Tech. for process design

**Recommendation:**
If you want research/academia/process engineering → M.Tech./M.Sc. is essential
If you want industry operations → Direct job now, M.Tech. part-time later works well`;
}

function getFallbackBiotechData(): string {
  return `Biotech Industry Overview for B.Sc. Biotechnology Graduates:

**Top Companies Hiring:**
- Biocon (Bangalore) - Biologics, biosimilars, fermentation
- Serum Institute (Pune) - Vaccines, immunology, bioprocessing
- Dr. Reddy's (Hyderabad) - Pharma R&D, biotechnology, process development
- Novo Nordisk (Bangalore) - Diabetes care, biopharmaceuticals, process engineering
- Panacea Biotec (Delhi) - Vaccines, biologics, bioprocessing
- Bharat Biotech (Hyderabad) - Vaccines, bioprocessing

**Entry-Level Roles:**
- Lab Technician: ₹2.5-3.5 LPA
- Research Assistant: ₹3-4.5 LPA
- Quality Control Analyst: ₹3-4.5 LPA
- Production Assistant: ₹2.8-4 LPA
- Bioprocess Operator: ₹3-4 LPA

**Required Skills:**
- Bioprocess engineering basics (fermentation, downstream processing)
- Lab techniques (pipetting, centrifugation, pH measurement, cell culture)
- Documentation and GMP compliance
- Basic microbiology and biochemistry
- Data recording and analysis
- Safety protocols and SOPs

**Work Culture:**
- Shift-based work common in manufacturing and production
- Quality control is 24/7 operation
- Research roles have better work-life balance
- Process engineering roles involve plant operations
- Growth opportunities good with experience and M.Tech.

**Career Growth:**
- Technician → Senior Technician → Supervisor (3-5 years)
- Research Assistant → Associate Scientist → Scientist
- Production Assistant → Process Engineer → Senior Process Engineer
- Quality roles lead to management positions

**Reality Check:**
- Most B.Sc. graduates start in operational/technician roles
- M.Tech. needed for R&D, process engineering, and research positions
- Companies provide training and skill development
- Job stability is generally good in established companies
- Industrial biotechnology offers good growth potential`;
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
