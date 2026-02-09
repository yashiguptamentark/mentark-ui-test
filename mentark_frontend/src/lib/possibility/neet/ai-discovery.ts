/**
 * MENTARK — NEET POSSIBILITY LAYER (AI DISCOVERY LAYER)
 *
 * AI's Role: Medical Path Cartographer (explains, not predicts)
 * - Receives: MedicalPossibilityContext (derived from deterministic logic)
 * - Generates: Neutral, factual explanations across 5 fixed sections
 * - Never: Recommends, predicts, ranks, or guarantees outcomes
 */

import type {
  NEETPossibilityCategoryId,
  NEETAttemptType,
  DomainScore,
  NEETSignalId,
  NEETDomainId,
} from './types';
import { logger } from '@/lib/utils/logger';

export interface MedicalPossibilityContext {
  preparation_profile: {
    endurance_band: string;
    learning_alignment_band: string;
    pressure_band: string;
    execution_band: string;
  };
  subject_engagement: {
    biology_topics: string[];
    chemistry_role: string;
    physics_role: string;
  };
  orientation: {
    human_facing_level: number;
    system_facing_level: number;
  };
  financial_band: 'low' | 'moderate' | 'high';
  location_constraint: 'same_state' | 'open';
  current_status: string;
  confidence_score: number;
}

export interface AICategoryDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
}

/**
 * Build MedicalPossibilityContext from deterministic output
 */
export function buildMedicalPossibilityContext(
  domainScores: Record<NEETDomainId, DomainScore>,
  signals: Partial<Record<NEETSignalId, number>>,
  attemptType: NEETAttemptType,
  confidenceScore: number
): MedicalPossibilityContext {
  // Extract biology topics of interest
  const biologyTopics: string[] = [];
  if ((signals.physiology_interest || 0) > 2) biologyTopics.push('Human Physiology');
  if ((signals.genetics_interest || 0) > 2) biologyTopics.push('Genetics & Inheritance');
  if ((signals.ecology_interest || 0) > 2) biologyTopics.push('Ecology & Environment');
  if ((signals.microbiology_interest || 0) > 2) biologyTopics.push('Microbiology');

  // Determine chemistry role
  const chemistryRole = (signals.chemistry_role || 0) > 2 
    ? 'supporting_and_engaging'
    : (signals.chemistry_role || 0) > 0
    ? 'supporting'
    : 'burden';

  // Determine physics role
  const physicsRole = (signals.physics_role || 0) > 1
    ? 'manageable'
    : (signals.physics_role || 0) >= 0
    ? 'neutral'
    : 'misaligned';

  return {
    preparation_profile: {
      endurance_band: domainScores.preparation_endurance.band,
      learning_alignment_band: domainScores.medical_learning_alignment.band,
      pressure_band: domainScores.pressure_identity_load.band,
      execution_band: domainScores.execution_stability.band,
    },
    subject_engagement: {
      biology_topics: biologyTopics.length > 0 ? biologyTopics : ['General Biology'],
      chemistry_role: chemistryRole,
      physics_role: physicsRole,
    },
    orientation: {
      human_facing_level: signals.human_facing_level || 0,
      system_facing_level: signals.system_facing_level || 0,
    },
    financial_band: 'moderate', // Default, can be enhanced
    location_constraint: 'open', // Default, can be enhanced
    current_status: attemptType === 'repeater' 
      ? 'NEET repeater (second attempt)'
      : 'NEET 12th first-time',
    confidence_score: confidenceScore,
  };
}

/**
 * Master prompt for AI (locked forever per spec)
 */
export function generateMasterPrompt(
  context: MedicalPossibilityContext,
  categoryId: NEETPossibilityCategoryId
): string {
  const categoryNames: Record<NEETPossibilityCategoryId, string> = {
    clinical_medicine: 'Clinical Medicine Paths (MBBS, BDS, etc.)',
    allied_health_clinical: 'Allied Health & Clinical Support',
    biology_research_science: 'Biology-Driven Science & Research',
    pharma_biotech_industry: 'Pharma, Biotech & Health Industry',
    public_health_community: 'Public Health, Policy & Community Care',
    flexible_transition_medical: 'Flexible / Transition Medical Paths',
  };

  return `You are helping a NEET student understand real medical and healthcare-related paths. 

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what this path typically involves, who usually feels comfortable here, what challenges exist, and how it can evolve over time
- Use neutral, factual, non-promotional language
- Avoid salary promises and outcome certainty
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Preparation Endurance: ${context.preparation_profile.endurance_band}
- Medical Learning Alignment: ${context.preparation_profile.learning_alignment_band}
- Pressure & Identity Load: ${context.preparation_profile.pressure_band}
- Execution Stability: ${context.preparation_profile.execution_band}
- Biology Engagement: ${context.subject_engagement.biology_topics.join(', ')}
- Chemistry Role: ${context.subject_engagement.chemistry_role}
- Physics Role: ${context.subject_engagement.physics_role}
- Human-facing Orientation: ${context.orientation.human_facing_level > 0 ? 'High' : context.orientation.human_facing_level < 0 ? 'Low' : 'Moderate'}
- System-facing Orientation: ${context.orientation.system_facing_level > 0 ? 'High' : context.orientation.system_facing_level < 0 ? 'Low' : 'Moderate'}
- Current Status: ${context.current_status}
- Confidence in Profile: ${Math.round(context.confidence_score * 100)}%

CATEGORY TO EXPLAIN: ${categoryNames[categoryId]}

Generate explanations across these 5 sections (return as JSON array of bullet points for each):

1. WHAT THIS PATH IS: What this medical/healthcare path typically involves in India
2. WHO USUALLY FEELS COMFORTABLE HERE: Characteristics of students who typically find this path suitable
3. WHAT IT TYPICALLY DEMANDS: Common requirements, challenges, and realities
4. WHAT TO BE MINDFUL OF: Important considerations and potential challenges
5. HOW IT CAN EVOLVE OVER TIME: Typical career trajectories and evolution patterns

Return ONLY valid JSON in this format:
{
  "what_this_path_is": ["bullet point 1", "bullet point 2", ...],
  "who_usually_feels_comfortable": ["bullet point 1", "bullet point 2", ...],
  "what_it_typically_demands": ["bullet point 1", "bullet point 2", ...],
  "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", ...],
  "how_it_can_evolve": ["bullet point 1", "bullet point 2", ...]
}

Be factual, neutral, and respectful. No motivational language, no promises, no predictions.`;
}

/**
 * Generate AI discovery for a category with retry mechanisms
 * Multi-model strategy: OpenAI (primary) → Gemini (fallback) → Static (fallback)
 */
export async function generateAICategoryDiscovery(
  context: MedicalPossibilityContext,
  categoryId: NEETPossibilityCategoryId,
  retryCount: number = 0,
  maxRetries: number = 2
): Promise<AICategoryDiscovery | null> {
  try {
    // Call our API route which handles multi-model orchestration with retry
    const response = await fetch('/api/ai/discover-category', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        context,
        categoryId,
        examType: 'neet',
      }),
      // Add timeout
      signal: AbortSignal.timeout(25000), // 25 second timeout
    });

    if (!response.ok) {
      // If AI generation fails, retry if we have retries left
      if (response.status === 503 && retryCount < maxRetries) {
        const delay = 1000 * Math.pow(2, retryCount); // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, delay));
        logger.warn(`AI Discovery Layer: Retrying (attempt ${retryCount + 1}/${maxRetries})`);
        return generateAICategoryDiscovery(context, categoryId, retryCount + 1, maxRetries);
      }
      
      // If AI generation fails after retries, return null to fall back to static content
      if (response.status === 503) {
        logger.warn('AI Discovery Layer: All AI services failed after retries, using static content');
        return null;
      }
      
      // For other errors, retry once
      if (retryCount < 1 && (response.status >= 500 || response.status === 429)) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        return generateAICategoryDiscovery(context, categoryId, retryCount + 1, maxRetries);
      }
      
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.discovery && validateAIDiscovery(data.discovery)) {
      return data.discovery as AICategoryDiscovery;
    }

    // Retry if response structure is invalid and we have retries left
    if (retryCount < maxRetries) {
      const delay = 1000 * Math.pow(2, retryCount);
      await new Promise(resolve => setTimeout(resolve, delay));
      return generateAICategoryDiscovery(context, categoryId, retryCount + 1, maxRetries);
    }

    logger.warn('AI Discovery Layer: Invalid response structure after retries, using static content');
    return null;
  } catch (error) {
    // Retry on network/timeout errors
    if (retryCount < maxRetries && (error instanceof Error)) {
      if (error.name === 'AbortError' || error.message.includes('fetch') || error.message.includes('network')) {
        const delay = 1000 * Math.pow(2, retryCount);
        await new Promise(resolve => setTimeout(resolve, delay));
        console.warn(`AI Discovery Layer: Network error, retrying (attempt ${retryCount + 1}/${maxRetries})`);
        return generateAICategoryDiscovery(context, categoryId, retryCount + 1, maxRetries);
      }
    }
    
    logger.error('AI Discovery Layer error', error as Error);
    return null; // Fall back to static content on any error
  }
}

/**
 * Validate AI discovery structure
 */
function validateAIDiscovery(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  
  const requiredFields = [
    'what_this_path_is',
    'who_usually_feels_comfortable',
    'what_it_typically_demands',
    'what_to_be_mindful_of',
    'how_it_can_evolve'
  ];

  for (const field of requiredFields) {
    if (!Array.isArray(data[field]) || data[field].length === 0) {
      return false;
    }
    // Validate that all items are strings
    if (!data[field].every((item: any) => typeof item === 'string' && item.trim().length > 0)) {
      return false;
    }
  }

  return true;
}

/**
 * Post-process AI output based on confidence and pressure
 * Filters out inappropriate language for fragile pressure states
 */
export function filterAIDiscovery(
  discovery: AICategoryDiscovery,
  context: MedicalPossibilityContext
): AICategoryDiscovery {
  const filtered = { ...discovery };

  // Remove pressure-heavy language if pressure band is fragile or strained
  if (context.preparation_profile.pressure_band === 'fragile' || 
      context.preparation_profile.pressure_band === 'strained') {
    const pressureKeywords = [
      'intense pressure',
      'high stress',
      'extreme pressure',
      'overwhelming',
      'crushing',
      'unbearable',
      'breakdown',
      'collapse'
    ];

    filtered.what_to_be_mindful_of = filtered.what_to_be_mindful_of.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );

    filtered.what_it_typically_demands = filtered.what_it_typically_demands.filter(
      item => !pressureKeywords.some(keyword => item.toLowerCase().includes(keyword))
    );
  }

  // If confidence is low, ensure language is more tentative
  if (context.confidence_score < 0.6) {
    // This could be enhanced to actually modify language, but for now
    // we just ensure the AI-generated content is already tentative
    // The master prompt already instructs neutral language
  }

  return filtered;
}

