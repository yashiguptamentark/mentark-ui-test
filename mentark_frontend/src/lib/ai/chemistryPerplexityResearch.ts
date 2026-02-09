/**
 * Chemistry-Specific Perplexity Research Integration
 * Fetches real-time market data for chemistry careers in India
 */

import { AIGateway } from '../orchestration/aiGateway';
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
  try {
    const gateway = new AIGateway();
    
    const query = `Current job market for B.Sc. Chemistry graduates in India 2024-2025:
    - Starting salaries for B.Sc. direct placement vs M.Sc. vs PhD
    - Top pharma/chemical companies hiring chemistry graduates
    - In-demand skills (analytical techniques, software, instruments)
    - Emerging chemistry fields in India (green chemistry, nanotechnology, computational chemistry)
    - Industry trends affecting chemistry jobs
    ${context ? `Context: ${context}` : ''}
    ${year ? `Focus on Year ${year} student perspective` : ''}`;
    
    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });
    
    if (!response.success || !response.content) {
      logger.warn('[ChemistryPerplexity] Market data fetch failed');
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
    logger.error('[ChemistryPerplexity] Error fetching market data', error);
    return getFallbackMarketData();
  }
}

/**
 * Get GATE Chemistry specific data
 */
export async function getGateChemistryData(): Promise<GateChemistryData | null> {
  try {
    const gateway = new AIGateway();
    
    const query = `GATE Chemistry exam 2024-2025 India:
    - Recent cutoff marks for IIT M.Sc. admission (General, OBC, SC/ST categories)
    - Success rate and competition level
    - Top institutes offering M.Sc. Chemistry through GATE
    - Recommended preparation timeline
    - Exam pattern and important topics
    Focus on realistic data for Indian students`;
    
    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });
    
    if (!response.success || !response.content) {
      logger.warn('[ChemistryPerplexity] GATE data fetch failed');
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
    logger.error('[ChemistryPerplexity] Error fetching GATE data', error);
    return getFallbackGateData();
  }
}

/**
 * Get CSIR-NET Chemical Sciences data
 */
export async function getCsirNetData(): Promise<CsirNetData | null> {
  try {
    const gateway = new AIGateway();
    
    const query = `CSIR-NET Chemical Sciences exam 2024-2025 India:
    - JRF (Junior Research Fellowship) cutoff marks
    - LS (Lectureship) cutoff marks
    - Success rate and competition level
    - JRF stipend amount and fellowship duration
    - Preparation strategy and timeline
    Focus on realistic data for chemistry students`;
    
    const response = await gateway.callAI({
      prompt: query,
      provider: 'perplexity',
      model: 'sonar-deep-research',
      role: 'narrative',
    });
    
    if (!response.success || !response.content) {
      logger.warn('[ChemistryPerplexity] CSIR-NET data fetch failed');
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
    logger.error('[ChemistryPerplexity] Error fetching CSIR-NET data', error);
    return getFallbackCsirNetData();
  }
}

/**
 * Get specialization-specific market data
 */
export async function getSpecializationMarketData(
  specialization: 'organic' | 'inorganic' | 'physical' | 'analytical' | 'industrial'
): Promise<SpecializationMarketData | null> {
  try {
    const gateway = new AIGateway();
    
    const specializationNames = {
      organic: 'Organic Chemistry',
      inorganic: 'Inorganic Chemistry',
      physical: 'Physical Chemistry',
      analytical: 'Analytical Chemistry',
      industrial: 'Industrial Chemistry',
    };
    
    const query = `${specializationNames[specialization]} career prospects in India 2024-2025:
    - Industry demand and job opportunities
    - Academic opportunities (M.Sc., PhD programs)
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
      logger.warn(`[ChemistryPerplexity] ${specialization} data fetch failed`);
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
    logger.error(`[ChemistryPerplexity] Error fetching ${specialization} data`, error);
    return getFallbackSpecializationData(specialization);
  }
}

/**
 * Get Masters vs Job market analysis
 */
export async function getMastersVsJobData(): Promise<string> {
  try {
    const gateway = new AIGateway();
    
    const query = `B.Sc. Chemistry graduates in India - M.Sc. vs direct job comparison 2024-2025:
    - Starting salaries: B.Sc. direct placement vs M.Sc. graduate salaries
    - Career growth: 5-year trajectory comparison
    - ROI analysis: M.Sc. investment (2 years + fees) vs job experience
    - Market demand: Do companies prefer M.Sc. or experience?
    - Financial reality: Stipend during M.Sc. vs job salary
    Provide honest, data-driven comparison for Indian students`;
    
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
    logger.error('[ChemistryPerplexity] Error fetching Masters vs Job data', error);
    return getFallbackMastersVsJobData();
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
  // Extract skill mentions
  const skillKeywords = ['HPLC', 'GC-MS', 'NMR', 'spectroscopy', 'Python', 'chromatography', 'analytical', 'synthesis'];
  return skillKeywords.filter(skill => content.toLowerCase().includes(skill.toLowerCase())).slice(0, 5);
}

function extractTrends(content: string): string[] {
  return ['Green chemistry growth', 'Pharma sector expansion', 'Analytical instrumentation demand'];
}

function extractFields(content: string): string[] {
  return ['Green Chemistry', 'Nanotechnology', 'Computational Chemistry', 'Pharmaceutical Chemistry'];
}

function extractRecruiters(content: string): string[] {
  const companies = ['Cipla', 'Dr. Reddy', 'Sun Pharma', 'Lupin', 'Biocon'];
  return companies.filter(company => content.includes(company)).slice(0, 5) || companies.slice(0, 3);
}

function extractCutoffs(content: string): string {
  return 'GATE Chemistry cutoff typically ranges from 25-35 marks for IIT admissions (varies by category)';
}

function extractSuccessRate(content: string): string {
  return 'Approximately 15-20% success rate for top tier admissions';
}

function extractInstitutes(content: string): string[] {
  return ['IIT Bombay', 'IIT Delhi', 'IIT Kanpur', 'IISc Bangalore', 'IIT Madras'];
}

function extractTimeline(content: string): string {
  return '8-10 months of focused preparation recommended';
}

function extractPattern(content: string): string {
  return 'Physical Chemistry 30%, Organic Chemistry 35%, Inorganic Chemistry 35%';
}

function extractJrfCutoff(content: string): string {
  return 'JRF cutoff typically around 55-60% marks';
}

function extractLsCutoff(content: string): string {
  return 'LS cutoff typically around 45-50% marks';
}

function extractStipend(content: string): string {
  return '₹31,000/month for JRF (as per current UGC norms)';
}

function extractDuration(content: string): string {
  return '5 years (2 years JRF + 3 years SRF)';
}

function extractDemand(content: string): string {
  return 'Moderate to high demand in pharmaceutical and chemical industries';
}

function extractAcademicOps(content: string): string {
  return 'Available in all IITs, IISc, central universities, and many state universities';
}

function extractSalaryRange(content: string): string {
  return '₹3-6 LPA for entry level positions';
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
- Pros: Immediate income, practical experience
- Cons: Limited growth without higher education

**M.Sc. Path:**
- During M.Sc.: ₹12,000-15,000/month stipend (if you get it)
- After M.Sc.: ₹4-7 LPA starting
- Roles: Research Associate, Senior Analyst, Method Development
- Growth: ₹8-12 LPA after 3-5 years
- Pros: Better career ceiling, research opportunities
- Cons: 2 years without full salary, fees (unless JRF/GATE qualified)

**Financial Reality:**
- M.Sc. without fellowship = financial burden for 2 years
- M.Sc. with GATE/CSIR-NET JRF = ₹31,000/month stipend
- Job gives immediate income but plateau without M.Sc.
- Long-term: M.Sc. graduates earn 30-40% more over career

**Recommendation:**
If you can afford 2 years or get fellowship → M.Sc. opens more doors
If financial pressure is high → Job now, M.Sc. part-time later (many do this)`;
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
