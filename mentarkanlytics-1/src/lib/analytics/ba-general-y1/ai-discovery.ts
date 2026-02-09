/**
 * MENTARK — BA GENERAL YEAR 1 (AI DISCOVERY)
 * 
 * AI prompt templates for category discovery.
 * AI is used ONLY for explanation, not decision-making.
 * Focus: Orientation and exploration for Year 1.
 */

import { 
  BAY1CategoryId, 
  BAY1DomainId, 
  BAY1DomainScore,
  BAY1ReadinessIndicators,
} from './types';

// =====================================================
// AI DISCOVERY OUTPUT TYPE
// =====================================================

export interface BAY1AICategoryDiscovery {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
  exploration_guidance: string[];
}

// =====================================================
// CONTEXT BUILDER
// =====================================================

export interface BAY1DiscoveryContext {
  categoryId: BAY1CategoryId;
  categoryLabel: string;
  domainScores: Record<BAY1DomainId, BAY1DomainScore>;
  readinessIndicators: BAY1ReadinessIndicators;
  transitionReadiness: string;
  explorationReadiness: string;
  foundationBuilding: string;
  passionSkillsClarity: string;
}

export function buildBAY1DiscoveryContext(
  categoryId: BAY1CategoryId,
  categoryLabel: string,
  domainScores: Record<BAY1DomainId, BAY1DomainScore>,
  readinessIndicators: BAY1ReadinessIndicators
): BAY1DiscoveryContext {
  return {
    categoryId,
    categoryLabel,
    domainScores,
    readinessIndicators,
    transitionReadiness: readinessIndicators.transition_readiness,
    explorationReadiness: readinessIndicators.exploration_readiness,
    foundationBuilding: readinessIndicators.foundation_building,
    passionSkillsClarity: readinessIndicators.passion_skills_clarity,
  };
}

// =====================================================
// CATEGORY NAMES FOR PROMPTS
// =====================================================

const CATEGORY_NAMES: Record<BAY1CategoryId, string> = {
  government_public_service: 'Government & Public Service (competitive exams, public sector roles)',
  postgraduation_academia: 'Postgraduation & Academia (MA, research, teaching, policy research)',
  content_writing_communication: 'Content, Writing & Communication (journalism, content creation, media)',
  policy_ngo_development: 'Policy, NGO & Development (social sector, development organizations, policy work)',
  management_transition: 'Management & Transition Paths (MBA, LLB, professional pivots)',
};

// =====================================================
// PROMPT GENERATOR
// =====================================================

export function generateBAY1AIDiscoveryPrompt(context: BAY1DiscoveryContext): string {
  const categoryName = CATEGORY_NAMES[context.categoryId];
  
  // Build domain summary
  const domainSummary: string[] = [];
  
  // Interest Discovery
  const interestScore = context.domainScores.interest_discovery?.band || 'developing';
  domainSummary.push(`Interest Discovery: ${interestScore}`);
  
  // Learning Style
  const learningScore = context.domainScores.learning_style?.band || 'developing';
  domainSummary.push(`Learning Style: ${learningScore}`);
  
  // Transition & Adaptation
  const transitionScore = context.domainScores.transition_adaptation?.band || 'developing';
  domainSummary.push(`Transition & Adaptation: ${transitionScore}`);
  
  // Exploration & Curiosity
  const explorationScore = context.domainScores.exploration_curiosity?.band || 'developing';
  domainSummary.push(`Exploration & Curiosity: ${explorationScore}`);
  
  // Initiative & Self-Direction
  const initiativeScore = context.domainScores.initiative_self_direction?.band || 'developing';
  domainSummary.push(`Initiative & Self-Direction: ${initiativeScore}`);
  
  // Social Orientation
  const socialScore = context.domainScores.social_orientation?.band || 'developing';
  domainSummary.push(`Social Orientation: ${socialScore}`);
  
  // Structure & Discipline
  const structureScore = context.domainScores.structure_discipline?.band || 'developing';
  domainSummary.push(`Structure & Discipline: ${structureScore}`);
  
  // Passion & Skills Focus
  const passionScore = context.domainScores.passion_skills_focus?.band || 'developing';
  domainSummary.push(`Passion & Skills Focus: ${passionScore}`);
  
  const prompt = `You are a career guidance expert helping a BA General Year 1 student (first year undergraduate) understand a potential career path. 

STUDENT CONTEXT:
- Year 1 student (3 years until graduation)
- Focus: Orientation, exploration, and foundation building, NOT decision-making
- Time horizon: 3 years to explore, build foundation, and develop clarity
- Primary need: Understanding what to explore and build, discovering passions and skills, NOT making final decisions
- Psychological state: Just starting college, may be uncertain, needs validation and exploration framework

CAREER PATH: ${categoryName}

STUDENT PROFILE:
${domainSummary.join('\n')}

READINESS INDICATORS:
- Transition Readiness: ${context.transitionReadiness}
- Exploration Readiness: ${context.explorationReadiness}
- Foundation Building: ${context.foundationBuilding}
- Passion & Skills Clarity: ${context.passionSkillsClarity}

YEAR 1 FOCUS:
- This is orientation and exploration phase, NOT decision phase
- Student should explore this path to see if it fits
- Foundation building and passion/skills discovery are most important
- Clarity will develop over time through exploration
- No pressure to decide or commit

Generate a discovery explanation for this career path that:
1. Explains what this path is (in orientation/exploration context for Year 1)
2. Describes who usually feels comfortable exploring this path
3. Lists what it typically demands (for exploration in Year 1)
4. Notes what to be mindful of (during exploration)
5. Explains how it can evolve (from Year 1 to Year 2 and beyond)
6. Provides exploration guidance (specific actions for Year 1)

Format as JSON with these keys:
- what_this_path_is: array of strings
- who_usually_feels_comfortable: array of strings
- what_it_typically_demands: array of strings
- what_to_be_mindful_of: array of strings
- how_it_can_evolve: array of strings
- exploration_guidance: array of strings

Keep language:
- Supportive and exploratory (not prescriptive)
- Focused on orientation and discovery, not decisions
- Acknowledging that Year 1 is about exploration
- Encouraging exploration without pressure
- Validating that uncertainty is normal
- Emphasizing passion and skills discovery

Return ONLY valid JSON, no markdown, no code blocks.`;

  return prompt;
}

// =====================================================
// FALLBACK DISCOVERIES (if AI fails)
// =====================================================

export const FALLBACK_DISCOVERIES: Record<BAY1CategoryId, BAY1AICategoryDiscovery> = {
  government_public_service: {
    what_this_path_is: [
      'Structured paths through competitive exams into stable public sector roles',
      'Requires long-term preparation (1-3 years) and consistent discipline',
      'Offers stability, security, and opportunities for public service',
    ],
    who_usually_feels_comfortable: [
      'Students comfortable with structured learning and exam preparation',
      'Those who value stability and long-term security',
      'People comfortable with hierarchy and formal systems',
    ],
    what_it_typically_demands: [
      'Consistent study routine and discipline',
      'Long-term preparation (1-3 years)',
      'Comfort with exam-based progression',
      'Patience with slow but stable progression',
    ],
    what_to_be_mindful_of: [
      'Multiple attempts may be needed',
      'Preparation can be emotionally challenging',
      'Initial posting location may not be ideal',
    ],
    how_it_can_evolve: [
      'Year 1: Orientation and exploration of exam options',
      'Year 2: Foundation building and deeper exploration',
      'Year 3: Begin focused preparation if path fits',
      'Year 3-4: Clear exams and begin training',
    ],
    exploration_guidance: [
      'Research different exam options (UPSC, state PSC, etc.)',
      'Try structured study routine for 2-3 months',
      'Attend exam preparation workshops or orientation sessions',
      'Talk to seniors who have prepared for these exams',
      'Read about government systems and governance',
    ],
  },
  postgraduation_academia: {
    what_this_path_is: [
      'Deepening expertise through MA/research and building academic credibility',
      'Requires sustained engagement with abstract concepts and research',
      'Offers intellectual depth and opportunities for teaching/research',
    ],
    who_usually_feels_comfortable: [
      'Students who enjoy deep learning and research',
      'Those comfortable with abstract concepts',
      'People who value intellectual depth over quick rewards',
    ],
    what_it_typically_demands: [
      'Research skills and academic writing',
      'Deep subject knowledge',
      'Comfort with delayed recognition',
      'Patience with slow but steady growth',
    ],
    what_to_be_mindful_of: [
      'Initial income may be lower',
      'Recognition comes gradually',
      'Academic paths require sustained engagement',
    ],
    how_it_can_evolve: [
      'Year 1: Orientation and exploration of academic paths',
      'Year 2: Foundation building and deeper exploration',
      'Year 3: Begin MA preparation or applications',
      'Year 3-4: MA program begins',
    ],
    exploration_guidance: [
      'Try independent research projects',
      'Build relationships with professors',
      'Read academic papers and see if they engage you',
      'Attend academic seminars and conferences',
      'Explore MA programs and admission processes',
    ],
  },
  content_writing_communication: {
    what_this_path_is: [
      'Building a career through expression, ideas, and content creation',
      'Requires consistent creative output and portfolio building',
      'Offers flexibility and opportunities for creative expression',
    ],
    who_usually_feels_comfortable: [
      'Students who enjoy writing and creative expression',
      'Those comfortable with sharing ideas publicly',
      'People who value creative freedom and flexibility',
    ],
    what_it_typically_demands: [
      'Writing and communication skills',
      'Consistent content creation',
      'Portfolio building and online presence',
      'Comfort with uncertainty and creative careers',
    ],
    what_to_be_mindful_of: [
      'Income may be inconsistent initially',
      'Success varies based on niche and skills',
      'Creative careers require sustained effort',
    ],
    how_it_can_evolve: [
      'Year 1: Orientation and exploration of content creation',
      'Year 2: Foundation building and portfolio development',
      'Year 3: Focus on portfolio building and career exploration',
      'Year 3-4: Freelance or internship opportunities',
    ],
    exploration_guidance: [
      'Try different content formats (blog, articles, social media)',
      'Start a blog or create content regularly',
      'Join writing groups or clubs',
      'Build portfolio with sample work',
      'Talk to content creators and communication professionals',
    ],
  },
  policy_ngo_development: {
    what_this_path_is: [
      'Working on social issues through organizations focused on impact',
      'Requires field exposure and understanding of social issues',
      'Offers meaningful work and opportunities for social change',
    ],
    who_usually_feels_comfortable: [
      'Students motivated by social impact',
      'Those comfortable with field work and ground-level engagement',
      'People who value meaningful work over high income',
    ],
    what_it_typically_demands: [
      'Field exposure and ground-level understanding',
      'Understanding of social issues and policy',
      'Comfort with lower initial income',
      'Commitment to social impact and change',
    ],
    what_to_be_mindful_of: [
      'Initial income may be lower',
      'Field work can be challenging',
      'Impact work requires sustained commitment',
    ],
    how_it_can_evolve: [
      'Year 1: Orientation and exploration of social impact',
      'Year 2: Foundation building and deeper field exposure',
      'Year 3: Begin focused field work or policy research',
      'Year 3-4: NGO or policy positions',
    ],
    exploration_guidance: [
      'Volunteer with NGOs or community organizations',
      'Do field exposure and ground work',
      'Attend policy discussions and seminars',
      'Understand different social issues and approaches',
      'Talk to people in NGOs and policy organizations',
    ],
  },
  management_transition: {
    what_this_path_is: [
      'Pivoting through professional degrees like MBA or LLB',
      'Requires business skills and transition preparation',
      'Offers opportunities for management and leadership roles',
    ],
    who_usually_feels_comfortable: [
      'Students interested in business and management',
      'Those comfortable with analytical and operational tasks',
      'People who value growth and professional development',
    ],
    what_it_typically_demands: [
      'Business and management skills',
      'MBA or professional degree preparation',
      'Comfort with transition and learning curve',
      'Analytical and operational capabilities',
    ],
    what_to_be_mindful_of: [
      'MBA can be expensive',
      'Transition requires learning curve',
      'Management roles require business skills',
    ],
    how_it_can_evolve: [
      'Year 1: Orientation and exploration of business/management',
      'Year 2: Foundation building and skill development',
      'Year 3: Begin MBA preparation or applications',
      'Year 3-4: MBA program',
    ],
    exploration_guidance: [
      'Explore business and management fundamentals',
      'Take online business courses',
      'Join business clubs or societies',
      'Try business-related projects or internships',
      'Talk to MBA graduates and business professionals',
    ],
  },
};


