/**
 * BA SOCIOLOGY YEAR 3 - SIMULATION CONTENT
 * 
 * Year 3 context: Decision support and transition readiness.
 * Final year applications, entrance exams, and post-graduation planning.
 */

import { BASocY3CategoryId, BASocY3Simulation } from './types';

// ============================================================================
// MSW APPLICATION
// ============================================================================

const MSW_APPLICATION_SIMULATION: BASocY3Simulation = {
  category_id: 'msw_application',
  title: 'MSW Application — Final Push',
  
  slides: [
    {
      year_range: 'Year 3 (Now)',
      title: 'Application and Entrance Year',
      content: 'This is it — TISSNET, DU entrance, and interviews. Your fieldwork, academic record, and clarity about specialization will be tested. Preparation now, execution soon.',
    },
    {
      year_range: 'Post-Selection',
      title: 'MSW Program (if selected)',
      content: 'If selected, 2-year intensive program. Concurrent fieldwork, block placements, specialization. This transforms you from sociology student to professional social worker.',
    },
    {
      year_range: 'Alternative Path',
      title: 'If Not Selected',
      content: 'If top programs don\'t work out, backup activates: M.A Sociology, state MSW programs, direct NGO entry, or reapplication next year with work experience.',
    },
    {
      year_range: 'Post-MSW',
      title: 'Career Entry',
      content: 'MSW opens doors: NGOs, government schemes, CSR, international organizations. Entry salaries ₹4-6 LPA, growing with specialization and experience.',
    },
    {
      year_range: 'Long-term',
      title: 'Career Growth',
      content: 'Program management, policy roles, international organizations. Senior positions ₹12-25 LPA. Impact deepens over career.',
    },
  ],
  
  decision_phase: {
    title: 'Final MSW Decision',
    activities: [
      'Confirm MSW specialization choice',
      'Finalize target programs list',
      'Complete fieldwork documentation',
      'Build backup plan',
    ],
    goals: [
      'Clear about why MSW over other paths',
      'Target programs identified (primary and backup)',
      'Fieldwork narrative ready for interviews',
    ],
    challenges: [
      'Last-minute doubts about MSW vs. other paths',
      'Competition anxiety',
      'Family pressure about outcomes',
    ],
  },
  
  application_phase: {
    title: 'MSW Applications',
    activities: [
      'Complete TISSNET registration and preparation',
      'Submit DU and other program applications',
      'Prepare GD/interview responses',
      'Gather recommendation letters',
    ],
    goals: [
      'All applications submitted on time',
      'Interview preparation complete',
      'Fieldwork portfolio ready to share',
    ],
    challenges: [
      'Managing multiple application deadlines',
      'Interview anxiety',
      'Waiting period stress',
    ],
  },
  
  preparation_phase: {
    title: 'Entrance Preparation',
    activities: [
      'TISSNET preparation (GK, English, reasoning)',
      'DU entrance syllabus completion',
      'Mock interviews and GD practice',
      'Fieldwork reflection documentation',
    ],
    goals: [
      'TISSNET ready by exam date',
      'DU entrance syllabus covered',
      'Interview confident and articulate',
    ],
    challenges: [
      'Balancing entrance prep with BA finals',
      'Maintaining confidence despite competition',
      'Physical and mental stamina',
    ],
  },
  
  transition_phase: {
    title: 'Post-Results Transition',
    activities: [
      'Analyze results and secure admission',
      'If not selected, activate backup',
      'Plan financially for MSW years',
      'Connect with incoming batch',
    ],
    goals: [
      'Clear next step (MSW or backup)',
      'Financial planning done',
      'Mental preparation for transition',
    ],
    challenges: [
      'Dealing with rejection if it happens',
      'Financial arrangements for MSW',
      'Leaving comfort zone',
    ],
  },
  
  year3_action_items: [
    'Complete TISSNET preparation',
    'Submit all MSW applications',
    'Practice GD and interviews',
    'Complete BA with strong grades',
    'Finalize backup plan',
  ],
  
  entrance_preparation: [
    'TISSNET: GK, English, quantitative reasoning',
    'DU: Sociology concepts, social work basics',
    'Interview: Fieldwork experience, specialization clarity',
    'GD: Current social issues, articulation',
  ],
  
  application_checklist: [
    'TISSNET registration and fee payment',
    'DU online application',
    'Fieldwork certificates and documentation',
    'Recommendation letters from supervisors',
    'Statement of Purpose (if required)',
  ],
  
  backup_preparation: [
    'Research state MSW programs as backup',
    'Consider M.A Sociology applications',
    'Explore direct NGO entry options',
    'Plan for reapplication strategy',
  ],
  
  parent_conversation: {
    title: 'Year 3 Conversation — MSW Application',
    key_points: [
      'Applications happening now — this is execution phase',
      'TISS is highly competitive but not the only option',
      'Strong fieldwork experience built over 3 years',
      'Clear backup plan if top programs don\'t work',
      'MSW is professional degree leading to real career',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Get into TISS or top program',
      'Specialize in preferred area',
      'Strong placements into good organization',
      'Impact-driven career begins',
    ],
    reality_check: [
      'TISS acceptance rate is ~5%',
      'Other programs are also good options',
      'Entry salaries are modest (₹4-6 LPA)',
      'Impact takes years to become visible',
    ],
    timeline_expectations: 'Results: March-May. MSW starts: June-July. Career entry: 2 years from now.',
  },
  
  pivot_points: {
    title: 'If MSW Doesn\'t Work Out',
    common_pivots: [
      'M.A Sociology + later MSW or direct practice',
      'Direct NGO entry and learn on job',
      'State university MSW programs',
      'Gap year with fieldwork then reapply',
    ],
    leverage_points: [
      'Fieldwork experience is valuable regardless',
      'M.A gives academic credentials',
      'Work experience strengthens next year\'s application',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if I don\'t get into TISS?',
      answer: 'TISS is one option, not the only one. DU, Christ, JMI, state universities all have good MSW programs. Your fieldwork and clarity matter more than brand. Many successful social workers didn\'t go to TISS.',
    },
    {
      question: 'Should I take a gap year to strengthen application?',
      answer: 'Consider it if you feel genuinely unprepared. Working with an NGO for a year strengthens applications significantly. But don\'t delay out of fear — apply this year, have gap year as backup.',
    },
    {
      question: 'How do I handle interview stress?',
      answer: 'Practice is key. Do mock interviews. Know your fieldwork stories cold. Be authentic about your journey. Interviewers test genuine interest, not perfect answers. Your 3 years of exploration is your strength.',
    },
  ],
  
  success_redefined: {
    title: 'Success in Year 3 — MSW Path',
    definition: [
      'Applications submitted thoughtfully and on time',
      'Interviews handled with confidence and authenticity',
      'Clear next step regardless of outcome',
      'Backup plan ready and acceptable',
      'Mental peace about the journey, not just outcome',
    ],
    timeline: 'Applications: Now. Results: March-May. Next step: June-July.',
  },
};

// ============================================================================
// MBA HR APPLICATION
// ============================================================================

const MBA_HR_APPLICATION_SIMULATION: BASocY3Simulation = {
  category_id: 'mba_hr_application',
  title: 'MBA HR Application — CAT Season',
  
  slides: [
    {
      year_range: 'Year 3 (Now)',
      title: 'CAT/XAT and Applications',
      content: 'CAT in November, XAT in January, SNAP and others. Your 2 years of preparation culminate now. GD/PI season follows. This year determines your B-school entry.',
    },
    {
      year_range: 'B-school Years',
      title: 'MBA-HR Program',
      content: 'If selected, 2-year MBA. Intense coursework, summer internship (crucial for placement), and campus placements. Your sociology background becomes edge in OB and HR courses.',
    },
    {
      year_range: 'Post-MBA',
      title: 'Corporate Entry',
      content: 'HR roles in corporates: talent acquisition, L&D, HR analytics, HRBP. Good B-school placements: ₹10-20 LPA. Your career as HR professional begins.',
    },
    {
      year_range: 'Alternative Path',
      title: 'If CAT Doesn\'t Work',
      content: 'Backup options: 1-year work experience then CAT retake, XAT/SNAP for other B-schools, direct HR entry with certifications. The journey continues.',
    },
    {
      year_range: 'Long-term',
      title: 'HR Leadership',
      content: 'Progress through HR Manager, HRBP, HR Head. Senior roles: ₹30-60 LPA. CHRO level: ₹1 Cr+. Sociology perspective helps in culture and organizational development.',
    },
  ],
  
  decision_phase: {
    title: 'Final MBA Decision',
    activities: [
      'Confirm MBA-HR as primary path',
      'Finalize target B-schools',
      'Complete application requirements',
      'Build backup plan',
    ],
    goals: [
      'Clear B-school target list (reach, fit, safe)',
      'All application materials ready',
      'Backup plan activated',
    ],
    challenges: [
      'CAT anxiety and performance pressure',
      'Last-minute doubts about corporate path',
      'Managing BA finals with CAT preparation',
    ],
  },
  
  application_phase: {
    title: 'MBA Applications',
    activities: [
      'Register for CAT, XAT, SNAP, NMAT',
      'Complete B-school applications',
      'Prepare Statement of Purpose',
      'Gather recommendations',
    ],
    goals: [
      'All registrations complete',
      'Applications submitted on time',
      'SOP compelling and authentic',
    ],
    challenges: [
      'Multiple application forms and deadlines',
      'SOP writing is demanding',
      'Recommendation logistics',
    ],
  },
  
  preparation_phase: {
    title: 'CAT Preparation Sprint',
    activities: [
      'Final mock tests and analysis',
      'Weak area focus',
      'Time management practice',
      'GD/PI preparation begins',
    ],
    goals: [
      'Target CAT percentile achievable',
      'No major weak areas remaining',
      'GD/PI ready for post-CAT season',
    ],
    challenges: [
      'Pre-exam stress',
      'Balancing speed and accuracy',
      'Maintaining confidence',
    ],
  },
  
  transition_phase: {
    title: 'Post-CAT Transition',
    activities: [
      'Analyze CAT performance',
      'GD/PI preparation intensifies',
      'Shortlist management',
      'Backup activation if needed',
    ],
    goals: [
      'GD/PI mastery',
      'Convert shortlists to offers',
      'Clear next step by April',
    ],
    challenges: [
      'Dealing with CAT result (good or bad)',
      'GD/PI stamina over 3 months',
      'Multiple interview preparation',
    ],
  },
  
  year3_action_items: [
    'Take CAT (November) with best preparation',
    'Take XAT/SNAP as backup',
    'GD/PI preparation (January-March)',
    'Convert shortlists to offers',
    'Complete BA with decent grades',
  ],
  
  entrance_preparation: [
    'CAT: Quant, VARC, DILR (focus on weak areas)',
    'XAT: Essay writing, decision making',
    'GD: Current affairs, business topics',
    'PI: "Why MBA?", "Why HR?", "Tell me about yourself"',
  ],
  
  application_checklist: [
    'CAT registration (September)',
    'XAT registration (October)',
    'B-school application forms',
    'Statement of Purpose',
    'Recommendation letters',
    'Academic documents',
  ],
  
  backup_preparation: [
    'Plan for CAT retake with work experience',
    'Explore tier-2 B-schools seriously',
    'Consider HR certifications (SHRM, HRCI)',
    'Direct corporate entry with BA + internship',
  ],
  
  parent_conversation: {
    title: 'Year 3 Conversation — MBA-HR Application',
    key_points: [
      'CAT happening in November — 2 years of prep culminating',
      'Applying to mix of reach and safe B-schools',
      'GD/PI is where sociology background helps',
      'Clear backup if CAT percentile is lower',
      'Good B-school = strong career start (₹10-20 LPA)',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'CAT 95+ percentile, IIM/top B-school admit',
      'Strong summer internship with PPO',
      'Placement in dream company',
      'Fast career progression',
    ],
    reality_check: [
      'CAT 85-95 percentile is more realistic',
      'Tier-2 B-schools also have good placements',
      'Entry roles can be administrative initially',
      'Career progression depends on performance',
    ],
    timeline_expectations: 'CAT: November. Results: January. GD/PI: January-March. Admission: April. MBA starts: June.',
  },
  
  pivot_points: {
    title: 'If CAT Doesn\'t Work',
    common_pivots: [
      '1-year work experience then CAT retake',
      'XAT/SNAP for good B-schools',
      'HR certifications + direct entry',
      'Consider MBA through executive programs later',
    ],
    leverage_points: [
      'CAT score valid for 1 year — can be used for XAT/SNAP schools',
      'Work experience improves profile significantly',
      'GD/PI skills transfer to other interviews',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if my CAT score is lower than expected?',
      answer: 'CAT is unpredictable — even well-prepared students sometimes underperform. Have XAT/SNAP as backup. Tier-2 B-schools are good options. Work experience + retake is valid strategy. Don\'t panic.',
    },
    {
      question: 'How do I handle "Why MBA after Sociology?" in interviews?',
      answer: 'This is your edge, not weakness. Sociology teaches you to understand people, organizations, and social dynamics — core to HR. Articulate how your 3 years of sociology gave you unique perspective on human behavior in organizations.',
    },
    {
      question: 'Should I take work experience or join directly?',
      answer: 'Both paths work. Direct entry if you have strong CAT score and profile. Work experience (1-2 years) if you want to strengthen application, mature yourself, or if CAT didn\'t go well. Many successful HR leaders entered MBA after work experience.',
    },
  ],
  
  success_redefined: {
    title: 'Success in Year 3 — MBA-HR Path',
    definition: [
      'CAT attempt with best possible preparation',
      'Backup options explored and ready',
      'GD/PI handled with confidence',
      'Clear next step (MBA or backup) by April',
      'Journey valued, not just outcome',
    ],
    timeline: 'CAT: November. GD/PI: January-March. Decision: April. MBA starts: June.',
  },
};

// ============================================================================
// M.A APPLICATION
// ============================================================================

const MA_APPLICATION_SIMULATION: BASocY3Simulation = {
  category_id: 'ma_application',
  title: 'M.A Application — Academic Path',
  
  slides: [
    {
      year_range: 'Year 3 (Now)',
      title: 'M.A Entrance and Applications',
      content: 'JNU, DU, HCU, TISS entrances happening. Your 3 years of building conceptual clarity and identifying research interests culminate now. Academic path begins with M.A.',
    },
    {
      year_range: 'M.A Years',
      title: 'Graduate Studies',
      content: 'If selected, 2-year M.A. Deep dive into theory, research methods, and specialization. Start identifying PhD supervisors. Concurrent NET preparation recommended.',
    },
    {
      year_range: 'PhD Journey',
      title: 'Doctoral Research',
      content: 'Post-M.A, PhD is 4-6 years. Independent research, publications, conferences. This is where you become a sociologist, not just study sociology.',
    },
    {
      year_range: 'Academic Career',
      title: 'Professor Track',
      content: 'With NET and PhD, compete for Assistant Professor positions. Government university positions offer stability (₹80k-1.5L/month). Academic freedom and intellectual fulfillment.',
    },
    {
      year_range: 'Alternative Path',
      title: 'If Not Selected',
      content: 'If top programs don\'t work, alternatives exist: state universities, IGNOU distance, research assistant roles, or reapplication with stronger preparation.',
    },
  ],
  
  decision_phase: {
    title: 'Final Academic Decision',
    activities: [
      'Confirm research interest areas',
      'Finalize target universities',
      'Complete research interest statement',
      'Build backup options',
    ],
    goals: [
      'Clear research interest articulation',
      'Target universities identified',
      'Backup plan ready',
    ],
    challenges: [
      'Research interest must feel genuine',
      'Long timeline doubts',
      'Competition for limited seats',
    ],
  },
  
  application_phase: {
    title: 'M.A Applications',
    activities: [
      'Register for JNU, DU, HCU, TISS entrances',
      'Prepare application materials',
      'Writing sample preparation',
      'Interview preparation',
    ],
    goals: [
      'All applications submitted',
      'Writing sample polished',
      'Interview ready',
    ],
    challenges: [
      'Multiple entrance exam patterns',
      'Writing sample quality',
      'Application logistics',
    ],
  },
  
  preparation_phase: {
    title: 'Entrance Preparation',
    activities: [
      'Revise core sociology concepts',
      'Practice answer writing',
      'Mock test attempts',
      'Interview preparation',
    ],
    goals: [
      'Conceptual clarity strong',
      'Answer writing polished',
      'Interview confident',
    ],
    challenges: [
      'Balancing BA finals with entrance prep',
      'JNU pattern is unique',
      'Managing stress',
    ],
  },
  
  transition_phase: {
    title: 'Post-Results Transition',
    activities: [
      'Analyze results and secure admission',
      'If not selected, activate backup',
      'Plan for M.A financially',
      'Begin NET preparation planning',
    ],
    goals: [
      'Clear next step (M.A or backup)',
      'Financial planning done',
      'Long-term academic plan clear',
    ],
    challenges: [
      'Dealing with rejection',
      'Choosing between offers',
      'Planning 5-10 year journey',
    ],
  },
  
  year3_action_items: [
    'Take JNU/DU/HCU entrances',
    'Complete BA with strong grades',
    'Finalize research interest',
    'Begin NET awareness',
    'Build backup plan',
  ],
  
  entrance_preparation: [
    'JNU: Conceptual understanding, sociological perspective',
    'DU: Factual + conceptual mix',
    'TISS: Applied sociology focus',
    'Interview: Research interest, academic motivation',
  ],
  
  application_checklist: [
    'JNU entrance registration',
    'DU entrance registration',
    'HCU/TISS applications',
    'Writing sample preparation',
    'Research interest statement',
  ],
  
  backup_preparation: [
    'State university M.A programs',
    'IGNOU M.A Sociology',
    'Research assistant positions',
    'Gap year with preparation',
  ],
  
  parent_conversation: {
    title: 'Year 3 Conversation — M.A Application',
    key_points: [
      'M.A entrances happening — execution phase',
      'Research interest is clear and genuine',
      'Academic path leads to professor career',
      'Backup plan through state universities',
      'Timeline is long but endpoint is secure',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'JNU/DU M.A, then PhD, then professor',
      'Publications and academic recognition',
      'Intellectual freedom and respect',
      'Stable career with good compensation',
    ],
    reality_check: [
      'JNU/DU acceptance rate is ~5-10%',
      'PhD takes 5-7 years often',
      'Permanent positions are scarce',
      'Ad-hoc teaching common for years',
    ],
    timeline_expectations: 'M.A admission: By June. M.A completion: 2 years. PhD: 5-7 years more. First job: 8-10 years from now.',
  },
  
  pivot_points: {
    title: 'If M.A Doesn\'t Work',
    common_pivots: [
      'State university M.A programs',
      'Research assistant roles',
      'Content and academic writing',
      'Civil services with sociology optional',
    ],
    leverage_points: [
      'BA sociology strong foundation remains',
      'Research skills transfer to many roles',
      'Writing skills valuable across sectors',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if I don\'t get into JNU/DU?',
      answer: 'These are highly competitive. State universities like Hyderabad, Pune, Mumbai have good programs. What matters more is your learning during M.A and PhD supervisor quality. Brand is less important in academia than in corporate.',
    },
    {
      question: 'Is the 10-15 year timeline realistic for me?',
      answer: 'Ask yourself: Does academic work genuinely excite you? Can you sustain intellectual curiosity for a decade? If yes, timeline is investment. If unsure, Year 3 is last chance to reconsider. Don\'t commit to 10 years without genuine passion.',
    },
    {
      question: 'How do I know if my research interest is genuine?',
      answer: 'Test: Do you read beyond syllabus in this area? Do questions about this topic excite you? Would you think about this even without exam pressure? If yes, it\'s genuine. If you chose it because it seems "impressive," reconsider.',
    },
  ],
  
  success_redefined: {
    title: 'Success in Year 3 — Academic Path',
    definition: [
      'Entrances attempted with genuine preparation',
      'Research interest articulated clearly',
      'Clear next step (M.A or backup)',
      'Long-term commitment tested and confirmed',
      'Joy in intellectual journey, not just credentials',
    ],
    timeline: 'Entrances: January-May. Results: May-June. M.A starts: July.',
  },
};

// ============================================================================
// UPSC FULL-TIME
// ============================================================================

const UPSC_FULLTIME_SIMULATION: BASocY3Simulation = {
  category_id: 'upsc_fulltime',
  title: 'UPSC Full-time — The Final Leap',
  
  slides: [
    {
      year_range: 'Year 3 (Now)',
      title: 'Transition to Full-time',
      content: 'Your 2 years of foundation building culminate now. Completing BA while preparing for transition to full-time UPSC. Optional completion, backup activation, and mental preparation.',
    },
    {
      year_range: 'Full-time Prep',
      title: 'Intensive Phase',
      content: 'Post-graduation, full-time UPSC preparation begins. 10-12 hours daily study, test series, answer evaluation. This is the most demanding phase.',
    },
    {
      year_range: 'First Attempt',
      title: 'Learning Experience',
      content: 'First attempt is typically learning experience. Prelims to understand pattern, Mains if cleared. Analyze ruthlessly and iterate.',
    },
    {
      year_range: 'Subsequent Attempts',
      title: 'Refinement',
      content: 'Most successful candidates clear in 2nd or 3rd attempt. Your strategy refines based on first attempt feedback. Backup remains active.',
    },
    {
      year_range: 'Selection or Exit',
      title: 'The Decision Point',
      content: 'After defined attempts, either selection happens or graceful exit with skills gained. Backup plan activated if needed. UPSC is not the only path to impact.',
    },
  ],
  
  decision_phase: {
    title: 'UPSC Final Decision',
    activities: [
      'Confirm UPSC commitment',
      'Define attempt limit clearly',
      'Activate backup preparation',
      'Align family expectations',
    ],
    goals: [
      'Clear commitment to 2-3 year journey',
      'Attempt limit defined (e.g., 3 attempts)',
      'Backup plan active and ready',
    ],
    challenges: [
      'Long-term commitment is daunting',
      'Family pressure for quick results',
      'Uncertainty anxiety',
    ],
  },
  
  application_phase: {
    title: 'UPSC Registration & Planning',
    activities: [
      'Plan first attempt timeline',
      'Decide coaching or self-study',
      'Set up study environment',
      'Join test series',
    ],
    goals: [
      'Clear study plan for next 1 year',
      'Support systems in place',
      'Financial planning done',
    ],
    challenges: [
      'Information overload on "right approach"',
      'Coaching decision is confusing',
      'Financial pressure',
    ],
  },
  
  preparation_phase: {
    title: 'Final Year Preparation',
    activities: [
      'Complete sociology optional',
      'Build GS foundation',
      'Practice answer writing',
      'Current affairs routine',
    ],
    goals: [
      'Optional substantially complete',
      'GS foundation strong',
      'Answer writing improving',
    ],
    challenges: [
      'Balancing BA finals with UPSC',
      'Maintaining momentum',
      'Not burning out prematurely',
    ],
  },
  
  transition_phase: {
    title: 'Post-Graduation Transition',
    activities: [
      'Establish full-time routine',
      'Join test series',
      'Intensify preparation',
      'Maintain mental health',
    ],
    goals: [
      'Full-time preparation mode active',
      'First attempt target: Prelims clear',
      'Mental resilience building',
    ],
    challenges: [
      'Isolation of preparation life',
      'Comparison with earning peers',
      'Sustaining motivation',
    ],
  },
  
  year3_action_items: [
    'Complete sociology optional thoroughly',
    'Build basic GS foundation',
    'Establish answer writing practice',
    'Complete BA with decent grades',
    'Activate backup plan preparation',
  ],
  
  entrance_preparation: [
    'Prelims: CSAT + GS (breadth focus)',
    'Mains: GS + Essay + Optional (depth focus)',
    'Interview: Personality + current affairs + subject depth',
    'Optional: Sociology (high-scoring potential)',
  ],
  
  application_checklist: [
    'Define attempt limit with family',
    'Financial planning for 2-3 years',
    'Study space setup',
    'Coaching decision',
    'Test series enrollment',
    'Support system building',
  ],
  
  backup_preparation: [
    'State PSC applications',
    'SSC/Bank PO preparation parallel',
    'M.A + NET as academic backup',
    'Skills for private sector if needed',
  ],
  
  parent_conversation: {
    title: 'Year 3 Conversation — UPSC Full-time',
    key_points: [
      'Transitioning to full-time UPSC preparation',
      'Sociology optional builds on 3-year foundation',
      'Clear attempt limit defined (e.g., 3 attempts by age 28)',
      'Backup plan activated and ready',
      'Success rate is low — not reflection of capability',
      'Family support crucial for next 2-3 years',
    ],
  },
  
  reality_check: {
    ideal_scenario: [
      'Clear in first or second attempt',
      'Get IAS/IPS/IFS',
      'Prestigious career with impact',
      'Progression to senior positions',
    ],
    reality_check: [
      'Only ~1000 selected from 10 lakh+ applicants',
      'Most successful candidates need 2-3 attempts',
      'Many clear but get allied services',
      '60-70% of serious aspirants never clear',
    ],
    timeline_expectations: 'First attempt: 1 year from now. If successful, training starts in 2 years. If not, iterate or exit.',
  },
  
  pivot_points: {
    title: 'When to Reconsider',
    common_pivots: [
      'State PSC if UPSC feels too competitive',
      'M.A + Teaching if academic interest grows',
      'MBA if corporate appeals',
      'Development sector if impact > prestige',
    ],
    leverage_points: [
      'After 2nd failed Prelims: seriously reconsider aptitude',
      'After defined limit: exit gracefully with skills',
      'If motivation shifts: follow new interest',
    ],
  },
  
  common_concerns: [
    {
      question: 'What if I waste 3 years and don\'t clear?',
      answer: 'Define "waste" carefully. You\'ll gain: discipline, knowledge, writing skills, current affairs awareness. These transfer to many careers. Define exit criteria beforehand. Exit at defined point is wisdom, not failure.',
    },
    {
      question: 'How do I handle comparison with earning friends?',
      answer: 'Different paths have different timelines. Your friends earning now may plateau while you\'re still growing. Focus on your journey, not comparisons. If comparison bothers you deeply, question your UPSC motivation.',
    },
    {
      question: 'Is 3-year attempt limit right?',
      answer: 'It varies by person. 3 attempts by age 28 is common benchmark. Adjust based on your improvement rate, financial situation, and backup options. What matters is having a defined limit, not the specific number.',
    },
  ],
  
  success_redefined: {
    title: 'Success in UPSC — Year 3 Perspective',
    definition: [
      'Clear transition to full-time preparation',
      'Foundation strong in optional and GS',
      'Mental resilience building',
      'Backup plan active and acceptable',
      'Family alignment achieved',
      'Journey valued beyond outcome',
    ],
    timeline: 'Full-time prep: After BA. First attempt: 1 year. Decision point: 3 years.',
  },
};

// ============================================================================
// EXPORT ALL SIMULATIONS
// ============================================================================

export const BA_SOC_Y3_SIMULATIONS: Record<BASocY3CategoryId, BASocY3Simulation> = {
  msw_application: MSW_APPLICATION_SIMULATION,
  mba_hr_application: MBA_HR_APPLICATION_SIMULATION,
  ma_application: MA_APPLICATION_SIMULATION,
  upsc_fulltime: UPSC_FULLTIME_SIMULATION,
};


