/**
 * AI RESEARCH MODULE
 * 
 * Uses AI ONLY for research (job market, transition patterns, role requirements).
 * Strict constraints: research only, no recommendations or decision-making.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { CorporateRole, MarketResearchData, TransitionPattern } from './types';
import { logger } from '../utils/logger';

export class AIResearchModule {
  private aiGateway: AIGateway;
  
  constructor(aiGateway?: AIGateway) {
    this.aiGateway = aiGateway || new AIGateway();
  }
  
  /**
   * Research job market data for a role
   * AI role: 'research' (not decision-making)
   */
  async researchMarketData(role: CorporateRole): Promise<MarketResearchData> {
    const prompt = `Research actual job market data for role: ${role.job_title} in ${role.industry} industry (${role.company_type} company type).

Based on real job market data (LinkedIn, Glassdoor, industry reports), provide factual research in JSON format:
{
  "market_demand": "high" | "medium" | "low",
  "typical_tenure": [min_years, max_years],
  "transition_timing": typical_years_before_transition,
  "typical_transitions": ["Most Common Next Role 1", "Most Common Next Role 2", "Most Common Next Role 3", ...],
  "skill_requirements": ["Currently in-demand skill 1", "Currently in-demand skill 2", ...]
}

Research Requirements:
- Use actual industry data from job postings and career transition studies
- Market demand: Based on current job posting volume and hiring trends
- Typical transitions: Top 5 most common next roles people actually transition to (from real career data)
- Skill requirements: Currently in-demand skills based on job postings
- Transition timing: Industry-standard years of experience before typical transitions
- Only factual data, no recommendations or predictions

Role details:
- Job Title: ${role.job_title}
- Industry: ${role.industry}
- Company Type: ${role.company_type}
- Current Typical Tenure: ${role.typical_tenure_years[0]}-${role.typical_tenure_years[1]} years

Provide JSON only, no explanation.`;

    const response = await this.aiGateway.callAI({
      role: 'research',
      prompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'best', 'ideal', 'perfect', 'guaranteed'],
        required_tone: 'factual, research-oriented, neutral',
      },
    });
    
    if (!response.success || !response.content) {
      // Fallback to default research data
      return this.getDefaultMarketResearch(role);
    }
    
    // Parse and validate response
    try {
      const parsed = JSON.parse(response.content);
      return this.parseMarketResearch(parsed, role);
    } catch (error) {
      logger.warn('[AIResearchModule] Failed to parse market research, using defaults', { error: error instanceof Error ? error.message : String(error) });
      return this.getDefaultMarketResearch(role);
    }
  }
  
  /**
   * Research transition patterns between roles
   */
  async researchTransitionPatterns(
    fromRole: CorporateRole,
    candidateRoles: CorporateRole[]
  ): Promise<TransitionPattern[]> {
    const candidateTitles = candidateRoles.map(r => r.job_title).join(', ');
    
    const prompt = `Research actual industry transition patterns from role: ${fromRole.job_title} (${fromRole.industry}).

Based on real career transition data (LinkedIn career paths, industry studies, job market analysis), provide transition pattern data for each candidate role in JSON array format:
[
  {
    "to_role_title": "Exact Job Title",
    "frequency": 0.0-1.0,
    "typical_timing_years": number,
    "required_skills": ["skill1", "skill2", ...],
    "cognitive_shifts": {"signal_name": delta_value, ...}
  },
  ...
]

Candidate roles to analyze: ${candidateTitles}

Research Requirements:
- Frequency: Based on actual transition rates from career data (e.g., 0.8 = 80% of people in this role transition to this next role)
- Typical timing: Industry-standard years of experience before this transition typically occurs
- Required skills: Skills actually needed for this transition based on job postings and career requirements
- Cognitive shifts: Typical changes in cognitive signals when making this transition (e.g., {"problem_decomposition_skill": 0.1} means this signal typically increases by 0.1)
- Use real-world data patterns, not assumptions
- Only include transitions that actually happen in the industry

Role details:
- From: ${fromRole.job_title} (${fromRole.industry}, ${fromRole.company_type})
- Current tenure range: ${fromRole.typical_tenure_years[0]}-${fromRole.typical_tenure_years[1]} years
- Skills developed: ${fromRole.next_role_preparation.skills_developed.join(', ')}

Provide JSON array only, no explanation.`;

    const response = await this.aiGateway.callAI({
      role: 'research',
      prompt,
      constraints: {
        forbidden_patterns: ['recommend', 'should', 'best', 'ideal', 'perfect'],
        required_tone: 'factual, research-oriented, neutral',
      },
    });
    
    if (!response.success || !response.content) {
      // Fallback to default patterns
      return this.getDefaultTransitionPatterns(fromRole, candidateRoles);
    }
    
    try {
      const parsed = JSON.parse(response.content);
      return this.parseTransitionPatterns(parsed, fromRole, candidateRoles);
    } catch (error) {
      logger.warn('[AIResearchModule] Failed to parse transition patterns, using defaults', { error: error instanceof Error ? error.message : String(error) });
      return this.getDefaultTransitionPatterns(fromRole, candidateRoles);
    }
  }
  
  /**
   * Parse market research response
   */
  private parseMarketResearch(data: any, role: CorporateRole): MarketResearchData {
    return {
      role_id: role.role_id,
      market_demand: this.parseMarketDemand(data.market_demand),
      typical_transitions: Array.isArray(data.typical_transitions) 
        ? data.typical_transitions 
        : [],
      industry_standards: {
        typical_tenure: Array.isArray(data.typical_tenure) && data.typical_tenure.length === 2
          ? [data.typical_tenure[0], data.typical_tenure[1]]
          : role.typical_tenure_years,
        transition_timing: typeof data.transition_timing === 'number'
          ? data.transition_timing
          : role.transition_checkpoint,
        skill_requirements: Array.isArray(data.skill_requirements)
          ? data.skill_requirements
          : role.skill_prerequisites,
      },
      research_timestamp: new Date().toISOString(),
    };
  }
  
  /**
   * Parse transition patterns response
   */
  private parseTransitionPatterns(
    data: any,
    fromRole: CorporateRole,
    candidateRoles: CorporateRole[]
  ): TransitionPattern[] {
    if (!Array.isArray(data)) {
      return this.getDefaultTransitionPatterns(fromRole, candidateRoles);
    }
    
    const patterns: TransitionPattern[] = [];
    const candidateMap = new Map(candidateRoles.map(r => [r.job_title, r]));
    
    for (const item of data) {
      const toRoleTitle = item.to_role_title || item.to_role;
      const toRole = candidateMap.get(toRoleTitle);
      
      if (!toRole) continue;
      
      patterns.push({
        from_role_id: fromRole.role_id,
        to_role_id: toRole.role_id,
        frequency: typeof item.frequency === 'number' 
          ? Math.max(0.0, Math.min(1.0, item.frequency))
          : 0.5,
        typical_timing_years: typeof item.typical_timing_years === 'number'
          ? item.typical_timing_years
          : fromRole.transition_checkpoint,
        required_skills: Array.isArray(item.required_skills)
          ? item.required_skills
          : [],
        cognitive_shifts: typeof item.cognitive_shifts === 'object' && item.cognitive_shifts !== null
          ? item.cognitive_shifts
          : {},
      });
    }
    
    return patterns.length > 0 
      ? patterns 
      : this.getDefaultTransitionPatterns(fromRole, candidateRoles);
  }
  
  /**
   * Parse market demand string
   */
  private parseMarketDemand(value: any): 'high' | 'medium' | 'low' {
    if (typeof value === 'string') {
      const lower = value.toLowerCase();
      if (lower.includes('high')) return 'high';
      if (lower.includes('low')) return 'low';
    }
    return 'medium';
  }
  
  /**
   * Get default market research (fallback)
   */
  private getDefaultMarketResearch(role: CorporateRole): MarketResearchData {
    return {
      role_id: role.role_id,
      market_demand: 'medium',
      typical_transitions: [],
      industry_standards: {
        typical_tenure: role.typical_tenure_years,
        transition_timing: role.transition_checkpoint,
        skill_requirements: role.skill_prerequisites,
      },
      research_timestamp: new Date().toISOString(),
    };
  }
  
  /**
   * Get default transition patterns (fallback)
   */
  private getDefaultTransitionPatterns(
    fromRole: CorporateRole,
    candidateRoles: CorporateRole[]
  ): TransitionPattern[] {
    return candidateRoles.map(toRole => ({
      from_role_id: fromRole.role_id,
      to_role_id: toRole.role_id,
      frequency: 0.3, // Default moderate frequency
      typical_timing_years: fromRole.transition_checkpoint,
      required_skills: toRole.skill_prerequisites,
      cognitive_shifts: {},
    }));
  }
}

