/**
 * B.SC PHYSICS YEAR 3 PATH TEMPLATES
 * 
 * Phase: DECISION & COMMITMENT
 * Student Age: 20-21
 * Mindset: Decision anxiety, clarity seeking, financial pressure
 * Pressure: VERY HIGH (JAM/GATE in 2-4 months, final decisions)
 * 
 * Strategy: Maximum GPT-4o use (all slides) - this is THE decision year
 * Cost per student: ~$0.50 (5 paths × $0.10)
 */

import { PathTemplate } from '../bscPhysicsPathGenerator';

export const bscPhysicsYear3Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: IIT/IISER M.Sc → PhD → Research
  // ===========================================================================
  {
    id: 'iit_msc_phd_research_y3',
    title: 'IIT/IISER M.Sc → PhD → Research',
    name: 'The Research Path',
    icon: '🔬',
    gradient: 'from-blue-600 to-indigo-700',
    description: 'Top-tier M.Sc → PhD → Academic/Research career. 10-12 year journey, ₹70L+ opportunity cost, 10% success rate.',
    aiModelPreference: 'gpt4o', // Maximum quality for decision year
    
    slides: {
      slide1: {
        heading: 'YOUR Final Reality Check',
        subheading: 'JAM in 2-4 Months',
        aiPrompt: `You're a brutally honest career counselor for Indian physics students. Generate a final reality check for a B.Sc Physics Year 3 student considering IIT/IISER M.Sc → PhD → Research path.

**Student Profile:**
- Age: {{AGE}} years old
- Competitive position: {{COMPETITIVE_POSITION}}
- Math readiness: {{MATH_READINESS}}
- Research engagement: {{RESEARCH_ENGAGEMENT}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- JAM prep status: {{JAM_PREP_STATUS}}
- Decision clarity: {{DECISION_CLARITY}}

**Path Reality:**
- JAM exam: February 2026 (2-4 months away)
- Need: Top 500 ranks for IIT M.Sc, Top 1000 for IISER
- Success rate: Only 10% complete PhD → Professor journey
- Peak salary: ₹1-1.5L/month after 10-12 years
- Opportunity cost: ₹70L+ (vs B.Tech friends earning ₹12-15L/year)

**Cover (300-350 words):**
1. **Final Countdown:** With JAM in 2-4 months, what's YOUR actual prep status?
2. **Realistic Chances:** Given YOUR competitive position ({{COMPETITIVE_POSITION}}) and math readiness ({{MATH_READINESS}}), what rank can YOU realistically get?
3. **Financial Sacrifice:** ₹35k/month stipend for 5-6 years. Can YOUR family handle this given {{FINANCIAL_PRESSURE}}? Your B.Tech friends will earn ₹70L+ in this time.
4. **The 10% Reality:** Only 10% become professors. Are YOU in that 10%? What makes YOU different?
5. **Final Decision:** This is YOUR last chance to commit. Can YOU do 60+ hours/week for 2-4 months? If not, this path is NOT for you.

**Tone:**
- Use "you" directly
- Be brutally honest - this is THE decision year
- Use specific numbers (₹70L opportunity cost, 10% success rate, Top 500 ranks)
- NO fluff, NO motivation - just HARSH FACTS
- Ask the questions they're avoiding
- Use Indian context (JAM, IIT, IISER, ₹ LPA, stipends)

Use GPT-4o for maximum honesty and personalization.`,
        
        stats: [
          { label: 'JAM Rank Needed', value: 'Top 500', icon: '🎯' },
          { label: 'Time Left', value: '2-4 Months', icon: '⏰' },
          { label: 'Success Rate', value: '10%', icon: '⚠️' },
          { label: 'Opportunity Cost', value: '₹70L+', icon: '💰' }
        ],
        
        callout: {
          type: 'warning',
          text: 'This is YOUR final decision point. With {{COMPETITIVE_POSITION}} and {{MATH_READINESS}} math, you need 60+ hours/week NOW. If you can\'t commit, this path is NOT for you.'
        }
      },
      
      slide2: {
        heading: 'The 10-12 Year Journey',
        subheading: 'Age {{AGE}} to {{AGE_PLUS_12}}',
        aiPrompt: `Generate visceral, emotional description of the 10-12 year journey from M.Sc → PhD → Professor for THIS specific student.

**Student Context:**
- Age {{AGE}}, will be {{AGE_PLUS_12}} when (if) they become professor
- Competitive position: {{COMPETITIVE_POSITION}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Top weaknesses: {{TOP_WEAKNESSES}}

**Cover (350-400 words):**

**Years 1-2 (Age {{AGE}}-{{AGE_PLUS_2}}): M.Sc Grind**
- IIT/IISER hostel life: 12-14 hour days
- Coursework + research projects
- Stipend: ₹35k/month
- B.Tech friends: ₹12-15 LPA, buying cars, getting married
- YOU: Problem sets, papers, conferences
- The doubt: "Am I wasting my 20s?"

**Years 3-8 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_8}}): PhD Journey**
- Stipend: ₹35-40k/month (DSIR/UGC)
- Daily: Research, failed experiments, papers
- Qualifying exams, thesis work
- Postdoc applications (if lucky)
- Age {{AGE_PLUS_8}}: Still earning ₹50-70k/month
- B.Tech friends: ₹25-30 LPA, houses, families
- YOUR savings: ₹0 (stipend = expenses)

**Years 9-12 (Age {{AGE_PLUS_9}}-{{AGE_PLUS_12}}): Tenure-Track or Postdoc**
- If tenure-track: ₹60k-1L/month (Assistant Professor)
- If postdoc: ₹50-80k/month, temporary positions
- Still 60-70 hours/week
- Grant writing, teaching, research
- Age {{AGE_PLUS_12}}: Finally ₹1-1.5L/month (if professor)
- B.Tech friends: ₹40-50 LPA, kids, stability

**The Financial Reality:**
- Total opportunity cost: ₹70L+ (vs B.Tech path)
- Savings at age {{AGE_PLUS_12}}: ₹5-10L (if lucky)
- B.Tech friends: ₹50L+ savings, houses, investments

**The Emotional Cost:**
- 10-12 years of delayed gratification
- Watching friends progress while you study
- Family pressure (especially with {{FINANCIAL_PRESSURE}})
- The constant doubt: "Is this worth it?"

**Tone:** Visceral. Make them FEEL the 12-year journey. "You're 32, earning ₹1L/month. Your B.Tech friend is 32, earning ₹40 LPA, has a house, kids, stability. You have papers."

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'warning',
          text: 'By age {{AGE_PLUS_8}}, 70% have quit. Only 10% make it to professor. Will YOU be in that 10%?'
        }
      },
      
      slide3: {
        heading: 'The Timeline',
        subheading: 'What Actually Happens',
        aiPrompt: `Map the detailed timeline for M.Sc → PhD → Research path. Use Gemini for structured, factual timeline.

**Timeline Structure:**

**Year 1-2 (M.Sc):**
- JAM prep (2-4 months) → Exam → Results (March)
- IIT/IISER admission (April-May)
- M.Sc coursework (Year 1-2)
- Research projects, papers
- Stipend: ₹35k/month

**Year 3-8 (PhD):**
- PhD admission (after M.Sc)
- Qualifying exams (Year 1-2)
- Thesis work (Year 3-5)
- Papers, conferences
- Stipend: ₹35-40k/month
- Postdoc applications (Year 5-6)

**Year 9-12 (Postdoc/Tenure-Track):**
- Postdoc positions (1-3 years each)
- Or tenure-track assistant professor
- Grant writing, teaching
- Salary: ₹60k-1L/month

**Age {{AGE_PLUS_12}} Reality:**
- If professor: ₹1-1.5L/month
- If postdoc: ₹50-80k/month (still temporary)
- Work hours: 60-70 hours/week
- Savings: ₹5-10L (if lucky)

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
        aiPrompt: `Generate honest breakdown of hidden costs for research path. Use GPT-4o for emotional impact.

**Hidden Costs:**

**Financial:**
- Opportunity cost: ₹70L+ (vs B.Tech path)
- Delayed savings: 10-12 years
- No house, no car, no investments
- Family financial burden (especially with {{FINANCIAL_PRESSURE}})
- Conference travel, equipment (often out of pocket)

**Emotional:**
- Watching friends progress while you study
- Family pressure: "When will you earn?"
- Dating life: Limited (no time, no money)
- Social isolation: 12-hour days, no weekends
- Constant comparison: B.Tech friends' success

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

**Given YOUR financial pressure ({{FINANCIAL_PRESSURE}}), can YOU handle these costs?**

Use GPT-4o for maximum honesty.`,
        
        callout: {
          type: 'warning',
          text: 'The hidden cost: ₹70L+ opportunity cost + 10-12 years of your life. Only 10% succeed. Is this YOUR path?'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'The Failure Points',
        aiPrompt: `Generate honest breakdown of what breaks first in this path. Use GPT-4o for brutal honesty.

**Failure Points:**

**Point 1: JAM Failure (Month 2-4)**
- You don't get Top 500 rank
- Reality: 90% don't
- Options: Lower-tier M.Sc or pivot
- Given YOUR competitive position ({{COMPETITIVE_POSITION}}), what are YOUR chances?

**Point 2: M.Sc Year 1 (Month 6-12)**
- Coursework too hard
- Realizing you're not in top 10%
- 30% quit here
- Given YOUR weaknesses ({{TOP_WEAKNESSES}}), will YOU survive?

**Point 3: PhD Year 3 (Age {{AGE_PLUS_5}})**
- Research not working
- Advisor issues
- Financial pressure (₹35k/month at age 26)
- 40% quit here
- Given YOUR financial pressure ({{FINANCIAL_PRESSURE}}), can YOU continue?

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
Given YOUR profile ({{COMPETITIVE_POSITION}}, {{MATH_READINESS}}, {{FINANCIAL_PRESSURE}}), where will YOU break?

Use GPT-4o for maximum honesty.`,
        
        callout: {
          type: 'warning',
          text: '90% break at some point. Only 10% make it. Given YOUR profile, where will YOU break?'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 2: M.Tech → Industry R&D
  // ===========================================================================
  {
    id: 'mtech_industry_rd_y3',
    title: 'M.Tech → Industry R&D',
    name: 'The Industry Path',
    icon: '🏭',
    gradient: 'from-green-600 to-emerald-700',
    description: 'GATE → M.Tech → Industry R&D. 2-3 year journey, ₹8-15L starting, better work-life balance.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'YOUR GATE Reality',
        subheading: '2-4 Months to Exam',
        aiPrompt: `Generate reality check for M.Tech → Industry R&D path for Year 3 student.

**Student Profile:**
- Age: {{AGE}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Math readiness: {{MATH_READINESS}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- GATE prep status: {{GATE_PREP_STATUS}}

**Path Reality:**
- GATE exam: February 2026 (2-4 months away)
- Need: Top 2000 ranks for good IITs/NITs
- M.Tech duration: 2 years
- Starting salary: ₹8-15 LPA (Industry R&D)
- Peak salary: ₹25-30 LPA (5-7 years)

**Cover (300-350 words):**
1. **GATE Prep Status:** With 2-4 months left, what's YOUR actual prep?
2. **Realistic Chances:** Given YOUR position ({{COMPETITIVE_POSITION}}), what rank can YOU get?
3. **Industry Reality:** ₹8-15L starting vs ₹12-15L for B.Tech. Is this acceptable?
4. **Work-Life Balance:** Industry R&D = 40-50 hours/week vs PhD = 60-70 hours/week
5. **Decision:** Can YOU commit to GATE prep now?

Use GPT-4o for honesty.`,
        
        stats: [
          { label: 'GATE Rank Needed', value: 'Top 2000', icon: '🎯' },
          { label: 'Time Left', value: '2-4 Months', icon: '⏰' },
          { label: 'Starting Salary', value: '₹8-15 LPA', icon: '💰' },
          { label: 'Peak Salary', value: '₹25-30 LPA', icon: '📈' }
        ],
        
        callout: {
          type: 'info',
          text: 'M.Tech is shorter (2 years) and more practical than PhD. Better work-life balance, but lower peak salary.'
        }
      },
      
      slide2: {
        heading: 'The 2-3 Year Journey',
        subheading: 'M.Tech → Industry',
        aiPrompt: `Generate journey description for M.Tech → Industry R&D path.

**Years 1-2 (M.Tech):**
- GATE prep → Exam → Admission
- M.Tech coursework + projects
- Industry internships
- Stipend: ₹12-15k/month (if GATE qualified)
- Focus: Applied physics, industry skills

**Year 3 (Industry R&D):**
- Job search (campus + off-campus)
- Starting salary: ₹8-15 LPA
- Work: R&D projects, product development
- Hours: 40-50/week (better than PhD)
- Learning: Industry skills, teamwork

**Years 4-7 (Career Growth):**
- Salary: ₹15-25 LPA
- Senior R&D roles
- Team leadership
- Peak: ₹25-30 LPA

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'Total Years', value: '2-3', icon: '📅' },
          { label: 'Work Hours', value: '40-50/week', icon: '⏰' },
          { label: 'Starting Salary', value: '₹8-15 LPA', icon: '💰' },
          { label: 'Peak Salary', value: '₹25-30 LPA', icon: '📈' }
        ]
      },
      
      slide3: {
        heading: 'The Timeline',
        subheading: 'What Actually Happens',
        aiPrompt: `Map timeline for M.Tech → Industry path. Use Gemini for structure.

**Timeline:**
- Month 1-4: GATE prep
- Month 5: GATE exam
- Month 6-7: Results, admission
- Year 1-2: M.Tech coursework + projects
- Year 3: Industry job (₹8-15 LPA)
- Years 4-7: Career growth (₹15-30 LPA)

Use Gemini for structured timeline.`,
        
        stats: [
          { label: 'M.Tech Duration', value: '2 Years', icon: '📅' },
          { label: 'Job Search', value: 'Year 3', icon: '💼' },
          { label: 'Career Growth', value: 'Years 4-7', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'What You Don\'t See',
        aiPrompt: `Generate hidden costs for M.Tech path.

**Costs:**
- GATE prep time: 2-4 months intensive
- M.Tech fees: ₹2-5L (if not GATE qualified)
- Lower starting salary vs B.Tech (₹8-15L vs ₹12-15L)
- Limited research opportunities
- Industry constraints (less academic freedom)

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'info',
          text: 'M.Tech is practical but less prestigious than PhD. Lower peak salary but better work-life balance.'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'The Failure Points',
        aiPrompt: `Generate failure points for M.Tech path.

**Failure Points:**
1. GATE failure → Lower-tier M.Tech or pivot
2. M.Tech Year 1 → Coursework too hard
3. Job search → No R&D jobs, pivot to software
4. Industry → R&D roles limited, most end up in software

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Many M.Tech graduates end up in software, not R&D. Is this acceptable for YOU?'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 3: Direct Job → Pivot
  // ===========================================================================
  {
    id: 'direct_job_pivot_y3',
    title: 'Direct Job → Pivot',
    name: 'The Pivot Path',
    icon: '🔄',
    gradient: 'from-orange-600 to-red-700',
    description: 'Start earning now, pivot to Data Science/Tech/Finance. Fast financial independence, but requires skill building.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'YOUR Job Search Reality',
        subheading: 'Starting Now',
        aiPrompt: `Generate reality check for direct job → pivot path.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Income urgency: {{INCOME_URGENCY}}
- Skills: {{SKILLS}}

**Path Reality:**
- Job search: Start now
- Available jobs: Teaching, content, sales, entry-level tech
- Starting salary: ₹3-6 LPA
- Pivot timeline: 2-3 years to Data Science/Tech
- Peak salary: ₹15-25 LPA (after pivot)

**Cover (300-350 words):**
1. **Job Options:** What jobs can YOU get with B.Sc Physics?
2. **Starting Salary:** ₹3-6L vs ₹12-15L for B.Tech. Can YOU accept this?
3. **Pivot Timeline:** 2-3 years to build skills. Can YOU wait?
4. **Financial Independence:** Start earning NOW vs 2-3 years for M.Tech
5. **Decision:** Given YOUR financial pressure ({{FINANCIAL_PRESSURE}}), is this YOUR path?

Use GPT-4o for honesty.`,
        
        stats: [
          { label: 'Starting Salary', value: '₹3-6 LPA', icon: '💰' },
          { label: 'Pivot Timeline', value: '2-3 Years', icon: '⏰' },
          { label: 'Peak Salary', value: '₹15-25 LPA', icon: '📈' },
          { label: 'Financial Start', value: 'NOW', icon: '🚀' }
        ],
        
        callout: {
          type: 'info',
          text: 'Start earning NOW, but lower starting salary. Pivot takes 2-3 years. Is this acceptable?'
        }
      },
      
      slide2: {
        heading: 'The Pivot Journey',
        subheading: '2-3 Years to Success',
        aiPrompt: `Generate pivot journey description.

**Year 1: Job + Skill Building**
- Job: Teaching/content/entry-level (₹3-6 LPA)
- Skills: Coding, data analysis (evenings/weekends)
- Learning: Online courses, projects
- Savings: Minimal (₹3-6L salary)

**Year 2: Transition**
- Better job: Data analyst/tech support (₹6-10 LPA)
- Skills: Advanced coding, ML basics
- Projects: GitHub portfolio
- Savings: ₹2-3L

**Year 3: Pivot Complete**
- Job: Data scientist/software engineer (₹12-18 LPA)
- Skills: Full stack
- Career: On track
- Savings: ₹5-8L

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'Year 1 Salary', value: '₹3-6 LPA', icon: '💰' },
          { label: 'Year 2 Salary', value: '₹6-10 LPA', icon: '📈' },
          { label: 'Year 3 Salary', value: '₹12-18 LPA', icon: '🚀' }
        ]
      },
      
      slide3: {
        heading: 'The Timeline',
        subheading: 'What Actually Happens',
        aiPrompt: `Map timeline for pivot path. Use Gemini for structure.

**Timeline:**
- Month 1-3: Job search, get entry-level job
- Month 4-12: Job + skill building (evenings)
- Year 2: Better job + advanced skills
- Year 3: Pivot complete, data science/tech job

Use Gemini for structured timeline.`,
        
        stats: [
          { label: 'Job Search', value: '1-3 Months', icon: '💼' },
          { label: 'Skill Building', value: '2-3 Years', icon: '📚' },
          { label: 'Pivot Complete', value: 'Year 3', icon: '✅' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'What You Don\'t See',
        aiPrompt: `Generate hidden costs for pivot path.

**Costs:**
- Lower starting salary (₹3-6L vs ₹12-15L)
- 2-3 years of skill building (evenings/weekends)
- No physics career (pivot away from degree)
- Competition: Many pivoting, job market tough
- Uncertainty: Will pivot work?

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Pivot means leaving physics. 2-3 years of hard work. Will it work for YOU?'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'The Failure Points',
        aiPrompt: `Generate failure points for pivot path.

**Failure Points:**
1. Job search fails → No income, more pressure
2. Skill building too hard → Give up, stuck in low-paying job
3. Pivot doesn't work → Still in entry-level after 3 years
4. Competition → Too many pivoting, jobs scarce

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Pivot is risky. Many fail. Will YOU succeed?'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 4: Teaching Career
  // ===========================================================================
  {
    id: 'teaching_career_y3',
    title: 'Teaching Career',
    name: 'The Teaching Path',
    icon: '📚',
    gradient: 'from-purple-600 to-pink-700',
    description: 'B.Ed or M.Sc → Teaching. Stable, good work-life balance, but lower salary (₹40-80k/month).',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'YOUR Teaching Reality',
        subheading: 'B.Ed or M.Sc Route',
        aiPrompt: `Generate reality check for teaching path.

**Student Profile:**
- Age: {{AGE}}
- Teaching interest: {{TEACHING_INTEREST}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Path Reality:**
- Route 1: B.Ed (1 year) → School teaching (₹40-60k/month)
- Route 2: M.Sc → College teaching (₹50-80k/month)
- Work-life balance: Excellent (holidays, weekends)
- Career growth: Slow but stable
- Peak salary: ₹80k-1.2L/month (after 10-15 years)

**Cover (300-350 words):**
1. **Route Choice:** B.Ed (faster) vs M.Sc (better salary)
2. **Salary Reality:** ₹40-80k/month vs ₹12-15L for B.Tech
3. **Work-Life Balance:** Excellent (holidays, weekends)
4. **Career Growth:** Slow but stable
5. **Decision:** Given YOUR teaching interest ({{TEACHING_INTEREST}}), is this YOUR path?

Use GPT-4o for honesty.`,
        
        stats: [
          { label: 'Starting Salary', value: '₹40-60k/month', icon: '💰' },
          { label: 'Peak Salary', value: '₹80k-1.2L/month', icon: '📈' },
          { label: 'Work-Life Balance', value: 'Excellent', icon: '✅' },
          { label: 'Career Growth', value: 'Slow', icon: '📊' }
        ],
        
        callout: {
          type: 'info',
          text: 'Teaching offers stability and work-life balance, but lower salary. Is this acceptable?'
        }
      },
      
      slide2: {
        heading: 'The Teaching Journey',
        subheading: 'B.Ed or M.Sc Route',
        aiPrompt: `Generate teaching journey description.

**Route 1: B.Ed (1 Year)**
- B.Ed course (1 year)
- School teaching job (₹40-60k/month)
- Work: Classes, exams, holidays
- Growth: Senior teacher (₹60-80k/month)

**Route 2: M.Sc (2 Years)**
- M.Sc (2 years)
- College teaching (₹50-80k/month)
- Work: Lectures, research (optional)
- Growth: Associate professor (₹80k-1.2L/month)

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'B.Ed Duration', value: '1 Year', icon: '📅' },
          { label: 'M.Sc Duration', value: '2 Years', icon: '📅' },
          { label: 'Work Hours', value: '30-40/week', icon: '⏰' }
        ]
      },
      
      slide3: {
        heading: 'The Timeline',
        subheading: 'What Actually Happens',
        aiPrompt: `Map timeline for teaching path. Use Gemini for structure.

**Timeline:**
- Option 1: B.Ed (1 year) → School job (₹40-60k/month)
- Option 2: M.Sc (2 years) → College job (₹50-80k/month)
- Years 3-10: Career growth (₹60k-1L/month)
- Years 10-15: Senior roles (₹80k-1.2L/month)

Use Gemini for structured timeline.`,
        
        stats: [
          { label: 'B.Ed Route', value: '1 Year', icon: '📅' },
          { label: 'M.Sc Route', value: '2 Years', icon: '📅' },
          { label: 'Peak Salary', value: '₹80k-1.2L/month', icon: '💰' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'What You Don\'t See',
        aiPrompt: `Generate hidden costs for teaching path.

**Costs:**
- Lower salary vs industry (₹40-80k vs ₹12-15L)
- Slow career growth
- Limited opportunities (location-specific)
- B.Ed fees: ₹1-2L
- M.Sc route: 2 years + lower starting salary

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'info',
          text: 'Teaching is stable but lower paying. Excellent work-life balance. Is this YOUR priority?'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'The Failure Points',
        aiPrompt: `Generate failure points for teaching path.

**Failure Points:**
1. B.Ed admission → Competitive, may not get
2. Job search → Teaching jobs limited
3. Salary dissatisfaction → Lower than expected
4. Career stagnation → Slow growth, limited opportunities

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Teaching jobs are competitive. Salary is lower. Will YOU be satisfied?'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 5: Data Science Pivot
  // ===========================================================================
  {
    id: 'data_science_pivot_y3',
    title: 'Data Science Pivot',
    name: 'The Tech Pivot',
    icon: '💻',
    gradient: 'from-cyan-600 to-blue-700',
    description: 'Pivot to Data Science. 2-3 year transition, ₹12-20 LPA starting, high demand but competitive.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'YOUR Data Science Reality',
        subheading: '2-3 Year Transition',
        aiPrompt: `Generate reality check for data science pivot.

**Student Profile:**
- Age: {{AGE}}
- Coding skills: {{CODING_SKILLS}}
- Math readiness: {{MATH_READINESS}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Path Reality:**
- Transition: 2-3 years of skill building
- Skills needed: Python, ML, statistics, projects
- Starting salary: ₹12-20 LPA (after pivot)
- Peak salary: ₹25-40 LPA (5-7 years)
- Competition: High (many pivoting)

**Cover (300-350 words):**
1. **Skill Building:** 2-3 years of coding, ML, projects
2. **Starting Salary:** ₹12-20L after pivot vs ₹12-15L for B.Tech
3. **Competition:** Many pivoting, jobs competitive
4. **Timeline:** 2-3 years to pivot, can YOU wait?
5. **Decision:** Given YOUR coding skills ({{CODING_SKILLS}}), is this YOUR path?

Use GPT-4o for honesty.`,
        
        stats: [
          { label: 'Transition Time', value: '2-3 Years', icon: '⏰' },
          { label: 'Starting Salary', value: '₹12-20 LPA', icon: '💰' },
          { label: 'Peak Salary', value: '₹25-40 LPA', icon: '📈' },
          { label: 'Competition', value: 'High', icon: '⚠️' }
        ],
        
        callout: {
          type: 'info',
          text: 'Data science pivot takes 2-3 years but good salary. High competition. Will YOU succeed?'
        }
      },
      
      slide2: {
        heading: 'The Pivot Journey',
        subheading: '2-3 Years to Success',
        aiPrompt: `Generate data science pivot journey.

**Year 1: Skill Building**
- Learn: Python, statistics, ML basics
- Projects: GitHub portfolio
- Job: Entry-level or freelance (₹3-6 LPA)
- Focus: Build skills, projects

**Year 2: Transition**
- Advanced: ML, deep learning
- Projects: Real-world applications
- Job: Data analyst (₹6-10 LPA)
- Focus: Experience, portfolio

**Year 3: Pivot Complete**
- Job: Data scientist (₹12-20 LPA)
- Skills: Full stack data science
- Career: On track
- Growth: ₹20-30 LPA (Years 4-5)

Use GPT-4o for realistic description.`,
        
        stats: [
          { label: 'Year 1', value: 'Skill Building', icon: '📚' },
          { label: 'Year 2', value: 'Transition', icon: '🔄' },
          { label: 'Year 3', value: 'Pivot Complete', icon: '✅' }
        ]
      },
      
      slide3: {
        heading: 'The Timeline',
        subheading: 'What Actually Happens',
        aiPrompt: `Map timeline for data science pivot. Use Gemini for structure.

**Timeline:**
- Year 1: Skill building (Python, ML, projects)
- Year 2: Data analyst job (₹6-10 LPA)
- Year 3: Data scientist job (₹12-20 LPA)
- Years 4-7: Career growth (₹20-40 LPA)

Use Gemini for structured timeline.`,
        
        stats: [
          { label: 'Skill Building', value: 'Year 1', icon: '📚' },
          { label: 'First Job', value: 'Year 2', icon: '💼' },
          { label: 'Pivot Complete', value: 'Year 3', icon: '✅' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'What You Don\'t See',
        aiPrompt: `Generate hidden costs for data science pivot.

**Costs:**
- 2-3 years of skill building (evenings/weekends)
- Lower income during transition (₹3-10 LPA)
- Competition: Many pivoting, jobs competitive
- No physics career (pivot away from degree)
- Uncertainty: Will pivot work?

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Data science pivot is competitive. 2-3 years of hard work. Will it work for YOU?'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'The Failure Points',
        aiPrompt: `Generate failure points for data science pivot.

**Failure Points:**
1. Skill building too hard → Give up, stuck
2. Competition → Too many pivoting, jobs scarce
3. Pivot doesn't work → Still in entry-level after 3 years
4. Market saturation → Data science jobs getting competitive

Use GPT-4o for honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Data science pivot is risky. Many fail. Will YOU succeed?'
        }
      }
    }
  }
];


