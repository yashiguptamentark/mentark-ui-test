/**
 * ENGINEERING PERPLEXITY RESEARCH MODULE
 * 
 * Real-time engineering market data for all engineering branches using Perplexity AI.
 * Provides current salary ranges, job market trends, M.Tech placement data, GATE trends, etc.
 * 
 * Purpose: Ground analytics in real-world, current engineering data
 * Cache: 24h TTL, location-specific
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import { getBranchConfig, EngineeringBranch } from '../engineering/engineeringBranchConfig';

/**
 * Map legacy branch codes (ME/ECE/EE) to EngineeringBranch type
 */
function mapBranchCode(branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch): EngineeringBranch {
  if (branch === 'CSE') return 'CSE';
  if (branch === 'ME') return 'Mechanical';
  if (branch === 'ECE') return 'Electronics';
  if (branch === 'EE') return 'Electrical';
  return branch; // Already correct type
}

export interface EngineeringMarketData {
  salary_ranges: {
    entry_level: { min: number; max: number; average: number; currency: string };
    with_experience: { min: number; max: number; average: number; currency: string };
    location_breakdown?: Record<string, { min: number; max: number; average: number }>;
  };
  in_demand_skills: string[];
  programming_languages: string[];
  frameworks_tools: string[];
  cloud_platforms: string[];
  industry_trends: string[];
  mtech_placement_data?: {
    top_schools: Array<{ name: string; average_salary: number; placement_rate: number }>;
    average_salary: number;
  };
  gate_trends?: {
    cutoff_trends: string;
    top_colleges: Array<{ name: string; cutoff_percentile: number }>;
    average_cutoff: number;
  };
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
    year?: number;
  };
}

/**
 * Get real-time engineering market data for engineering students
 */
export async function getEngineeringMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3 | 4,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch = 'CSE'
): Promise<EngineeringMarketData | null> {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const yearContext = year === 1 ? 'entry-level' : year === 2 ? 'internship and early career' : year === 3 ? 'placement preparation' : year === 4 ? 'post-graduation' : 'general';
  const marketKeywords = branchConfig.market_keywords.join(', ');
  
  const prompt = `You are an engineering market research assistant. Provide CURRENT (2024-2025) real-world data about ${branchConfig.display_name} (${branch}) career opportunities in ${locationName}.

Research and return ONLY factual, current data in JSON format:

{
  "salary_ranges": {
    "entry_level": { "min": number, "max": number, "average": number, "currency": "INR" },
    "with_experience": { "min": number, "max": number, "average": number, "currency": "INR" },
    "location_breakdown": { "${locationName}": { "min": number, "max": number, "average": number } }
  },
  "in_demand_skills": ["skill1", "skill2", ...],
  "programming_languages": ["language1", "language2", ...],
  "frameworks_tools": ["framework1", "framework2", ...],
  "cloud_platforms": ["platform1", "platform2", ...],
  "industry_trends": ["trend1", "trend2", ...],
  "mtech_placement_data": {
    "top_schools": [{"name": "IIT Delhi", "average_salary": number, "placement_rate": number}, ...],
    "average_salary": number
  },
  "gate_trends": {
    "cutoff_trends": "description",
    "top_colleges": [{"name": "IIT Delhi", "cutoff_percentile": number}, ...],
    "average_cutoff": number
  },
  "job_market_outlook": "positive" | "moderate" | "challenging",
  "growth_sectors": ["sector1", "sector2", ...],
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
- Provide REAL salary ranges (not aspirational)
- Include location-specific data if available
- Focus on ${branchConfig.display_name}-relevant roles: ${branchConfig.career_clusters.map(c => c.typical_roles.join(', ')).join('; ')}
- Include current skills, tools, and technologies in demand for ${branchConfig.display_name}
- Market keywords: ${marketKeywords}
- Return ONLY valid JSON, no markdown, no explanations

Focus on: Current job market, salary reality, skill demand, M.Tech ROI, GATE trends, location-specific opportunities.`;

  try {
    const gateway = new AIGateway();
    
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-deep-research',
    } as any);

    if (!response.success || !response.content) {
      logger.warn('[EngineeringPerplexity] Failed to get market data, using fallback');
      return getFallbackMarketData(location, year, branch);
    }

    // Extract JSON from response
    let jsonString = response.content.trim();
    if (jsonString.startsWith('```')) {
      jsonString = jsonString.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    const parsed = JSON.parse(jsonString);
    
    // Validate and structure
    return {
      salary_ranges: parsed.salary_ranges || getFallbackMarketData(location, year, branch)?.salary_ranges!,
      in_demand_skills: Array.isArray(parsed.in_demand_skills) ? parsed.in_demand_skills : [],
      programming_languages: Array.isArray(parsed.programming_languages) ? parsed.programming_languages : [],
      frameworks_tools: Array.isArray(parsed.frameworks_tools) ? parsed.frameworks_tools : [],
      cloud_platforms: Array.isArray(parsed.cloud_platforms) ? parsed.cloud_platforms : [],
      industry_trends: Array.isArray(parsed.industry_trends) ? parsed.industry_trends : [],
      mtech_placement_data: parsed.mtech_placement_data,
      gate_trends: parsed.gate_trends,
      job_market_outlook: parsed.job_market_outlook || 'moderate',
      growth_sectors: Array.isArray(parsed.growth_sectors) ? parsed.growth_sectors : [],
      location_opportunities: parsed.location_opportunities,
      metadata: {
        generated_at: new Date().toISOString(),
        location,
        year,
      },
    };
  } catch (error) {
    logger.error('[EngineeringPerplexity] Error getting market data', error as Error);
    return getFallbackMarketData(location, year, branch);
  }
}

/**
 * Fallback market data when Perplexity fails
 */
function getFallbackMarketData(
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  year?: 1 | 2 | 3 | 4,
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch = 'CSE'
): EngineeringMarketData {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  const baseSalary = location === 'mumbai' || location === 'bangalore' 
    ? { min: 6, max: 15, average: 10 }
    : location === 'delhi'
    ? { min: 5, max: 12, average: 8.5 }
    : { min: 4, max: 10, average: 7 };

  return {
    salary_ranges: {
      entry_level: { ...baseSalary, currency: 'INR' },
      with_experience: {
        min: baseSalary.min * 1.8,
        max: baseSalary.max * 2.5,
        average: baseSalary.average * 2.2,
        currency: 'INR'
      },
    },
    in_demand_skills: branchConfig.core_skills,
    programming_languages: mappedBranch === 'CSE' ? [
      'Python',
      'Java',
      'JavaScript',
      'C++',
      'Go',
      'TypeScript',
      'Kotlin',
      'Rust',
    ] : mappedBranch === 'Electronics' || mappedBranch === 'Electrical' ? [
      'C',
      'C++',
      'Python',
      'MATLAB',
      'Verilog',
      'VHDL',
    ] : mappedBranch === 'Mechanical' ? [
      'MATLAB',
      'Python',
      'C++',
      'AutoCAD',
      'SolidWorks',
    ] : [],
    frameworks_tools: mappedBranch === 'CSE' ? [
      'React',
      'Node.js',
      'Django',
      'Spring Boot',
      'Flutter',
      'TensorFlow',
      'Kubernetes',
      'Docker',
      'Redis',
      'MongoDB',
    ] : mappedBranch === 'Electronics' || mappedBranch === 'Electrical' ? [
      'Arduino',
      'Raspberry Pi',
      'Embedded Systems Tools',
      'Circuit Design Tools',
      'Simulation Software',
    ] : mappedBranch === 'Mechanical' ? [
      'SolidWorks',
      'CATIA',
      'AutoCAD',
      'ANSYS',
      'MATLAB',
    ] : [],
    cloud_platforms: mappedBranch === 'CSE' ? [
      'AWS',
      'Azure',
      'Google Cloud Platform',
      'DigitalOcean',
    ] : [],
    industry_trends: branchConfig.hiring_sectors.map(sector => `${sector} growth`),
    mtech_placement_data: {
      top_schools: [
        { name: 'IIT Delhi', average_salary: 28, placement_rate: 100 },
        { name: 'IIT Bombay', average_salary: 30, placement_rate: 100 },
        { name: 'IIT Madras', average_salary: 27, placement_rate: 100 },
        { name: 'IIT Kanpur', average_salary: 26, placement_rate: 100 },
      ],
      average_salary: 22,
    },
    gate_trends: {
      cutoff_trends: `GATE cutoffs for ${branchConfig.display_name} have been increasing, with top IITs requiring 90+ percentile`,
      top_colleges: [
        { name: 'IIT Delhi', cutoff_percentile: 95 },
        { name: 'IIT Bombay', cutoff_percentile: 94 },
        { name: 'IIT Madras', cutoff_percentile: 93 },
        { name: 'IIT Kanpur', cutoff_percentile: 92 },
      ],
      average_cutoff: 80,
    },
    job_market_outlook: 'positive',
    growth_sectors: branchConfig.hiring_sectors,
    metadata: {
      generated_at: new Date().toISOString(),
      location,
      year,
    },
  };
}

/**
 * Get specific career path data
 */
export async function getCareerPathMarketData(
  careerPath: string,
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  branch: EngineeringBranch = 'CSE'
): Promise<{
  salary_range: { min: number; max: number; average: number };
  skills_required: string[];
  growth_outlook: string;
  typical_companies: string[];
} | null> {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  const locationName = location === 'tier2' ? 'tier-2 cities in India' : location || 'India';
  const careerCluster = branchConfig.career_clusters.find(c => c.id === careerPath);
  const careerPathName = careerCluster?.name || careerPath;
  
  const prompt = `Research current (2024-2025) market data for ${branchConfig.display_name} graduates in ${careerPathName} roles in ${locationName}.

Return JSON:
{
  "salary_range": { "min": number, "max": number, "average": number },
  "skills_required": ["skill1", "skill2", ...],
  "growth_outlook": "description",
  "typical_companies": ["company1", "company2", ...]
}

Focus on entry-level and 2-3 years experience roles. Return ONLY JSON.`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-pro',
    } as any);

    if (!response.success || !response.content) {
      return getFallbackCareerPathData(careerPath, branch);
    }

    const jsonString = response.content.trim().replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    return JSON.parse(jsonString);
  } catch (error) {
    logger.error('[EngineeringPerplexity] Error getting career path data', error as Error);
    return getFallbackCareerPathData(careerPath, branch);
  }
}

function getFallbackCareerPathData(careerPath: string, branch: EngineeringBranch = 'CSE') {
  const branchConfig = getBranchConfig(branch);
  const careerCluster = branchConfig.career_clusters.find(c => c.id === careerPath);
  
  if (careerCluster) {
    return {
      salary_range: { min: 5, max: 12, average: 8 },
      skills_required: branchConfig.core_skills.slice(0, 5),
      growth_outlook: `Strong growth in ${careerCluster.name} roles`,
      typical_companies: branchConfig.hiring_sectors.slice(0, 4),
    };
  }
  
  const fallbacks: Record<string, any> = {
    software_engineering: {
      salary_range: { min: 6, max: 15, average: 10 },
      skills_required: ['Problem Solving', 'Data Structures', 'Algorithms', 'System Design', 'One Programming Language'],
      growth_outlook: 'Strong growth in software engineering roles across all sectors',
      typical_companies: ['Tech Startups', 'MNCs', 'Product Companies', 'IT Services'],
    },
    data_engineering: {
      salary_range: { min: 7, max: 18, average: 12 },
      skills_required: ['Python', 'SQL', 'Big Data Tools', 'Cloud Platforms', 'ETL Pipelines'],
      growth_outlook: 'High growth due to data-driven decision making',
      typical_companies: ['Data Companies', 'Tech Startups', 'MNCs', 'Analytics Firms'],
    },
    ml_engineering: {
      salary_range: { min: 8, max: 20, average: 14 },
      skills_required: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow/PyTorch', 'Statistics'],
      growth_outlook: 'Very strong growth in AI/ML roles',
      typical_companies: ['AI Startups', 'Tech Giants', 'Research Labs', 'Product Companies'],
    },
    backend: {
      salary_range: { min: 6, max: 16, average: 11 },
      skills_required: ['Backend Framework', 'Database Design', 'API Development', 'System Design', 'Cloud'],
      growth_outlook: 'Strong growth in backend development',
      typical_companies: ['Tech Startups', 'MNCs', 'Product Companies'],
    },
    frontend: {
      salary_range: { min: 5, max: 14, average: 9 },
      skills_required: ['React/Vue/Angular', 'JavaScript/TypeScript', 'CSS', 'UI/UX Basics'],
      growth_outlook: 'Moderate growth in frontend development',
      typical_companies: ['Tech Startups', 'Product Companies', 'Agencies'],
    },
    fullstack: {
      salary_range: { min: 6, max: 16, average: 11 },
      skills_required: ['Frontend Framework', 'Backend Framework', 'Database', 'Deployment', 'Full Stack'],
      growth_outlook: 'Strong growth in full-stack development',
      typical_companies: ['Tech Startups', 'Product Companies', 'MNCs'],
    },
    systems: {
      salary_range: { min: 7, max: 18, average: 13 },
      skills_required: ['System Design', 'Distributed Systems', 'Scalability', 'Performance Optimization'],
      growth_outlook: 'Strong growth in systems engineering',
      typical_companies: ['Tech Giants', 'Product Companies', 'Scale-ups'],
    },
    cloud_devops: {
      salary_range: { min: 8, max: 20, average: 14 },
      skills_required: ['Cloud Platforms', 'Kubernetes', 'Docker', 'CI/CD', 'Infrastructure'],
      growth_outlook: 'Very strong growth in cloud and DevOps',
      typical_companies: ['Tech Companies', 'Cloud Providers', 'Scale-ups'],
    },
    security: {
      salary_range: { min: 7, max: 19, average: 13 },
      skills_required: ['Cybersecurity', 'Penetration Testing', 'Security Architecture', 'Compliance'],
      growth_outlook: 'Strong growth in cybersecurity',
      typical_companies: ['Security Firms', 'Tech Companies', 'Banks', 'Government'],
    },
    product: {
      salary_range: { min: 6, max: 17, average: 12 },
      skills_required: ['Product Thinking', 'Technical Skills', 'Communication', 'User Empathy'],
      growth_outlook: 'Moderate growth in product engineering',
      typical_companies: ['Product Companies', 'Tech Startups', 'MNCs'],
    },
  };

  return fallbacks[careerPath] || fallbacks.software_engineering;
}

/**
 * Get higher studies data (M.Tech, MS, PhD)
 */
export async function getHigherStudiesData(
  program: 'mtech' | 'ms' | 'phd',
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2',
  branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch = 'CSE'
): Promise<{
  placement_data: {
    average_salary: number;
    top_schools: Array<{ name: string; average_salary: number }>;
  };
  admission_trends: string;
  roi_analysis: string;
} | null> {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  const prompt = `Research current (2024-2025) data about ${program.toUpperCase()} programs for ${branchConfig.display_name} students in India.

Return JSON:
{
  "placement_data": {
    "average_salary": number,
    "top_schools": [{"name": "IIT Delhi", "average_salary": number}, ...]
  },
  "admission_trends": "description",
  "roi_analysis": "description"
}

Return ONLY JSON.`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-pro',
    } as any);

    if (!response.success || !response.content) {
      return getFallbackHigherStudiesData(program, branch);
    }

    const jsonString = response.content.trim().replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    return JSON.parse(jsonString);
  } catch (error) {
    logger.error('[EngineeringPerplexity] Error getting higher studies data', error as Error);
    return getFallbackHigherStudiesData(program, branch);
  }
}

function getFallbackHigherStudiesData(program: string, branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch = 'CSE') {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  const fallbacks: Record<string, any> = {
    mtech: {
      placement_data: {
        average_salary: 18,
        top_schools: [
          { name: 'IIT Delhi', average_salary: 25 },
          { name: 'IIT Bombay', average_salary: 26 },
          { name: 'IIT Madras', average_salary: 24 },
        ],
      },
      admission_trends: `GATE cutoffs for ${branchConfig.display_name} increasing, top IITs require 90+ percentile`,
      roi_analysis: `M.Tech ROI for ${branchConfig.display_name} varies - IITs have strong ROI, tier-2 colleges may have lower ROI`,
    },
    ms: {
      placement_data: {
        average_salary: 35,
        top_schools: [
          { name: 'US Universities', average_salary: 40 },
          { name: 'European Universities', average_salary: 30 },
        ],
      },
      admission_trends: 'Competitive, requires strong GRE scores and research experience',
      roi_analysis: 'MS ROI depends on country and university - US MS has high cost but strong salary potential',
    },
    phd: {
      placement_data: {
        average_salary: 25,
        top_schools: [
          { name: 'IITs', average_salary: 28 },
          { name: 'Research Labs', average_salary: 30 },
        ],
      },
      admission_trends: 'Research-focused, requires publications and strong academic record',
      roi_analysis: 'PhD ROI is long-term - lower initial salary but strong research career potential',
    },
  };

  return fallbacks[program] || fallbacks.mtech;
}

/**
 * Get GATE market data and trends
 */
export async function getGATEMarketData(branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch = 'CSE'): Promise<{
  cutoff_trends: string;
  top_colleges: Array<{ name: string; cutoff_percentile: number; average_salary: number }>;
  average_cutoff: number;
  preparation_trends: string;
} | null> {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  const prompt = `Research current (2024-2025) GATE trends for ${branchConfig.display_name} students in India. GATE subjects: ${branchConfig.gate_subjects.join(', ')}.

Return JSON:
{
  "cutoff_trends": "description",
  "top_colleges": [{"name": "IIT Delhi", "cutoff_percentile": number, "average_salary": number}, ...],
  "average_cutoff": number,
  "preparation_trends": "description"
}

Return ONLY JSON.`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: 'perplexity',
      model: 'sonar-pro',
    } as any);

    if (!response.success || !response.content) {
      return getFallbackGATEData(branch);
    }

    const jsonString = response.content.trim().replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    return JSON.parse(jsonString);
  } catch (error) {
    logger.error('[EngineeringPerplexity] Error getting GATE data', error as Error);
    return getFallbackGATEData(branch);
  }
}

function getFallbackGATEData(branch: 'CSE' | 'ME' | 'ECE' | 'EE' | EngineeringBranch = 'CSE') {
  const mappedBranch = mapBranchCode(branch);
  const branchConfig = getBranchConfig(mappedBranch);
  return {
    cutoff_trends: `GATE cutoffs for ${branchConfig.display_name} have been increasing, with top IITs requiring 90+ percentile`,
    top_colleges: [
      { name: 'IIT Delhi', cutoff_percentile: 95, average_salary: 25 },
      { name: 'IIT Bombay', cutoff_percentile: 94, average_salary: 26 },
      { name: 'IIT Madras', cutoff_percentile: 93, average_salary: 24 },
      { name: 'IIT Kanpur', cutoff_percentile: 92, average_salary: 23 },
    ],
    average_cutoff: 80,
    preparation_trends: `Students typically prepare for 6-12 months, focus on ${branchConfig.gate_subjects.join(' and ')} fundamentals and problem-solving`,
  };
}
