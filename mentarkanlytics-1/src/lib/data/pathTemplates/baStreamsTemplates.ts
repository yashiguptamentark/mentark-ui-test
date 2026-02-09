/**
 * PATH TEMPLATES FOR BA STREAMS
 * Psychology, Sociology, Political Science
 * Career paths across 3 years for each stream
 * 
 * NOTE: Per user request, these are templates only. Teammates working on analytics.
 */

import { type PathTemplate } from '@/lib/ai/careerPathGenerator';

// ==============================================================================
// BA PSYCHOLOGY TEMPLATES
// ==============================================================================

const baPsychologyY1Templates: PathTemplate[] = [
  {
    id: 'ba_psych_y1_clinical_exploration',
    path_id: 'ba_psych_y1_clinical_exploration',
    phase: 'Year 1',
    title: 'Clinical Psychology Exploration',
    name: 'The Therapist Path Discovery',
    icon: '🧠',
    gradient: 'from-blue-500 to-indigo-600',
    description: 'Explore clinical psychology. M.A → M.Phil/PhD → RCI license. Long path.',
    career_cluster_id: 'clinical_psychology',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹5-12 LPA (clinical practice), ₹20-50 LPA (senior/private)', years_to_peak: '10-15 years', success_rate_percent: 15, work_life_balance: 'moderate', job_security: 'medium'},
    eligibility: {},
  },
  {
    id: 'ba_psych_y1_io_psychology',
    path_id: 'ba_psych_y1_io_psychology',
    phase: 'Year 1',
    title: 'I/O Psychology Discovery',
    name: 'The Corporate HR Path',
    icon: '💼',
    gradient: 'from-purple-500 to-pink-600',
    description: 'Industrial/Organizational Psychology. HR analytics, talent management. Better pay.',
    career_cluster_id: 'io_psychology',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹6-12 LPA (initial), ₹20-40 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 25, work_life_balance: 'good', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'ba_psych_y1_counseling',
    path_id: 'ba_psych_y1_counseling',
    phase: 'Year 1',
    title: 'Counseling Psychology',
    name: 'The School/Career Counselor Path',
    icon: '🎓',
    gradient: 'from-green-500 to-emerald-600',
    description: 'School counseling, career counseling. M.A → Counseling diploma. Stable.',
    career_cluster_id: 'counseling_psychology',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true},
    outcomes: {peak_salary_range: '₹4-8 LPA (school), ₹10-18 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 30, work_life_balance: 'good', job_security: 'high'},
    eligibility: {},
  },
  {
    id: 'ba_psych_y1_research_academic',
    path_id: 'ba_psych_y1_research_academic',
    phase: 'Year 1',
    title: 'Research & Academia',
    name: 'The Professor Path',
    icon: '📚',
    gradient: 'from-orange-500 to-red-600',
    description: 'Academic research. M.A → M.Phil → PhD → NET → Professor. Long grind.',
    career_cluster_id: 'psychology_research',
    focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true},
    outcomes: {peak_salary_range: '₹6-10 LPA (assistant prof), ₹15-25 LPA (professor)', years_to_peak: '12-18 years', success_rate_percent: 10, work_life_balance: 'moderate', job_security: 'high'},
    eligibility: {},
  },
];

const baPsychologyY2Templates: PathTemplate[] = [
  // Similar structure for Year 2 - specialization phase
  {id: 'ba_psych_y2_clinical_track', path_id: 'ba_psych_y2_clinical_track', phase: 'Year 2', title: 'Clinical Psychology Track', name: 'M.A Preparation', icon: '🩺', gradient: 'from-blue-600 to-indigo-700', description: 'Prepare for M.A Clinical. Internships at hospitals. RCI-recognized programs crucial.', career_cluster_id: 'clinical_psychology', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹6-15 LPA (qualified), ₹25-60 LPA (private practice)', years_to_peak: '8-12 years', success_rate_percent: 12, work_life_balance: 'moderate', job_security: 'medium'}, eligibility: {}},
  {id: 'ba_psych_y2_io_hr_track', path_id: 'ba_psych_y2_io_hr_track', phase: 'Year 2', title: 'I/O Psychology + HR', name: 'Corporate Psychology Path', icon: '📊', gradient: 'from-purple-600 to-pink-700', description: 'Target M.A I/O Psych or MBA HR. Corporate roles. Better pay than clinical.', career_cluster_id: 'io_psychology', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹8-15 LPA (initial), ₹25-45 LPA (senior)', years_to_peak: '7-10 years', success_rate_percent: 20, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_psych_y2_counseling_track', path_id: 'ba_psych_y2_counseling_track', phase: 'Year 2', title: 'Counseling Track', name: 'School/Career Counseling Path', icon: '🎯', gradient: 'from-green-600 to-emerald-700', description: 'M.A Counseling Psych. School internships. Diploma programs. Stable career.', career_cluster_id: 'counseling_psychology', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹5-10 LPA (school), ₹12-22 LPA (senior)', years_to_peak: '7-10 years', success_rate_percent: 25, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_psych_y2_research_track', path_id: 'ba_psych_y2_research_track', phase: 'Year 2', title: 'Research Track', name: 'M.Phil/PhD Pursuit', icon: '🔬', gradient: 'from-orange-600 to-red-700', description: 'Prep for entrance exams (DU, JNU, TISS). Research papers crucial. Long academic path.', career_cluster_id: 'psychology_research', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹7-12 LPA (asst prof), ₹18-30 LPA (prof)', years_to_peak: '10-15 years', success_rate_percent: 8, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
];

const baPsychologyY3Templates: PathTemplate[] = [
  // Year 3 - Application/placement phase
  {id: 'ba_psych_y3_clinical_mphil', path_id: 'ba_psych_y3_clinical_mphil', phase: 'Year 3', title: 'Clinical M.Phil Route', name: 'RCI License Path', icon: '🏥', gradient: 'from-blue-700 to-indigo-800', description: 'M.A → M.Phil Clinical → RCI license → Private practice/hospital. 8-10 year journey.', career_cluster_id: 'clinical_psychology', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: false}, outcomes: {peak_salary_range: '₹8-18 LPA (qualified), ₹30-80 LPA (private)', years_to_peak: '6-10 years', success_rate_percent: 10, work_life_balance: 'moderate', job_security: 'medium'}, eligibility: {}},
  {id: 'ba_psych_y3_io_corporate', path_id: 'ba_psych_y3_io_corporate', phase: 'Year 3', title: 'I/O Corporate Role', name: 'HR Analytics/OD Path', icon: '💼', gradient: 'from-purple-700 to-pink-800', description: 'Join corporates directly or post-M.A. HR analytics, talent management. Best ROI.', career_cluster_id: 'io_psychology', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹10-18 LPA (initial), ₹30-55 LPA (senior)', years_to_peak: '6-9 years', success_rate_percent: 22, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_psych_y3_counselor_role', path_id: 'ba_psych_y3_counselor_role', phase: 'Year 3', title: 'Professional Counselor', name: 'School/Career Counseling Career', icon: '🎓', gradient: 'from-green-700 to-emerald-800', description: 'Start counseling practice. Schools, career centers. Stable, meaningful work.', career_cluster_id: 'counseling_psychology', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: false}, outcomes: {peak_salary_range: '₹6-12 LPA (school), ₹15-25 LPA (senior/private)', years_to_peak: '7-10 years', success_rate_percent: 28, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_psych_y3_phd_academia', path_id: 'ba_psych_y3_phd_academia', phase: 'Year 3', title: 'PhD & Academia', name: 'Professor Track', icon: '👨‍🏫', gradient: 'from-orange-700 to-red-800', description: 'PhD admission → Research → NET → Assistant Professor. Passion-driven, modest pay.', career_cluster_id: 'psychology_research', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: false}, outcomes: {peak_salary_range: '₹8-15 LPA (asst prof), ₹20-35 LPA (prof)', years_to_peak: '10-15 years', success_rate_percent: 7, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
];

// ==============================================================================
// BA SOCIOLOGY TEMPLATES (Similar structure)
// ==============================================================================

const baSociologyY1Templates: PathTemplate[] = [
  {id: 'ba_socio_y1_social_work', path_id: 'ba_socio_y1_social_work', phase: 'Year 1', title: 'Social Work Exploration', name: 'The NGO/Development Path', icon: '🤝', gradient: 'from-teal-500 to-cyan-600', description: 'NGO work, community development. MSW route. Meaningful but modest pay.', career_cluster_id: 'social_work', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹3-7 LPA (NGO), ₹10-18 LPA (senior/int\'l)', years_to_peak: '10-15 years', success_rate_percent: 25, work_life_balance: 'moderate', job_security: 'low'}, eligibility: {}},
  {id: 'ba_socio_y1_hr_corporate', path_id: 'ba_socio_y1_hr_corporate', phase: 'Year 1', title: 'Corporate HR Path', name: 'The Business Route', icon: '💼', gradient: 'from-blue-500 to-indigo-600', description: 'Pivot to HR/corporate roles. MBA HR route. Better financial prospects.', career_cluster_id: 'corporate_hr', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹6-12 LPA (initial), ₹20-40 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 30, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_socio_y1_research_academic', path_id: 'ba_socio_y1_research_academic', phase: 'Year 1', title: 'Research & Academia', name: 'The Professor Path', icon: '📚', gradient: 'from-purple-500 to-pink-600', description: 'M.A Sociology → M.Phil → PhD → NET → Professor. Academic career.', career_cluster_id: 'sociology_research', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹6-10 LPA (asst prof), ₹15-25 LPA (prof)', years_to_peak: '12-18 years', success_rate_percent: 12, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
  {id: 'ba_socio_y1_upsc_civil_services', path_id: 'ba_socio_y1_upsc_civil_services', phase: 'Year 1', title: 'UPSC Civil Services', name: 'The IAS/IPS Path', icon: '🏛️', gradient: 'from-orange-500 to-red-600', description: 'Sociology is popular optional for UPSC. IAS/IPS dream. Ultra-competitive.', career_cluster_id: 'civil_services', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹60k-1.5L/month (govt pay + perks)', years_to_peak: '15-20 years', success_rate_percent: 3, work_life_balance: 'poor', job_security: 'high'}, eligibility: {}},
];

const baSociologyY2Templates: PathTemplate[] = [
  {id: 'ba_socio_y2_msw_track', path_id: 'ba_socio_y2_msw_track', phase: 'Year 2', title: 'MSW Track', name: 'Social Work Specialization', icon: '🌍', gradient: 'from-teal-600 to-cyan-700', description: 'Master of Social Work. Field work, internships. NGO or government jobs.', career_cluster_id: 'social_work', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹4-8 LPA (NGO), ₹12-20 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 20, work_life_balance: 'moderate', job_security: 'low'}, eligibility: {}},
  {id: 'ba_socio_y2_mba_hr', path_id: 'ba_socio_y2_mba_hr', phase: 'Year 2', title: 'MBA HR Route', name: 'Corporate Transition', icon: '🎯', gradient: 'from-blue-600 to-indigo-700', description: 'Prepare for MBA HR. CAT/XAT focus. Corporate HR roles. Better pay than social work.', career_cluster_id: 'corporate_hr', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹8-15 LPA (post-MBA), ₹25-45 LPA (senior)', years_to_peak: '7-10 years', success_rate_percent: 25, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_socio_y2_ma_research', path_id: 'ba_socio_y2_ma_research', phase: 'Year 2', title: 'M.A Research Track', name: 'Academic Specialization', icon: '🔬', gradient: 'from-purple-600 to-pink-700', description: 'M.A Sociology from top schools (DU, JNU, TISS). Research focus. PhD path.', career_cluster_id: 'sociology_research', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹7-12 LPA (asst prof), ₹18-30 LPA (prof)', years_to_peak: '10-15 years', success_rate_percent: 10, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
  {id: 'ba_socio_y2_upsc_prep', path_id: 'ba_socio_y2_upsc_prep', phase: 'Year 2', title: 'UPSC Preparation', name: 'Civil Services Grind', icon: '📚', gradient: 'from-orange-600 to-red-700', description: 'Sociology optional. Full-time UPSC prep. 2-3 attempts realistic. High-risk, high-reward.', career_cluster_id: 'civil_services', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹80k-2L/month (IAS/IPS)', years_to_peak: '12-18 years', success_rate_percent: 2, work_life_balance: 'poor', job_security: 'high'}, eligibility: {}},
];

const baSociologyY3Templates: PathTemplate[] = [
  {id: 'ba_socio_y3_social_worker', path_id: 'ba_socio_y3_social_worker', phase: 'Year 3', title: 'Professional Social Worker', name: 'Development Sector Career', icon: '🌱', gradient: 'from-teal-700 to-cyan-800', description: 'Join NGOs, UN agencies, government programs. Meaningful but financially modest.', career_cluster_id: 'social_work', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: true, pivot_options: false}, outcomes: {peak_salary_range: '₹5-10 LPA (NGO), ₹15-25 LPA (int\'l orgs)', years_to_peak: '8-12 years', success_rate_percent: 22, work_life_balance: 'moderate', job_security: 'low'}, eligibility: {}},
  {id: 'ba_socio_y3_corporate_hr_role', path_id: 'ba_socio_y3_corporate_hr_role', phase: 'Year 3', title: 'Corporate HR Role', name: 'Business Career', icon: '💼', gradient: 'from-blue-700 to-indigo-800', description: 'HR roles in corporates. Post-MBA or direct placement. Best financial outcome.', career_cluster_id: 'corporate_hr', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: false}, outcomes: {peak_salary_range: '₹10-18 LPA (initial), ₹30-55 LPA (senior)', years_to_peak: '6-10 years', success_rate_percent: 28, work_life_balance: 'good', job_security: 'high'}, eligibility: {}},
  {id: 'ba_socio_y3_phd_academia', path_id: 'ba_socio_y3_phd_academia', phase: 'Year 3', title: 'PhD & Academia', name: 'Professor Career', icon: '👨‍🏫', gradient: 'from-purple-700 to-pink-800', description: 'PhD in Sociology → Research → NET → Professor. Long academic journey.', career_cluster_id: 'sociology_research', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: false}, outcomes: {peak_salary_range: '₹8-15 LPA (asst prof), ₹20-35 LPA (prof)', years_to_peak: '10-15 years', success_rate_percent: 8, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
  {id: 'ba_socio_y3_upsc_final_push', path_id: 'ba_socio_y3_upsc_final_push', phase: 'Year 3', title: 'UPSC Final Push', name: 'IAS/IPS Dream', icon: '🏆', gradient: 'from-orange-700 to-red-800', description: 'Graduate → Full-time UPSC prep. 2-3 attempts. All or nothing approach.', career_cluster_id: 'civil_services', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹1-2.5L/month (IAS)', years_to_peak: '10-15 years', success_rate_percent: 1, work_life_balance: 'poor', job_security: 'high'}, eligibility: {}},
];

// ==============================================================================
// BA POLITICAL SCIENCE TEMPLATES
// ==============================================================================

const baPoliticalScienceY1Templates: PathTemplate[] = [
  {id: 'ba_polsci_y1_upsc_exploration', path_id: 'ba_polsci_y1_upsc_exploration', phase: 'Year 1', title: 'UPSC Exploration', name: 'The Civil Services Dream', icon: '🏛️', gradient: 'from-red-500 to-orange-600', description: 'PolSci is most popular UPSC optional. IAS/IPS/IFS dream. Ultra-competitive.', career_cluster_id: 'civil_services', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹80k-2L/month (IAS/IPS)', years_to_peak: '12-18 years', success_rate_percent: 3, work_life_balance: 'poor', job_security: 'high'}, eligibility: {}},
  {id: 'ba_polsci_y1_law_pivot', path_id: 'ba_polsci_y1_law_pivot', phase: 'Year 1', title: 'Law School Pivot', name: 'The Legal Career Route', icon: '⚖️', gradient: 'from-indigo-500 to-purple-600', description: 'BA → LLB. 3-year law program. Litigation or corporate law. Good earnings.', career_cluster_id: 'law', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹8-15 LPA (initial), ₹30-80 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 20, work_life_balance: 'poor', job_security: 'medium'}, eligibility: {}},
  {id: 'ba_polsci_y1_journalism_media', path_id: 'ba_polsci_y1_journalism_media', phase: 'Year 1', title: 'Journalism & Media', name: 'The Political Reporter Path', icon: '📰', gradient: 'from-blue-500 to-cyan-600', description: 'Political journalism, policy analysis. Media houses, think tanks.', career_cluster_id: 'journalism_media', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹4-10 LPA (journalist), ₹15-30 LPA (senior editor)', years_to_peak: '10-15 years', success_rate_percent: 18, work_life_balance: 'poor', job_security: 'low'}, eligibility: {}},
  {id: 'ba_polsci_y1_research_academic', path_id: 'ba_polsci_y1_research_academic', phase: 'Year 1', title: 'Research & Academia', name: 'The Professor Path', icon: '📚', gradient: 'from-green-500 to-emerald-600', description: 'M.A PolSci → M.Phil → PhD → NET → Professor. Academic career.', career_cluster_id: 'polsci_research', focus_areas: {financial_reality: true, timeline_urgency: false, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹6-10 LPA (asst prof), ₹15-25 LPA (prof)', years_to_peak: '12-18 years', success_rate_percent: 10, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
];

const baPoliticalScienceY2Templates: PathTemplate[] = [
  {id: 'ba_polsci_y2_upsc_prep', path_id: 'ba_polsci_y2_upsc_prep', phase: 'Year 2', title: 'UPSC Preparation', name: 'Civil Services Focus', icon: '📚', gradient: 'from-red-600 to-orange-700', description: 'PolSci optional preparation. Prelims + Mains strategy. Coaching or self-study.', career_cluster_id: 'civil_services', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹1-2.5L/month (IAS)', years_to_peak: '10-15 years', success_rate_percent: 2, work_life_balance: 'poor', job_security: 'high'}, eligibility: {}},
  {id: 'ba_polsci_y2_llb_track', path_id: 'ba_polsci_y2_llb_track', phase: 'Year 2', title: 'LLB Track', name: 'Law School Preparation', icon: '⚖️', gradient: 'from-indigo-600 to-purple-700', description: 'CLAT/other law entrance prep. 3-year LLB after graduation. Corporate or litigation.', career_cluster_id: 'law', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹10-18 LPA (initial), ₹40-1Cr (senior)', years_to_peak: '7-12 years', success_rate_percent: 18, work_life_balance: 'poor', job_security: 'medium'}, eligibility: {}},
  {id: 'ba_polsci_y2_political_journalism', path_id: 'ba_polsci_y2_political_journalism', phase: 'Year 2', title: 'Political Journalism', name: 'Parliamentary Reporter Path', icon: '🎙️', gradient: 'from-blue-600 to-cyan-700', description: 'Internships at news channels, newspapers. Parliamentary/political reporting.', career_cluster_id: 'journalism_media', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: false, pivot_options: true}, outcomes: {peak_salary_range: '₹5-12 LPA (journalist), ₹18-35 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 15, work_life_balance: 'poor', job_security: 'low'}, eligibility: {}},
  {id: 'ba_polsci_y2_ma_research', path_id: 'ba_polsci_y2_ma_research', phase: 'Year 2', title: 'M.A Research Track', name: 'Academic Specialization', icon: '🔬', gradient: 'from-green-600 to-emerald-700', description: 'M.A PolSci from JNU, DU. Research focus. Think tanks, PhD path.', career_cluster_id: 'polsci_research', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹7-12 LPA (asst prof), ₹18-30 LPA (prof)', years_to_peak: '10-15 years', success_rate_percent: 8, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
];

const baPoliticalScienceY3Templates: PathTemplate[] = [
  {id: 'ba_polsci_y3_upsc_final_push', path_id: 'ba_polsci_y3_upsc_final_push', phase: 'Year 3', title: 'UPSC Final Push', name: 'IAS/IPS/IFS Dream', icon: '🏆', gradient: 'from-red-700 to-orange-800', description: 'Graduate → Full-time UPSC. 2-3 attempts. All-or-nothing. 0.1% success rate.', career_cluster_id: 'civil_services', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: true}, outcomes: {peak_salary_range: '₹1.5-3L/month (IAS)', years_to_peak: '8-12 years', success_rate_percent: 1, work_life_balance: 'poor', job_security: 'high'}, eligibility: {}},
  {id: 'ba_polsci_y3_law_school', path_id: 'ba_polsci_y3_law_school', phase: 'Year 3', title: 'Law School Journey', name: 'LLB + Practice/Corporate', icon: '⚖️', gradient: 'from-indigo-700 to-purple-800', description: '3-year LLB → Litigation or corporate law. Financial upside, long hours.', career_cluster_id: 'law', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: false, pivot_options: false}, outcomes: {peak_salary_range: '₹12-25 LPA (initial), ₹50-1.5Cr (senior)', years_to_peak: '6-12 years', success_rate_percent: 15, work_life_balance: 'poor', job_security: 'medium'}, eligibility: {}},
  {id: 'ba_polsci_y3_media_career', path_id: 'ba_polsci_y3_media_career', phase: 'Year 3', title: 'Media Career', name: 'Political Correspondent', icon: '📺', gradient: 'from-blue-700 to-cyan-800', description: 'Join news channels, newspapers. Political beat. Modest pay but influential.', career_cluster_id: 'journalism_media', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: false, skill_gaps: true, mental_health: false, family_pressure: true, pivot_options: false}, outcomes: {peak_salary_range: '₹6-15 LPA (journalist), ₹20-40 LPA (senior)', years_to_peak: '8-12 years', success_rate_percent: 12, work_life_balance: 'poor', job_security: 'low'}, eligibility: {}},
  {id: 'ba_polsci_y3_phd_academia', path_id: 'ba_polsci_y3_phd_academia', phase: 'Year 3', title: 'PhD & Academia', name: 'Professor Career', icon: '👨‍🏫', gradient: 'from-green-700 to-emerald-800', description: 'PhD in PolSci → NET → Assistant Professor. Academic research career.', career_cluster_id: 'polsci_research', focus_areas: {financial_reality: true, timeline_urgency: true, competitive_positioning: true, skill_gaps: true, mental_health: true, family_pressure: true, pivot_options: false}, outcomes: {peak_salary_range: '₹8-15 LPA (asst prof), ₹20-35 LPA (prof)', years_to_peak: '10-15 years', success_rate_percent: 7, work_life_balance: 'moderate', job_security: 'high'}, eligibility: {}},
];

// ==============================================================================
// EXPORT FUNCTIONS
// ==============================================================================

export function getPathTemplatesForBAStreams(stream: string, year: number): PathTemplate[] {
  if (stream === 'PSYCHOLOGY') {
    if (year === 1) return baPsychologyY1Templates;
    if (year === 2) return baPsychologyY2Templates;
    if (year === 3) return baPsychologyY3Templates;
  } else if (stream === 'SOCIOLOGY') {
    if (year === 1) return baSociologyY1Templates;
    if (year === 2) return baSociologyY2Templates;
    if (year === 3) return baSociologyY3Templates;
  } else if (stream === 'POLITICAL_SCIENCE') {
    if (year === 1) return baPoliticalScienceY1Templates;
    if (year === 2) return baPoliticalScienceY2Templates;
    if (year === 3) return baPoliticalScienceY3Templates;
  }
  return [];
}

export function getBAStreamPathTemplateById(stream: string, pathId: string, year: number): PathTemplate | null {
  const templates = getPathTemplatesForBAStreams(stream, year);
  return templates.find(t => t.path_id === pathId) || null;
}

