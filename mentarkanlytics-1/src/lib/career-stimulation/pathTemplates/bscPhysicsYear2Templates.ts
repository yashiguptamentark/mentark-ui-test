/**
 * B.SC PHYSICS YEAR 2 PATH TEMPLATES
 * 
 * Phase: CRITICAL DECISION
 * Student Age: 19-20
 * Mindset: Anxious, comparing, doubting
 * Pressure: HIGH (JAM in 4-6 months, decisions needed)
 * 
 * Strategy: Strategic GPT-4o use (Slides 1, 2, 4, 5) + Gemini (Slide 3)
 * Cost per student: ~$0.40 (6 paths × $0.067)
 */

import { PathTemplate } from '../bscPhysicsPathGenerator';

export const bscPhysicsYear2Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: IIT M.Sc → PhD → Academia
  // ===========================================================================
  {
    id: 'iit_msc_phd_academia_y2',
    title: 'IIT M.Sc → PhD → Academia',
    name: 'The Traditional Research Path',
    icon: '🎓',
    gradient: 'from-blue-600 to-indigo-700',
    description: 'Aim for IIT/IISER M.Sc, then PhD, and a career in academic research. The classic physics path—but are you in the top 10%?',
    aiModelPreference: 'mixed', // Strategic use
    
    slides: {
      slide1: {
        heading: 'YOUR Reality Check',
        subheading: 'Next 6 Months',
        aiPrompt: `You're a brutally honest career counselor for Indian physics students. Generate a reality check for a B.Sc Physics Year 2 student considering IIT M.Sc → PhD → Academia path.

**Student Profile:**
- Age: {{AGE}} years old
- Competitive position: {{COMPETITIVE_POSITION}}
- Math readiness: {{MATH_READINESS}}
- Research engagement: {{RESEARCH_ENGAGEMENT}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Path Reality:**
- JAM exam: February 2026 (4-6 months away)
- Need: Top 500 ranks for IIT M.Sc
- Success rate: Only 10% complete PhD → Professor journey
- Peak salary: ₹1-1.5L/month after 10-12 years

**Cover (250-300 words):**
1. **Immediate Action:** What do YOU need to do in next 1-2 months?
2. **JAM Prep:** Given YOUR math readiness ({{MATH_READINESS}}), how many hours/week do YOU need?
3. **Competitive Reality:** With YOUR competitive position ({{COMPETITIVE_POSITION}}), what are YOUR realistic chances?
4. **Financial Reality:** ₹35k/month stipend vs YOUR B.Tech friends earning ₹15 LPA. Can YOUR family handle this given {{FINANCIAL_PRESSURE}} pressure?
5. **Decision Point:** Can YOU commit 50-60 hours/week for 4 months? Yes or no?

**Tone:**
- Use "you" directly
- Be specific with numbers (₹35k/month, 60 hours/week, Top 500 ranks)
- NO fluff, NO motivation - just FACTS
- Ask hard questions they're avoiding
- Use Indian context (JAM, IIT, IISER, ₹ LPA)

Use GPT-4o for maximum honesty and personalization.`,
        
        stats: [
          { label: 'JAM Rank Needed', value: 'Top 500', icon: '🎯' },
          { label: 'Prep Hours/Week', value: '60+', icon: '⏰' },
          { label: 'Your Math', value: '{{MATH_READINESS}}', icon: '📊' },
          { label: 'Success Rate', value: '10%', icon: '⚠️' }
        ],
        
        callout: {
          type: 'warning',
          text: 'With {{COMPETITIVE_POSITION}} and {{MATH_READINESS}} math, you need 4 months of focused prep. Start NOW or accept you won\'t make Top 500.'
        }
      },
      
      slide2: {
        heading: 'The Grind (Months 6-24)',
        subheading: 'Your daily reality if you get in',
        aiPrompt: `Generate visceral, emotional description of IIT M.Sc daily reality for THIS specific student.

**Student Context:**
- Age {{AGE}}, will be {{AGE_PLUS_3}} when in M.Sc
- Competitive position: {{COMPETITIVE_POSITION}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Top weaknesses: {{TOP_WEAKNESSES}}

**Scenario:** They got Top 500 in JAM, now in IIT M.Sc hostel.

**Cover (300-350 words):**

**Month 1-6: Initial Shock**
- Coursework intensity (YOU got top 500, but everyone here did!)
- 12-14 hour days just to stay average
- Quantum mechanics problem sets that take 8 hours
- Realizing YOUR weakness in {{TOP_WEAKNESSES}} is a problem

**Daily Schedule:**
- 8 AM class → 10 PM library
- Mess food, no time to cook
- Dating? Maybe online when you're too tired to study
- Friends = lab mates (everyone is stressed)

**The Doubt (Month 10):**
- At 2 AM, finishing assignment, what question haunts YOU?
- "Am I smart enough or just lucky I got in?"
- Check LinkedIn: B.Tech friend just bought a car (₹12 LPA)
- YOUR stipend: ₹35k/month
- Given YOUR financial pressure ({{FINANCIAL_PRESSURE}}), how does this feel?

**Comparison Pain:**
- B.Tech batchmates: ₹10-15 LPA, weekends off, dating, traveling
- YOU: Hostel room, problem sets, papers, conferences
- Is this the life YOU imagined at age {{AGE}}?

**Escape Window:**
- By month 12, 30% are planning exit to industry
- Is this YOUR last chance to pivot before PhD (5-6 more years)?

**Tone:** Visceral. Make them FEEL it. "You're studying 12 hours/day just to stay average."

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'warning',
          text: 'By month 10-12, you\'ll question if this is worth it. 30% quit here. Will you?'
        }
      },
      
      slide3: {
        heading: 'Years 3-8: The Timeline',
        subheading: 'Age {{AGE_PLUS_3}} to {{AGE_PLUS_8}}',
        aiPrompt: `Map career progression timeline for PhD student. Use Gemini for structured, factual timeline.

**Timeline Structure:**

**Year 3-5 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_5}}): PhD Grind**
- Stipend: ₹35k/month (DSIR/UGC)
- Daily: Research, papers, conferences
- Coursework + qualifying exams (Year 1-2)
- Thesis work (Year 3-5)
- Learning vs doing: 30% learning, 70% failing experiments

**Year 6-8 (Age {{AGE_PLUS_6}}-{{AGE_PLUS_8}}): Postdoc or Tenure-Track**
- If postdoc: ₹50-70k/month, temporary positions
- If tenure-track job (rare): ₹60k-1L/month (Assistant Professor)
- Responsibilities: Teaching + Research + Grant writing
- Work hours: Still 60-70 hours/week

**Age {{AGE_PLUS_8}} Reality Check:**
- Salary: ₹60k-1L/month (if professor), ₹50-80k (if postdoc)
- Lifestyle: Shared flat or modest 1BHK
- Married? Kids? Compare with B.Tech friend (₹25-40 LPA, 2BHK, car)
- Using how much actual physics? (Honest: 40%, rest is admin/teaching/politics)

**Career Trajectory:**
- Clear path: PhD → Postdoc → Professor (if lucky)
- Unclear path: PhD → Multiple postdocs → Industry escape (common)

**Work-life balance:** Still poor at age {{AGE_PLUS_8}}.

Write 300-350 words. Structured timeline. Gemini style (factual, organized).`,
        
        stats: [
          { label: 'Age at PhD End', value: '{{AGE_PLUS_7}}', icon: '🎂' },
          { label: 'Salary Then', value: '₹60k-1L', icon: '💰' },
          { label: 'B.Tech Friend', value: '₹25-40L', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'What YOU sacrifice',
        aiPrompt: `Calculate hidden costs for THIS specific student. Use GPT-4o for personalized financial + emotional analysis.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Competitive position: {{COMPETITIVE_POSITION}}

**Calculate Hidden Costs:**

**1. Financial Opportunity Cost:**
- Next 10 years (age {{AGE}} to {{AGE_PLUS_10}}):
  - PhD path: ₹35k/month × 7 years + ₹70k/month × 3 years = ₹50 lakhs total
  - B.Tech average: ₹12 LPA average × 10 years = ₹1.2 crores
  - **YOUR opportunity cost: ₹70 LAKHS** (₹1.2 cr - ₹50 L)
- Can YOUR family afford this given {{FINANCIAL_PRESSURE}} pressure?

**2. Relationship/Marriage Pressure:**
- Age {{AGE_PLUS_8}}-{{AGE_PLUS_10}}: Marriage proposals will come
- "When will you settle?" becomes weekly question from relatives
- YOUR partner must accept YOUR ₹70k income vs friend's ₹30 LPA
- Dating pool shrinks (most want financial stability)

**3. Mental Health Toll:**
- Imposter syndrome: "Am I good enough?" (PhD amplifies this)
- Comparison anxiety: Constant LinkedIn torture
- Therapy stigma in India (YOU probably won't seek help even if needed)
- Given YOUR {{TOP_WEAKNESSES}}, this will hit YOU harder

**4. Geographic Lock:**
- Physics PhDs work where? IITs, IISERs, TIFR (10-15 cities max)
- Want to live in Bangalore/Mumbai for social life? Tough luck.
- Can YOU pivot if needed? (Hard after 10 years in academia)

**Tone:** Calculate exact ₹ amounts. Name specific fears. Ask "Can YOU afford this?"

Use GPT-4o for personalized cost analysis.`,
        
        stats: [
          { label: 'Opportunity Cost', value: '₹70L+', icon: '💸' },
          { label: 'Marriage Age', value: '{{AGE_PLUS_8}}', icon: '💍' },
          { label: 'Mental Health Risk', value: 'High', icon: '🧠' },
          { label: 'Pivot Difficulty', value: 'Very Hard', icon: '🔄' }
        ],
        
        callout: {
          type: 'warning',
          text: 'At age {{AGE}}, you\'re choosing between ₹70L opportunity cost and your dream. Choose wisely.'
        }
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: '90% don\'t make it - here\'s why',
        aiPrompt: `Predict failure modes for THIS specific student. Use GPT-4o for personalized failure analysis.

**Student Profile:**
- Top weaknesses: {{TOP_WEAKNESSES}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Math readiness: {{MATH_READINESS}}
- Research engagement: {{RESEARCH_ENGAGEMENT}}

**Analyze 90% Failure (only 10% succeed):**

**For 35-40% - Financial Pressure Breaks (Year 4-5 of PhD):**
- Trigger: Family needs money, sibling's education, parent's health
- Age when it breaks: ~{{AGE_PLUS_6}}
- What they do: Leave PhD mid-way, join industry at ₹10-15 LPA
- Feeling: Relief + Regret
- **Is THIS YOUR risk?** Given YOUR {{FINANCIAL_PRESSURE}} pressure, analyze specifically.

**For 25-30% - Research Burnout (Year 3-4):**
- Trigger: Paper rejection after 18 months, advisor conflict, imposter syndrome
- Age when it breaks: ~{{AGE_PLUS_5}}
- What they do: Complete PhD halfheartedly, escape to teaching/industry
- Feeling: Defeat
- **Is THIS YOUR risk?** Given YOUR research engagement ({{RESEARCH_ENGAGEMENT}}), honest prediction.

**For 20-25% - Skill Inadequacy (Year 2-3):**
- Trigger: Can't keep up with advanced math/theory
- Age when it breaks: ~{{AGE_PLUS_4}}
- What they do: M.Sc → Industry job at ₹8-12 LPA
- Feeling: "I tried, I'm not smart enough"
- **Is THIS YOUR risk?** Given YOUR math readiness ({{MATH_READINESS}}) and weakness in {{TOP_WEAKNESSES}}, calculate probability.

**For 10% - It Actually Works:**
- What makes them different: High math + high research + low financial pressure + luck
- Life at age {{AGE_PLUS_10}}: Assistant Professor, ₹80k-1.2L/month, publishing papers
- Is it worth it? (Honest answer based on profile)

**YOUR Most Likely Breaking Point:**
[Based on {{TOP_WEAKNESSES}}, {{FINANCIAL_PRESSURE}}, {{RESEARCH_ENGAGEMENT}}, predict which failure mode is most likely for THIS student]

**Tone:** Clinical. Specific. "Based on YOUR profile, YOUR most likely breaking point is..."

Use GPT-4o for personalized failure prediction.`,
        
        callout: {
          type: 'warning',
          text: 'Based on your {{TOP_WEAKNESSES[0]}} and {{FINANCIAL_PRESSURE}} pressure, your most likely breaking point is...'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 2: IISER M.Sc → Research Scientist
  // ===========================================================================
  {
    id: 'iiser_msc_research_y2',
    title: 'IISER M.Sc → Research Scientist',
    name: 'The Research-Focused Path',
    icon: '🔬',
    gradient: 'from-cyan-600 to-teal-700',
    description: 'IISER M.Sc focuses on research from day 1. Better for research careers, but still competitive.',
    aiModelPreference: 'mixed',
    
    slides: {
      slide1: {
        heading: 'IISER vs IIT Reality',
        subheading: 'Which suits YOU?',
        aiPrompt: `Compare IISER M.Sc vs IIT M.Sc for THIS specific student. Be brutally honest.

**Student Profile:**
- Competitive position: {{COMPETITIVE_POSITION}}
- Math readiness: {{MATH_READINESS}}
- Research engagement: {{RESEARCH_ENGAGEMENT}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**IISER Reality:**
- JAM needed: Top 1000 ranks (slightly easier than IIT)
- Focus: Research from Year 1 (vs IIT's coursework-heavy)
- Better for: Students who KNOW they want research
- Stipend: ₹35k/month (same as IIT)
- Success rate: 20% complete PhD → Scientist (vs 10% for IIT)

**YOUR Assessment:**
- With {{RESEARCH_ENGAGEMENT}} research engagement, are YOU sure about research?
- IISER is research-focused - if you're unsure, you'll struggle
- Given {{COMPETITIVE_POSITION}}, can YOU make Top 1000?

**Decision:** IISER if you're 80%+ sure about research. Otherwise, IIT gives more options.

Use GPT-4o for honest comparison.`,
        
        stats: [
          { label: 'JAM Rank', value: 'Top 1000', icon: '🎯' },
          { label: 'Research Focus', value: 'High', icon: '🔬' },
          { label: 'Your Research', value: '{{RESEARCH_ENGAGEMENT}}', icon: '📊' },
          { label: 'Success Rate', value: '20%', icon: '✅' }
        ],
        
        callout: {
          type: 'info',
          text: 'IISER is for students who KNOW they want research. With {{RESEARCH_ENGAGEMENT}} engagement, are you sure?'
        }
      },
      
      slide2: {
        heading: 'IISER Daily Life',
        subheading: 'Research from day 1',
        aiPrompt: `Describe IISER M.Sc daily reality. More research-focused than IIT.

**Student Context:**
- Age {{AGE}}, will be {{AGE_PLUS_3}} in IISER
- Research engagement: {{RESEARCH_ENGAGEMENT}}

**IISER Reality:**
- Year 1: Coursework + Lab rotations (try different research areas)
- Year 2: Choose advisor, start thesis project
- Daily: 10-12 hours, but more lab time, less problem sets
- Research culture: Everyone talks about papers, conferences
- Pressure: Different from IIT - less competitive exams, more research output pressure

**The Good:**
- If you LOVE research, this is heaven
- Better preparation for PhD
- Stronger research network

**The Bad:**
- If you're unsure, you'll feel lost
- Less structured than IIT
- Research failures hit harder (no exam to "make up" for it)

**YOUR Reality:**
- With {{RESEARCH_ENGAGEMENT}} research engagement, will YOU thrive or struggle?
- IISER rewards curiosity and persistence, not just exam skills

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'warning',
          text: 'IISER rewards research passion. If you\'re not 80%+ sure, you\'ll struggle.'
        }
      },
      
      slide3: {
        heading: 'Career Timeline',
        subheading: 'IISER → PhD → Scientist',
        aiPrompt: `Map IISER → Research Scientist timeline. Use Gemini for structured timeline.

**Timeline:**

**Year 3-5 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_5}}): PhD**
- IISER M.Sc → PhD (often same institute or better)
- Stipend: ₹35k/month
- Advantage: IISER background helps PhD admission

**Year 6-8 (Age {{AGE_PLUS_6}}-{{AGE_PLUS_8}}): Postdoc**
- ₹50-70k/month
- Better research output than average (IISER training helps)

**Year 9-12 (Age {{AGE_PLUS_9}}-{{AGE_PLUS_12}}): Research Scientist**
- National labs (TIFR, BARC, DRDO): ₹80k-1.5L/month
- Or: Industry R&D: ₹1-2L/month
- Or: Professor (if lucky): ₹1-1.5L/month

**Age {{AGE_PLUS_10}} Reality:**
- Salary: ₹1-1.5L/month (better than IIT path)
- Lifestyle: Better work-life than professor
- Research: Actually doing research (not just teaching)

Write 300-350 words. Gemini style.`,
        
        stats: [
          { label: 'PhD Age', value: '{{AGE_PLUS_5}}', icon: '🎓' },
          { label: 'Scientist Salary', value: '₹1-1.5L', icon: '💰' },
          { label: 'Success Rate', value: '20%', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'IISER-specific sacrifices',
        aiPrompt: `Calculate IISER path costs for THIS student. Use GPT-4o.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Research engagement: {{RESEARCH_ENGAGEMENT}}

**IISER-Specific Costs:**

**1. Geographic Lock (Worse than IIT):**
- IISERs in: Pune, Kolkata, Mohali, Bhopal, Thiruvananthapuram, Tirupati, Berhampur
- Limited to these cities for research
- Can't easily pivot to industry in Tier-1 cities

**2. Research Pressure:**
- No "backup" option like IIT (IIT → Industry is easier)
- If research doesn't work, you're stuck
- Given YOUR {{RESEARCH_ENGAGEMENT}} engagement, is this risk worth it?

**3. Financial:**
- Same ₹35k stipend, but longer path (IISER → PhD → Scientist = 10-12 years)
- Opportunity cost: ₹70-80L (similar to IIT path)

**4. Social:**
- Smaller community than IIT
- Less "brand value" outside research circles
- Dating? Even harder (smaller pool)

**YOUR Risk Assessment:**
- With {{RESEARCH_ENGAGEMENT}} research engagement, what's YOUR chance of completing this path?

Use GPT-4o for personalized analysis.`,
        
        stats: [
          { label: 'Geographic Lock', value: 'High', icon: '📍' },
          { label: 'Pivot Difficulty', value: 'Very Hard', icon: '🔄' },
          { label: 'Your Research Fit', value: '{{RESEARCH_ENGAGEMENT}}', icon: '🔬' }
        ]
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'IISER failure modes',
        aiPrompt: `Predict IISER path failure for THIS student. Use GPT-4o.

**Student Profile:**
- Research engagement: {{RESEARCH_ENGAGEMENT}}
- Top weaknesses: {{TOP_WEAKNESSES}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**IISER Failure Modes:**

**For 40% - Research Disillusionment (Year 2-3):**
- Realize research isn't what they thought
- IISER has no "industry exit" like IIT
- Age {{AGE_PLUS_4}}: Stuck, no clear path
- **YOUR Risk:** Given {{RESEARCH_ENGAGEMENT}} engagement, calculate probability

**For 30% - Financial Pressure (Year 4-5):**
- Same as IIT path
- Given {{FINANCIAL_PRESSURE}} pressure, YOUR risk?

**For 20% - Skill Gap:**
- Can't keep up with research demands
- Given {{TOP_WEAKNESSES}}, YOUR risk?

**For 20% - Success:**
- Complete PhD → Scientist
- Better salary than IIT path (₹1-1.5L vs ₹60k-1L)
- But still only 20% make it

**YOUR Most Likely Outcome:**
[Based on profile, predict]

Use GPT-4o for personalized prediction.`,
        
        callout: {
          type: 'warning',
          text: 'IISER has no easy exit. With {{RESEARCH_ENGAGEMENT}} engagement, your success probability is...'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 3: M.Tech → R&D Industry
  // ===========================================================================
  {
    id: 'mtech_rd_industry_y2',
    title: 'M.Tech → R&D Industry',
    name: 'The Industry Research Path',
    icon: '🏭',
    gradient: 'from-orange-600 to-red-700',
    description: 'M.Tech in Engineering Physics → R&D roles in industry. Better pay, faster timeline, but less "pure physics".',
    aiModelPreference: 'mixed',
    
    slides: {
      slide1: {
        heading: 'M.Tech Reality Check',
        subheading: 'GATE exam in 6 months',
        aiPrompt: `Reality check for M.Tech path. Be honest about GATE vs JAM.

**Student Profile:**
- Competitive position: {{COMPETITIVE_POSITION}}
- Math readiness: {{MATH_READINESS}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**M.Tech Path:**
- GATE exam: February 2026 (same time as JAM)
- Need: Top 2000 ranks for good IITs
- Focus: Applied physics, engineering
- Better for: Students who want industry, not academia

**YOUR Assessment:**
- GATE is easier than JAM (more engineering, less theory)
- With {{MATH_READINESS}} math, can YOU crack Top 2000?
- Given {{FINANCIAL_PRESSURE}} pressure, M.Tech pays faster (₹8-15 LPA vs ₹35k stipend)

**Decision:** M.Tech if you want industry + faster money. JAM if you want research.

Use GPT-4o for honest comparison.`,
        
        stats: [
          { label: 'GATE Rank', value: 'Top 2000', icon: '🎯' },
          { label: 'Prep Time', value: '4-6 months', icon: '⏰' },
          { label: 'Your Math', value: '{{MATH_READINESS}}', icon: '📊' },
          { label: 'Entry Salary', value: '₹8-15L', icon: '💰' }
        ],
        
        callout: {
          type: 'info',
          text: 'M.Tech is easier than JAM but still competitive. With {{MATH_READINESS}} math, you need 4-6 months prep.'
        }
      },
      
      slide2: {
        heading: 'M.Tech Daily Life',
        subheading: 'Applied physics focus',
        aiPrompt: `Describe M.Tech daily reality. More applied, less theoretical.

**Student Context:**
- Age {{AGE}}, will be {{AGE_PLUS_3}} in M.Tech
- Competitive position: {{COMPETITIVE_POSITION}}

**M.Tech Reality:**
- Year 1: Coursework (applied physics, engineering courses)
- Year 2: Thesis project (often industry-sponsored)
- Daily: 8-10 hours (less intense than M.Sc)
- Focus: Solving real problems, not pure theory
- Culture: More practical, less "academic"

**The Good:**
- Better work-life balance than M.Sc
- Industry connections (thesis projects)
- Faster to job (2 years vs 5-6 for PhD)

**The Bad:**
- Less "pure physics" (more engineering)
- Lower ceiling than PhD (₹15-25 LPA vs ₹30-50 LPA for PhD in industry)
- Still competitive (Top 2000 GATE)

**YOUR Fit:**
- Do you prefer applied over theoretical?
- Given {{COMPETITIVE_POSITION}}, can you handle M.Tech coursework?

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'info',
          text: 'M.Tech is more practical, less theoretical. Better work-life, faster money.'
        }
      },
      
      slide3: {
        heading: 'Career Timeline',
        subheading: 'M.Tech → R&D Engineer',
        aiPrompt: `Map M.Tech → Industry R&D timeline. Use Gemini for structured timeline.

**Timeline:**

**Year 3-4 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_4}}): M.Tech**
- IIT M.Tech in Engineering Physics
- Stipend: ₹12-15k/month (lower than M.Sc)
- Thesis: Often industry project

**Year 5-7 (Age {{AGE_PLUS_5}}-{{AGE_PLUS_7}}): Junior R&D Engineer**
- Salary: ₹8-15 LPA
- Roles: Product development, testing, R&D labs
- Companies: Semiconductor, optics, materials, tech

**Year 8-10 (Age {{AGE_PLUS_8}}-{{AGE_PLUS_10}}): Senior R&D Engineer**
- Salary: ₹18-25 LPA
- Lead projects, mentor juniors
- Better work-life than PhD path

**Age {{AGE_PLUS_10}} Reality:**
- Salary: ₹20-30 LPA (vs ₹1-1.5L/month for PhD)
- Lifestyle: Better work-life, weekends off
- Research: Applied, not pure physics

Write 300-350 words. Gemini style.`,
        
        stats: [
          { label: 'M.Tech Age', value: '{{AGE_PLUS_4}}', icon: '🎓' },
          { label: 'Entry Salary', value: '₹8-15L', icon: '💰' },
          { label: 'Peak Salary', value: '₹25-30L', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'M.Tech trade-offs',
        aiPrompt: `Calculate M.Tech path costs. Use GPT-4o.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**M.Tech Costs:**

**1. Lower Ceiling:**
- M.Tech peak: ₹25-30 LPA
- PhD in industry: ₹30-50 LPA
- Opportunity cost: ₹5-20 LPA over 10 years = ₹50-200L

**2. Less "Pure Physics":**
- More engineering, less theory
- If you love theory, you'll miss it
- Career pivot harder (stuck in applied roles)

**3. Geographic:**
- Better than PhD (can work in any city)
- But still limited to R&D hubs (Bangalore, Pune, Hyderabad)

**4. Financial:**
- Lower stipend during M.Tech (₹12k vs ₹35k)
- But faster to job (2 years vs 5-6)

**YOUR Trade-off:**
- Faster money vs lower ceiling
- Given {{FINANCIAL_PRESSURE}} pressure, is faster money worth lower ceiling?

Use GPT-4o for personalized analysis.`,
        
        stats: [
          { label: 'Salary Ceiling', value: '₹25-30L', icon: '📊' },
          { label: 'Time to Job', value: '2 years', icon: '⏰' },
          { label: 'Work-Life', value: 'Better', icon: '⚖️' }
        ]
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'M.Tech failure modes',
        aiPrompt: `Predict M.Tech path failure. Use GPT-4o.

**Student Profile:**
- Top weaknesses: {{TOP_WEAKNESSES}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Math readiness: {{MATH_READINESS}}

**M.Tech Failure Modes:**

**For 30% - GATE Failure:**
- Can't crack Top 2000
- Age {{AGE_PLUS_3}}: Stuck with B.Sc, limited options
- **YOUR Risk:** Given {{MATH_READINESS}} math, calculate probability

**For 20% - M.Tech Dropout:**
- Realize engineering isn't for them
- Given {{TOP_WEAKNESSES}}, YOUR risk?

**For 10% - Job Market:**
- M.Tech but can't find R&D job
- End up in non-R&D roles (₹6-8 LPA)

**For 40% - Success:**
- Complete M.Tech → R&D job → ₹20-30 LPA
- Better work-life than PhD path
- Faster financial independence

**YOUR Most Likely Outcome:**
[Based on profile, predict]

Use GPT-4o for personalized prediction.`,
        
        callout: {
          type: 'warning',
          text: 'M.Tech is easier than PhD but still competitive. With {{MATH_READINESS}} math, your GATE success probability is...'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 4: Data Science Pivot
  // ===========================================================================
  {
    id: 'data_science_pivot_y2',
    title: 'Data Science Pivot',
    name: 'Physics → Data Science',
    icon: '💻',
    gradient: 'from-purple-600 to-pink-700',
    description: 'Pivot to data science. Physics + coding = perfect fit. Hot field, good pay, but competitive.',
    aiModelPreference: 'mixed',
    
    slides: {
      slide1: {
        heading: 'Data Science Reality',
        subheading: 'Physics → DS transition',
        aiPrompt: `Reality check for data science pivot. Be honest about transition difficulty.

**Student Profile:**
- Math readiness: {{MATH_READINESS}}
- Computational skills: Check if available
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Data Science Path:**
- Physics background: HUGE advantage (math, stats, problem-solving)
- Need: Python, ML, statistics, projects
- Entry: ₹8-15 LPA (better than M.Sc stipend)
- Peak: ₹25-50 LPA (experienced)

**YOUR Assessment:**
- With {{MATH_READINESS}} math, YOU have advantage
- But: Need to learn coding NOW (Year 2-3)
- Competition: Everyone wants DS (B.Tech, MCA, MBA)
- Given {{FINANCIAL_PRESSURE}} pressure, DS pays faster than research

**Decision:** DS if you're willing to learn coding. Physics gives you edge, but you need to ACT NOW.

Use GPT-4o for honest assessment.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹8-15L', icon: '💰' },
          { label: 'Peak Salary', value: '₹30-50L', icon: '📈' },
          { label: 'Your Math', value: '{{MATH_READINESS}}', icon: '✅' },
          { label: 'Competition', value: 'High', icon: '⚠️' }
        ],
        
        callout: {
          type: 'info',
          text: 'Physics gives you math advantage, but you need to learn Python NOW. Start in Year 2-3.'
        }
      },
      
      slide2: {
        heading: 'The Transition Grind',
        subheading: 'Learning while studying',
        aiPrompt: `Describe the transition from physics to data science. Realistic timeline.

**Student Context:**
- Age {{AGE}}, Year 2
- Need to learn: Python, ML, statistics, projects

**Transition Timeline:**

**Year 2-3 (NOW):**
- Learn Python (3-6 months)
- Learn ML basics (6-12 months)
- Build projects (GitHub portfolio)
- Balance with physics coursework

**Year 3-4:**
- Apply for DS internships
- Build portfolio (5-10 projects)
- Network (LinkedIn, meetups)

**Year 4-5:**
- Graduate → DS job or M.Sc in DS
- Entry: ₹8-15 LPA

**The Grind:**
- Physics coursework + DS learning = 12-14 hour days
- No weekends (projects, learning)
- Comparison: B.Tech friends already coding, you're starting late
- Doubt: "Am I too late? Should I stick to physics?"

**YOUR Reality:**
- Can YOU handle physics + DS learning simultaneously?
- Given {{TOP_WEAKNESSES}}, will YOU complete the transition?

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'warning',
          text: 'Transition requires 2-3 years of learning while doing physics. Can you handle the grind?'
        }
      },
      
      slide3: {
        heading: 'Career Timeline',
        subheading: 'DS career progression',
        aiPrompt: `Map data science career timeline. Use Gemini for structured timeline.

**Timeline:**

**Year 3-4 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_4}}): Learning Phase**
- Learn Python, ML, statistics
- Build projects
- Internships (if possible)

**Year 5 (Age {{AGE_PLUS_5}}): Entry Job**
- Data Analyst/Data Scientist
- Salary: ₹8-15 LPA
- Companies: Startups, IT, finance

**Year 6-8 (Age {{AGE_PLUS_6}}-{{AGE_PLUS_8}}): Mid-Level**
- Senior Data Scientist
- Salary: ₹18-30 LPA
- Lead projects, mentor juniors

**Year 9-12 (Age {{AGE_PLUS_9}}-{{AGE_PLUS_12}}): Senior/Lead**
- Lead Data Scientist / ML Engineer
- Salary: ₹30-50 LPA
- Or: M.Sc in DS → Better roles

**Age {{AGE_PLUS_10}} Reality:**
- Salary: ₹25-40 LPA (vs ₹1-1.5L/month for PhD)
- Lifestyle: Better work-life, remote options
- Career: Growing field, many opportunities

Write 300-350 words. Gemini style.`,
        
        stats: [
          { label: 'Entry Age', value: '{{AGE_PLUS_5}}', icon: '🎯' },
          { label: 'Entry Salary', value: '₹8-15L', icon: '💰' },
          { label: 'Peak Salary', value: '₹30-50L', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'DS pivot sacrifices',
        aiPrompt: `Calculate DS pivot costs. Use GPT-4o.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**DS Pivot Costs:**

**1. Time Investment:**
- 2-3 years learning while doing physics
- No social life, no breaks
- Risk: Physics grades suffer?

**2. Competition:**
- Everyone wants DS (B.Tech, MCA, MBA)
- Physics background helps, but not enough
- Need: Projects, internships, networking

**3. Financial:**
- Learning phase: No income (vs M.Sc stipend ₹35k)
- But faster to job (2-3 years vs 5-6 for PhD)
- Entry salary better than M.Sc stipend

**4. Identity:**
- Leaving physics behind (after 2-3 years)
- "Am I a physicist or data scientist?"
- Imposter syndrome in DS (everyone knows more coding)

**YOUR Trade-off:**
- Faster money vs leaving physics
- Given {{FINANCIAL_PRESSURE}} pressure, is pivot worth it?

Use GPT-4o for personalized analysis.`,
        
        stats: [
          { label: 'Learning Time', value: '2-3 years', icon: '⏰' },
          { label: 'Competition', value: 'Very High', icon: '⚠️' },
          { label: 'Entry Salary', value: '₹8-15L', icon: '💰' }
        ]
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'DS pivot failure modes',
        aiPrompt: `Predict DS pivot failure. Use GPT-4o.

**Student Profile:**
- Top weaknesses: {{TOP_WEAKNESSES}}
- Math readiness: {{MATH_READINESS}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**DS Pivot Failure Modes:**

**For 40% - Incomplete Transition:**
- Start learning, give up after 6 months
- Age {{AGE_PLUS_3}}: Stuck with B.Sc, no DS skills
- **YOUR Risk:** Given {{TOP_WEAKNESSES}}, calculate probability

**For 30% - Can't Find Job:**
- Learn DS, but can't get job (competition too high)
- End up in non-DS roles (₹4-6 LPA)

**For 20% - Physics Suffers:**
- Focus on DS, physics grades drop
- Graduate with poor physics grades, no DS job
- Worst of both worlds

**For 10% - Success:**
- Complete transition → DS job → ₹20-40 LPA
- Best of both worlds (physics thinking + DS skills)

**YOUR Most Likely Outcome:**
[Based on profile, predict]

Use GPT-4o for personalized prediction.`,
        
        callout: {
          type: 'warning',
          text: 'DS pivot is high-risk, high-reward. With {{TOP_WEAKNESSES}}, your success probability is...'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 5: Teaching Career (Year 2)
  // ===========================================================================
  {
    id: 'teaching_career_y2',
    title: 'Teaching Career',
    name: 'Physics Teaching Path',
    icon: '👨‍🏫',
    gradient: 'from-green-600 to-emerald-700',
    description: 'Teaching physics at schools, coaching, or colleges. Stable, respected, but modest pay.',
    aiModelPreference: 'mixed',
    
    slides: {
      slide1: {
        heading: 'Teaching Reality Check',
        subheading: 'Year 2 decision point',
        aiPrompt: `Reality check for teaching path. Be honest about salary vs respect.

**Student Profile:**
- Competitive position: {{COMPETITIVE_POSITION}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Age: {{AGE}}

**Teaching Paths:**

**1. School Teacher (B.Ed route):**
- Need: B.Sc + B.Ed (1 year)
- Salary: ₹30-60k/month (govt), ₹40k-1L/month (private)
- Pros: Summers off, job security
- Cons: Repetitive, dealing with parents

**2. Coaching Institute:**
- Need: B.Sc (if good at teaching)
- Salary: ₹50k-2L/month (depends on reputation)
- Pros: High earning if good
- Cons: High stress, long hours

**3. College Lecturer:**
- Need: M.Sc + NET (or PhD)
- Salary: ₹40-80k/month (govt), ₹30-60k/month (private)
- Pros: Intellectual environment
- Cons: Slow promotions, modest pay

**YOUR Assessment:**
- Given {{FINANCIAL_PRESSURE}} pressure, can YOU accept ₹50-80k/month?
- Teaching is respected but pays less than industry
- Do YOU enjoy explaining? (Test it now!)

Use GPT-4o for honest assessment.`,
        
        stats: [
          { label: 'School Salary', value: '₹30-60k', icon: '🏫' },
          { label: 'Coaching (Top)', value: '₹1-2L', icon: '🎓' },
          { label: 'College Salary', value: '₹40-80k', icon: '📚' },
          { label: 'Work-Life', value: 'Good', icon: '⚖️' }
        ],
        
        callout: {
          type: 'info',
          text: 'Teaching is respected and stable, but salary is modest. With {{FINANCIAL_PRESSURE}} pressure, can you accept this?'
        }
      },
      
      slide2: {
        heading: 'Teaching Daily Life',
        subheading: 'What teaching actually is',
        aiPrompt: `Describe teaching daily reality. Beyond the romance.

**Student Context:**
- Age {{AGE}}, will be {{AGE_PLUS_3}} when teaching
- Competitive position: {{COMPETITIVE_POSITION}}

**Teaching Reality:**

**School Teacher:**
- 8 AM - 4 PM schedule
- Summers off (2-3 months)
- But: Repetitive content, parent meetings, marking
- Salary: ₹40-60k/month

**Coaching Institute:**
- 10 AM - 8 PM (long hours)
- High pressure (results matter)
- Salary: ₹50k-2L/month (if good)
- But: No summers, high stress

**College Lecturer:**
- 9 AM - 5 PM
- Teaching + research (if M.Sc/PhD)
- Salary: ₹50-80k/month
- But: Slow promotions, politics

**The Good:**
- Stable, respected
- Work-life balance (schools)
- See student success (fulfilling)

**The Bad:**
- Modest salary vs industry
- Repetitive content
- Dealing with parents/students

**YOUR Fit:**
- Do you enjoy explaining? (Test by teaching juniors NOW)
- Can you accept modest pay given {{FINANCIAL_PRESSURE}}?

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'info',
          text: 'Teaching is fulfilling but modest pay. Test if you enjoy it by teaching juniors NOW.'
        }
      },
      
      slide3: {
        heading: 'Career Timeline',
        subheading: 'Teaching progression',
        aiPrompt: `Map teaching career timeline. Use Gemini for structured timeline.

**Timeline:**

**Year 3-4 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_4}}): Preparation**
- B.Ed (if school) or M.Sc (if college)
- Start teaching part-time (tutoring, coaching)

**Year 5-7 (Age {{AGE_PLUS_5}}-{{AGE_PLUS_7}}): Early Career**
- School teacher: ₹40-50k/month
- Or: Coaching institute: ₹50-80k/month
- Building reputation

**Year 8-12 (Age {{AGE_PLUS_8}}-{{AGE_PLUS_12}}): Mid-Career**
- Experienced teacher: ₹60-80k/month (school)
- Or: Senior coaching teacher: ₹1-1.5L/month
- Or: College HOD: ₹80k-1.2L/month

**Age {{AGE_PLUS_10}} Reality:**
- Salary: ₹60k-1.5L/month (depends on path)
- Lifestyle: Good work-life, summers off (schools)
- Career: Respected, stable, but modest growth

Write 300-350 words. Gemini style.`,
        
        stats: [
          { label: 'Entry Age', value: '{{AGE_PLUS_4}}', icon: '🎯' },
          { label: 'Entry Salary', value: '₹40-60k', icon: '💰' },
          { label: 'Peak Salary', value: '₹1-1.5L', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'Teaching sacrifices',
        aiPrompt: `Calculate teaching path costs. Use GPT-4o.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Teaching Costs:**

**1. Salary Ceiling:**
- Teaching peak: ₹1-1.5L/month (top coaching) or ₹80k/month (college)
- Industry peak: ₹30-50 LPA
- Opportunity cost: ₹10-30 LPA over 10 years = ₹1-3 crores

**2. Comparison Pain:**
- B.Tech friends: ₹20-30 LPA
- YOU: ₹60-80k/month
- "When will you earn like them?" - constant question

**3. Repetitive Work:**
- Same topics every year
- Less intellectual challenge (vs research)
- Burnout from repetition

**4. Geographic:**
- Schools/colleges in all cities (good!)
- But: Limited to teaching roles (hard to pivot)

**YOUR Trade-off:**
- Stability + respect vs modest salary
- Given {{FINANCIAL_PRESSURE}} pressure, is stability worth lower pay?

Use GPT-4o for personalized analysis.`,
        
        stats: [
          { label: 'Salary Ceiling', value: '₹1-1.5L', icon: '📊' },
          { label: 'Opportunity Cost', value: '₹1-3Cr', icon: '💸' },
          { label: 'Work-Life', value: 'Excellent', icon: '⚖️' }
        ]
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'Teaching failure modes',
        aiPrompt: `Predict teaching path failure. Use GPT-4o.

**Student Profile:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Top weaknesses: {{TOP_WEAKNESSES}}

**Teaching Failure Modes:**

**For 30% - Salary Dissatisfaction:**
- Start teaching, realize salary too low
- Age {{AGE_PLUS_5}}: Want to pivot but stuck
- Given {{FINANCIAL_PRESSURE}} pressure, YOUR risk?

**For 20% - Burnout:**
- Repetitive content, dealing with students/parents
- Age {{AGE_PLUS_6}}: Quit teaching, pivot to industry (late)

**For 10% - Can't Get Job:**
- B.Ed/M.Sc but can't find teaching job
- End up in non-teaching roles (₹20-30k/month)

**For 40% - Success:**
- Find teaching role → Build reputation → ₹60k-1.5L/month
- Fulfilling career, good work-life
- But: Modest salary compared to industry

**YOUR Most Likely Outcome:**
[Based on profile, predict]

Use GPT-4o for personalized prediction.`,
        
        callout: {
          type: 'warning',
          text: 'Teaching is stable but modest pay. With {{FINANCIAL_PRESSURE}} pressure, your satisfaction probability is...'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 6: Quant Finance Pivot
  // ===========================================================================
  {
    id: 'quant_finance_pivot_y2',
    title: 'Quant Finance Pivot',
    name: 'Physics → Finance',
    icon: '📊',
    gradient: 'from-yellow-600 to-amber-700',
    description: 'Pivot to quantitative finance. Physics math skills = perfect fit. Very high pay, but extremely competitive.',
    aiModelPreference: 'mixed',
    
    slides: {
      slide1: {
        heading: 'Quant Finance Reality',
        subheading: 'The highest-paying pivot',
        aiPrompt: `Reality check for quant finance pivot. Be brutally honest about competition.

**Student Profile:**
- Math readiness: {{MATH_READINESS}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Quant Finance Path:**
- Physics background: PERFECT (math, stats, problem-solving)
- Need: Advanced math, coding (Python/C++), finance knowledge
- Entry: ₹15-30 LPA (very high!)
- Peak: ₹50-200 LPA (top quants)

**YOUR Assessment:**
- With {{MATH_READINESS}} math, YOU have advantage
- But: Competition is EXTREME (IIT, IIM, top B.Tech)
- Need: Top 1% math skills + coding + finance knowledge
- Given {{COMPETITIVE_POSITION}}, can YOU compete?

**Decision:** Quant if you're in top 5% math AND willing to learn finance. Otherwise, too risky.

Use GPT-4o for brutal honesty.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹15-30L', icon: '💰' },
          { label: 'Peak Salary', value: '₹50-200L', icon: '📈' },
          { label: 'Your Math', value: '{{MATH_READINESS}}', icon: '✅' },
          { label: 'Competition', value: 'Extreme', icon: '⚠️' }
        ],
        
        callout: {
          type: 'warning',
          text: 'Quant finance pays highest but competition is extreme. With {{MATH_READINESS}} math and {{COMPETITIVE_POSITION}}, your success probability is...'
        }
      },
      
      slide2: {
        heading: 'The Quant Grind',
        subheading: 'Learning finance while doing physics',
        aiPrompt: `Describe quant finance transition. Most intense pivot.

**Student Context:**
- Age {{AGE}}, Year 2
- Need to learn: Finance, advanced math, coding, trading concepts

**Transition Timeline:**

**Year 2-3 (NOW):**
- Learn finance basics (6-12 months)
- Learn advanced math (stochastic calculus, probability)
- Learn coding (Python, C++)
- Build trading algorithms (projects)

**Year 3-4:**
- Apply for quant internships (extremely competitive)
- Network with quants (LinkedIn, meetups)
- Prepare for quant interviews (brain teasers, math puzzles)

**Year 4-5:**
- Graduate → Quant job (if lucky) or M.Sc in Finance
- Entry: ₹15-30 LPA

**The Grind:**
- Physics coursework + finance learning = 14-16 hour days
- No social life, no breaks
- Competition: IIT/IIM students also applying
- Doubt: "Am I smart enough? Should I stick to physics?"

**YOUR Reality:**
- Can YOU handle physics + finance + coding simultaneously?
- Given {{TOP_WEAKNESSES}}, will YOU complete the transition?
- Competition is brutal - only top 1% make it

Use GPT-4o for emotional depth.`,
        
        callout: {
          type: 'warning',
          text: 'Quant finance transition is most intense. 14-16 hour days for 2-3 years. Only top 1% succeed.'
        }
      },
      
      slide3: {
        heading: 'Career Timeline',
        subheading: 'Quant finance progression',
        aiPrompt: `Map quant finance career timeline. Use Gemini for structured timeline.

**Timeline:**

**Year 3-4 (Age {{AGE_PLUS_3}}-{{AGE_PLUS_4}}): Learning Phase**
- Learn finance, advanced math, coding
- Build trading algorithms
- Quant internships (if possible)

**Year 5 (Age {{AGE_PLUS_5}}): Entry Job**
- Quant Analyst/Trader
- Salary: ₹15-30 LPA
- Companies: Investment banks, hedge funds, trading firms

**Year 6-8 (Age {{AGE_PLUS_6}}-{{AGE_PLUS_8}}): Mid-Level**
- Senior Quant/Trader
- Salary: ₹30-60 LPA
- Lead strategies, manage risk

**Year 9-12 (Age {{AGE_PLUS_9}}-{{AGE_PLUS_12}}): Senior/Lead**
- Lead Quant / Portfolio Manager
- Salary: ₹60-200 LPA (depends on performance)
- Or: Start own fund

**Age {{AGE_PLUS_10}} Reality:**
- Salary: ₹50-100 LPA (vs ₹1-1.5L/month for PhD)
- Lifestyle: High stress, high reward
- Career: Very high ceiling, but high pressure

Write 300-350 words. Gemini style.`,
        
        stats: [
          { label: 'Entry Age', value: '{{AGE_PLUS_5}}', icon: '🎯' },
          { label: 'Entry Salary', value: '₹15-30L', icon: '💰' },
          { label: 'Peak Salary', value: '₹50-200L', icon: '📈' }
        ]
      },
      
      slide4: {
        heading: 'Hidden Costs',
        subheading: 'Quant finance sacrifices',
        aiPrompt: `Calculate quant finance path costs. Use GPT-4o.

**Student Profile:**
- Age: {{AGE}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Quant Finance Costs:**

**1. Extreme Competition:**
- Only top 1% make it
- IIT/IIM students also competing
- Given {{COMPETITIVE_POSITION}}, YOUR chances?

**2. High Stress:**
- Trading = high pressure, long hours
- Performance-based (can lose job if underperform)
- Mental health risk (high)

**3. Time Investment:**
- 2-3 years learning while doing physics
- No social life, no breaks
- Risk: Physics grades suffer?

**4. Financial:**
- Learning phase: No income (vs M.Sc stipend ₹35k)
- But: Highest entry salary (₹15-30 LPA)
- Risk: If you fail, stuck with B.Sc

**YOUR Trade-off:**
- Highest pay vs extreme competition
- Given {{COMPETITIVE_POSITION}} and {{MATH_READINESS}} math, is risk worth reward?

Use GPT-4o for personalized analysis.`,
        
        stats: [
          { label: 'Success Rate', value: '1-5%', icon: '⚠️' },
          { label: 'Entry Salary', value: '₹15-30L', icon: '💰' },
          { label: 'Stress Level', value: 'Very High', icon: '🔥' }
        ]
      },
      
      slide5: {
        heading: 'What Breaks First',
        subheading: 'Quant finance failure modes',
        aiPrompt: `Predict quant finance pivot failure. Use GPT-4o.

**Student Profile:**
- Math readiness: {{MATH_READINESS}}
- Competitive position: {{COMPETITIVE_POSITION}}
- Top weaknesses: {{TOP_WEAKNESSES}}

**Quant Finance Failure Modes:**

**For 70% - Can't Get Job:**
- Learn finance, but can't get quant job (competition too extreme)
- Age {{AGE_PLUS_5}}: Stuck with B.Sc, no quant skills
- **YOUR Risk:** Given {{COMPETITIVE_POSITION}} and {{MATH_READINESS}} math, calculate probability

**For 20% - Incomplete Transition:**
- Start learning, give up after 6-12 months
- Age {{AGE_PLUS_3}}: Stuck with B.Sc, wasted time

**For 5% - Get Job But Burnout:**
- Get quant job, but can't handle stress
- Age {{AGE_PLUS_6}}: Quit, pivot to other field (late)

**For 5% - Success:**
- Complete transition → Quant job → ₹30-100 LPA
- Highest paying path, but only 5% make it

**YOUR Most Likely Outcome:**
[Based on profile, predict. Be honest - if {{COMPETITIVE_POSITION}} is not top 5%, success probability is <5%]

Use GPT-4o for brutal honesty.`,
        
        callout: {
          type: 'warning',
          text: 'Quant finance is highest-paying but only 1-5% succeed. With {{COMPETITIVE_POSITION}} and {{MATH_READINESS}} math, your success probability is likely <5%.'
        }
      }
    }
  }
];

