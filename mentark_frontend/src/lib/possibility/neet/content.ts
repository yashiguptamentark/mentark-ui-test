/**
 * MENTARK — NEET POSSIBILITY LAYER (CONTENT)
 *
 * Static, reviewed, emotionally-safe content for:
 * - 6 possibility categories (deep-dive sections)
 * - 12 simulations (2 variants: first-time, repeater)
 *
 * NOTE: This content is designed to be used directly in UI (no AI required).
 */

import { NEETAttemptType, NEETPossibilityCategoryId, NEETSimulation } from './types';

export const NEET_CATEGORY_LABELS: Record<NEETPossibilityCategoryId, { label: string; one_liner: string }> = {
  clinical_medicine: {
    label: 'Clinical Medicine Paths',
    one_liner: 'Direct patient-care roles where medicine is practiced hands-on.',
  },
  allied_health_clinical: {
    label: 'Allied Health & Clinical Support',
    one_liner: 'Medical roles that work with patients and doctors — not beneath them.',
  },
  biology_research_science: {
    label: 'Biology-Driven Science & Research',
    one_liner: 'Paths where understanding life systems matters more than treating patients.',
  },
  pharma_biotech_industry: {
    label: 'Pharma, Biotech & Health Industry',
    one_liner: 'Healthcare beyond hospitals — products, systems, innovation.',
  },
  public_health_community: {
    label: 'Public Health, Policy & Community Care',
    one_liner: 'Medicine at population scale, not individual scale.',
  },
  flexible_transition_medical: {
    label: 'Flexible / Transition Medical Paths',
    one_liner: 'Paths that preserve medical direction while allowing recovery or clarity.',
  },
};

export const NEET_CATEGORY_DEEP_DIVE: Record<
  NEETPossibilityCategoryId,
  {
    what_it_is: string[];
    includes: string[];
    life_pattern: string[];
    who_suits: string[];
    what_it_demands: string[];
    be_mindful_of: string[];
    how_it_evolves: string[];
    entry_timeline: string;
  }
> = {
  clinical_medicine: {
    what_it_is: [
      'Direct patient-care roles involving diagnosis, treatment, and long-term responsibility.',
      'Includes MBBS, BDS, BAMS, BHMS, BUMS — all recognized medical degrees.',
      'Training happens in hospitals, clinics, and community health centers.',
    ],
    includes: [
      'MBBS (Government Medical Colleges)',
      'MBBS (Private Medical Colleges)',
      'BDS (Bachelor of Dental Surgery)',
      'BAMS (Ayurvedic Medicine)',
      'BHMS (Homeopathic Medicine)',
      'BUMS (Unani Medicine)',
    ],
    life_pattern: [
      'Long training period (5.5+ years for MBBS)',
      'High responsibility from early stages',
      'Strong societal trust and recognition',
      'Identity tightly linked to role',
      'Delayed personal gratification',
    ],
    who_suits: [
      'Strong human-facing orientation',
      'Emotional resilience to suffering',
      'Willingness for delayed gratification',
      'High pressure tolerance',
      'Intrinsic motivation for medicine',
    ],
    what_it_demands: [
      'Long training periods',
      'Sustained pressure tolerance',
      'Emotional regulation skills',
      'Ability to handle uncertainty and responsibility',
      'Strong support systems',
    ],
    be_mindful_of: [
      'Burnout risk without boundaries',
      'High emotional load',
      'Long path to financial stability',
      'Comparison and competition pressure',
    ],
    how_it_evolves: [
      'Specialization after basic degree',
      'Hospital leadership or teaching roles',
      'Transition to administration or policy',
      'Private practice or institutional work',
    ],
    entry_timeline: '5.5+ years (MBBS) + Internship + PG (optional)',
  },
  
  allied_health_clinical: {
    what_it_is: [
      'Medical roles that work alongside doctors as equals, not subordinates.',
      'Direct patient contact with faster entry into healthcare.',
      'Growing demand in India with stable career paths.',
    ],
    includes: [
      'B.Sc Nursing / M.Sc Nursing',
      'Bachelor of Physiotherapy (BPT)',
      'Bachelor of Occupational Therapy (BOT)',
      'Bachelor of Audiology & Speech Language Pathology (BASLP)',
      'Medical Laboratory Technology (MLT)',
      'Radiography & Imaging Technology',
      'Operation Theatre Technology',
      'Emergency & Trauma Care Technology',
      'Dialysis Technology',
    ],
    life_pattern: [
      'Faster entry (3–4 years vs 5.5+)',
      'Earlier patient exposure',
      'High human interaction',
      'Stable demand and good growth',
      'Can pursue specialization later (M.Sc, etc.)',
    ],
    who_suits: [
      'Strong care instinct',
      'Lower tolerance for long academic delay',
      'Desire to work hands-on early',
      'Moderate pressure tolerance',
      'Patient-facing comfort',
    ],
    what_it_demands: [
      'Practical skill development',
      'Team collaboration',
      'Emotional stability',
      'Continuous learning',
    ],
    be_mindful_of: [
      'Less recognition than MBBS initially',
      'Hierarchy perceptions (though unwarranted)',
      'Physical demands in some roles',
    ],
    how_it_evolves: [
      'Specialization within field',
      'Supervisory or teaching roles',
      'Hospital administration',
      'Private practice (for some roles)',
    ],
    entry_timeline: '3–4 years (degree) → immediate work',
  },
  
  biology_research_science: {
    what_it_is: [
      'Paths where understanding life systems matters more than treating patients.',
      'Research-oriented programs focused on concepts and depth.',
      'Often a slower early recognition path with strong foundation.',
    ],
    includes: [
      'B.Sc Biology / Life Sciences',
      'B.Sc Biotechnology',
      'B.Sc Microbiology',
      'B.Sc Genetics',
      'B.Sc Biochemistry',
      'Integrated M.Sc (5-year programs)',
      'IISER, NISER, research institutes',
    ],
    life_pattern: [
      'Slower early recognition',
      'Deep intellectual work',
      'Often needs higher studies for many roles',
      'Long-term specialization',
      'Lab and research environments',
    ],
    who_suits: [
      'Conceptual depth lovers',
      'Genetics / cell biology interest',
      'Comfort with labs & data',
      'System-oriented thinking',
      'Intrinsic intellectual motivation',
    ],
    what_it_demands: [
      'Patience and deeper study habits',
      'Higher studies often required',
      'Research skills development',
      'Mentorship and guidance',
    ],
    be_mindful_of: [
      'Short-term outcomes less obvious',
      'Competition in research',
      'Financial considerations for higher studies',
    ],
    how_it_evolves: [
      'Higher studies → research/teaching/analytics/science-linked roles',
      'Industry research positions',
      'Academic careers',
      'Policy and advisory roles',
    ],
    entry_timeline: '3–4 years (B.Sc) → 2–3 years (M.Sc) → job',
  },
  
  pharma_biotech_industry: {
    what_it_is: [
      'Healthcare beyond hospitals — products, systems, innovation.',
      'Corporate + scientific blend with faster financial stability.',
      'Industry-driven growth with less patient exposure.',
    ],
    includes: [
      'B.Pharm (Bachelor of Pharmacy)',
      'M.Pharm (specializations)',
      'B.Sc Pharmaceutical Sciences',
      'B.Tech Biotechnology',
      'B.Tech Biomedical Engineering',
      'Clinical Research roles',
      'Medical Devices & Equipment',
      'Health Tech / Digital Health',
    ],
    life_pattern: [
      'Corporate + scientific blend',
      'Faster financial stability than academia',
      'Less patient exposure',
      'Industry-driven growth',
      'Structured work environments',
    ],
    who_suits: [
      'System-oriented minds',
      'Interest in application over bedside care',
      'Comfort with organizations & processes',
      'Chemistry comfort (for pharma paths)',
      'Technology interest',
    ],
    what_it_demands: [
      'Industry knowledge',
      'Technical skills',
      'Regulatory understanding',
      'Collaboration and communication',
    ],
    be_mindful_of: [
      'Less direct patient impact',
      'Corporate culture adaptation',
      'Industry fluctuations',
    ],
    how_it_evolves: [
      'Industry leadership',
      'R&D roles',
      'Entrepreneurial paths',
      'Regulatory or quality roles',
    ],
    entry_timeline: '4 years (B.Pharm/B.Tech) → job',
  },
  
  public_health_community: {
    what_it_is: [
      'Medicine at population scale, not individual scale.',
      'Prevention-focused with high societal impact.',
      'Stable, meaningful careers in government and NGO sectors.',
    ],
    includes: [
      'B.Sc Public Health (where available)',
      'Postgraduate: MPH (Master of Public Health)',
      'Bachelor\'s in Health Administration',
      'Health & Hospital Management',
      'Government health programs',
      'NGO roles (community health workers)',
      'Health Communication & Education',
      'Epidemiology & Biostatistics',
    ],
    life_pattern: [
      'Lower individual intensity',
      'High societal impact',
      'Policy & planning focus',
      'Stable, meaningful careers',
      'Government sector opportunities',
    ],
    who_suits: [
      'Systems thinkers',
      'Community-driven values',
      'Interest in prevention over cure',
      'Moderate human-facing comfort',
      'Policy and program interest',
    ],
    what_it_demands: [
      'Systems thinking',
      'Communication skills',
      'Policy understanding',
      'Community engagement',
    ],
    be_mindful_of: [
      'Less clinical practice',
      'Slower recognition',
      'Policy changes can affect roles',
    ],
    how_it_evolves: [
      'Leadership in public health',
      'Advisory roles',
      'International health roles',
      'Government health administration',
    ],
    entry_timeline: '3–4 years (B.Sc) → 2 years (MPH) → job',
  },
  
  flexible_transition_medical: {
    what_it_is: [
      'Paths that preserve medical/science foundation while allowing recovery or clarity.',
      'Non-linear routes that keep doors open to other categories.',
      'Foundation-building with reduced pressure.',
    ],
    includes: [
      'B.Sc Life Sciences (flexible foundation)',
      'Integrated programs (BA/B.Sc + options)',
      'Medical Education & Training roles',
      'Health Communication & Journalism',
      'Medical Content Writing / Editing',
      'Healthcare Administration (entry-level)',
      'Medical Coding & Billing',
      'Healthcare IT Support',
      'Bridge programs (later to B.Pharm, Nursing, etc.)',
    ],
    life_pattern: [
      'Preserves medical/science foundation',
      'Allows recovery time',
      'Can pivot later to Categories 1–5',
      'Non-linear but not stagnant',
      'Identity evolves gradually',
    ],
    who_suits: [
      'Students emotionally exhausted',
      'Mixed clarity but strong foundation',
      'Those needing space without stagnation',
      'Multiple moderate alignments',
      'High identity fusion needing relief',
    ],
    what_it_demands: [
      'Self-directed exploration',
      'Initiative and adaptability',
      'Emotional self-awareness',
      'Willingness to evolve identity',
    ],
    be_mindful_of: [
      'Requires active effort to avoid stagnation',
      'Family/social pressure may continue',
      'Need for mentorship and guidance',
    ],
    how_it_evolves: [
      'Can transition to any other category',
      'Creates unique hybrid paths',
      'Medical communication or education careers',
      'Healthcare administration advancement',
    ],
    entry_timeline: '3–4 years (flexible) → can pivot later',
  },
};

// Simulations for each category
export const NEET_SIMULATIONS: Record<NEETPossibilityCategoryId, Record<NEETAttemptType, NEETSimulation>> = {
  clinical_medicine: {
    '12th': {
      categoryId: 'clinical_medicine',
      attemptType: '12th',
      title: 'Clinical Medicine Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Heavy syllabus load with multiple subjects simultaneously.',
            'Emotional exposure to patient scenarios begins early.',
            'Delayed gratification — results come slowly.',
            'Identity starts forming around medical role.',
            'Support systems become critical for sustainability.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Patient interaction becomes central to learning.',
            'Emotional management matters as much as knowledge.',
            'Specialization interests begin to clarify.',
            'Consistency and boundaries determine sustainability.',
            'Comparison with peers can become distracting.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Specialization choice shapes career trajectory.',
            'Some continue deeper into clinical practice.',
            'Others move toward teaching or administration.',
            'Burnout risk increases without clear boundaries.',
            'Financial stability typically improves post-PG.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'clinical_medicine',
      attemptType: 'repeater',
      title: 'Clinical Medicine Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Second attempt brings additional pressure and expectation.',
            'Previous experience helps but emotional load is heavier.',
            'Family expectations often intensify.',
            'Identity reinforcement around "doctor" becomes stronger.',
            'Recovery and support systems are even more critical.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Success in admission often brings relief but new pressures.',
            'Comparison with first-time students can affect confidence.',
            'Proving oneself becomes important.',
            'Patient exposure either validates choice or creates doubt.',
            'Emotional regulation skills are tested more intensely.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Career trajectory often becomes more determined.',
            'Less flexibility to explore other paths.',
            'Higher investment makes pivoting harder.',
            'Success feels more "earned" but pressure remains.',
            'Specialization choice may be influenced by earlier experience.',
          ],
        },
      ],
    },
  },
  
  allied_health_clinical: {
    '12th': {
      categoryId: 'allied_health_clinical',
      attemptType: '12th',
      title: 'Allied Health & Clinical Support Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Practical learning with faster clarity of role.',
            'Patient exposure happens earlier than MBBS.',
            'Hands-on skills develop alongside theory.',
            'Identity forms around specific profession (nurse, physio, etc.).',
            'Support from peers in same field helps adjustment.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Skill specialization within chosen field increases.',
            'System familiarity and workflow efficiency improve.',
            'Patient relationships deepen with experience.',
            'Some pursue additional certifications or M.Sc.',
            'Work-life balance becomes more achievable.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Stable careers with good growth potential.',
            'Earlier financial independence than clinical medicine.',
            'Supervisory or teaching roles become available.',
            'Limited hierarchy stress compared to some medical paths.',
            'Can transition to related fields if desired.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'allied_health_clinical',
      attemptType: 'repeater',
      title: 'Allied Health & Clinical Support Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Often feels like "settling" initially (family pressure).',
            'Practical focus helps redirect from exam obsession.',
            'Earlier patient contact validates healthcare interest.',
            'Identity shift from "doctor" to specific profession.',
            'Comparison with MBBS students can create initial tension.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Professional identity strengthens with competence.',
            'Recognition comes from skill and care, not just degree.',
            'Faster career progression than expected.',
            'Work satisfaction often increases as comparison fades.',
            'Some pursue bridge programs to related fields.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Strong career stability and growth.',
            'Often feel grateful for earlier entry and stability.',
            'Leadership roles accessible with experience.',
            'Less burnout than high-intensity clinical paths.',
            'Can mentor others who made similar transitions.',
          ],
        },
      ],
    },
  },
  
  biology_research_science: {
    '12th': {
      categoryId: 'biology_research_science',
      attemptType: '12th',
      title: 'Biology-Driven Science & Research Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Shift from memorization to understanding becomes central.',
            'Lab work and research methods introduce new skills.',
            'Less structured than medical degree programs.',
            'Mentorship quality significantly impacts experience.',
            'Exploration of different biology sub-fields begins.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Research focus increases with higher studies decision.',
            'Outcomes depend heavily on mentorship and opportunities.',
            'Academic vs. industry research paths start to diverge.',
            'Depth of knowledge replaces exam-focused learning.',
            'Collaboration with peers and researchers becomes important.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Academic careers (teaching + research) for some.',
            'Industry research positions for others.',
            'Policy and advisory roles become accessible.',
            'Recognition comes later but is often more meaningful.',
            'Intellectual satisfaction often high for concept-driven learners.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'biology_research_science',
      attemptType: 'repeater',
      title: 'Biology-Driven Science & Research Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transition from exam-focused to concept-focused learning.',
            'Emotional relief from exam pressure allows deeper engagement.',
            'Research environment provides different validation.',
            'Identity shifts from "medical student" to "scientist".',
            'Freedom to explore interests without rank pressure.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Research skills develop with mentorship.',
            'Academic performance improves without exam anxiety.',
            'Publication and research contributions validate path.',
            'Higher studies become natural progression.',
            'Networking in research community opens opportunities.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Research career becomes established.',
            'Teaching roles combine with research.',
            'Industry positions offer alternative to academia.',
            'Intellectual fulfillment often compensates for delayed recognition.',
            'Can contribute to medical knowledge without clinical practice.',
          ],
        },
      ],
    },
  },
  
  pharma_biotech_industry: {
    '12th': {
      categoryId: 'pharma_biotech_industry',
      attemptType: '12th',
      title: 'Pharma, Biotech & Health Industry Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Industry-linked learning with faster skill application.',
            'Less patient exposure, more product/system focus.',
            'Corporate environment requires adaptation.',
            'Regulatory and quality aspects become important.',
            'Technical skills combine with business understanding.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Corporate-scientific blend defines work culture.',
            'Outcomes depend on specialization choice and industry sector.',
            'Project-based work replaces individual patient focus.',
            'Financial stability typically improves faster.',
            'Technical expertise develops in chosen area.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Industry leadership roles become accessible.',
            'R&D positions offer innovation opportunities.',
            'Entrepreneurial paths open for some.',
            'Regulatory or quality management roles.',
            'Less burnout than high-pressure clinical paths.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'pharma_biotech_industry',
      attemptType: 'repeater',
      title: 'Pharma, Biotech & Health Industry Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Practical focus redirects from exam stress.',
            'Industry exposure shows alternative healthcare paths.',
            'Technical skills matter more than exam rank.',
            'Corporate structure provides different validation.',
            'Chemistry and systems knowledge becomes valuable.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Industry experience builds expertise and confidence.',
            'Career progression often faster than expected.',
            'Financial stability reduces family pressure.',
            'Technical specialization opens new opportunities.',
            'Work-life balance more achievable.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Established career in chosen industry sector.',
            'Leadership or specialized technical roles.',
            'Can transition to related industries if desired.',
            'Entrepreneurial opportunities with experience.',
            'Contributes to healthcare without direct patient care.',
          ],
        },
      ],
    },
  },
  
  public_health_community: {
    '12th': {
      categoryId: 'public_health_community',
      attemptType: '12th',
      title: 'Public Health, Policy & Community Care Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Exposure to healthcare systems rather than individual cases.',
            'Policy and program understanding becomes central.',
            'Community engagement skills develop.',
            'Less intense than clinical training.',
            'Systems thinking replaces individual patient focus.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Impact scales through programs and policy.',
            'Community relationships and trust building.',
            'Government or NGO roles provide stability.',
            'Data and epidemiology skills become important.',
            'Prevention focus validates systems approach.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Leadership in public health programs.',
            'Advisory roles in health policy.',
            'International health opportunities.',
            'Government health administration positions.',
            'Sustainable careers with high societal impact.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'public_health_community',
      attemptType: 'repeater',
      title: 'Public Health, Policy & Community Care Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Systems focus provides relief from exam pressure.',
            'Community impact validates healthcare interest differently.',
            'Policy and program work feels meaningful.',
            'Less comparison and competition pressure.',
            'Government sector provides stability and recognition.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Program management and policy roles develop.',
            'Community trust and relationships deepen.',
            'Data and research skills enhance contributions.',
            'Impact visible through population health improvements.',
            'Work satisfaction from systems-level change.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Public health leadership positions.',
            'Policy influence and advisory roles.',
            'International opportunities in global health.',
            'Sustainable career with meaningful impact.',
            'Less burnout than high-intensity clinical paths.',
          ],
        },
      ],
    },
  },
  
  flexible_transition_medical: {
    '12th': {
      categoryId: 'flexible_transition_medical',
      attemptType: '12th',
      title: 'Flexible / Transition Medical Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Foundation-building with reduced pressure.',
            'Space for recovery and clarity formation.',
            'Medical/science foundation preserved.',
            'Identity evolves gradually.',
            'Doors remain open to other paths.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Clarity forms gradually through exposure.',
            'Can pivot to any other category.',
            'Medical communication or education paths emerge.',
            'Healthcare administration roles accessible.',
            'Flexibility prevents stagnation.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Non-linear but stable career trajectory.',
            'Unique hybrid paths emerge.',
            'Medical education or communication careers.',
            'Healthcare administration advancement.',
            'Identity fully formed around chosen path.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'flexible_transition_medical',
      attemptType: 'repeater',
      title: 'Flexible / Transition Medical Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Emotional recovery becomes primary focus.',
            'Reduced pressure allows identity exploration.',
            'Foundation maintained while healing.',
            'Family pressure may continue but internal pressure reduces.',
            'Space to discover genuine interests.',
          ],
        },
        {
          title: 'Mid Phase (2–5 years)',
          bullets: [
            'Recovery and clarity formation progress.',
            'Interest-based choices replace pressure-driven ones.',
            'Medical/science foundation enables multiple paths.',
            'Some transition to specific categories.',
            'Others find satisfaction in flexible roles.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Stable career in chosen flexible path.',
            'Identity fully evolved and stable.',
            'Gratitude for recovery time taken.',
            'Can mentor others in similar transitions.',
            'Sustainable work-life balance achieved.',
          ],
        },
      ],
    },
  },
};




