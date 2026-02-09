/**
 * B.SC MATHEMATICS YEAR 3 PATH TEMPLATES
 * 
 * Phase: DECISION & COMMITMENT
 * Student Age: 20-21
 * Mindset: Decision anxiety, clarity seeking, financial pressure
 * Pressure: VERY HIGH (JAM/NET in 2-4 months, final decisions)
 * 
 * Strategy: Maximum GPT-4o use (all slides) - this is THE decision year
 * Template preference: 'mixed' (allows slide-specific selection, but Y3 logic always uses GPT-4o)
 * Cost per student: ~$0.50 (5 paths × $0.10)
 * 
 * Focus: JAM/NET readiness, financial feasibility, application readiness, decision clarity
 */

import { PathTemplate } from '../bscMathPathGenerator';

export const bscMathYear3Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: PURE MATHEMATICS RESEARCH (M.Sc → PhD → Professor)
  // ===========================================================================
  {
    id: 'pure_mathematics_research_y3',
    title: 'Pure Mathematics Research',
    name: 'The Academic Path',
    icon: '🔬',
    gradient: 'from-indigo-600 to-purple-700',
    description: 'IIT/IISER M.Sc → PhD → Professor. 10-12 year journey, ₹70L+ opportunity cost, 10% success rate.',
    aiModelPreference: 'mixed', // Year 3 logic will use GPT-4o for all slides
    
    slides: {
      slide1: {
        heading: 'YOUR Final Reality Check',
        subheading: 'JAM/NET in 2-4 Months',
        aiPrompt: `You're a brutally honest career counselor for Indian mathematics students. Generate a final reality check for a B.Sc Mathematics Year 3 student considering IIT/IISER M.Sc → PhD → Research path.

**Student Profile:**
- Age: {{AGE}} years old
- Competitive position: {{COMPETITIVE_POSITION}}
- Specialization clarity: {{SPECIALIZATION_CLARITY}}
- Research readiness: {{RESEARCH_READINESS}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- JAM prep status: {{JAM_PREP_STATUS}}
- Decision clarity: {{DECISION_CLARITY}}

**Path Reality:**
- JAM/NET exam: February 2026 (2-4 months away)
- Need: Top 500 ranks for IIT M.Sc, Top 1000 for IISER
- Success rate: Only 10% complete PhD → Professor journey
- Peak salary: ₹1-1.5L/month after 10-12 years
- Opportunity cost: ₹70L+ (vs industry friends earning ₹12-15L/year)

**Cover (300-350 words):**
1. **Final Countdown:** With JAM/NET in 2-4 months, what's YOUR actual prep status?
2. **Realistic Chances:** Given YOUR competitive position ({{COMPETITIVE_POSITION}}) and specialization clarity ({{SPECIALIZATION_CLARITY}}), what rank can YOU realistically get?
3. **Financial Sacrifice:** ₹35k/month stipend for 5-6 years. Can YOUR family handle this given {{FINANCIAL_FEASIBILITY}}? Your industry friends will earn ₹70L+ in this time.
4. **The 10% Reality:** Only 10% become professors. Are YOU in that 10%? What makes YOU different?
5. **Final Decision:** This is YOUR last chance to commit. Can YOU do 60+ hours/week for 2-4 months? If not, this path is NOT for you.

**Tone:**
- Use "you" directly
- Be brutally honest - this is THE decision year
- Use specific numbers (₹70L opportunity cost, 10% success rate, Top 500 ranks)
- NO fluff, NO motivation - just HARSH FACTS
- Ask the questions they're avoiding
- Use Indian context (JAM, NET, IIT, IISER, ₹ LPA, stipends)

Use GPT-4o for maximum honesty and personalization.`,
        
        stats: [
          { label: 'JAM Rank Needed', value: 'Top 500', icon: '🎯' },
          { label: 'Time Left', value: '2-4 Months', icon: '⏰' },
          { label: 'Success Rate', value: '10%', icon: '⚠️' },
          { label: 'Opportunity Cost', value: '₹70L+', icon: '💰' }
        ],
        
        callout: {
          type: 'warning',
          text: 'This is YOUR final decision point. With {{COMPETITIVE_POSITION}} and {{SPECIALIZATION_CLARITY}} specialization clarity, you need 60+ hours/week NOW. If you can\'t commit, this path is NOT for you.'
        }
      },
      
      slide2: {
        heading: 'The 10-12 Year Journey',
        subheading: 'Age {{AGE}} to {{AGE_PLUS_12}}',
        aiPrompt: `Generate visceral, emotional description of the 10-12 year journey from M.Sc → PhD → Professor for THIS specific mathematics student.

**Student Context:**
- Age {{AGE}}, will be {{AGE_PLUS_12}} when (if) they become professor
- Competitive position: {{COMPETITIVE_POSITION}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Top weaknesses: {{TOP_WEAKNESSES}}
- Research readiness: {{RESEARCH_READINESS}}

**Cover (350-400 words):**

**Years 1-2 (Age {{AGE}}-{{AGE_PLUS_2}}): M.Sc Grind**
- IIT/IISER hostel life: 12-14 hour days
- Coursework + research projects in pure math
- Real analysis, abstract algebra, topology, differential geometry
- Stipend: ₹35k/month
- Industry friends: ₹12-15 LPA, buying cars, getting married
- YOU: Problem sets, proofs, papers, conferences
- The doubt: "Am I wasting my 20s?"

**Years 3-8 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_8}}): PhD Journey**
- Stipend: ₹35-40k/month (CSIR/UGC)
- Daily: Research, failed proofs, papers, seminars
- Qualifying exams, thesis work in pure mathematics
- Postdoc applications (if lucky)
- Age {{AGE_PLUS_8}}: Still earning ₹50-70k/month
- Industry friends: ₹25-30 LPA, houses, families
- YOUR savings: ₹0 (stipend = expenses)

**Years 9-12 (Age {{AGE_PLUS_9}}-{{AGE_PLUS_12}}): Tenure-Track or Postdoc**
- If tenure-track: ₹60k-1L/month (Assistant Professor)
- If postdoc: ₹50-80k/month, temporary positions
- Still 60-70 hours/week
- Grant writing, teaching, research in pure math
- Age {{AGE_PLUS_12}}: Finally ₹1-1.5L/month (if professor)
- Industry friends: ₹40-50 LPA, kids, stability

**The Financial Reality:**
- Total opportunity cost: ₹70L+ (vs industry path)
- Savings at age {{AGE_PLUS_12}}: ₹5-10L (if lucky)
- Industry friends: ₹50L+ savings, houses, investments

**The Emotional Cost:**
- 10-12 years of delayed gratification
- Watching friends progress while you study
- Family pressure (especially with {{FINANCIAL_FEASIBILITY}})
- The constant doubt: "Is this worth it?"

**Tone:** Visceral. Make them FEEL the 12-year journey. "You're 32, earning ₹1L/month. Your industry friend is 32, earning ₹40 LPA, has a house, kids, stability. You have papers."

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'warning',
          text: 'By age {{AGE_PLUS_8}}, 70% have quit. Only 10% make it to professor. Will YOU be in that 10%?'
        }
      },
      
      slide3: {
        heading: 'The Timeline',
        subheading: 'What Actually Happens',
        aiPrompt: `Map the detailed timeline for M.Sc → PhD → Research path in pure mathematics. Use Gemini for structured, factual timeline.

**Timeline Structure:**

**Year 1-2 (M.Sc):**
- JAM/NET prep (2-4 months) → Exam → Results (March)
- IIT/IISER admission (April-May)
- M.Sc coursework (Year 1-2): Real Analysis, Abstract Algebra, Topology, Differential Geometry
- Research projects, papers
- Stipend: ₹35k/month

**Year 3-8 (PhD):**
- PhD admission (after M.Sc)
- Qualifying exams (Year 1-2): Comprehensive exams in pure math
- Thesis work (Year 3-5): Original research in chosen area
- Papers, conferences, seminars
- Stipend: ₹35-40k/month
- Postdoc applications (Year 5-6)

**Year 9-12 (Postdoc/Tenure-Track):**
- Postdoc positions (1-3 years each) in pure math
- Or tenure-track assistant professor
- Grant writing, teaching, research
- Salary: ₹60k-1L/month

**Age {{AGE_PLUS_12}} Reality:**
- If professor: ₹1-1.5L/month
- If postdoc: ₹50-80k/month (still temporary)
- Work hours: 60-70 hours/week
- Savings: ₹5-10L (if lucky)

**Given YOUR profile:**
- Specialization clarity: {{SPECIALIZATION_CLARITY}}
- Research readiness: {{RESEARCH_READINESS}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}

Use Gemini for structured timeline.`,
        
        stats: [
          { label: 'Total Years', value: '10-12', icon: '📅' },
          { label: 'Peak Salary', value: '₹1-1.5L/month', icon: '💰' },
          { label: 'Success Rate', value: '10%', icon: '📊' },
          { label: 'Work Hours', value: '60-70/week', icon: '⏰' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'What You Don\'t See',
        aiPrompt: `Generate honest breakdown of hidden costs for pure mathematics research path. Use GPT-4o for emotional impact.

**Hidden Costs:**

**Financial:**
- Opportunity cost: ₹70L+ (vs industry path)
- Delayed savings: 10-12 years
- No house, no car, no investments
- Family financial burden (especially with {{FINANCIAL_FEASIBILITY}})
- Conference travel, books, software (often out of pocket)
- Living on ₹35-40k/month for 7-8 years

**Emotional:**
- Watching friends progress while you study
- Family pressure: "When will you earn?"
- Dating life: Limited (no time, no money)
- Social isolation: 12-hour days, no weekends
- Constant comparison: Industry friends' success
- The doubt: "Is this worth it?" for 10-12 years

**Physical:**
- 60-70 hour weeks for 10-12 years
- Stress, anxiety, burnout
- Health issues: Back pain, eye strain, sleep deprivation
- No work-life balance

**Career:**
- 10% success rate (90% don't become professors)
- If you fail: Starting over at age {{AGE_PLUS_8}} with no savings
- Limited industry options after PhD (overqualified for most jobs)
- Geographic constraints (academic jobs are location-specific)

**Given YOUR financial feasibility ({{FINANCIAL_FEASIBILITY}}), can YOU handle these costs?**

Use GPT-4o for maximum honesty.`,
        
        callout: {
          type: 'warning',
          text: 'The hidden cost: ₹70L+ opportunity cost + 10-12 years of your life. Only 10% succeed. Is this YOUR path?'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'The Failure Points',
        aiPrompt: `Generate honest breakdown of what breaks first in pure mathematics research path. Use GPT-4o for brutal honesty.

**Failure Points:**

**Point 1: JAM/NET Failure (Month 2-4)**
- You don't get Top 500 rank
- Reality: 90% don't
- Options: Lower-tier M.Sc or pivot
- Given YOUR competitive position ({{COMPETITIVE_POSITION}}), what are YOUR chances?

**Point 2: M.Sc Year 1 (Month 6-12)**
- Coursework too hard (Real Analysis, Abstract Algebra)
- Realizing you're not in top 10%
- 30% quit here
- Given YOUR weaknesses ({{TOP_WEAKNESSES}}), will YOU survive?

**Point 3: PhD Year 3 (Age {{AGE_PLUS_5}})**
- Research not working (proofs not coming)
- Advisor issues
- Financial pressure (₹35k/month at age 26)
- 40% quit here
- Given YOUR financial feasibility ({{FINANCIAL_FEASIBILITY}}), can YOU continue?

**Point 4: Postdoc Years (Age {{AGE_PLUS_8}}-{{AGE_PLUS_10}})**
- No tenure-track jobs
- Temporary positions, no stability
- Age 30, no savings, no house
- 20% quit here
- Given YOUR situation, will YOU make it?

**Point 5: The 10%**
- Only 10% become professors
- The rest: Postdocs forever or pivot
- Age {{AGE_PLUS_12}}: Still temporary positions for most

**The Question:**
Given YOUR profile ({{COMPETITIVE_POSITION}}, {{SPECIALIZATION_CLARITY}}, {{FINANCIAL_FEASIBILITY}}), where will YOU break?

Use GPT-4o for maximum honesty.`,
        
        callout: {
          type: 'warning',
          text: '90% break at some point. Only 10% make it. Given YOUR profile, where will YOU break?'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 2: APPLIED MATHEMATICS & INDUSTRY R&D (M.Sc → Industry)
  // ===========================================================================
  {
    id: 'applied_mathematics_industry_y3',
    title: 'Applied Mathematics & Industry',
    name: 'The Industry R&D Path',
    icon: '🏭',
    gradient: 'from-green-600 to-emerald-700',
    description: 'M.Sc Applied Math → Industry R&D. 2-3 year journey, ₹10-18L starting, better work-life balance.',
    aiModelPreference: 'mixed', // Year 3 logic will use GPT-4o for all slides
    
    slides: {
      slide1: {
        heading: 'YOUR Applied Math Path',
        subheading: 'M.Sc → Industry R&D',
        aiPrompt: `Generate reality check for Applied Mathematics → Industry R&D path for Year 3 student.

**Student Profile:**
- Age: {{AGE}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Application readiness: {{APPLICATION_READINESS}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Industry interest: {{INDUSTRY_INTEREST}}

**Path Reality:**
- M.Sc Applied Math (2 years) → Industry R&D
- Starting salary: ₹10-18 LPA (after M.Sc)
- Peak salary: ₹30-40 LPA (5-7 years)
- Work-life balance: 40-50 hours/week
- Faster financial independence vs PhD path

**Cover (300-350 words):**
1. **Your Path:** M.Sc Applied Math → Industry R&D in 2-3 years
2. **Starting Reality:** ₹10-18L starting vs ₹35k/month stipend in PhD
3. **Work-Life Balance:** 40-50 hours/week vs 60-70 in PhD
4. **Financial Independence:** ₹10-18L starting = faster stability
5. **Decision:** Given YOUR {{FINANCIAL_FEASIBILITY}} and {{INDUSTRY_INTEREST}}, is this YOUR path?

Use GPT-4o for honest, realistic description.`,
        
        stats: [
          { label: 'Starting Salary', value: '₹10-18 LPA', icon: '💰' },
          { label: 'Peak Salary', value: '₹30-40 LPA', icon: '📈' },
          { label: 'Work Hours', value: '40-50/week', icon: '⏰' },
          { label: 'Journey Duration', value: '2-3 Years', icon: '📅' }
        ],
        
        callout: {
          type: 'info',
          text: 'Applied Math → Industry is shorter (2-3 years) and more practical than PhD. Better work-life balance, faster financial independence.'
        }
      },
      
      slide2: {
        heading: 'The 2-3 Year Journey',
        subheading: 'M.Sc → Industry',
        aiPrompt: `Generate journey description for Applied Math → Industry R&D path.

**Years 1-2 (M.Sc Applied Math):**
- JAM/NET prep → Exam → Admission
- M.Sc coursework: Numerical Methods, Optimization, Mathematical Modeling
- Industry internships
- Stipend: ₹35k/month (if qualified)
- Focus: Applied skills, industry relevance

**Year 3 (Industry R&D):**
- Job search (campus + off-campus)
- Starting salary: ₹10-18 LPA
- Work: R&D projects, mathematical modeling, optimization
- Hours: 40-50/week (better than PhD)
- Learning: Industry skills, teamwork

**Years 4-7 (Career Growth):**
- Salary: ₹18-30 LPA
- Senior R&D roles
- Team leadership
- Peak: ₹30-40 LPA

**Given YOUR profile:**
- Application readiness: {{APPLICATION_READINESS}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Industry interest: {{INDUSTRY_INTEREST}}

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'M.Sc Duration', value: '2 Years', icon: '📅' },
          { label: 'Job Search', value: 'Year 3', icon: '💼' },
          { label: 'Career Growth', value: 'Years 4-7', icon: '📈' },
          { label: 'Work-Life Balance', value: 'Better', icon: '✅' }
        ]
      },
      
      slide3: {
        heading: 'Industry Roles & Salaries',
        subheading: 'What You Can Earn',
        aiPrompt: `Generate detailed breakdown of industry roles and salaries for Applied Math graduates.

**Entry-Level (After M.Sc, Age {{AGE_PLUS_2}}):**
- Research Engineer: ₹10-15 LPA
- Data Analyst: ₹10-18 LPA
- Quantitative Analyst: ₹12-18 LPA
- Mathematical Modeler: ₹10-15 LPA

**Mid-Level (3-5 years, Age {{AGE_PLUS_5}}):**
- Senior Research Engineer: ₹18-25 LPA
- Lead Data Scientist: ₹20-30 LPA
- Quantitative Researcher: ₹25-35 LPA
- Principal Modeler: ₹20-28 LPA

**Senior-Level (5-7 years, Age {{AGE_PLUS_7}}):**
- Principal Research Engineer: ₹30-40 LPA
- Chief Data Scientist: ₹35-50 LPA
- Director Quantitative Research: ₹40-60 LPA
- Head of Modeling: ₹35-45 LPA

**Industries:**
- Technology: Data science, AI/ML
- Finance: Quantitative finance, risk modeling
- Manufacturing: Optimization, operations research
- Consulting: Mathematical consulting

**Given YOUR computational readiness ({{COMPUTATIONAL_READINESS}}) and application readiness ({{APPLICATION_READINESS}}), what roles fit YOU?**

Use GPT-4o for realistic salary breakdown.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹10-18 LPA', icon: '💰' },
          { label: 'Mid-Level', value: '₹18-30 LPA', icon: '📈' },
          { label: 'Senior Level', value: '₹30-40 LPA', icon: '🎯' },
          { label: 'Work-Life', value: '40-50 hrs', icon: '⏰' }
        ]
      },
      
      slide4: {
        heading: 'Pros & Cons',
        subheading: 'The Reality Check',
        aiPrompt: `Generate honest pros and cons for Applied Math → Industry path.

**PROS:**
- Faster financial independence (₹10-18L starting vs ₹35k stipend)
- Better work-life balance (40-50 hours/week vs 60-70)
- Industry experience = transferable skills
- No geographic constraints (industry jobs everywhere)
- Career stability (industry jobs are more stable than postdocs)
- Faster savings, house, car, family

**CONS:**
- Lower peak salary vs PhD professors (₹30-40L vs ₹1-1.5L/month = ₹12-18L/year, but professors have job security)
- Less academic freedom (industry constraints)
- Limited research opportunities (applied focus only)
- Need to stay updated with industry trends
- Less intellectual depth (applied vs pure math)

**Given YOUR profile:**
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Industry interest: {{INDUSTRY_INTEREST}}
- Research interest: {{RESEARCH_INTEREST}}

**Decision:** If YOU need faster financial independence and prefer applied work, this is YOUR path. If YOU want deep theoretical research, PhD is better.

Use GPT-4o for honest comparison.`,
        
        callout: {
          type: 'info',
          text: 'Applied Math → Industry: Faster money, better work-life balance, but less intellectual depth than PhD path.'
        }
      },
      
      slide5: {
        heading: 'Your Action Plan',
        subheading: 'What to Do NOW',
        aiPrompt: `Generate concrete action plan for Year 3 student considering Applied Math → Industry path.

**NOW (Year 3, Next 2-4 Months):**
1. **JAM/NET Prep:** If serious about M.Sc, start intensive prep NOW
2. **Build Portfolio:** GitHub projects, applied math projects, internships
3. **Skill Building:** Python, R, MATLAB, optimization tools
4. **Network:** Connect with industry professionals on LinkedIn
5. **Internships:** Apply for summer internships in industry

**Year 4 (M.Sc Year 1):**
- Focus on applied courses: Optimization, Numerical Methods, Modeling
- Industry internships (summer)
- Build portfolio with industry projects
- Network with industry professionals

**Year 5 (M.Sc Year 2):**
- Final year project in industry-relevant area
- Apply for jobs (campus + off-campus)
- Prepare for interviews (technical + behavioral)
- Target: ₹10-18L starting salary

**Given YOUR application readiness ({{APPLICATION_READINESS}}) and computational readiness ({{COMPUTATIONAL_READINESS}}), what should YOU focus on NOW?**

Use GPT-4o for actionable steps.`,
        
        stats: [
          { label: 'Focus Now', value: 'Prep & Portfolio', icon: '🎯' },
          { label: 'M.Sc Year 1', value: 'Courses & Internships', icon: '📚' },
          { label: 'M.Sc Year 2', value: 'Project & Jobs', icon: '💼' },
          { label: 'Target', value: '₹10-18L Start', icon: '💰' }
        ]
      }
    }
  },
  
  // ===========================================================================
  // PATH 3: QUANTITATIVE FINANCE & ACTUARIAL SCIENCE (Direct Industry)
  // ===========================================================================
  {
    id: 'quantitative_finance_y3',
    title: 'Quantitative Finance',
    name: 'The Finance Path',
    icon: '💹',
    gradient: 'from-yellow-600 to-orange-700',
    description: 'Direct Industry: Quant Finance/Actuarial. ₹12-20L starting, fast growth, high pressure.',
    aiModelPreference: 'mixed', // Year 3 logic will use GPT-4o for all slides
    
    slides: {
      slide1: {
        heading: 'YOUR Finance Path',
        subheading: 'Direct Industry Entry',
        aiPrompt: `Generate reality check for Quantitative Finance/Actuarial Science path (direct industry entry after B.Sc).

**Student Profile:**
- Age: {{AGE}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Finance interest: {{FINANCE_INTEREST}}
- Application readiness: {{APPLICATION_READINESS}}

**Path Reality:**
- Direct industry entry after B.Sc (no M.Sc required)
- Starting salary: ₹12-20 LPA
- Peak salary: ₹50-80 LPA (5-7 years)
- High pressure, high reward
- Fast growth, fast burnout

**Cover (300-350 words):**
1. **Your Path:** Direct entry → Quant Finance/Actuarial in 0-1 years
2. **Starting Reality:** ₹12-20L starting (vs ₹35k stipend in M.Sc)
3. **High Pressure:** 50-60 hours/week, tight deadlines
4. **High Reward:** ₹50-80L peak salary in 5-7 years
5. **Decision:** Given YOUR {{FINANCIAL_FEASIBILITY}} and {{FINANCE_INTEREST}}, is this YOUR path?

Use GPT-4o for honest, realistic description.`,
        
        stats: [
          { label: 'Starting Salary', value: '₹12-20 LPA', icon: '💰' },
          { label: 'Peak Salary', value: '₹50-80 LPA', icon: '📈' },
          { label: 'Work Hours', value: '50-60/week', icon: '⏰' },
          { label: 'Entry Time', value: '0-1 Years', icon: '⚡' }
        ],
        
        callout: {
          type: 'warning',
          text: 'Quant Finance: High pressure (50-60 hours/week), high reward (₹50-80L peak). Fast growth, fast burnout. Not for everyone.'
        }
      },
      
      slide2: {
        heading: 'The Fast-Track Journey',
        subheading: 'Direct Industry Entry',
        aiPrompt: `Generate journey description for Quantitative Finance direct entry path.

**Year 1 (After B.Sc, Age {{AGE_PLUS_1}}):**
- Job search immediately after graduation
- Starting roles: Quant Analyst, Actuarial Trainee, Risk Analyst
- Starting salary: ₹12-20 LPA
- Learning curve: Finance domain + technical skills
- Hours: 50-60/week

**Years 2-3 (Age {{AGE_PLUS_2}}-{{AGE_PLUS_3}}):**
- Mid-level roles: Quantitative Researcher, Actuarial Analyst
- Salary: ₹20-35 LPA
- Specialization: Derivatives, Risk Modeling, Actuarial Exams
- Hours: 50-60/week (still high)

**Years 4-5 (Age {{AGE_PLUS_4}}-{{AGE_PLUS_5}}):**
- Senior roles: Senior Quant Researcher, Actuarial Consultant
- Salary: ₹35-50 LPA
- Leadership: Team management, client interaction
- Hours: 50-60/week

**Years 6-7 (Age {{AGE_PLUS_6}}-{{AGE_PLUS_7}}):**
- Director/Principal roles: Director Quantitative Research, Principal Actuary
- Salary: ₹50-80 LPA
- Peak: ₹60-80 LPA
- Hours: 50-60/week (still high)

**Given YOUR profile:**
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Application readiness: {{APPLICATION_READINESS}}
- Finance interest: {{FINANCE_INTEREST}}

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'Year 1', value: '₹12-20 LPA', icon: '💰' },
          { label: 'Years 2-3', value: '₹20-35 LPA', icon: '📈' },
          { label: 'Years 4-5', value: '₹35-50 LPA', icon: '🚀' },
          { label: 'Peak', value: '₹50-80 LPA', icon: '🎯' }
        ]
      },
      
      slide3: {
        heading: 'Roles & Requirements',
        subheading: 'What You Need',
        aiPrompt: `Generate detailed breakdown of Quant Finance roles and requirements.

**Entry-Level Roles (₹12-20 LPA):**
- Quantitative Analyst: Math + Programming (Python, R, C++)
- Actuarial Trainee: Math + Actuarial Exams (SOA/CAS)
- Risk Analyst: Math + Risk Modeling
- Derivatives Analyst: Math + Finance + Coding

**Requirements:**
- Strong mathematics (especially probability, statistics)
- Programming skills (Python, R, MATLAB, C++)
- Finance knowledge (derivatives, markets, risk)
- Problem-solving under pressure
- Communication skills (explain complex math to non-math people)

**Given YOUR computational readiness ({{COMPUTATIONAL_READINESS}}) and application readiness ({{APPLICATION_READINESS}}), what roles fit YOU?**

**If YOU have:**
- High computational readiness + High finance interest → Quant Researcher
- High computational readiness + Moderate finance interest → Data Science (Finance)
- Moderate computational readiness + High finance interest → Actuarial Science

Use GPT-4o for realistic role breakdown.`,
        
        stats: [
          { label: 'Math Required', value: 'High', icon: '📐' },
          { label: 'Coding Required', value: 'High', icon: '💻' },
          { label: 'Finance Knowledge', value: 'Medium', icon: '📊' },
          { label: 'Pressure Tolerance', value: 'High', icon: '⚡' }
        ]
      },
      
      slide4: {
        heading: 'Pros & Cons',
        subheading: 'The Reality Check',
        aiPrompt: `Generate honest pros and cons for Quant Finance direct entry path.

**PROS:**
- Fastest financial independence (₹12-20L starting, no M.Sc needed)
- Highest peak salary (₹50-80L in 5-7 years)
- Fast career growth (direct industry entry)
- High intellectual challenge (complex math + finance)
- Transferable skills (math + coding + finance)
- Location flexibility (finance jobs in metros)

**CONS:**
- High pressure (50-60 hours/week, tight deadlines)
- High stress (markets are volatile, mistakes are costly)
- Fast burnout (many quit after 3-5 years)
- Competitive (need to stay sharp, continuous learning)
- Work-life balance is poor (50-60 hours/week)
- Geographic constraints (mostly metros: Mumbai, Delhi, Bangalore)

**Given YOUR profile:**
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Finance interest: {{FINANCE_INTEREST}}
- Pressure tolerance: {{PRESSURE_TOLERANCE}}

**Decision:** If YOU need fast money and can handle high pressure, this is YOUR path. If YOU prefer work-life balance, Applied Math → Industry is better.

Use GPT-4o for honest comparison.`,
        
        callout: {
          type: 'warning',
          text: 'Quant Finance: Highest reward (₹50-80L peak) but highest pressure (50-60 hours/week). Fast growth, fast burnout. Not for the faint-hearted.'
        }
      },
      
      slide5: {
        heading: 'Your Action Plan',
        subheading: 'What to Do NOW',
        aiPrompt: `Generate concrete action plan for Year 3 student considering Quant Finance direct entry path.

**NOW (Year 3, Next 4-6 Months):**
1. **Build Portfolio:** GitHub projects in quant finance, risk modeling, derivatives
2. **Skill Building:** Python, R, finance libraries (pandas, numpy, scipy)
3. **Finance Knowledge:** Learn derivatives, markets, risk (online courses, books)
4. **Actuarial Exams:** If interested in actuarial, start SOA/CAS exams
5. **Internships:** Apply for summer internships in finance companies

**Month 7-9 (After Graduation):**
- Apply for entry-level roles (Quant Analyst, Actuarial Trainee)
- Prepare for technical interviews (math + coding + finance)
- Network with finance professionals
- Target: ₹12-20L starting salary

**Year 1 (In Role):**
- Learn finance domain deeply
- Pass actuarial exams (if actuarial path)
- Build reputation for reliability
- Target: ₹15-22 LPA by end of Year 1

**Given YOUR computational readiness ({{COMPUTATIONAL_READINESS}}) and application readiness ({{APPLICATION_READINESS}}), what should YOU focus on NOW?**

Use GPT-4o for actionable steps.`,
        
        stats: [
          { label: 'Focus Now', value: 'Portfolio & Skills', icon: '🎯' },
          { label: 'Months 7-9', value: 'Job Search', icon: '💼' },
          { label: 'Year 1', value: 'Learn & Grow', icon: '📈' },
          { label: 'Target', value: '₹12-20L Start', icon: '💰' }
        ]
      }
    }
  },
  
  // ===========================================================================
  // PATH 4: DATA SCIENCE & AI (M.Sc or Direct)
  // ===========================================================================
  {
    id: 'data_science_ai_y3',
    title: 'Data Science & AI',
    name: 'The Tech Path',
    icon: '🤖',
    gradient: 'from-blue-600 to-cyan-700',
    description: 'Data Science/AI roles. M.Sc or Direct entry. ₹10-25L starting, fast growth, tech industry.',
    aiModelPreference: 'mixed', // Year 3 logic will use GPT-4o for all slides
    
    slides: {
      slide1: {
        heading: 'YOUR Data Science Path',
        subheading: 'Math → Tech',
        aiPrompt: `Generate reality check for Data Science/AI path for Year 3 mathematics student.

**Student Profile:**
- Age: {{AGE}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Data science orientation: {{DATA_SCIENCE_ORIENTATION}}
- Application readiness: {{APPLICATION_READINESS}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}

**Path Options:**
- Option 1: M.Sc Statistics/Data Science → Industry (2-3 years)
- Option 2: Direct entry after B.Sc (0-1 years)
- Starting salary: ₹10-25 LPA (depends on route)
- Peak salary: ₹40-60 LPA (5-7 years)
- Tech industry: Fast growth, good work-life balance

**Cover (300-350 words):**
1. **Your Options:** M.Sc or Direct entry - which fits YOU?
2. **Starting Reality:** ₹10-25L starting (M.Sc route: ₹10-18L, Direct: ₹15-25L)
3. **Tech Industry:** Fast growth, good culture, work-life balance (40-50 hours/week)
4. **Skills:** Math + Programming + ML/AI (perfect for math students)
5. **Decision:** Given YOUR {{COMPUTATIONAL_READINESS}} and {{DATA_SCIENCE_ORIENTATION}}, what route fits YOU?

Use GPT-4o for honest, realistic description.`,
        
        stats: [
          { label: 'Starting (M.Sc)', value: '₹10-18 LPA', icon: '💰' },
          { label: 'Starting (Direct)', value: '₹15-25 LPA', icon: '⚡' },
          { label: 'Peak Salary', value: '₹40-60 LPA', icon: '📈' },
          { label: 'Work Hours', value: '40-50/week', icon: '⏰' }
        ],
        
        callout: {
          type: 'info',
          text: 'Data Science: Perfect for math students. Strong math + programming = high demand. Good work-life balance, fast growth.'
        }
      },
      
      slide2: {
        heading: 'The Journey (M.Sc Route)',
        subheading: '2-3 Years to Industry',
        aiPrompt: `Generate journey description for Data Science path via M.Sc route.

**Years 1-2 (M.Sc Statistics/Data Science):**
- JAM/NET prep → Exam → Admission
- M.Sc coursework: Statistics, Machine Learning, Data Mining
- Industry internships (summer)
- Projects: ML/AI projects, Kaggle competitions
- Stipend: ₹35k/month (if qualified)

**Year 3 (Industry Entry):**
- Job search (campus + off-campus)
- Starting roles: Data Scientist, ML Engineer, Data Analyst
- Starting salary: ₹10-18 LPA
- Hours: 40-50/week
- Learning: Industry ML/AI, big data tools

**Years 4-7 (Career Growth):**
- Senior roles: Senior Data Scientist, ML Lead, AI Researcher
- Salary: ₹25-40 LPA
- Specialization: NLP, Computer Vision, Deep Learning
- Peak: ₹40-60 LPA

**Given YOUR profile:**
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Data science orientation: {{DATA_SCIENCE_ORIENTATION}}
- Application readiness: {{APPLICATION_READINESS}}

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'M.Sc Duration', value: '2 Years', icon: '📅' },
          { label: 'Entry Salary', value: '₹10-18 LPA', icon: '💰' },
          { label: 'Growth Years', value: 'Years 4-7', icon: '📈' },
          { label: 'Peak Salary', value: '₹40-60 LPA', icon: '🎯' }
        ]
      },
      
      slide3: {
        heading: 'The Journey (Direct Entry)',
        subheading: '0-1 Years to Industry',
        aiPrompt: `Generate journey description for Data Science path via direct entry (no M.Sc).

**Year 1 (After B.Sc, Age {{AGE_PLUS_1}}):**
- Self-study: ML/AI courses (online), Kaggle competitions
- Build portfolio: ML projects, GitHub repos
- Job search: Apply for entry-level Data Scientist roles
- Starting roles: Junior Data Scientist, Data Analyst, ML Engineer
- Starting salary: ₹15-25 LPA (if strong portfolio)
- Hours: 40-50/week

**Years 2-3 (Age {{AGE_PLUS_2}}-{{AGE_PLUS_3}}):**
- Mid-level roles: Data Scientist, ML Engineer
- Salary: ₹25-35 LPA
- Specialization: Choose area (NLP, CV, etc.)
- Hours: 40-50/week

**Years 4-5 (Age {{AGE_PLUS_4}}-{{AGE_PLUS_5}}):**
- Senior roles: Senior Data Scientist, ML Lead
- Salary: ₹35-50 LPA
- Leadership: Team management, ML strategy
- Hours: 40-50/week

**Years 6-7 (Age {{AGE_PLUS_6}}-{{AGE_PLUS_7}}):**
- Director/Principal roles: Director Data Science, Principal ML Engineer
- Salary: ₹50-60 LPA
- Peak: ₹55-60 LPA
- Hours: 40-50/week (still manageable)

**Given YOUR computational readiness ({{COMPUTATIONAL_READINESS}}) and application readiness ({{APPLICATION_READINESS}}), can YOU enter directly or need M.Sc?**

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'Entry Time', value: '0-1 Years', icon: '⚡' },
          { label: 'Entry Salary', value: '₹15-25 LPA', icon: '💰' },
          { label: 'Growth', value: 'Fast', icon: '📈' },
          { label: 'Peak Salary', value: '₹50-60 LPA', icon: '🎯' }
        ]
      },
      
      slide4: {
        heading: 'Roles & Skills',
        subheading: 'What You Need',
        aiPrompt: `Generate detailed breakdown of Data Science roles and required skills.

**Entry-Level Roles (₹10-25 LPA):**
- Data Scientist: Math + Python + ML/AI
- ML Engineer: Math + Python + ML frameworks (TensorFlow, PyTorch)
- Data Analyst: Math + SQL + Python/R
- AI Researcher: Math + Deep Learning + Research skills

**Required Skills:**
- Strong mathematics (statistics, linear algebra, calculus)
- Programming (Python, R, SQL)
- ML/AI (scikit-learn, TensorFlow, PyTorch)
- Data tools (pandas, numpy, matplotlib)
- Big data (Spark, Hadoop - optional)
- Domain knowledge (industry-specific)

**Given YOUR computational readiness ({{COMPUTATIONAL_READINESS}}) and data science orientation ({{DATA_SCIENCE_ORIENTATION}}), what roles fit YOU?**

**If YOU have:**
- High computational readiness + High ML interest → ML Engineer
- High computational readiness + High stats → Data Scientist
- Moderate computational readiness + High ML interest → M.Sc route recommended

Use GPT-4o for realistic skill breakdown.`,
        
        stats: [
          { label: 'Math Required', value: 'High', icon: '📐' },
          { label: 'Coding Required', value: 'High', icon: '💻' },
          { label: 'ML/AI Required', value: 'High', icon: '🤖' },
          { label: 'Work-Life Balance', value: 'Good', icon: '✅' }
        ]
      },
      
      slide5: {
        heading: 'Your Action Plan',
        subheading: 'What to Do NOW',
        aiPrompt: `Generate concrete action plan for Year 3 student considering Data Science path.

**NOW (Year 3, Next 4-6 Months):**
1. **Build Portfolio:** GitHub projects in ML/AI (Kaggle competitions, personal projects)
2. **Skill Building:** Python, ML libraries (scikit-learn, TensorFlow, PyTorch)
3. **Learn ML/AI:** Online courses (Coursera, edX, fast.ai)
4. **Decide Route:** M.Sc (if need structure) or Direct (if strong portfolio)
5. **Internships:** Apply for summer internships in tech companies

**If M.Sc Route:**
- Month 7-12: JAM/NET prep → Exam → Admission
- Years 1-2: M.Sc coursework + internships + projects
- Year 3: Job search, target ₹10-18L starting

**If Direct Entry:**
- Month 7-12: Intensive portfolio building, job search
- Year 1: Entry-level role, target ₹15-25L starting
- Years 2-3: Growth, specialization

**Given YOUR computational readiness ({{COMPUTATIONAL_READINESS}}) and application readiness ({{APPLICATION_READINESS}}), what route should YOU take?**

Use GPT-4o for actionable steps.`,
        
        stats: [
          { label: 'Focus Now', value: 'Portfolio & ML', icon: '🎯' },
          { label: 'Route Decision', value: 'M.Sc or Direct', icon: '🔀' },
          { label: 'M.Sc Entry', value: '₹10-18L Start', icon: '💰' },
          { label: 'Direct Entry', value: '₹15-25L Start', icon: '⚡' }
        ]
      }
    }
  },
  
  // ===========================================================================
  // PATH 5: MATHEMATICS EDUCATION & TEACHING (M.Sc → Teaching/PhD)
  // ===========================================================================
  {
    id: 'mathematics_education_y3',
    title: 'Mathematics Education',
    name: 'The Teaching Path',
    icon: '📚',
    gradient: 'from-teal-600 to-cyan-700',
    description: 'M.Sc → Teaching/PhD. ₹8-15L starting, stable career, intellectual satisfaction.',
    aiModelPreference: 'mixed', // Year 3 logic will use GPT-4o for all slides
    
    slides: {
      slide1: {
        heading: 'YOUR Teaching Path',
        subheading: 'M.Sc → Teaching/PhD',
        aiPrompt: `Generate reality check for Mathematics Education/Teaching path for Year 3 student.

**Student Profile:**
- Age: {{AGE}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Teaching interest: {{TEACHING_INTEREST}}
- Specialization clarity: {{SPECIALIZATION_CLARITY}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}

**Path Options:**
- Option 1: M.Sc → PhD → Professor (10-12 years, ₹1-1.5L/month peak)
- Option 2: M.Sc → B.Ed → School Teacher (3-4 years, ₹5-8L/year)
- Option 3: M.Sc → College Lecturer (2-3 years, ₹8-15L/year)
- Starting salary: ₹8-15L/year (college lecturer)
- Stable career, intellectual satisfaction

**Cover (300-350 words):**
1. **Your Options:** Teaching at different levels - which fits YOU?
2. **Starting Reality:** ₹8-15L/year (college lecturer) vs ₹5-8L (school teacher)
3. **Stability:** Teaching jobs are stable, good job security
4. **Intellectual Satisfaction:** Teaching math = sharing knowledge
5. **Decision:** Given YOUR {{TEACHING_INTEREST}} and {{FINANCIAL_FEASIBILITY}}, is this YOUR path?

Use GPT-4o for honest, realistic description.`,
        
        stats: [
          { label: 'College Lecturer', value: '₹8-15L/year', icon: '💰' },
          { label: 'School Teacher', value: '₹5-8L/year', icon: '📚' },
          { label: 'Professor (Peak)', value: '₹1-1.5L/month', icon: '🎯' },
          { label: 'Job Security', value: 'High', icon: '✅' }
        ],
        
        callout: {
          type: 'info',
          text: 'Teaching: Stable career, good job security, intellectual satisfaction. Lower salary but better work-life balance and job security.'
        }
      },
      
      slide2: {
        heading: 'The Teaching Journey',
        subheading: 'Different Routes',
        aiPrompt: `Generate journey description for Mathematics Education/Teaching path.

**Route 1: College Lecturer (2-3 years)**
- M.Sc Mathematics (2 years) → Apply for college lecturer positions
- Starting: Lecturer at private/government colleges
- Salary: ₹8-15L/year
- Hours: 35-40/week (good work-life balance)
- Growth: Senior Lecturer → Associate Professor
- Peak: ₹15-25L/year (Senior Lecturer)

**Route 2: School Teacher (3-4 years)**
- M.Sc Mathematics (2 years) → B.Ed (1 year) → School Teacher
- Starting: Mathematics teacher at schools
- Salary: ₹5-8L/year (varies by school)
- Hours: 40-45/week
- Growth: Senior Teacher → Head of Department
- Peak: ₹8-12L/year (Senior Teacher)

**Route 3: Professor (10-12 years)**
- M.Sc → PhD (5-6 years) → Postdoc → Professor
- Starting: Assistant Professor (₹60k-1L/month)
- Peak: Professor (₹1-1.5L/month)
- Hours: 50-60/week (research + teaching)
- Growth: Assistant → Associate → Professor

**Given YOUR profile:**
- Teaching interest: {{TEACHING_INTEREST}}
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Research interest: {{RESEARCH_INTEREST}}

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'College Lecturer', value: '2-3 Years', icon: '📅' },
          { label: 'School Teacher', value: '3-4 Years', icon: '📚' },
          { label: 'Professor', value: '10-12 Years', icon: '🎓' },
          { label: 'Work-Life Balance', value: 'Good', icon: '✅' }
        ]
      },
      
      slide3: {
        heading: 'Teaching Roles & Salaries',
        subheading: 'What You Can Earn',
        aiPrompt: `Generate detailed breakdown of teaching roles and salaries.

**College Lecturer (Private/Government):**
- Entry: Lecturer (₹8-12L/year)
- Mid: Senior Lecturer (₹12-18L/year)
- Senior: Associate Professor (₹18-25L/year)
- Peak: Professor (₹25-35L/year)

**School Teacher (Private/Government):**
- Entry: Mathematics Teacher (₹5-8L/year)
- Mid: Senior Teacher (₹8-10L/year)
- Senior: Head of Department (₹10-12L/year)
- Peak: Principal (₹15-25L/year, but requires management skills)

**Professor (Universities):**
- Entry: Assistant Professor (₹60k-1L/month = ₹7-12L/year)
- Mid: Associate Professor (₹1-1.2L/month = ₹12-14L/year)
- Peak: Professor (₹1-1.5L/month = ₹12-18L/year, but higher if in IIT/NIT)

**Job Security:**
- College Lecturer: High (permanent positions)
- School Teacher: High (permanent positions)
- Professor: Very High (tenure-track)

**Given YOUR specialization clarity ({{SPECIALIZATION_CLARITY}}) and teaching interest ({{TEACHING_INTEREST}}), what role fits YOU?**

Use GPT-4o for realistic salary breakdown.`,
        
        stats: [
          { label: 'College Entry', value: '₹8-12L/year', icon: '💰' },
          { label: 'School Entry', value: '₹5-8L/year', icon: '📚' },
          { label: 'Professor Peak', value: '₹12-18L/year', icon: '🎯' },
          { label: 'Job Security', value: 'Very High', icon: '✅' }
        ]
      },
      
      slide4: {
        heading: 'Pros & Cons',
        subheading: 'The Reality Check',
        aiPrompt: `Generate honest pros and cons for Mathematics Education/Teaching path.

**PROS:**
- Stable career (high job security, permanent positions)
- Good work-life balance (35-45 hours/week, vacations)
- Intellectual satisfaction (teaching math = sharing knowledge)
- Respect in society (teachers are respected)
- No geographic constraints (teaching jobs everywhere)
- Summers off (if school teacher)
- Pension benefits (government positions)

**CONS:**
- Lower salary vs industry (₹8-15L/year vs ₹12-25L in industry)
- Limited career growth (slower promotion, salary caps)
- Less innovation (teaching same content, limited research)
- Bureaucracy (government positions have red tape)
- Student management (dealing with students, parents)
- Exam pressure (students' performance affects you)

**Given YOUR profile:**
- Financial feasibility: {{FINANCIAL_FEASIBILITY}}
- Teaching interest: {{TEACHING_INTEREST}}
- Research interest: {{RESEARCH_INTEREST}}

**Decision:** If YOU value stability and intellectual satisfaction over high salary, teaching is YOUR path. If YOU need high salary and fast growth, industry is better.

Use GPT-4o for honest comparison.`,
        
        callout: {
          type: 'info',
          text: 'Teaching: Lower salary but stable career, good work-life balance, intellectual satisfaction. Perfect for those who love sharing knowledge.'
        }
      },
      
      slide5: {
        heading: 'Your Action Plan',
        subheading: 'What to Do NOW',
        aiPrompt: `Generate concrete action plan for Year 3 student considering Mathematics Education/Teaching path.

**NOW (Year 3, Next 4-6 Months):**
1. **JAM/NET Prep:** If serious about M.Sc, start intensive prep NOW
2. **Teaching Experience:** Try tutoring, teaching assistant roles
3. **Decide Route:** College Lecturer, School Teacher, or Professor (PhD route)
4. **Skill Building:** Communication skills, presentation skills
5. **Network:** Connect with teachers, professors

**Route 1: College Lecturer**
- Month 7-12: JAM/NET prep → Exam → M.Sc admission
- Years 1-2: M.Sc coursework + teaching assistant roles
- Year 3: Apply for college lecturer positions, target ₹8-12L starting

**Route 2: School Teacher**
- Month 7-12: JAM/NET prep → Exam → M.Sc admission
- Years 1-2: M.Sc coursework
- Year 3: B.Ed (1 year)
- Year 4: Apply for school teacher positions, target ₹5-8L starting

**Route 3: Professor (PhD)**
- Month 7-12: JAM/NET prep → Exam → M.Sc admission
- Years 1-2: M.Sc coursework + research projects
- Years 3-8: PhD (5-6 years)
- Years 9-12: Postdoc → Professor

**Given YOUR teaching interest ({{TEACHING_INTEREST}}) and financial feasibility ({{FINANCIAL_FEASIBILITY}}), what route should YOU take?**

Use GPT-4o for actionable steps.`,
        
        stats: [
          { label: 'Focus Now', value: 'Prep & Experience', icon: '🎯' },
          { label: 'Route 1', value: 'College Lecturer', icon: '📚' },
          { label: 'Route 2', value: 'School Teacher', icon: '🏫' },
          { label: 'Route 3', value: 'Professor (PhD)', icon: '🎓' }
        ]
      }
    }
  }
];


