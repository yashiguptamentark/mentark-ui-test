/**
 * BA PSYCHOLOGY YEAR 1 - AI LANGUAGE LAYER
 * 
 * Generates AI-powered personalized descriptions for BA Psychology Year 1 students.
 * Context: Year 1 is about exploration and foundation building, not final decisions.
 */

import { AIGateway } from '../orchestration/aiGateway';
import { BAPsychY1Analytics, BAPsychY1CategoryId } from '../analytics/ba-psychology-y1/types';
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

export interface BAPsychY1AIDescriptions {
  foundationSnapshot: StructuredDescription | null;
  primaryInsight: StructuredDescription | null;
  interestSnapshot: StructuredDescription | null;
  focusAreas: StructuredDescription | null;
  categoryInsights: Record<BAPsychY1CategoryId, string> | null;
  resourceSearches: string[] | null;
}

// ============================================================================
// CONTEXT BUILDER
// ============================================================================

function buildBAPsychY1AIContext(analytics: BAPsychY1Analytics): string {
  const { indices, categories, exploration_snapshot, interest_discovery, foundation_readiness } = analytics;
  
  const topCategories = categories.slice(0, 2);
  
  return `
BA Psychology Year 1 Student Profile:

ORIENTATION INDICES:
- Clinical Psychology Orientation: ${indices.clinical_orientation}% (interest in therapy/treatment)
- I/O Psychology Orientation: ${indices.organizational_orientation}% (interest in workplace psychology)
- Counseling Psychology Orientation: ${indices.counseling_orientation}% (interest in guidance/support)
- Research Orientation: ${indices.research_orientation}% (interest in academic research)

CORE INDICES:
- Empathy Quotient: ${indices.empathy_quotient}% (emotional sensitivity)
- Scientific Mindset: ${indices.scientific_mindset}% (analytical/research thinking)
- People Comfort: ${indices.people_comfort}% (comfort with interpersonal work)
- Long-term Commitment: ${indices.long_term_commitment}% (willingness for extended training)

TOP CAREER PATHS:
${topCategories.map((c, i) => `${i + 1}. ${c.label} (${c.score}% fit) - ${c.alignment} alignment`).join('\n')}

EXPLORATION STATUS:
- Primary Orientation: ${exploration_snapshot.primary_orientation.replace('_', ' ')}
- Exploration Readiness: ${exploration_snapshot.exploration_readiness}
- Foundation Readiness: ${foundation_readiness.readiness_band} (${foundation_readiness.readiness_score}%)

INTEREST DISCOVERY:
- Strongest Pull: ${interest_discovery.strongest_pull}
- Curiosity Areas: ${interest_discovery.curiosity_areas.join(', ')}
${interest_discovery.hesitation_areas.length > 0 ? `- Hesitation Areas: ${interest_discovery.hesitation_areas.join(', ')}` : ''}

CONTEXT: This is a Year 1 BA Psychology student who is EXPLORING career possibilities, not making final decisions. The focus should be on discovery, foundation building, and maintaining optionality. Psychology careers require long training (5-15 years), so Year 1 is about understanding what each path involves.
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
    // Try to parse as JSON first
    const parsed = JSON.parse(response);
    if (validateDescription(parsed)) {
      return parsed;
    }
  } catch {
    // If JSON parsing fails, try to extract structured content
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
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY1AIContext(analytics);
  const { foundation_readiness, indices } = analytics;
  
  const prompt = `${context}

Based on this BA Psychology Year 1 student's profile, generate a Foundation Snapshot description.

Focus on:
- Their current academic and psychological foundation
- Their readiness for exploring psychology career paths
- Key strengths to leverage in Year 1
- Areas that need development

Remember: This is Year 1 - focus on EXPLORATION and FOUNDATION BUILDING, not career decisions.

Foundation Readiness: ${foundation_readiness.readiness_band} (${foundation_readiness.readiness_score}%)
Strengths: ${foundation_readiness.strengths.join(', ')}
Growth Areas: ${foundation_readiness.growth_areas.join(', ')}

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Be specific to psychology career exploration.`;

  try {
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating foundation snapshot', error);
    return null;
  }
}

async function generatePrimaryInsightDescription(
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY1AIContext(analytics);
  const { categories, exploration_snapshot } = analytics;
  const topCategory = categories[0];
  
  const prompt = `${context}

Based on this BA Psychology Year 1 student's profile, generate a Primary Insight about their psychology orientation.

Their top psychology path interest is: ${topCategory.label} (${topCategory.score}% fit)
Why this might fit: ${topCategory.why_fit.slice(0, 3).join('; ')}

Focus on:
- What their orientation pattern reveals about their psychology interests
- How this connects to potential career paths
- What exploration activities would be valuable
- Maintaining openness while recognizing patterns

Remember: Year 1 is about EXPLORATION. Avoid definitive career advice.

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Be specific to BA Psychology career exploration.`;

  try {
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating primary insight', error);
    return null;
  }
}

async function generateInterestSnapshotDescription(
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY1AIContext(analytics);
  const { interest_discovery, indices } = analytics;
  
  const prompt = `${context}

Based on this BA Psychology Year 1 student's interest profile, generate an Interest Snapshot.

Strongest Pull: ${interest_discovery.strongest_pull}
Curiosity Areas: ${interest_discovery.curiosity_areas.join(', ')}
Hesitation Areas: ${interest_discovery.hesitation_areas.join(', ')}

Focus on:
- What their interest pattern reveals
- How curiosity areas connect to psychology careers
- Addressing hesitation areas constructively
- Encouraging broad exploration

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Be encouraging but realistic about psychology career paths.`;

  try {
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating interest snapshot', error);
    return null;
  }
}

async function generateFocusAreasDescription(
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<StructuredDescription | null> {
  const context = buildBAPsychY1AIContext(analytics);
  const { categories, foundation_readiness } = analytics;
  
  const topCategories = categories.slice(0, 2);
  
  const prompt = `${context}

Based on this BA Psychology Year 1 student's profile, generate Focus Areas recommendations.

Top 2 Psychology Paths:
${topCategories.map((c, i) => `${i + 1}. ${c.label}: ${c.what_demands.slice(0, 2).join('; ')}`).join('\n')}

Recommended Activities: ${foundation_readiness.recommended_activities.join('; ')}

Focus on:
- Priority areas for Year 1 exploration
- Academic foundations to build
- Practical experiences to seek
- Skills to develop

Generate a JSON response with this exact structure:
{
  "what_this_means": ["point 1", "point 2", "point 3"],
  "who_typically_shows_this": ["point 1", "point 2"],
  "what_it_typically_indicates": ["point 1", "point 2", "point 3"],
  "what_to_be_mindful_of": ["point 1", "point 2"],
  "how_it_can_evolve": ["point 1", "point 2", "point 3"]
}

Each array should have 2-4 items. Focus on actionable Year 1 activities.`;

  try {
    // Use proper AI model routing: Dashboard explanations use Gemini for cost-efficiency
    const modelConfig = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
    const response = await gateway.callAI({
      role: 'explanation',
      prompt,
      provider: modelConfig.provider,
      model: modelConfig.model,
    } as any);
    
    if (!response?.content) return null;
    return parseStructuredResponse(response.content);
  } catch (error) {
    logger.error('Error generating focus areas', error);
    return null;
  }
}

async function generateCategoryInsights(
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<Record<BAPsychY1CategoryId, string> | null> {
  const { categories } = analytics;
  const insights: Partial<Record<BAPsychY1CategoryId, string>> = {};
  
  for (const category of categories) {
    const prompt = `Generate a brief (2-3 sentences) personalized insight for a BA Psychology Year 1 student about the ${category.label} path.

Their fit score: ${category.score}%
Alignment: ${category.alignment}
Why it might fit: ${category.why_fit.slice(0, 2).join('; ')}

Focus on exploration and Year 1 activities. Be encouraging but realistic.`;

    try {
      const response = await gateway.callAI({
        role: 'explanation',
        prompt,
        model_preference: 'openai',
      });
      
      if (response?.content) {
        insights[category.category_id] = response.content.trim();
      }
    } catch (error) {
      logger.error(`Error generating insight for ${category.category_id}`, error);
      insights[category.category_id] = `Explore the ${category.label} path to understand if it aligns with your interests and strengths.`;
    }
  }
  
  return insights as Record<BAPsychY1CategoryId, string>;
}

async function generateResourceSearches(
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<string[] | null> {
  const { categories, interest_discovery } = analytics;
  const topCategory = categories[0];
  
  const searches: string[] = [];
  
  // Based on top category
  switch (topCategory.category_id) {
    case 'clinical_psychology':
      searches.push('RCI recognized clinical psychology programs India');
      searches.push('Clinical psychology career path India timeline');
      searches.push('Mental health volunteering opportunities students');
      break;
    case 'io_psychology':
      searches.push('I/O psychology vs MBA HR career comparison');
      searches.push('HR analytics internships psychology students');
      searches.push('Organizational psychology jobs India');
      break;
    case 'counseling_psychology':
      searches.push('School counseling career India requirements');
      searches.push('Career counseling certification programs');
      searches.push('Counseling psychology M.A programs India');
      break;
    case 'research_academia':
      searches.push('Psychology PhD programs India ranking');
      searches.push('UGC NET psychology preparation guide');
      searches.push('Psychology research assistantship opportunities');
      break;
  }
  
  // Generic helpful searches
  searches.push('Best M.A psychology programs India');
  searches.push(`${interest_discovery.strongest_pull} career guide`);
  
  return searches.slice(0, 5);
}

// ============================================================================
// MAIN GENERATOR
// ============================================================================

export async function generateBAPsychY1AIDescriptions(
  analytics: BAPsychY1Analytics,
  gateway: AIGateway
): Promise<BAPsychY1AIDescriptions> {
  // Generate all descriptions in parallel
  const [
    foundationSnapshot,
    primaryInsight,
    interestSnapshot,
    focusAreas,
    categoryInsights,
    resourceSearches,
  ] = await Promise.all([
    generateFoundationSnapshotDescription(analytics, gateway),
    generatePrimaryInsightDescription(analytics, gateway),
    generateInterestSnapshotDescription(analytics, gateway),
    generateFocusAreasDescription(analytics, gateway),
    generateCategoryInsights(analytics, gateway),
    generateResourceSearches(analytics, gateway),
  ]);
  
  return {
    foundationSnapshot,
    primaryInsight,
    interestSnapshot,
    focusAreas,
    categoryInsights,
    resourceSearches,
  };
}

// ============================================================================
// FILTER FUNCTION (for post-processing)
// ============================================================================

export function filterBAPsychY1AIDescriptions(
  descriptions: BAPsychY1AIDescriptions
): BAPsychY1AIDescriptions {
  // Filter out null values and ensure quality
  return {
    foundationSnapshot: descriptions.foundationSnapshot && validateDescription(descriptions.foundationSnapshot) 
      ? descriptions.foundationSnapshot 
      : null,
    primaryInsight: descriptions.primaryInsight && validateDescription(descriptions.primaryInsight) 
      ? descriptions.primaryInsight 
      : null,
    interestSnapshot: descriptions.interestSnapshot && validateDescription(descriptions.interestSnapshot) 
      ? descriptions.interestSnapshot 
      : null,
    focusAreas: descriptions.focusAreas && validateDescription(descriptions.focusAreas) 
      ? descriptions.focusAreas 
      : null,
    categoryInsights: descriptions.categoryInsights,
    resourceSearches: descriptions.resourceSearches,
  };
}


