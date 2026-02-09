/**
 * BA PSYCHOLOGY YEAR 2 - AI LANGUAGE LAYER
 * 
 * Generates AI-powered personalized descriptions for BA Psychology Year 2 students.
 * Context: Year 2 is about foundation building, clarity development, and path narrowing.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAPsychY2Analytics, BAPsychY2CategoryId } from '../analytics/ba-psychology-y2/types';
import { logger } from '../utils/logger';
import { selectAIModel, AITaskType } from './aiModelRouter';

// ============================================================================
// TYPES
// ============================================================================

export interface StructuredDescription {
  what_this_means: string[];
  who_typically_shows_this: string[];
  what_it_typically_indicates: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

export interface BAPsychY2AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  clarityInsight: StructuredDescription | null;
  primaryPathInsight: StructuredDescription | null;
  gapAnalysis: StructuredDescription | null;
  categoryInsights: Record<BAPsychY2CategoryId, string> | null;
  resourceSearches: string[] | null;
}

// ============================================================================
// CONTEXT BUILDER
// ============================================================================

function buildBAPsychY2AIContext(analytics: BAPsychY2Analytics): string {
  const { indices, categories, clarity_development, foundation_strength, path_narrowing } = analytics;
  
  const topCategories = categories.slice(0, 2);
  
  return `
BA Psychology Year 2 Student Profile:

ORIENTATION INDICES:
- Clinical Psychology Orientation: ${indices.clinical_orientation}% (interest in therapy/treatment)
- I/O Psychology Orientation: ${indices.organizational_orientation}% (interest in workplace psychology)
- Counseling Psychology Orientation: ${indices.counseling_orientation}% (interest in guidance/support)
- Research Orientation: ${indices.research_orientation}% (interest in academic research)

YEAR 2-SPECIFIC INDICES:
- Clarity Development: ${indices.clarity_development}% (how clear is their direction)
- Foundation Strength: ${indices.foundation_strength}% (skill base solidity)
- Path Commitment: ${indices.path_commitment}% (commitment to a direction)
- Exploration Completion: ${indices.exploration_completion}% (breadth of exploration)

CORE INDICES:
- Empathy Quotient: ${indices.empathy_quotient}% (emotional sensitivity)
- Scientific Mindset: ${indices.scientific_mindset}% (analytical/research thinking)
- People Comfort: ${indices.people_comfort}% (comfort with interpersonal work)
- Long-term Commitment: ${indices.long_term_commitment}% (willingness for extended training)

TOP CAREER PATHS:
${topCategories.map((c, i) => `${i + 1}. ${c.label} (${c.score}% fit) - ${c.alignment} alignment`).join('\n')}

CLARITY STATUS:
- Clarity Level: ${clarity_development.clarity_level}
- Clarity Trajectory: ${clarity_development.clarity_trajectory}
- Decision Readiness: ${clarity_development.decision_readiness}
- Top Path Confidence: ${clarity_development.top_path_confidence}%

FOUNDATION STATUS:
- Overall Strength: ${foundation_strength.overall_strength}
- Academic Foundation: ${foundation_strength.academic_foundation}%
- Practical Exposure: ${foundation_strength.practical_exposure}%
- Skill Development: ${foundation_strength.skill_development}%

PATH NARROWING:
- Narrowing Status: ${path_narrowing.narrowing_status}
- Primary Path: ${path_narrowing.primary_path.replace('_', ' ')}
${path_narrowing.secondary_path ? `- Secondary Path: ${path_narrowing.secondary_path.replace('_', ' ')}` : ''}

CONTEXT: This is a Year 2 BA Psychology student who is BUILDING FOUNDATIONS and DEVELOPING CLARITY. Year 2 focus is on:
- Building practical skills and exposure
- Developing career clarity through experience
- Narrowing options while keeping doors open
- Preparing for postgraduate decisions in Year 3
Timeline: 7-14 years to career establishment depending on path.
`;
}

// ============================================================================
// VALIDATION LAYER
// ============================================================================

function validateDescription(description: StructuredDescription): boolean {
  const requiredFields = ['what_this_means', 'who_typically_shows_this', 'what_it_typically_indicates', 'what_to_be_mindful_of', 'how_it_can_evolve'];
  
  for (const field of requiredFields) {
    const value = description[field as keyof StructuredDescription];
    if (!Array.isArray(value) || value.length === 0) {
      return false;
    }
  }
  
  return true;
}

function parseStructuredResponse(response: string): StructuredDescription | null {
  try {
    const parsed = JSON.parse(response);
    if (validateDescription(parsed)) {
      return parsed;
    }
  } catch {
    try {
      const lines = response.split('\n').filter(l => l.trim());
      const description: StructuredDescription = {
        what_this_means: [],
        who_typically_shows_this: [],
        what_it_typically_indicates: [],
        what_to_be_mindful_of: [],
        how_it_can_evolve: [],
      };
      
      let currentSection: keyof StructuredDescription | null = null;
      
      for (const line of lines) {
        const lowerLine = line.toLowerCase();
        if (lowerLine.includes('what this means') || lowerLine.includes('what_this_means')) {
          currentSection = 'what_this_means';
        } else if (lowerLine.includes('who typically') || lowerLine.includes('who_typically')) {
          currentSection = 'who_typically_shows_this';
        } else if (lowerLine.includes('what it typically') || lowerLine.includes('what_it_typically')) {
          currentSection = 'what_it_typically_indicates';
        } else if (lowerLine.includes('mindful') || lowerLine.includes('what_to_be')) {
          currentSection = 'what_to_be_mindful_of';
        } else if (lowerLine.includes('evolve') || lowerLine.includes('how_it_can')) {
          currentSection = 'how_it_can_evolve';
        } else if (currentSection && line.trim().startsWith('-')) {
          description[currentSection].push(line.trim().slice(1).trim());
        } else if (currentSection && line.trim().length > 10) {
          description[currentSection].push(line.trim());
        }
      }
      
      if (validateDescription(description)) {
        return description;
      }
    } catch {
      // Parsing failed
    }
  }
  
  return null;
}

// ============================================================================
// GENERATORS
// ============================================================================

async function generateFoundationSnapshotDescription(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY2AIContext(analytics);
  const { foundation_strength, indices } = analytics;
  
  const prompt = `${context}

Based on this BA Psychology Year 2 student's profile, generate a Foundation Snapshot description.

Focus on:
- Their current foundation building progress
- Strengths they're developing
- Gaps that need attention
- How their foundation positions them for Year 3

Remember: Year 2 is about BUILDING FOUNDATIONS, not final decisions.

Foundation Strength: ${foundation_strength.overall_strength}
Academic Foundation: ${foundation_strength.academic_foundation}%
Practical Exposure: ${foundation_strength.practical_exposure}%
Strengths: ${foundation_strength.strengths.join(', ')}
Gaps: ${foundation_strength.gaps.join(', ')}

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Be specific to psychology career foundation building.`;

  try {
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating foundation snapshot', error);
    return null;
  }
}

async function generateClarityInsightDescription(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY2AIContext(analytics);
  const { clarity_development, path_narrowing } = analytics;
  
  const prompt = `${context}

Based on this BA Psychology Year 2 student's profile, generate a Clarity Insight description.

Focus on:
- Their current clarity level and trajectory
- How their clarity compares to typical Year 2 development
- Clarity blockers and accelerators
- Realistic expectations for clarity development

Clarity Level: ${clarity_development.clarity_level}
Clarity Trajectory: ${clarity_development.clarity_trajectory}
Decision Readiness: ${clarity_development.decision_readiness}
Narrowing Status: ${path_narrowing.narrowing_status}
Clarity Blockers: ${clarity_development.clarity_blockers.join(', ')}
Clarity Accelerators: ${clarity_development.clarity_accelerators.join(', ')}

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Normalize that clarity develops through Year 2-3, not all at once.`;

  try {
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating clarity insight', error);
    return null;
  }
}

async function generatePrimaryPathInsightDescription(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY2AIContext(analytics);
  const { categories, path_narrowing } = analytics;
  const topCategory = categories[0];
  
  const prompt = `${context}

Based on this BA Psychology Year 2 student's profile, generate a Primary Path Insight.

Their top psychology path is: ${topCategory.label} (${topCategory.score}% fit)
Why this might fit: ${topCategory.why_fit.slice(0, 3).join('; ')}
Clarity indicators: ${topCategory.clarity_indicators.slice(0, 3).join('; ')}

Focus on:
- What their primary path preference reveals
- Year 2 foundation building for this path
- What to focus on now to prepare for this path
- How to test and confirm this preference

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Be specific to Year 2 foundation building for this path.`;

  try {
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating primary path insight', error);
    return null;
  }
}

async function generateGapAnalysisDescription(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY2AIContext(analytics);
  const { foundation_strength, foundation_building_checklist, categories } = analytics;
  const topCategory = categories[0];
  
  const prompt = `${context}

Based on this BA Psychology Year 2 student's profile, generate a Gap Analysis.

Current Gaps: ${foundation_strength.gaps.join('; ')}
Skills to Develop: ${foundation_building_checklist.skills_to_develop.slice(0, 3).join('; ')}
Experiences to Gain: ${foundation_building_checklist.experiences_to_gain.slice(0, 3).join('; ')}
Top Path Requirements: ${topCategory.what_demands.slice(0, 3).join('; ')}

Focus on:
- Specific gaps that need attention in Year 2
- Priority actions for foundation building
- How gaps can be addressed this year
- Realistic expectations for gap closure

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Focus on actionable Year 2 gap closure.`;

  try {
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
    });
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating gap analysis', error);
    return null;
  }
}

async function generateCategoryInsights(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<Record<BAPsychY2CategoryId, string> | null> {
  const { categories, foundation_strength } = analytics;
  const insights: Partial<Record<BAPsychY2CategoryId, string>> = {};
  
  for (const category of categories) {
    const prompt = `Generate a brief (2-3 sentences) personalized Year 2 insight for a BA Psychology student about the ${category.label} path.

Their fit score: ${category.score}%
Alignment: ${category.alignment}
Foundation strength: ${foundation_strength.overall_strength}
Year 2 milestones for this path: ${category.year2_milestones.slice(0, 2).join('; ')}

Focus on Year 2 foundation building and what they should do this year for this path. Be encouraging but realistic.`;

    try {
      const response = await gateway.callAI({
        role: 'explanation',
        prompt,
        // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
      provider: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).provider,
      model: selectAIModel(AITaskType.DASHBOARD_EXPLANATION).model,
      });
      
      if (response?.content) {
        insights[category.category_id] = response.content.trim();
      }
    } catch (error) {
      logger.error(`Error generating insight for ${category.category_id}`, error);
      insights[category.category_id] = `Continue building your ${category.label} foundation through Year 2 coursework and practical exposure.`;
    }
  }
  
  return insights as Record<BAPsychY2CategoryId, string>;
}

async function generateResourceSearches(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<string[] | null> {
  const { categories, clarity_development } = analytics;
  const topCategory = categories[0];
  
  const searches: string[] = [];
  
  // Based on top category - Year 2 appropriate searches
  switch (topCategory.category_id) {
    case 'clinical_psychology':
      searches.push('Clinical psychology M.A entrance preparation India');
      searches.push('Mental health volunteering opportunities India');
      searches.push('RCI M.Phil clinical psychology admission process');
      break;
    case 'io_psychology':
      searches.push('I/O psychology vs MBA HR which is better');
      searches.push('HR internships for psychology students India');
      searches.push('Organizational psychology M.A programs India');
      break;
    case 'counseling_psychology':
      searches.push('Counseling psychology M.A programs India');
      searches.push('School counseling career India requirements');
      searches.push('Peer counseling training programs');
      break;
    case 'research_academia':
      searches.push('Psychology PhD programs India ranking');
      searches.push('Research assistant opportunities psychology');
      searches.push('UGC NET psychology preparation Year 2');
      break;
  }
  
  // Generic Year 2 searches
  searches.push('Psychology postgraduate entrance preparation');
  if (clarity_development.clarity_level !== 'clear') {
    searches.push('Psychology career options comparison India');
  }
  
  return searches.slice(0, 5);
}

// ============================================================================
// MAIN GENERATOR
// ============================================================================

export async function generateBAPsychY2AIDescriptions(
  analytics: BAPsychY2Analytics,
  gateway: AIGateway
): Promise<BAPsychY2AIDescriptions> {
  const [
    foundationSnapshot,
    clarityInsight,
    primaryPathInsight,
    gapAnalysis,
    categoryInsights,
    resourceSearches,
  ] = await Promise.all([
    generateFoundationSnapshotDescription(analytics, gateway),
    generateClarityInsightDescription(analytics, gateway),
    generatePrimaryPathInsightDescription(analytics, gateway),
    generateGapAnalysisDescription(analytics, gateway),
    generateCategoryInsights(analytics, gateway),
    generateResourceSearches(analytics, gateway),
  ]);
  
  return {
    foundationSnapshot,
    clarityInsight,
    primaryPathInsight,
    gapAnalysis,
    categoryInsights,
    resourceSearches,
  };
}

// ============================================================================
// FILTER FUNCTION
// ============================================================================

export function filterBAPsychY2AIDescriptions(
  descriptions: BAPsychY2AIDescriptions
): BAPsychY2AIDescriptions {
  return {
    foundationSnapshot: descriptions.foundationSnapshot && validateDescription(descriptions.foundationSnapshot) 
      ? descriptions.foundationSnapshot 
      : null,
    clarityInsight: descriptions.clarityInsight && validateDescription(descriptions.clarityInsight) 
      ? descriptions.clarityInsight 
      : null,
    primaryPathInsight: descriptions.primaryPathInsight && validateDescription(descriptions.primaryPathInsight) 
      ? descriptions.primaryPathInsight 
      : null,
    gapAnalysis: descriptions.gapAnalysis && validateDescription(descriptions.gapAnalysis) 
      ? descriptions.gapAnalysis 
      : null,
    categoryInsights: descriptions.categoryInsights,
    resourceSearches: descriptions.resourceSearches,
  };
}


