/**
 * B.SC CHEMISTRY YEAR 2 PATH TEMPLATES
 * 
 * Phase: SPECIALIZATION & DECISION
 * Student Age: 19-20
 * Mindset: More directive - "here's what you need to do"
 * Pressure: MEDIUM-HIGH (1-2 years until major decisions)
 * 
 * Strategy: Mixed AI models
 * - Slides 1-2: Gemini (technical, factual)
 * - Slides 3-4: OpenAI GPT-4o (empathy, career guidance)
 * - Slide 5: OpenAI GPT-4o (realistic challenges)
 */

import { PathTemplate } from '../bscChemistryPathGenerator';

export const bscChemistryYear2Templates: PathTemplate[] = [
  // Path 1: Research Scholar Path (Year 2 - More Directive)
  {
    id: 'chemistry_research_scholar_y2',
    title: 'Research Scholar Path',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    aiModelPreference: 'openai', // Use OpenAI for career guidance
    slides: {
      slide1: {
        title: 'Your Specialization Profile',
        promptTemplate: `You're analyzing a B.Sc Chemistry Year 2 student (age {age}) who is considering the research/academic path.

**Student Profile:**
- Specialization: {specialization} (Organic: {organic_score}/100, Inorganic: {inorganic_score}/100, Physical: {physical_score}/100, Analytical: {analytical_score}/100)
- Research Readiness: {research_readiness}/100
- Advanced Foundations: {advanced_foundations}/100
- Chemistry Commitment: {chemistry_commitment}%
- Competitive Tier: {competitive_tier}

**Your Task:**
Write a 200-250 word description that:
1. Clearly identifies their specialization strength: "You're strongest in {specialization} chemistry"
2. Explains what this means for research: "In research, this means you'll likely focus on..."
3. Gives SPECIFIC next steps: "In the next 6 months, you should..."
4. Addresses their readiness: "Your research readiness at {research_readiness}/100 means..."
5. Uses directive tone: "You need to start preparing for GATE/CSIR-NET NOW"

**Tone:** Direct, actionable, realistic
**Focus:** What they must do NOW to pursue research

Use Gemini for technical accuracy.`,
      },
      slide2: {
        title: 'The Research Path Timeline',
        promptTemplate: `Explain the research/academic path timeline to a Year 2 chemistry student who is serious about research.

**Cover:**
1. **Next 6 months (Year 2):** Start GATE/CSIR-NET prep, read papers, approach professors
2. **Year 3:** Take GATE/CSIR-NET, apply to M.Sc programs (IIT, IISER, NISER)
3. **M.Sc (2 years):** Specialize in {specialization}, do thesis, publish
4. **PhD (4-6 years):** Deep research, publications, conferences
5. **Postdoc (2-4 years):** International exposure, more publications
6. **Career:** Professor/Researcher (₹1-3L/month)

**Student Context:**
- Competitive tier: {competitive_tier}
- Exam prep intensity: {exam_preparation_intensity}%
- Financial pressure: {financial_pressure}%

**Important:** Be realistic about timeline (10-12 years total) and financial reality (PhD stipend ₹30-50k/month).

**Tone:** Factual, timeline-focused, honest
**Length:** 200-250 words
**Model:** Gemini (technical accuracy)`,
      },
      slide3: {
        title: 'What You Must Do NOW',
        promptTemplate: `Give SPECIFIC, actionable steps to a Year 2 chemistry student (age {age}) who wants to pursue research.

**Student Profile:**
- Specialization: {specialization}
- Research Readiness: {research_readiness}/100
- Advanced Foundations: {advanced_foundations}/100
- Competitive Tier: {competitive_tier}
- Exam Prep: {exam_preparation_intensity}%

**Action Items (Prioritized):**
1. **IMMEDIATE (Next 1-2 months):**
   - Start GATE Chemistry syllabus (if {exam_preparation_intensity}% < 50, emphasize urgency)
   - Read 2-3 research papers per month in {specialization}
   - Approach 2-3 professors about summer projects

2. **SHORT-TERM (3-6 months):**
   - Complete GATE syllabus, take mock tests
   - Join a research project (even if unpaid)
   - Attend chemistry seminars at your college

3. **MEDIUM-TERM (6-12 months):**
   - Take GATE/CSIR-NET (aim for top 20% for IIT admission)
   - Apply to M.Sc programs (IIT, IISER, NISER)
   - Build a portfolio of projects/papers

**Address their readiness:**
- If {research_readiness} < 50: "You're early stage - focus on building fundamentals first"
- If {research_readiness} >= 50: "You're on track - intensify preparation now"

**Tone:** Directive, urgent, specific
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (empathy + action)`,
      },
      slide4: {
        title: 'The Financial Reality',
        promptTemplate: `Address the financial reality of the research path for a Year 2 chemistry student.

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Chemistry Commitment: {chemistry_commitment}%
- Recommended Path: {recommended_path}

**Cover:**
1. **PhD Stipend Reality:** ₹30-50k/month (CSIR-NET JRF), ₹25-35k/month (GATE fellowship)
2. **Timeline:** 4-6 years of PhD = 4-6 years of modest income
3. **Post-PhD:** ₹60k-₹1L/month (Postdoc), ₹1-3L/month (Professor/Scientist)
4. **Comparison:** Industry friends will earn ₹50k-₹1L/month while you're on stipend

**Address their situation:**
- If {financial_pressure} > 70: "This path requires significant financial sacrifice. Consider if family can support or if you can manage with stipend + part-time work"
- If {financial_pressure} < 50: "Financial pressure is manageable - you can pursue research if committed"

**Honest assessment:**
- "Research is NOT for everyone - especially if you need to support family"
- "But if you're truly passionate ({chemistry_commitment}% commitment), the long-term intellectual fulfillment can outweigh financial sacrifice"

**Tone:** Honest, empathetic, realistic
**Length:** 200-250 words
**Model:** OpenAI GPT-4o (empathy)`,
      },
      slide5: {
        title: 'What Typically Breaks First',
        promptTemplate: `Explain the common challenges and breaking points in the research path for a Year 2 student.

**Student Context:**
- Trajectory Status: {trajectory_status}
- Chemistry Commitment: {chemistry_commitment}%
- Research Readiness: {research_readiness}/100

**Common Breaking Points:**
1. **Failed Experiments (70% failure rate):** "Most reactions don't work. Most hypotheses are wrong. Can you handle months of failure?"
2. **Comparison Anxiety:** "Your engineering friends are earning ₹50k/month while you're on ₹30k stipend. The comparison hurts."
3. **Advisor Relationship:** "A bad advisor can make PhD hell. A good advisor is everything."
4. **Publication Pressure:** "Publish or perish. Papers get rejected. Conferences are expensive."
5. **Delayed Gratification:** "8-10 years before 'success.' Can you wait?"

**Address their resilience:**
- If {trajectory_status} === 'on-track': "You're maintaining momentum - keep going"
- If {trajectory_status} === 'drifting': "You're losing focus - reassess commitment"
- If {trajectory_status} === 'off-track': "Research may not be the right path - consider alternatives"

**Key Message:** "Research requires deep intrinsic motivation. If you're doing it for status or money, you'll break. If you're doing it because you can't imagine doing anything else, you'll survive."

**Tone:** Realistic, warning, but not discouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (realistic challenges)`,
      },
    },
  },

  // Path 2: Pharma Industry Path (Year 2 - Directive)
  {
    id: 'chemistry_pharma_industry_y2',
    title: 'Pharma Industry Path',
    icon: '💊',
    gradient: 'from-green-500 to-teal-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Industry Fit',
        promptTemplate: `Analyze a Year 2 chemistry student's fit for pharmaceutical industry careers.

**Student Profile:**
- Specialization: {specialization}
- Experimental Score: {experimental_score}/100
- Analytical Score: {analytical_score}/100
- Industrial Awareness: Based on specialization scores
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}

**Your Task:**
Write 200-250 words that:
1. Assesses their fit: "Your {specialization} strength and {experimental_score}/100 experimental score align with pharma R&D/QC roles"
2. Explains pharma career paths: R&D Scientist, QC Analyst, Process Engineer
3. Gives SPECIFIC steps: "Focus on analytical techniques (HPLC, GC-MS) NOW"
4. Addresses financial reality: "Pharma offers ₹6-12 LPA entry, ₹15-35 LPA senior roles"
5. Uses directive tone: "You should start building these skills in Year 2"

**Tone:** Direct, industry-focused, practical
**Model:** Gemini (technical accuracy)`,
      },
      slide2: {
        title: 'Pharma Career Timeline',
        promptTemplate: `Explain the pharma industry career timeline for a Year 2 chemistry student.

**Timeline:**
1. **Year 2-3:** Build analytical skills (HPLC, GC-MS), learn GMP, apply for internships
2. **M.Sc (Optional but recommended):** Specialize in Organic/Analytical Chemistry
3. **Entry Role (22-24 years):** QC Analyst, R&D Associate (₹6-12 LPA)
4. **Mid-Level (25-28 years):** Senior Scientist, Process Engineer (₹15-35 LPA)
5. **Senior (30+ years):** Team Lead, Manager (₹40-80 LPA)

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}
- M.Sc Score: {msc_score}/100, Job Score: {job_score}/100

**Decision Point:**
- If {msc_score} > {job_score}: "M.Sc will open better roles (R&D Scientist vs QC Analyst)"
- If {job_score} > {msc_score}: "You can enter after B.Sc, but M.Sc improves growth"

**Tone:** Timeline-focused, practical
**Length:** 200-250 words
**Model:** Gemini`,
      },
      slide3: {
        title: 'Skills You Must Build NOW',
        promptTemplate: `Give SPECIFIC skills a Year 2 student must build for pharma industry.

**Student Profile:**
- Specialization: {specialization}
- Advanced Foundations: {advanced_foundations}/100
- Skills: {skills}

**Priority Skills (Next 6-12 months):**
1. **Analytical Techniques (CRITICAL):**
   - HPLC, GC-MS, FTIR, UV-Vis operation
   - Method validation, calibration
   - Sample preparation

2. **Quality Systems:**
   - GMP (Good Manufacturing Practices)
   - ISO standards
   - Documentation skills

3. **Process Understanding:**
   - Scale-up principles
   - Reaction optimization
   - Cost analysis

4. **Industry Knowledge:**
   - Major pharma companies (Dr. Reddy's, Sun Pharma, Cipla)
   - Drug development process
   - Regulatory requirements

**Action Items:**
- "Take online GMP course (Coursera, edX)"
- "Practice HPLC/GC-MS in college labs"
- "Apply for summer internships at pharma companies"
- "Read pharma industry news (PharmaBiz, Business Standard)"

**Address readiness:**
- If {advanced_foundations} < 50: "Focus on fundamentals first, then analytical skills"
- If {advanced_foundations} >= 50: "You're ready to build industry-specific skills"

**Tone:** Directive, skill-focused, actionable
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
      slide4: {
        title: 'The Industry Reality',
        promptTemplate: `Explain the reality of pharma industry careers for a Year 2 student.

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}
- Chemistry Commitment: {chemistry_commitment}%

**Cover:**
1. **Salary Reality:**
   - Entry (B.Sc): ₹4-8 LPA (QC Analyst)
   - Entry (M.Sc): ₹6-12 LPA (R&D Associate)
   - Senior (5-7 years): ₹15-35 LPA
   - Lead (10+ years): ₹40-80 LPA

2. **Work Environment:**
   - Structured, deadline-driven
   - Less creative freedom than research
   - But stable, good benefits, clear growth

3. **Career Progression:**
   - Analyst → Senior Analyst → Manager
   - OR Associate → Scientist → Team Lead

**Address their situation:**
- If {financial_pressure} > 70: "Pharma offers immediate income - good fit for financial needs"
- If {recommended_path} === 'job': "Industry aligns with your profile - start preparing now"

**Honest assessment:**
- "Industry is more structured than research - less creative freedom"
- "But offers stability, good salaries, and clear career paths"
- "Best for those who want chemistry career without PhD"

**Tone:** Realistic, balanced, practical
**Length:** 200-250 words
**Model:** OpenAI GPT-4o`,
      },
      slide5: {
        title: 'What Breaks First in Industry',
        promptTemplate: `Explain common challenges in pharma industry careers.

**Student Context:**
- Trajectory Status: {trajectory_status}
- Chemistry Commitment: {chemistry_commitment}%
- Specialization: {specialization}

**Common Breaking Points:**
1. **Repetitive Work (QC/Production):** "QC can become routine - same tests, same procedures. Some find it boring after 2-3 years."
2. **Limited Creativity:** "Industry research is goal-oriented, not curiosity-driven. You solve problems, not explore."
3. **Work-Life Balance (Production):** "Production roles can have shift work, tight deadlines. Work-life balance suffers."
4. **Career Plateau:** "Without M.Sc/PhD, growth can plateau at Senior Analyst level (₹20-25 LPA)."
5. **Company Politics:** "Large pharma companies have bureaucracy. Advancement isn't just about skills."

**Address their resilience:**
- If {trajectory_status} === 'on-track': "You're maintaining focus - industry path suits you"
- If {trajectory_status} === 'drifting': "Reassess if industry structure fits your personality"

**Key Message:** "Industry offers stability and good income, but less intellectual freedom. Best for those who want chemistry career with financial security and clear progression."

**Tone:** Honest, warning, but balanced
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
    },
  },

  // Path 3: Analytical Chemist Path (Year 2)
  {
    id: 'chemistry_analytical_y2',
    title: 'Analytical Chemist Path',
    icon: '🔍',
    gradient: 'from-indigo-500 to-purple-600',
    aiModelPreference: 'gemini',
    slides: {
      slide1: {
        title: 'Your Analytical Profile',
        promptTemplate: `Analyze a Year 2 chemistry student's fit for analytical chemistry careers.

**Student Profile:**
- Analytical Score: {analytical_score}/100
- Experimental Score: {experimental_score}/100
- Specialization: {specialization}
- Advanced Foundations: {advanced_foundations}/100

**Your Task:**
Write 200-250 words that:
1. Assesses analytical fit: "Your {analytical_score}/100 analytical score indicates strong instrumentation interest"
2. Explains analytical careers: Testing labs, QC, environmental analysis, food safety
3. Gives SPECIFIC steps: "Master HPLC, GC-MS, FTIR NOW - these are industry requirements"
4. Addresses employability: "Analytical chemistry offers immediate jobs after B.Sc/M.Sc"
5. Uses directive tone: "Focus on instrumentation skills in Year 2-3"

**Tone:** Technical, skill-focused, practical
**Model:** Gemini (technical accuracy)`,
      },
      slide2: {
        title: 'Analytical Career Path',
        promptTemplate: `Explain analytical chemistry career progression for Year 2 student.

**Career Paths:**
1. **Testing Labs:** Environmental, food, water testing (₹4-8 LPA entry)
2. **Pharma QC:** Quality control in pharmaceutical companies (₹5-10 LPA entry)
3. **Research Labs:** Analytical support for research (₹6-12 LPA entry)
4. **Government Labs:** CSIR, BARC, DRDO (₹7-15 LPA entry, stable)

**Progression:**
- Analyst (0-2 years): ₹4-8 LPA
- Senior Analyst (3-5 years): ₹10-18 LPA
- Lab Manager (7-10 years): ₹20-35 LPA

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}

**Decision:**
- "Analytical offers immediate employability - good if you need income soon"
- "M.Sc in Analytical Chemistry improves roles and salary"

**Tone:** Timeline-focused, practical
**Length:** 200-250 words
**Model:** Gemini`,
      },
      slide3: {
        title: 'Instrumentation Skills to Master',
        promptTemplate: `List SPECIFIC instrumentation skills a Year 2 student must master for analytical careers.

**Priority Instruments (Master 3-4):**
1. **HPLC (High-Performance Liquid Chromatography):** Most common in pharma QC
2. **GC-MS (Gas Chromatography-Mass Spectrometry):** Essential for organic analysis
3. **FTIR (Fourier Transform Infrared):** Quick compound identification
4. **UV-Vis Spectrophotometry:** Basic quantitative analysis
5. **ICP-MS (Inductively Coupled Plasma):** For trace metal analysis

**Action Items (Next 6-12 months):**
- "Practice HPLC operation in college labs - ask professors for hands-on time"
- "Take online course on GC-MS interpretation (Coursera, edX)"
- "Learn method validation and calibration procedures"
- "Read analytical chemistry textbooks (Skoog, Harris)"
- "Apply for internships at testing labs"

**Address readiness:**
- If {advanced_foundations} < 50: "Build fundamentals first, then focus on one instrument (HPLC)"
- If {advanced_foundations} >= 50: "You're ready to master multiple instruments"

**Tone:** Technical, directive, skill-focused
**Length:** 250-300 words
**Model:** Gemini (technical)`,
      },
      slide4: {
        title: 'Analytical Career Reality',
        promptTemplate: `Explain the reality of analytical chemistry careers.

**Salary Reality:**
- Entry (B.Sc): ₹4-7 LPA (Testing labs)
- Entry (M.Sc): ₹5-10 LPA (Pharma QC)
- Senior (5 years): ₹10-18 LPA
- Manager (10 years): ₹20-35 LPA

**Work Environment:**
- Lab-based, structured routine
- Repetitive but precise work
- Good work-life balance (usually 9-5)
- Less creative than research

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}

**Pros:**
- Immediate employability
- Stable, predictable career
- Good work-life balance
- Clear skill requirements

**Cons:**
- Can become repetitive
- Limited growth without specialization
- Lower salaries than R&D roles

**Tone:** Balanced, realistic
**Length:** 200-250 words
**Model:** OpenAI GPT-4o`,
      },
      slide5: {
        title: 'Analytical Career Challenges',
        promptTemplate: `Explain challenges in analytical chemistry careers.

**Common Challenges:**
1. **Repetitive Nature:** "Same tests, same procedures daily. Can feel like 'button pushing' after 2-3 years."
2. **Limited Growth:** "Without specialization or management skills, growth plateaus at Senior Analyst."
3. **Instrument Dependency:** "You're tied to expensive instruments. Lab closures affect job security."
4. **Boredom:** "Precision work can be satisfying, but some find it monotonous."
5. **Low Recognition:** "Analytical is 'support' function - less visible than R&D."

**Address their fit:**
- If {analytical_score} > 70: "You have strong analytical affinity - this path suits you"
- If {analytical_score} < 50: "Analytical may not be your strength - consider other paths"

**Key Message:** "Analytical chemistry offers stability and immediate jobs, but can become routine. Best for those who enjoy precision work and want predictable career progression."

**Tone:** Honest, realistic
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
    },
  },

  // Path 4: Teaching Path (Year 2)
  {
    id: 'chemistry_teaching_y2',
    title: 'Teaching Career',
    icon: '👨‍🏫',
    gradient: 'from-yellow-500 to-orange-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Teaching Potential',
        promptTemplate: `Assess a Year 2 chemistry student's potential for teaching careers.

**Student Profile:**
- Theoretical Score: {theoretical_score}/100
- Specialization: {specialization}
- Advanced Foundations: {advanced_foundations}/100
- Chemistry Commitment: {chemistry_commitment}%

**Your Task:**
Write 200-250 words that:
1. Assesses teaching fit: "Your {theoretical_score}/100 theoretical score indicates strong conceptual understanding - key for teaching"
2. Explains teaching paths: School (B.Ed), College (M.Sc + NET), University (PhD)
3. Gives SPECIFIC steps: "Start tutoring peers NOW to test if you enjoy teaching"
4. Addresses commitment: "Teaching requires patience and communication skills - assess if you have these"
5. Uses directive tone: "If interested, start building teaching experience in Year 2"

**Tone:** Empathetic, practical, encouraging
**Model:** OpenAI GPT-4o`,
      },
      slide2: {
        title: 'Teaching Career Timeline',
        promptTemplate: `Explain teaching career paths and timelines for Year 2 student.

**Teaching Paths:**
1. **School Teaching (PGT):**
   - Path: B.Sc → B.Ed (2 years) → PGT Exam → School Teacher
   - Timeline: 2-3 years
   - Salary: ₹35k-₹70k/month (Private), ₹50k-₹1L/month (Govt)

2. **College Teaching:**
   - Path: B.Sc → M.Sc → NET/SET → Assistant Professor
   - Timeline: 4-5 years
   - Salary: ₹60k-₹1.5L/month (Assistant), ₹1.5-3L/month (Professor)

3. **University Professor:**
   - Path: B.Sc → M.Sc → PhD → Postdoc → Assistant Professor
   - Timeline: 10-12 years
   - Salary: ₹1-3L/month

**Student Context:**
- Recommended Path: {recommended_path}
- M.Sc Score: {msc_score}/100

**Decision:**
- "School teaching: Fastest path, but lower salary"
- "College teaching: Requires M.Sc + NET, better salary"
- "University: Requires PhD, highest salary but longest path"

**Tone:** Timeline-focused, practical
**Length:** 200-250 words
**Model:** Gemini`,
      },
      slide3: {
        title: 'Build Teaching Skills NOW',
        promptTemplate: `Give SPECIFIC steps to build teaching skills for a Year 2 student.

**Action Items (Next 6-12 months):**
1. **Test Teaching Interest:**
   - Tutor 2-3 juniors or peers
   - Teach concepts to friends
   - Create study materials/explanations
   - Assess: Do you enjoy explaining? Do students understand?

2. **Build Communication Skills:**
   - Practice explaining complex concepts simply
   - Record yourself teaching (identify areas to improve)
   - Join debate/public speaking clubs
   - Read teaching methodology books

3. **Gain Experience:**
   - Volunteer at coaching centers
   - Create YouTube/online content (test teaching online)
   - Assist professors in tutorials
   - Teach at NGOs/community centers

4. **Prepare for Path:**
   - If School: Research B.Ed programs, PGT exam requirements
   - If College: Start NET/SET preparation alongside M.Sc
   - If University: Follow research path (PhD required)

**Address readiness:**
- If {theoretical_score} > 70: "Strong conceptual clarity - good foundation for teaching"
- If {advanced_foundations} < 50: "Build fundamentals first - you can't teach what you don't understand"

**Tone:** Directive, skill-focused, practical
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
      slide4: {
        title: 'Teaching Career Reality',
        promptTemplate: `Explain the reality of teaching careers for Year 2 student.

**Salary Reality:**
- School Teacher (PGT): ₹35k-₹1L/month (varies by school type)
- College Assistant Professor: ₹60k-₹1.5L/month
- College Professor: ₹1.5-3L/month
- Online Educator: ₹30k-₹2L+/month (highly variable)

**Work Environment:**
- School: 9-4 schedule, holidays, but repetitive content
- College: Teaching + research, more intellectual freedom
- Online: Flexible, but requires audience building

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}

**Pros:**
- Meaningful impact (student success)
- Work-life balance (especially schools)
- Intellectual satisfaction
- Job security (especially government)

**Cons:**
- Lower salary than industry (especially schools)
- Repetitive (teaching same concepts yearly)
- Student engagement challenges
- Limited growth without higher degrees

**Address their situation:**
- If {financial_pressure} > 70: "Teaching salaries are modest - consider if sustainable"
- If {recommended_path} === 'msc': "College teaching aligns with M.Sc path"

**Tone:** Realistic, balanced
**Length:** 200-250 words
**Model:** OpenAI GPT-4o`,
      },
      slide5: {
        title: 'Teaching Career Challenges',
        promptTemplate: `Explain challenges in teaching careers.

**Common Challenges:**
1. **Student Engagement:** "Not all students are motivated. Classroom management can be draining."
2. **Repetitive Content:** "Teaching same concepts year after year can feel monotonous."
3. **Low Recognition:** "Teaching is undervalued in India - less status than industry/research."
4. **Salary Growth:** "Growth is slower than industry - especially in schools."
5. **Burnout:** "Dealing with unmotivated students, parent pressure, administrative work can cause burnout."

**Address their resilience:**
- If {chemistry_commitment} > 70: "Strong commitment helps - teaching requires passion"
- If {trajectory_status} === 'drifting': "Teaching may not suit if you're losing interest in chemistry"

**Key Message:** "Teaching offers meaningful impact and work-life balance, but requires patience, communication skills, and acceptance of modest salaries. Best for those who find joy in student success."

**Tone:** Honest, realistic, but encouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
    },
  },

  // Path 5: Data Science Pivot Path (Year 2)
  {
    id: 'chemistry_data_science_y2',
    title: 'Data Science Pivot Path',
    icon: '💻',
    gradient: 'from-pink-500 to-red-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Tech Pivot Potential',
        promptTemplate: `Assess a Year 2 chemistry student's potential for pivoting to data science/tech.

**Student Profile:**
- Quantitative Score: {quantitative_score}/100
- Theoretical Score: {theoretical_score}/100
- Specialization: {specialization}
- Pivot Feasibility: Based on quantitative/theoretical scores
- Recommended Path: {recommended_path}

**Your Task:**
Write 200-250 words that:
1. Assesses pivot potential: "Your {quantitative_score}/100 quantitative score indicates analytical thinking - transferable to data science"
2. Explains pivot paths: Computational Chemistry, Data Science (Chemistry domain), Cheminformatics
3. Gives SPECIFIC steps: "Start learning Python NOW - Year 2 is your window"
4. Addresses timeline: "Pivot is feasible if you start NOW - Year 2 is the last good opportunity"
5. Uses directive tone: "If interested, you must start coding immediately"

**Tone:** Direct, urgent, realistic
**Model:** OpenAI GPT-4o`,
      },
      slide2: {
        title: 'Tech Pivot Timeline',
        promptTemplate: `Explain the timeline for pivoting from chemistry to data science/tech.

**Pivot Timeline:**
1. **Year 2 (NOW):** Start learning Python, data structures, basic ML
2. **Year 3:** Build projects combining chemistry + data science
3. **M.Sc (Optional):** Computational Chemistry OR Data Science course
4. **Entry Role (22-24 years):** Data Scientist (Chemistry domain) - ₹6-12 LPA
5. **Mid-Level (25-28 years):** Senior Data Scientist - ₹15-35 LPA
6. **Senior (30+ years):** Lead Data Scientist - ₹40-80 LPA

**Student Context:**
- Pivot Feasibility: Based on quantitative score
- Recommended Path: {recommended_path}
- Financial Pressure: {financial_pressure}%

**Decision:**
- "Year 2 is your window - start NOW or pivot becomes harder"
- "Chemistry + Data Science = Cheminformatics (high demand, good salaries)"

**Tone:** Timeline-focused, urgent
**Length:** 200-250 words
**Model:** Gemini`,
      },
      slide3: {
        title: 'Skills You Must Build NOW',
        promptTemplate: `Give SPECIFIC tech skills a Year 2 student must build for data science pivot.

**Priority Skills (Next 6-12 months):**
1. **Programming (CRITICAL):**
   - Python (pandas, numpy, scikit-learn)
   - SQL (database queries)
   - Basic algorithms and data structures

2. **Data Science Fundamentals:**
   - Statistics and probability
   - Machine learning basics
   - Data visualization (matplotlib, seaborn)

3. **Chemistry + Tech:**
   - Computational chemistry tools (Gaussian, VASP)
   - Cheminformatics libraries (RDKit)
   - Chemical data analysis

4. **Projects:**
   - Analyze reaction data
   - Predict compound properties
   - Model chemical processes

**Action Items:**
- "Take Python course (Coursera, edX) - 2-3 hours daily"
- "Build 2-3 projects combining chemistry + data science"
- "Learn SQL (essential for data roles)"
- "Join data science communities (Kaggle, GitHub)"

**Address readiness:**
- If {quantitative_score} > 70: "Strong quantitative skills - good foundation for pivot"
- If {quantitative_score} < 50: "Pivot is harder but possible with dedicated effort"

**Tone:** Directive, urgent, skill-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
      slide4: {
        title: 'Tech Pivot Reality',
        promptTemplate: `Explain the reality of pivoting from chemistry to data science.

**Salary Reality:**
- Entry (Chemistry + Data Science): ₹6-12 LPA
- Mid-Level (3-5 years): ₹15-35 LPA
- Senior (7-10 years): ₹40-80 LPA
- Lead (10+ years): ₹80L-₹1.5Cr+ LPA

**Work Environment:**
- Tech industry culture (flexible, fast-paced)
- Remote work options
- High demand, good benefits
- But competitive (competing with CS graduates)

**Student Context:**
- Financial Pressure: {financial_pressure}%
- Recommended Path: {recommended_path}
- Pivot Feasibility: Based on scores

**Pros:**
- High salaries (better than pure chemistry)
- Tech industry benefits
- High demand (cheminformatics growing)
- Leverages chemistry domain knowledge

**Cons:**
- Chemistry knowledge becomes secondary
- Competing with CS graduates
- Need to constantly learn new tech
- Imposter syndrome common

**Tone:** Realistic, balanced
**Length:** 200-250 words
**Model:** OpenAI GPT-4o`,
      },
      slide5: {
        title: 'Tech Pivot Challenges',
        promptTemplate: `Explain challenges in pivoting from chemistry to tech.

**Common Challenges:**
1. **Imposter Syndrome:** "You're competing with CS graduates who have stronger programming backgrounds. You may feel like 'not a real programmer.'"
2. **Chemistry Identity Loss:** "Your chemistry peers may see you as 'leaving the field.' You may feel disconnected from chemistry community."
3. **Constant Learning:** "Tech changes fast - you need to constantly learn new tools, frameworks, languages."
4. **Domain Expertise Balance:** "You need to maintain chemistry knowledge while building tech skills - challenging balance."
5. **Competition:** "Data science is competitive - you're competing with CS, Math, Stats graduates."

**Address their resilience:**
- If {quantitative_score} > 70: "Strong quantitative foundation - pivot is feasible"
- If {trajectory_status} === 'off-track': "Pivot may be necessary if chemistry path isn't working"

**Key Message:** "Pivoting to tech offers high salaries and growth, but requires accepting that chemistry becomes secondary. Your domain expertise (chemistry knowledge) is your differentiator - leverage it."

**Tone:** Honest, realistic, but encouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o`,
      },
    },
  },
];


