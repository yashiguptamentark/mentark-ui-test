/**
 * PATH TEMPLATES FOR BBA
 * 
 * Career paths for BBA students across 3 years
 * Focus: Corporate, Entrepreneurial, Finance, Marketing specializations
 */

import { type PathTemplate } from '@/lib/ai/careerPathGenerator';

// ==============================================================================
// YEAR 1 PATH TEMPLATES (Exploration Phase)
// ==============================================================================

const bbaY1Templates: PathTemplate[] = [
  {
    id: 'bba_y1_corporate_foundation',
    path_id: 'bba_y1_corporate_foundation',
    phase: 'Year 1',
    title: 'Corporate Foundation Path',
    name: 'The Traditional Management Route',
    icon: '🏢',
    gradient: 'from-blue-500 to-indigo-600',
    description: 'Aim for top corporate roles via campus placement. Traditional MBA route after BBA.',
    career_cluster_id: 'corporate_management',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: false, // Year 1 = exploratory
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹8-15 LPA (BBA), ₹20-40 LPA (post-MBA)',
      years_to_peak: '5-8 years',
      success_rate_percent: 25,
      work_life_balance: 'moderate',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y1_entrepreneurial_exploration',
    path_id: 'bba_y1_entrepreneurial_exploration',
    phase: 'Year 1',
    title: 'Entrepreneurial Exploration',
    name: 'The Startup Mindset Path',
    icon: '🚀',
    gradient: 'from-purple-500 to-pink-600',
    description: 'Explore startup ecosystem. Build projects, learn by doing. MBA optional.',
    career_cluster_id: 'entrepreneurship',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: false,
      competitive_positioning: false,
      skill_gaps: true,
      mental_health: true,
      family_pressure: true,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: 'Variable (₹0-₹50L+ if successful)',
      years_to_peak: '3-10 years',
      success_rate_percent: 5,
      work_life_balance: 'poor',
      job_security: 'low',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y1_finance_orientation',
    path_id: 'bba_y1_finance_orientation',
    phase: 'Year 1',
    title: 'Finance Orientation',
    name: 'The Numbers & Analysis Path',
    icon: '💰',
    gradient: 'from-green-500 to-emerald-600',
    description: 'Focus on finance specialization. CFA/FRM route. Investment banking aspirations.',
    career_cluster_id: 'finance_banking',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: false,
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹15-30 LPA (after certifications)',
      years_to_peak: '5-7 years',
      success_rate_percent: 15,
      work_life_balance: 'moderate',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y1_marketing_discovery',
    path_id: 'bba_y1_marketing_discovery',
    phase: 'Year 1',
    title: 'Marketing Discovery',
    name: 'The Brand & Communication Path',
    icon: '📱',
    gradient: 'from-orange-500 to-red-600',
    description: 'Explore marketing & branding. Digital marketing focus. Creative + analytical.',
    career_cluster_id: 'marketing_branding',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: false,
      competitive_positioning: false,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹8-20 LPA',
      years_to_peak: '5-8 years',
      success_rate_percent: 20,
      work_life_balance: 'moderate',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
];

// ==============================================================================
// YEAR 2 PATH TEMPLATES (Specialization Phase)
// ==============================================================================

const bbaY2Templates: PathTemplate[] = [
  {
    id: 'bba_y2_management_trainee',
    path_id: 'bba_y2_management_trainee',
    phase: 'Year 2',
    title: 'Management Trainee Route',
    name: 'The Fast-Track Corporate Path',
    icon: '🎯',
    gradient: 'from-blue-600 to-indigo-700',
    description: 'Target management trainee programs. 2-year training, then manager role.',
    career_cluster_id: 'corporate_management',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true, // Placement prep needed
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹15-30 LPA (by age 27-28)',
      years_to_peak: '5-7 years',
      success_rate_percent: 20,
      work_life_balance: 'moderate',
      job_security: 'high',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y2_startup_operator',
    path_id: 'bba_y2_startup_operator',
    phase: 'Year 2',
    title: 'Startup Operator',
    name: 'The High-Risk, High-Learning Path',
    icon: '⚡',
    gradient: 'from-purple-600 to-pink-700',
    description: 'Join early-stage startup (10-50 employees). Wear multiple hats. Learn fast.',
    career_cluster_id: 'entrepreneurship',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: false,
      skill_gaps: true,
      mental_health: true,
      family_pressure: true,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹5-12 LPA (initial), ₹20-40 LPA (if startup scales)',
      years_to_peak: '4-6 years',
      success_rate_percent: 10,
      work_life_balance: 'poor',
      job_security: 'low',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y2_financial_analyst',
    path_id: 'bba_y2_financial_analyst',
    phase: 'Year 2',
    title: 'Financial Analyst Route',
    name: 'The Numbers-Driven Path',
    icon: '📊',
    gradient: 'from-green-600 to-emerald-700',
    description: 'Join banking/finance companies as analyst. CFA Level 1 in parallel.',
    career_cluster_id: 'finance_banking',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹20-40 LPA (with CFA)',
      years_to_peak: '6-8 years',
      success_rate_percent: 15,
      work_life_balance: 'moderate',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y2_digital_marketing',
    path_id: 'bba_y2_digital_marketing',
    phase: 'Year 2',
    title: 'Digital Marketing Specialist',
    name: 'The Modern Marketing Path',
    icon: '🎨',
    gradient: 'from-orange-600 to-red-700',
    description: 'Focus on digital marketing (SEO, SEM, social media). Agency or in-house.',
    career_cluster_id: 'marketing_branding',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: false,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹12-25 LPA',
      years_to_peak: '5-7 years',
      success_rate_percent: 25,
      work_life_balance: 'moderate',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
];

// ==============================================================================
// YEAR 3 PATH TEMPLATES (Placement Phase)
// ==============================================================================

const bbaY3Templates: PathTemplate[] = [
  {
    id: 'bba_y3_corporate_manager',
    path_id: 'bba_y3_corporate_manager',
    phase: 'Year 3',
    title: 'Corporate Manager Track',
    name: 'The Stable Career Path',
    icon: '👔',
    gradient: 'from-blue-700 to-indigo-800',
    description: 'Campus placement → Corporate job → MBA after 2-3 years → Manager role.',
    career_cluster_id: 'corporate_management',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true, // Placement season!
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: true,
      family_pressure: true,
      pivot_options: false, // Last chance decisions
    },
    
    outcomes: {
      peak_salary_range: '₹8-15 LPA (BBA), ₹25-50 LPA (post-MBA)',
      years_to_peak: '7-10 years',
      success_rate_percent: 30,
      work_life_balance: 'moderate',
      job_security: 'high',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y3_startup_founder',
    path_id: 'bba_y3_startup_founder',
    phase: 'Year 3',
    title: 'Startup Founder Path',
    name: 'The All-In Entrepreneurial Bet',
    icon: '🔥',
    gradient: 'from-purple-700 to-pink-800',
    description: 'Skip placements. Start your own venture. Fundraise or bootstrap.',
    career_cluster_id: 'entrepreneurship',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: false,
      skill_gaps: true,
      mental_health: true,
      family_pressure: true,
      pivot_options: true, // Can pivot if fails
    },
    
    outcomes: {
      peak_salary_range: 'Variable (₹0 to ₹1Cr+ if successful)',
      years_to_peak: '3-10 years',
      success_rate_percent: 3,
      work_life_balance: 'poor',
      job_security: 'low',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y3_investment_banking',
    path_id: 'bba_y3_investment_banking',
    phase: 'Year 3',
    title: 'Investment Banking Route',
    name: 'The High-Pressure, High-Reward Path',
    icon: '💼',
    gradient: 'from-green-700 to-emerald-800',
    description: 'Target IB analyst roles. CFA pursuit. 70-80 hour weeks. Big money.',
    career_cluster_id: 'finance_banking',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: true,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹15-25 LPA (analyst), ₹40-80 LPA (associate)',
      years_to_peak: '5-8 years',
      success_rate_percent: 10,
      work_life_balance: 'poor',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y3_brand_manager',
    path_id: 'bba_y3_brand_manager',
    phase: 'Year 3',
    title: 'Brand Manager Track',
    name: 'The Creative + Strategic Path',
    icon: '🎯',
    gradient: 'from-orange-700 to-red-800',
    description: 'Join FMCG/consumer brands. Brand management trainee → Assistant brand manager.',
    career_cluster_id: 'marketing_branding',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: false,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹10-18 LPA (initial), ₹25-45 LPA (senior)',
      years_to_peak: '7-10 years',
      success_rate_percent: 20,
      work_life_balance: 'moderate',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
  
  {
    id: 'bba_y3_consulting_path',
    path_id: 'bba_y3_consulting_path',
    phase: 'Year 3',
    title: 'Consulting Path',
    name: 'The Problem-Solving Generalist',
    icon: '🧩',
    gradient: 'from-indigo-700 to-purple-800',
    description: 'Join consulting firms (Big 4, boutique). Travel, presentations, client work.',
    career_cluster_id: 'consulting',
    
    focus_areas: {
      financial_reality: true,
      timeline_urgency: true,
      competitive_positioning: true,
      skill_gaps: true,
      mental_health: true,
      family_pressure: false,
      pivot_options: true,
    },
    
    outcomes: {
      peak_salary_range: '₹8-15 LPA (analyst), ₹20-40 LPA (consultant)',
      years_to_peak: '6-8 years',
      success_rate_percent: 15,
      work_life_balance: 'poor',
      job_security: 'medium',
    },
    
    eligibility: {},
  },
];

// ==============================================================================
// EXPORT FUNCTIONS
// ==============================================================================

export function getPathTemplatesForBBA(year: number): PathTemplate[] {
  if (year === 1) return bbaY1Templates;
  if (year === 2) return bbaY2Templates;
  if (year === 3) return bbaY3Templates;
  return [];
}

export function getBBAPathTemplateById(pathId: string, year: number): PathTemplate | null {
  const templates = getPathTemplatesForBBA(year);
  return templates.find(t => t.path_id === pathId) || null;
}

