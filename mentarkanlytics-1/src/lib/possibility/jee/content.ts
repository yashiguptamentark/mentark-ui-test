/**
 * MENTARK — JEE POSSIBILITY LAYER (CONTENT)
 *
 * Static, reviewed, emotionally-safe content for:
 * - 6 possibility categories (deep-dive sections)
 * - 12 simulations (2 variants: first-time, repeater)
 *
 * NOTE: This content is designed to be used directly in UI (no AI required).
 */

import { JEEAttemptType, JEEPossibilityCategoryId, JEESimulation } from './types';

export const JEE_CATEGORY_LABELS: Record<JEEPossibilityCategoryId, { label: string; one_liner: string }> = {
  core_engineering_tech: {
    label: 'Core Engineering & Technology Paths',
    one_liner: 'Engineering thinking stays central — without "IIT or nothing".',
  },
  applied_sciences_academics: {
    label: 'Applied Sciences & Academic Paths',
    one_liner: 'Concept depth and understanding-first learning.',
  },
  industry_practical: {
    label: 'Industry-Focused & Practical Paths',
    one_liner: 'Execution and hands-on skills matter more than theory.',
  },
  computing_digital_first: {
    label: 'Computing & Digital-First Paths',
    one_liner: 'Tech can be built beyond classical engineering routes.',
  },
  govt_technical_services: {
    label: 'Government & Technical Service Paths',
    one_liner: 'Stability and technical contribution inside public systems.',
  },
  flexible_transition: {
    label: 'Flexible / Transition Paths',
    one_liner: 'Option-preserving routes while clarity forms.',
  },
};

export const JEE_CATEGORY_DEEP_DIVE: Record<
  JEEPossibilityCategoryId,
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
  core_engineering_tech: {
    what_it_is: [
      'Structured B.Tech/B.E. degrees where engineering thinking remains central.',
      'Includes state colleges, tier-2/tier-3 colleges, and many private universities.',
      'Engineering fundamentals across multiple specializations (Mechanical, Civil, Electrical, etc.).',
    ],
    includes: [
      'B.Tech / B.E. (State Engineering Colleges)',
      'B.Tech / B.E. (Private Engineering Colleges)',
      'B.Tech / B.E. (NITs, IIITs - if rank permits)',
      'All engineering branches: Mechanical, Civil, Electrical, Electronics, Chemical, etc.',
      'Lateral entry options (after diploma)',
    ],
    life_pattern: [
      'Long syllabus with structured evaluation.',
      'Consistency over bursts.',
      'Skill-building alongside coursework (projects, labs, self-learning).',
      'College brand matters early; skills matter more over time.',
      'Can combine with computing/analytics/management later.',
    ],
    who_suits: [
      'Students who can sustain a long syllabus and steady effort.',
      'Comfortable with technical subjects and structured evaluation.',
      'Moderate to high PCM engagement.',
      'Willingness for skill-building alongside coursework.',
    ],
    what_it_demands: [
      'Consistency over bursts.',
      'Skill-building alongside coursework (projects, labs, self-learning).',
      'College brand matters early; skills matter more over time.',
      'Passive learning can slow growth.',
      'Comparison can become distracting.',
    ],
    be_mindful_of: [
      'College brand matters early; skills matter more over time.',
      'Passive learning can slow growth.',
      'Comparison can become distracting.',
      'Requires active skill development beyond curriculum.',
    ],
    how_it_evolves: [
      'Specialization in a technical area, or a shift toward applied roles.',
      'Can combine with computing/analytics/management later.',
      'Industry roles in manufacturing, infrastructure, technology.',
      'Research and higher studies opportunities.',
    ],
    entry_timeline: '4 years (B.Tech/B.E.) → job or higher studies',
  },
  
  applied_sciences_academics: {
    what_it_is: [
      'B.Sc / Integrated M.Sc and research-oriented programs focused on concepts and depth.',
      'Often a slower early recognition path with strong foundation.',
      'Physics, Chemistry, Mathematics at a deeper theoretical level.',
    ],
    includes: [
      'B.Sc Physics / Chemistry / Mathematics',
      'B.Sc Applied Sciences',
      'Integrated M.Sc (5-year programs)',
      'IISER, NISER, research institutes',
      'B.Sc + M.Sc (2+2 year programs)',
    ],
    life_pattern: [
      'Slower early recognition.',
      'Deep intellectual work.',
      'Often needs higher studies for many roles.',
      'Long-term specialization.',
      'Lab and research environments.',
    ],
    who_suits: [
      'Concept-driven students who like "why" more than speed.',
      'Curious, analytical learners comfortable with abstraction.',
      'High conceptual learning preference.',
      'Comfort with labs & research.',
    ],
    what_it_demands: [
      'Patience and deeper study habits.',
      'Often requires higher studies for many roles.',
      'Research skills development.',
      'Mentorship and guidance.',
    ],
    be_mindful_of: [
      'Short-term outcomes less obvious.',
      'Competition in research.',
      'Financial considerations for higher studies.',
      'Requires persistence through longer academic journey.',
    ],
    how_it_evolves: [
      'Higher studies → research/teaching/analytics/science-linked roles.',
      'Industry research positions.',
      'Academic careers.',
      'Policy and advisory roles.',
      'Depth can later convert into specialized industry work.',
    ],
    entry_timeline: '3–4 years (B.Sc) → 2–3 years (M.Sc) → job/research',
  },
  
  industry_practical: {
    what_it_is: [
      'Practical routes where doing matters: diploma/polytechnic paths, industry-linked programs, skill+degree hybrids.',
      'Earlier work exposure and steadier progression for hands-on learners.',
      'Technical skills valued alongside or over degrees.',
    ],
    includes: [
      'Diploma in Engineering (Polytechnic)',
      'B.Tech (Industry-linked programs)',
      'Skill-based courses (ITI, technical training)',
      'Apprenticeships + degree programs',
      'Industry certifications + work experience',
    ],
    life_pattern: [
      'Earlier work exposure.',
      'Steadier progression for hands-on learners.',
      'Practical skills valued.',
      'Growth depends on skill + reliability, not just certificates.',
    ],
    who_suits: [
      'Action-oriented learners who prefer application over long theory.',
      'Students seeking earlier independence and clearer feedback loops.',
      'High hands-on preference.',
      'Moderate pressure tolerance.',
    ],
    what_it_demands: [
      'Consistency in practice and skill-building.',
      'Comfort with real-world accountability and output.',
      'Active skill development.',
      'Reliability and work ethic.',
    ],
    be_mindful_of: [
      'Growth depends on skill + reliability, not just certificates.',
      'Requires actively building proof of work (projects, apprenticeships).',
      'Less recognition initially than degree paths.',
    ],
    how_it_evolves: [
      'Earlier stability → growth through specialization and responsibility.',
      'Can later bridge into advanced study or lateral degrees.',
      'Technical expertise compounds over time.',
      'Supervisory and leadership roles with experience.',
    ],
    entry_timeline: '3–4 years (diploma/degree) → immediate work',
  },
  
  computing_digital_first: {
    what_it_is: [
      'Paths centered around computing: BCA, interdisciplinary tech degrees, self-learning + portfolio routes.',
      'Opportunities can be less dependent on college brand.',
      'Technology skills built through practice and projects.',
    ],
    includes: [
      'B.Tech Computer Science / IT',
      'BCA (Bachelor of Computer Applications)',
      'B.Sc Computer Science',
      'Integrated M.Tech / MCA programs',
      'Self-learning + portfolio routes',
      'Bootcamps + degree combinations',
    ],
    life_pattern: [
      'Fast-changing field with continuous learning.',
      'Self-learning becomes as important as formal coursework.',
      'Skill gaps become visible quickly.',
      'Portfolio and projects matter more than grades.',
    ],
    who_suits: [
      'Self-driven learners comfortable learning independently.',
      'People who enjoy problem-solving and adapting to changing tools.',
      'High systems thinking and innovation interest.',
      'Comfort with self-directed learning.',
    ],
    what_it_demands: [
      'High self-learning and regular practice.',
      'Keeping skills updated as tech changes.',
      'Building a portfolio and measurable skills.',
      'Consistent practice and adaptation.',
    ],
    be_mindful_of: [
      'Fast change can feel overwhelming without routine.',
      'Requires building a portfolio and measurable skills.',
      'Competition is high but opportunities are also vast.',
      'Requires continuous learning and adaptation.',
    ],
    how_it_evolves: [
      'Many entry points; specialization later (backend, data, AI, product).',
      'Can pivot between roles as interests evolve.',
      'Skills compound with consistent practice.',
      'Can transition to entrepreneurship or tech leadership.',
    ],
    entry_timeline: '3–4 years (degree) → job/startup/higher studies',
  },
  
  govt_technical_services: {
    what_it_is: [
      'Technical roles serving public systems: PSUs, railways, power, defense tech, compliance/regulatory.',
      'Predictable progression and stability-focused environment.',
      'Government sector opportunities with technical expertise.',
    ],
    includes: [
      'PSU (Public Sector Undertakings) jobs',
      'Indian Railways (Technical Services)',
      'Defense Technical Roles',
      'Power & Energy Sector',
      'Government Technical Exams (GATE, ESE, etc.)',
      'Regulatory and compliance roles',
    ],
    life_pattern: [
      'Predictable progression and stability-focused environment.',
      'Steady career growth.',
      'Structured exams and promotions.',
      'Stability and societal contribution.',
    ],
    who_suits: [
      'Students who value stability and structured exams.',
      'Lower risk appetite; long-term planners.',
      'Moderate pressure tolerance.',
      'Interest in public service and infrastructure.',
    ],
    what_it_demands: [
      'Patience through exam cycles.',
      'Routine and consistency without burnout.',
      'Preparedness for competitive exams.',
      'Long-term commitment.',
    ],
    be_mindful_of: [
      'Progress can be steady, not fast.',
      'If you dislike exams strongly, this can feel draining.',
      'Slower recognition but stable growth.',
      'Government processes can be bureaucratic.',
    ],
    how_it_evolves: [
      'Stable career growth and meaningful systems impact.',
      'Some roles allow later specialization or departmental shifts.',
      'Leadership positions in public sector.',
      'Technical expertise in critical infrastructure.',
    ],
    entry_timeline: '4 years (B.Tech) → GATE/ESE → job',
  },
  
  flexible_transition: {
    what_it_is: [
      'Option-preserving paths: interdisciplinary programs, foundation years, bridge degrees, skill-first learning with degree support.',
      'Designed for recovery + clarity without panic decisions.',
      'Maintains engineering/technical foundation while allowing exploration.',
    ],
    includes: [
      'Interdisciplinary programs (B.Sc + options)',
      'Foundation years / Bridge programs',
      'BA/B.Sc flexible programs',
      'Skill-first learning + degree support',
      'Part-time degree + work combinations',
      'Technical education roles',
    ],
    life_pattern: [
      'Non-linear but not stagnant.',
      'Requires initiative.',
      'Identity evolves.',
      'Keeps doors open.',
      'Foundation-building with reduced pressure.',
    ],
    who_suits: [
      'Students with mixed signals or unclear subject affinity.',
      'Those recovering from exam stress who still want momentum.',
      'Multiple moderate alignments.',
      'High identity fusion needing relief.',
    ],
    what_it_demands: [
      'Initiative to explore and reflect.',
      'Ability to build structure when external structure is lighter.',
      'Self-directed exploration.',
      'Willingness to evolve identity.',
    ],
    be_mindful_of: [
      'Without initiative, "flexible" can become drift.',
      'Needs periodic checkpoints to choose a direction later.',
      'Family/social pressure may continue.',
      'Requires active effort to avoid stagnation.',
    ],
    how_it_evolves: [
      'Often transitions into a more defined degree/role within 6–18 months.',
      'Supports pivots without shame.',
      'Can create unique hybrid paths.',
      'Identity fully formed around chosen path.',
    ],
    entry_timeline: '3–4 years (flexible) → can pivot later',
  },
};

// Simulations for each category
export const JEE_SIMULATIONS: Record<JEEPossibilityCategoryId, Record<JEEAttemptType, JEESimulation>> = {
  core_engineering_tech: {
    first_time: {
      categoryId: 'core_engineering_tech',
      attemptType: 'first_time',
      title: 'Core Engineering & Technology Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'The first year often feels like a reset: new systems, new expectations.',
            'Many students feel relief after exam pressure, mixed with uncertainty.',
            'Adjustment to college pace and teaching style is the main task.',
            'Practical projects and labs provide different learning validation.',
            'PCM foundation starts connecting to real applications.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Consistency starts to matter more than rank or college name.',
            'Students who build skills alongside coursework usually gain confidence.',
            'Those who rely only on classes often feel stuck.',
            'Internships and projects become critical for growth.',
            'Specialization interests begin to clarify.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'This path typically branches: specialization or interdisciplinary work.',
            'The degree becomes a foundation, not a limitation.',
            'Many roles become skill-driven with time.',
            'Technical expertise compounds with experience.',
            'Can transition to management or entrepreneurship.',
          ],
        },
      ],
    },
    '12th': {
      categoryId: 'core_engineering_tech',
      attemptType: '12th',
      title: 'Core Engineering & Technology Path Journey (12th)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transitioning from 12th to engineering requires significant adjustment.',
            'College pace and expectations differ from school-level preparation.',
            'Foundation building is critical in the first year.',
            'Practical projects and labs provide hands-on learning.',
            'PCM foundation starts connecting to real engineering applications.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Consistency and skill-building become more important.',
            'Students who engage in projects and internships gain confidence.',
            'Specialization interests begin to clarify.',
            'Technical skills start to compound with experience.',
            'Career direction becomes clearer with exposure.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Engineering degree provides strong foundation for various paths.',
            'Technical expertise compounds with experience.',
            'Can transition to management, entrepreneurship, or deeper specialization.',
            'Skills and experience matter more than initial college name.',
            'Career growth depends on continuous learning and adaptation.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'core_engineering_tech',
      attemptType: 'repeater',
      title: 'Core Engineering & Technology Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Entering after a repeat attempt often brings emotional contrast: relief + self-comparison.',
            'Early focus is often on "catching up" rather than "proving".',
            'Routine stabilization matters more than intensity.',
            'Past exam experience helps with structured learning.',
            'Identity shift from "IIT aspirant" to "engineering student".',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Past exam identity gradually fades as projects and internships define confidence.',
            'Practical work begins to matter more than past results.',
            'Skills and output replace rank comparisons.',
            'Professional identity strengthens with competence.',
            'Comparison with first-time students decreases over time.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Many repeaters later notice the repeat year built resilience and endurance.',
            'Growth becomes skill-driven rather than validation-driven.',
            'Technical expertise becomes the measure of success.',
            'Career progression often surprises with how fast skills matter.',
            'Stable engineering careers with good growth potential.',
          ],
        },
      ],
    },
  },
  
  applied_sciences_academics: {
    first_time: {
      categoryId: 'applied_sciences_academics',
      attemptType: 'first_time',
      title: 'Applied Sciences & Academic Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'The shift from exam-focused learning to concept-focused study often feels slower but calmer.',
            'Curiosity may return without constant comparison.',
            'Lab work and research methods introduce new skills.',
            'Less structured than engineering degree programs.',
            'Mentorship quality significantly impacts experience.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Depth begins to matter more than coverage.',
            'Higher studies or specialization often enters the conversation.',
            'Research focus increases with higher studies decision.',
            'Outcomes depend heavily on mentorship and opportunities.',
            'Academic vs. industry research paths start to diverge.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'This path often evolves through advanced education or research-linked roles.',
            'Progress can feel gradual, but clarity strengthens over time.',
            'Academic careers (teaching + research) for some.',
            'Industry research positions for others.',
            'Intellectual satisfaction often high for concept-driven learners.',
          ],
        },
      ],
    },
    '12th': {
      categoryId: 'applied_sciences_academics',
      attemptType: '12th',
      title: 'Applied Sciences & Academic Path Journey (12th)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transitioning from 12th to applied sciences requires adjustment to research-oriented learning.',
            'College pace and expectations differ from school-level preparation.',
            'Foundation building is critical in the first year.',
            'Lab work and research methods introduce new skills.',
            'Curiosity-driven learning becomes more important.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Depth begins to matter more than coverage.',
            'Higher studies or specialization often enters the conversation.',
            'Research focus increases with higher studies decision.',
            'Outcomes depend heavily on mentorship and opportunities.',
            'Academic vs. industry research paths start to diverge.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'This path often evolves through advanced education or research-linked roles.',
            'Progress can feel gradual, but clarity strengthens over time.',
            'Academic careers (teaching + research) for some.',
            'Industry research positions for others.',
            'Intellectual satisfaction often high for concept-driven learners.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'applied_sciences_academics',
      attemptType: 'repeater',
      title: 'Applied Sciences & Academic Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'After repeated exam pressure, this path can feel like mental recovery.',
            'Confidence may take time to rebuild, even if curiosity returns quickly.',
            'Research environment provides different validation.',
            'Identity shifts from "IIT student" to "scientist".',
            'Freedom to explore interests without rank pressure.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Conceptual strength grows and students begin trusting their ability beyond exams.',
            'Mentorship becomes important to translate depth into direction.',
            'Research skills develop with mentorship.',
            'Academic performance improves without exam anxiety.',
            'Publication and research contributions validate path.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Many build niche expertise where depth matters more than speed.',
            'Roles often become specialization-driven over time.',
            'Research career becomes established.',
            'Teaching roles combine with research.',
            'Intellectual fulfillment often compensates for delayed recognition.',
          ],
        },
      ],
    },
  },
  
  industry_practical: {
    first_time: {
      categoryId: 'industry_practical',
      attemptType: 'first_time',
      title: 'Industry-Focused & Practical Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Learning feels more hands-on and structured with clearer feedback.',
            'Effort often feels more directly connected to output.',
            'Practical skills develop alongside theory.',
            'Industry exposure happens earlier.',
            'Clearer sense of professional role.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Skill execution becomes the main differentiator.',
            'Active engagement builds confidence faster than waiting for theory alone.',
            'Work experience provides real-world validation.',
            'Technical expertise compounds with practice.',
            'Career trajectory becomes clearer.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'This path can offer earlier stability.',
            'Growth tends to depend on continuous skill improvement and reliability.',
            'Many become dependable technical professionals.',
            'Supervisory and leadership roles accessible.',
            'Stable careers with good growth potential.',
          ],
        },
      ],
    },
    '12th': {
      categoryId: 'industry_practical',
      attemptType: '12th',
      title: 'Industry & Practical Path Journey (12th)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transitioning from 12th to industry-focused programs requires practical orientation.',
            'College pace and expectations differ from school-level preparation.',
            'Foundation building with practical applications is critical.',
            'Hands-on projects and industry exposure become important.',
            'Real-world application of concepts starts early.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Practical skills and industry connections matter more.',
            'Internships and industry projects become critical.',
            'Career direction becomes clearer with exposure.',
            'Skills and experience start to compound.',
            'Professional identity strengthens with competence.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Industry experience and practical skills drive career growth.',
            'Technical expertise compounds with real-world application.',
            'Can transition to management, entrepreneurship, or deeper specialization.',
            'Skills and experience matter more than initial college name.',
            'Career growth depends on continuous learning and industry adaptation.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'industry_practical',
      attemptType: 'repeater',
      title: 'Industry-Focused & Practical Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'This path often brings relief from repeated academic pressure.',
            'Tangible work can restore confidence steadily.',
            'Practical focus redirects from exam obsession.',
            'Industry exposure shows alternative engineering paths.',
            'Technical skills matter more than exam rank.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Responsibility and accountability replace exam stress.',
            'Progress is measured by output, not comparison.',
            'Industry experience builds expertise and confidence.',
            'Career progression often faster than expected.',
            'Work-life balance more achievable.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Many become dependable technical professionals with stable careers.',
            'Practical expertise compounds over time.',
            'Leadership roles accessible with experience.',
            'Stable careers with meaningful work.',
            'Less burnout than high-pressure academic paths.',
          ],
        },
      ],
    },
  },
  
  computing_digital_first: {
    first_time: {
      categoryId: 'computing_digital_first',
      attemptType: 'first_time',
      title: 'Computing & Digital-First Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Learning feels flexible and fast-moving.',
            'Self-learning becomes as important as formal coursework.',
            'Projects and coding practice provide immediate feedback.',
            'Tech community and peer learning become valuable.',
            'Skills develop faster with consistent practice.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Skill gaps become visible quickly.',
            'Consistent practice tends to reduce overwhelm and build momentum.',
            'Portfolio and projects matter more than grades.',
            'Internships and real-world projects validate learning.',
            'Specialization interests begin to clarify.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'This path evolves rapidly; adaptability stays important.',
            'Continuous learning matters more than the initial degree label.',
            'Many entry points; specialization later (backend, data, AI, product).',
            'Can pivot between roles as interests evolve.',
            'Entrepreneurship and tech leadership opportunities.',
          ],
        },
      ],
    },
    '12th': {
      categoryId: 'computing_digital_first',
      attemptType: '12th',
      title: 'Computing & Digital-First Path Journey (12th)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transitioning from 12th to computing programs requires strong foundation in logic and programming.',
            'College pace and expectations differ from school-level preparation.',
            'Foundation building in programming and algorithms is critical.',
            'Practical coding projects and software development become important.',
            'Digital skills start connecting to real-world applications.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Programming skills and software development experience matter more.',
            'Projects, internships, and industry exposure become critical.',
            'Specialization in areas like AI, web development, or systems becomes clearer.',
            'Technical expertise starts to compound with experience.',
            'Career direction becomes clearer with exposure to different domains.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Computing degree provides strong foundation for various tech paths.',
            'Technical expertise compounds with real-world application.',
            'Can transition to management, entrepreneurship, or deeper specialization.',
            'Skills and experience matter more than initial college name.',
            'Career growth depends on continuous learning and technology adaptation.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'computing_digital_first',
      attemptType: 'repeater',
      title: 'Computing & Digital-First Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'After exam-centric learning, this path can feel open-ended.',
            'Freedom can feel exciting or confusing depending on routine.',
            'Self-directed learning replaces structured coaching.',
            'Projects provide validation beyond exam scores.',
            'Tech skills build confidence steadily.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Self-direction becomes the main challenge.',
            'Clear goals usually make a large difference in progress.',
            'Portfolio and skills speak louder than past ranks.',
            'Career opportunities open based on capability, not college.',
            'Confidence rebuilds through practical achievements.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Many build careers less tied to college hierarchies.',
            'Effort needs to stay consistent for skills to compound.',
            'Tech expertise becomes the primary credential.',
            'Can transition to entrepreneurship or leadership.',
            'Fast-growing field with continuous opportunities.',
          ],
        },
      ],
    },
  },
  
  govt_technical_services: {
    first_time: {
      categoryId: 'govt_technical_services',
      attemptType: 'first_time',
      title: 'Government & Technical Service Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'This path emphasizes structure and predictability.',
            'Preparation often feels disciplined rather than chaotic.',
            'Competitive exams (GATE, ESE) require sustained effort.',
            'Stability and security become primary motivations.',
            'Public service orientation develops.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Patience becomes essential: progress is steady, not fast.',
            'Consistency often matters more than intensity.',
            'Exam cycles and preparation continue.',
            'Technical expertise develops in chosen domain.',
            'Government sector opportunities become clear.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Stability and societal contribution define this path.',
            'Growth tends to be predictable and role-structured.',
            'Technical leadership in public infrastructure.',
            'Stable careers with meaningful impact.',
            'Financial security and work-life balance.',
          ],
        },
      ],
    },
    '12th': {
      categoryId: 'govt_technical_services',
      attemptType: '12th',
      title: 'Government & Technical Services Path Journey (12th)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transitioning from 12th to government technical services requires understanding of public sector roles.',
            'College pace and expectations differ from school-level preparation.',
            'Foundation building in technical and administrative skills is critical.',
            'Understanding of government systems and processes becomes important.',
            'Public service orientation starts to develop.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Technical expertise and understanding of government systems matter more.',
            'Preparation for competitive exams and government recruitment becomes critical.',
            'Career direction in public sector becomes clearer.',
            'Skills in both technical and administrative areas start to compound.',
            'Professional identity in public service strengthens.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Government technical services provide stable career paths.',
            'Technical expertise compounds with administrative experience.',
            'Can progress to higher positions through exams and experience.',
            'Job security and benefits are significant advantages.',
            'Career growth depends on continuous learning and service excellence.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'govt_technical_services',
      attemptType: 'repeater',
      title: 'Government & Technical Service Path Journey (Repeater)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Past exam exposure can help manage preparation pressure.',
            'Confidence often rebuilds gradually.',
            'Structured exam preparation feels familiar.',
            'Stability becomes more attractive after uncertainty.',
            'Public service provides different validation.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Consistency outweighs intensity.',
            'Emotional regulation becomes an advantage.',
            'Technical expertise develops steadily.',
            'Government sector stability provides relief.',
            'Career progression becomes predictable.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Many find satisfaction in predictable roles with defined growth paths.',
            'Stability can reduce decision fatigue over time.',
            'Technical leadership in critical infrastructure.',
            'Sustainable careers with societal impact.',
            'Work-life balance and financial security.',
          ],
        },
      ],
    },
  },
  
  flexible_transition: {
    first_time: {
      categoryId: 'flexible_transition',
      attemptType: 'first_time',
      title: 'Flexible / Transition Path Journey',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'This phase often feels exploratory rather than decisive.',
            'Relief from immediate pressure is common.',
            'Foundation-building with reduced pressure.',
            'Medical/science foundation preserved.',
            'Identity evolves gradually.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Clarity develops through exposure and small experiments.',
            'Initiative matters more than rigid structure.',
            'Can pivot to any other category.',
            'Foundation enables multiple paths.',
            'Some transition to specific categories.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Many transition into more defined paths once confidence stabilizes.',
            'The goal is momentum without panic decisions.',
            'Non-linear but stable career trajectory.',
            'Unique hybrid paths emerge.',
            'Identity fully formed around chosen path.',
          ],
        },
      ],
    },
    repeater: {
      categoryId: 'flexible_transition',
      attemptType: 'repeater',
      title: 'Flexible / Transition Path Journey (Repeater)',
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
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Recovery and clarity formation progress.',
            'Interest-based choices replace pressure-driven ones.',
            'Engineering/technical foundation enables multiple paths.',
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
    '12th': {
      categoryId: 'flexible_transition',
      attemptType: '12th',
      title: 'Flexible / Transition Path Journey (12th)',
      slides: [
        {
          title: 'Early Phase (0–18 months)',
          bullets: [
            'Transitioning from 12th to flexible programs allows exploration of different paths.',
            'College pace and expectations differ from school-level preparation.',
            'Foundation building with flexibility to explore is critical.',
            'Exposure to different fields and career options becomes important.',
            'This phase often feels exploratory rather than decisive.',
          ],
        },
        {
          title: 'Mid Phase (2–4 years)',
          bullets: [
            'Exploration leads to clearer career direction over time.',
            'Flexibility allows adaptation to changing interests and opportunities.',
            'Career direction becomes clearer with exposure to different fields.',
            'Skills and experience start to compound in chosen direction.',
            'Professional identity develops based on exploration and choice.',
          ],
        },
        {
          title: 'Longer View (6–10 years)',
          bullets: [
            'Flexible paths often lead to unique career combinations.',
            'Adaptability and diverse skills become significant advantages.',
            'Can transition between fields or combine different interests.',
            'Career growth depends on continuous learning and adaptation.',
            'Unique career paths emerge from exploration and flexibility.',
          ],
        },
      ],
    },
  },
};




