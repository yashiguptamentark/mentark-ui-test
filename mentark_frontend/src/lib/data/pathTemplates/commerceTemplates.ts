/**
 * PATH TEMPLATES FOR COMMERCE (B.Com)
 * Career paths for Commerce students across 3 years
 * Focus: CA, CS, Banking/Finance, MBA Preparation, Government Jobs
 */

import { type PathTemplate } from '@/lib/ai/careerPathGenerator';

const commerceY1Templates: PathTemplate[] = [
  {
    id: 'commerce_y1_ca_foundation',
    path_id: 'commerce_y1_ca_foundation',
    phase: 'Year 1',
    title: 'CA Foundation Path',
    name: 'The Chartered Accountant Route',
    icon: '📊',
    gradient: 'from-blue-500 to-indigo-600',
    description: 'CA Foundation → Intermediate → Final. Long grind, huge reward. Elite profession.',
    career_cluster_id: 'professional_certification',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹8-15 LPA (newly qualified), ₹30-1Cr+ (practice)', years_to_peak: '10-15 years', success_rate_percent: 8, work_life_balance: 'poor', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y1_cs_foundation',
    path_id: 'commerce_y1_cs_foundation',
    phase: 'Year 1',
    title: 'CS Foundation Path',
    name: 'The Company Secretary Route',
    icon: '⚖️',
    gradient: 'from-purple-500 to-pink-600',
    description: 'Company Secretary. Corporate law, compliance. Less brutal than CA, still respected.',
    career_cluster_id: 'professional_certification',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹6-12 LPA (newly qualified), ₹20-40 LPA (senior)', years_to_peak: '10-12 years', success_rate_percent: 15, work_life_balance: 'moderate', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y1_banking_finance',
    path_id: 'commerce_y1_banking_finance',
    phase: 'Year 1',
    title: 'Banking & Finance Path',
    name: 'The Financial Services Route',
    icon: '🏦',
    gradient: 'from-green-500 to-emerald-600',
    description: 'Banking exams (IBPS, SBI), financial analyst roles. Stable career.',
    career_cluster_id: 'banking_finance',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹5-10 LPA (bank), ₹15-30 LPA (finance)', years_to_peak: '10-15 years', success_rate_percent: 25, work_life_balance: 'good', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y1_mba_prep',
    path_id: 'commerce_y1_mba_prep',
    phase: 'Year 1',
    title: 'MBA Preparation Path',
    name: 'The Management Education Route',
    icon: '🎓',
    gradient: 'from-orange-500 to-red-600',
    description: 'Target top MBA (IIM, XLRI). B.Com → Work experience → MBA → Corporate leadership.',
    career_cluster_id: 'management_education',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹6-10 LPA (B.Com), ₹20-40 LPA (post-MBA)', years_to_peak: '7-10 years', success_rate_percent: 20, work_life_balance: 'moderate', job_security: 'medium'},
    eligibility: {},
  },
];

const commerceY2Templates: PathTemplate[] = [
  {
    id: 'commerce_y2_ca_intermediate',
    path_id: 'commerce_y2_ca_intermediate',
    phase: 'Year 2',
    title: 'CA Intermediate Track',
    name: 'The CA Grind Continues',
    icon: '📚',
    gradient: 'from-blue-600 to-indigo-700',
    description: 'CA Inter exams. Articleship starts. 60-70 hour weeks. This is the filter.',
    career_cluster_id: 'professional_certification',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true},
    outcomes: {peak_salary_range: '₹10-18 LPA (qualified), ₹40-1.5Cr (senior/practice)', years_to_peak: '8-12 years', success_rate_percent: 5, work_life_balance: 'poor', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y2_cs_executive',
    path_id: 'commerce_y2_cs_executive',
    phase: 'Year 2',
    title: 'CS Executive Track',
    name: 'The CS Journey',
    icon: '📋',
    gradient: 'from-purple-600 to-pink-700',
    description: 'CS Executive exams. Training starts. More balanced than CA.',
    career_cluster_id: 'professional_certification',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹8-15 LPA (qualified), ₹25-50 LPA (senior)', years_to_peak: '8-10 years', success_rate_percent: 12, work_life_balance: 'moderate', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y2_banking_specialist',
    path_id: 'commerce_y2_banking_specialist',
    phase: 'Year 2',
    title: 'Banking Specialist Track',
    name: 'The Bank Exam Focus',
    icon: '🏦',
    gradient: 'from-green-600 to-emerald-700',
    description: 'Focus on IBPS PO, SBI PO. Private banking (HDFC, ICICI). Good work-life balance.',
    career_cluster_id: 'banking_finance',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹6-12 LPA (PO), ₹20-35 LPA (manager)', years_to_peak: '10-12 years', success_rate_percent: 20, work_life_balance: 'good', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y2_financial_analyst',
    path_id: 'commerce_y2_financial_analyst',
    phase: 'Year 2',
    title: 'Financial Analyst Path',
    name: 'The Corporate Finance Route',
    icon: '💼',
    gradient: 'from-teal-600 to-cyan-700',
    description: 'Join corporates as financial analyst. FP&A, equity research. CFA helps.',
    career_cluster_id: 'banking_finance',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹8-15 LPA (initial), ₹25-45 LPA (senior)', years_to_peak: '7-10 years', success_rate_percent: 18, work_life_balance: 'moderate', job_security: 'medium'},
    eligibility: {},
  },
];

const commerceY3Templates: PathTemplate[] = [
  {
    id: 'commerce_y3_ca_final',
    path_id: 'commerce_y3_ca_final',
    phase: 'Year 3',
    title: 'CA Final Push',
    name: 'The Final CA Grind',
    icon: '🏆',
    gradient: 'from-blue-700 to-indigo-800',
    description: 'CA Final exams. Last 2 years of articleship. Then freedom (and big salary).',
    career_cluster_id: 'professional_certification',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: false},
    outcomes: {peak_salary_range: '₹12-20 LPA (qualified), ₹50-2Cr (senior)', years_to_peak: '6-10 years', success_rate_percent: 3, work_life_balance: 'poor', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y3_cs_professional',
    path_id: 'commerce_y3_cs_professional',
    phase: 'Year 3',
    title: 'CS Professional Track',
    name: 'The CS Qualification',
    icon: '🎖️',
    gradient: 'from-purple-700 to-pink-800',
    description: 'CS Professional exams. Qualify by age 24-25. Corporate compliance roles.',
    career_cluster_id: 'professional_certification',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: false},
    outcomes: {peak_salary_range: '₹10-18 LPA (qualified), ₹30-60 LPA (senior)', years_to_peak: '7-10 years', success_rate_percent: 10, work_life_balance: 'moderate', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y3_bank_manager',
    path_id: 'commerce_y3_bank_manager',
    phase: 'Year 3',
    title: 'Bank Manager Track',
    name: 'The Banking Career',
    icon: '🏦',
    gradient: 'from-green-700 to-emerald-800',
    description: 'Join as PO → Branch Manager → Senior Manager. Government or private banking.',
    career_cluster_id: 'banking_finance',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: false},
    outcomes: {peak_salary_range: '₹8-15 LPA (PO), ₹25-45 LPA (senior manager)', years_to_peak: '10-15 years', success_rate_percent: 18, work_life_balance: 'good', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'commerce_y3_corporate_finance',
    path_id: 'commerce_y3_corporate_finance',
    phase: 'Year 3',
    title: 'Corporate Finance Path',
    name: 'The Finance Leadership Route',
    icon: '💼',
    gradient: 'from-orange-700 to-red-800',
    description: 'Campus placement → Finance roles → MBA (optional) → CFO track.',
    career_cluster_id: 'banking_finance',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹10-18 LPA (initial), ₹35-70 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 15, work_life_balance: 'moderate', job_security: 'medium'},
    eligibility: {},
  },
  {
    id: 'commerce_y3_mba_route',
    path_id: 'commerce_y3_mba_route',
    phase: 'Year 3',
    title: 'MBA Route',
    name: 'The Management Education Path',
    icon: '🎓',
    gradient: 'from-indigo-700 to-purple-800',
    description: 'B.Com → Work 1-2 years → Top MBA → Finance/Consulting roles.',
    career_cluster_id: 'management_education',
    focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: false},
    outcomes: {peak_salary_range: '₹8-12 LPA (B.Com), ₹25-50 LPA (post-MBA)', years_to_peak: '7-12 years', success_rate_percent: 18, work_life_balance: 'moderate', job_security: 'medium'},
    eligibility: {},
  },
];

export function getPathTemplatesForCommerce(year: number): PathTemplate[] {
  if (year === 1) return commerceY1Templates;
  if (year === 2) return commerceY2Templates;
  if (year === 3) return commerceY3Templates;
  return [];
}

export function getCommercePathTemplateById(pathId: string, year: number): PathTemplate | null {
  const templates = getPathTemplatesForCommerce(year);
  return templates.find(t => t.path_id === pathId) || null;
}

