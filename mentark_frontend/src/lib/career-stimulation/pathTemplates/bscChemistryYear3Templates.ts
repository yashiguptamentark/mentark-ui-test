/**
 * B.SC CHEMISTRY YEAR 3 PATH TEMPLATES
 * 
 * Phase: DECISION & COMMITMENT
 * Student Age: 20-21
 * Mindset: URGENT - "Decision time is NOW"
 * Pressure: HIGH (0-1 year until major decisions)
 * 
 * Strategy: Mixed AI models
 * - Slides 1-2: Gemini (technical, factual)
 * - Slides 3-4: OpenAI GPT-4o (empathy, career guidance)
 * - Slide 5: OpenAI GPT-4o (realistic challenges)
 */

import { PathTemplate } from '../bscChemistryPathGenerator';

export const bscChemistryYear3Templates: PathTemplate[] = [
  // Path 1: M.Sc → PhD Research Path
  {
    id: 'chemistry_msc_phd_research_y3',
    title: 'M.Sc → PhD Research Path',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Research Potential',
        promptTemplate: `You are a senior chemistry academic advisor analyzing a Year 3 B.Sc Chemistry student's research potential.

**Student Profile:**
- Specialization: {specialization} (Organic: {organic_score}/100, Inorganic: {inorganic_score}/100, Physical: {physical_score}/100, Analytical: {analytical_score}/100)
- Research Interest: {research_interest_level}
- PhD Interest: {phd_interest}
- Research Experience: {research_experience}
- GATE/CSIR-NET Readiness: {competitive_readiness}/100
- Application Readiness: {application_readiness}/100

**Context:**
- Year 3 - decision time is NOW
- Need to apply for M.Sc programs in next 6 months
- Research path: M.Sc → PhD → Postdoc → Professor (10-12 years)

**Your Task:**
Write a 200-250 word description that:
1. Assesses their research fit honestly: "Your {research_interest_level} research interest and {competitive_readiness}/100 exam readiness suggest..."
2. Identifies their strongest chemistry area: "Your {specialization} strength aligns with research in..."
3. Explains what this means for M.Sc specialization: "For M.Sc, you should focus on {specialization} specialization"
4. Gives SPECIFIC next steps: "You MUST start preparing for GATE/CSIR-NET NOW if you haven't"
5. Addresses their readiness: "Your {application_readiness}/100 application readiness means..."

**Tone:** Direct, urgent, chemistry-specific
**Model:** Gemini (technical accuracy)
**Length:** 200-250 words`,
      },
      slide2: {
        title: 'The Research Timeline',
        promptTemplate: `Explain the complete research/academic path timeline to a Year 3 chemistry student.

**Timeline:**
1. **NOW (Year 3):** Take GATE/CSIR-NET, apply to M.Sc programs (IIT, IISER, NISER, top universities)
2. **M.Sc (2 years, age {agePlus2}-{agePlus4}):** Specialize in {specialization}, do thesis, publish papers, build research portfolio
3. **PhD (4-6 years, age {agePlus6}-{agePlus10}):** Deep research in {specialization}, publications, conferences, stipend ₹30-50k/month
4. **Postdoc (2-4 years, age {agePlus10}-{agePlus14}):** International exposure, more publications, stipend ₹60k-₹1L/month
5. **Career (age {agePlus14}+):** Professor/Scientist (₹1-3L/month), Research Director (₹3-5L/month)

**Student Context:**
- Competitive Tier: {competitive_tier}
- Exam Readiness: {competitive_readiness}/100
- Financial Feasibility: {financial_feasibility}
- Income Urgency: {income_urgency_level}

**Important:**
- Total timeline: 10-12 years from now
- Financial reality: PhD stipend ₹30-50k/month (manageable but modest)
- Post-PhD: ₹1-3L/month (good but delayed gratification)
- Comparison: Industry friends earn ₹50k-₹1L/month while you're on stipend

**Tone:** Factual, timeline-focused, honest about financial sacrifice
**Length:** 200-250 words
**Model:** Gemini (factual accuracy)`,
      },
      slide3: {
        title: 'What You Must Do NOW',
        promptTemplate: `Give URGENT, SPECIFIC action steps to a Year 3 chemistry student (age {age}) who wants to pursue research.

**Student Profile:**
- Specialization: {specialization}
- GATE/CSIR-NET Readiness: {competitive_readiness}/100
- Application Readiness: {application_readiness}/100
- Competitive Tier: {competitive_tier}
- Time Pressure: {time_pressure_level}

**CRITICAL Action Items (Prioritized by Urgency):**

1. **IMMEDIATE (Next 1-2 months) - DO THIS NOW:**
   - If {competitive_readiness} < 60: "You're behind. Start intensive GATE/CSIR-NET prep IMMEDIATELY. Aim for 6-8 hours/day"
   - If {competitive_readiness} >= 60: "You're on track. Maintain intensity, take mock tests weekly"
   - Apply to M.Sc programs (deadlines are in 3-6 months)
   - Contact 3-5 professors at target institutes about research opportunities

2. **URGENT (Next 3-6 months):**
   - Take GATE Chemistry (aim for top 500 for IIT admission)
   - Take CSIR-NET (aim for top 2000 for JRF)
   - Build portfolio: research projects, papers, presentations
   - Get strong recommendation letters from professors

3. **CRITICAL (Next 6-12 months):**
   - Secure M.Sc admission at top institute
   - Start research project in {specialization} area
   - Build relationships with potential PhD advisors

**Address their urgency:**
- If {time_pressure_level} === 'very_high': "You have NO time to waste. Every day counts."
- If {time_pressure_level} === 'high': "You need to act fast. Decisions are due soon."

**Tone:** URGENT, directive, no-nonsense
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (empathy + urgent action)`,
      },
      slide4: {
        title: 'The Financial Reality',
        promptTemplate: `Address the financial reality of the research path for a Year 3 chemistry student.

**Student Context:**
- Financial Feasibility: {financial_feasibility}
- Income Urgency: {income_urgency_level}
- Family Support: {family_support_level}
- Loan Burden: {loan_impact}
- Risk Tolerance: {risk_tolerance}

**Financial Timeline:**
1. **M.Sc (2 years):** Tuition ₹50k-2L/year, living expenses ₹2-4L/year. Total: ₹5-12L for 2 years
2. **PhD (4-6 years):** Stipend ₹30-50k/month (CSIR-NET JRF), ₹25-35k/month (GATE fellowship). Total: ₹12-30L over 4-6 years
3. **Postdoc (2-4 years):** Stipend ₹60k-₹1L/month. Total: ₹15-48L over 2-4 years
4. **Career (Post-PhD):** ₹1-3L/month (Professor), ₹3-5L/month (Senior Scientist)

**Comparison:**
- Industry friends: ₹50k-₹1L/month starting (age {agePlus2})
- You: ₹30-50k/month stipend (age {agePlus6})
- Industry friends: ₹1-2L/month mid-career (age {agePlus8})
- You: ₹1-3L/month post-PhD (age {agePlus12})

**Address their situation:**
- If {income_urgency_level} === 'very_high': "This path requires 6-8 years of modest income. If you need to support family NOW, research may not be feasible."
- If {income_urgency_level} === 'low': "Financial pressure is manageable. You can pursue research if truly committed."
- If {loan_impact} === 'high': "High loan burden + research path = financial stress. Consider if family can support or if you can manage with stipend."

**Honest assessment:**
- "Research is NOT for everyone - especially if you need immediate income"
- "But if you're truly passionate ({chemistry_commitment}% commitment), the long-term intellectual fulfillment can outweigh financial sacrifice"
- "PhD stipend is enough to live modestly but not enough to support family"

**Tone:** Honest, empathetic, realistic
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (empathy)`,
      },
      slide5: {
        title: 'What Breaks First',
        promptTemplate: `Explain the common challenges and breaking points in the research path for a Year 3 student.

**Student Context:**
- Chemistry Commitment: {chemistry_commitment}%
- Decision Clarity: {decision_clarity}
- Support System: {support_system_strength}
- Primary Worries: {primary_worries}

**Common Breaking Points:**
1. **Failed Experiments (70% failure rate):** "Most reactions don't work. Most hypotheses are wrong. Can you handle months of failure without breaking?"
2. **Comparison Anxiety:** "Your engineering friends are earning ₹50k/month (age {agePlus2}) while you're on ₹30k stipend (age {agePlus6}). The comparison hurts. Can you handle it?"
3. **Advisor Relationship:** "A bad advisor can make PhD hell. A good advisor is everything. Can you navigate advisor politics?"
4. **Publication Pressure:** "Publish or perish. Papers get rejected. Conferences are expensive. Can you handle rejection?"
5. **Delayed Gratification:** "8-10 years before 'success.' Can you wait while friends advance in careers?"
6. **Financial Stress:** "Stipend is modest. Family pressure increases. Can you handle financial constraints?"

**Address their resilience:**
- If {chemistry_commitment} >= 70: "Your strong commitment suggests you can handle challenges"
- If {chemistry_commitment} < 50: "Low commitment + research challenges = high risk of breaking"
- If {support_system_strength} === 'strong': "Strong support system helps during tough times"
- If {support_system_strength} === 'weak': "Weak support + research challenges = isolation risk"

**Key Message:** "Research requires deep intrinsic motivation. If you're doing it for status or money, you'll break. If you're doing it because you can't imagine doing anything else ({chemistry_commitment}% commitment), you'll survive. But be honest with yourself NOW before committing 6-8 years."

**Tone:** Realistic, warning, but not discouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (realistic challenges)`,
      },
    },
  },

  // Path 2: M.Tech → Industry R&D Path
  {
    id: 'chemistry_mtech_industry_rd_y3',
    title: 'M.Tech → Industry R&D Path',
    icon: '🏭',
    gradient: 'from-green-500 to-teal-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Industry Fit',
        promptTemplate: `Analyze a Year 3 chemistry student's fit for industry R&D careers.

**Student Profile:**
- Specialization: {specialization}
- Industry Interest: {industry_interest_level}
- Experimental Score: {experimental_score}/100
- Analytical Score: {analytical_score}/100
- Application Readiness: {application_readiness}/100
- Financial Pressure: {financial_pressure}%

**Context:**
- Year 3 - need to decide: M.Tech vs M.Sc vs Job
- Industry R&D path: M.Tech → Industry R&D Scientist (₹6-12 LPA entry, ₹15-35 LPA senior)
- Timeline: 2 years M.Tech + career progression

**Your Task:**
Write a 200-250 word description that:
1. Assesses their fit: "Your {specialization} strength and {industry_interest_level} industry interest align with industry R&D roles"
2. Explains industry R&D paths: Process Development, Product Development, Quality Control, Scale-up
3. Gives SPECIFIC steps: "Focus on M.Tech in {specialization} or Chemical Engineering"
4. Addresses financial reality: "M.Tech costs ₹5-10L, but entry salary ₹6-12 LPA makes it viable"
5. Uses directive tone: "You should apply to M.Tech programs NOW"

**Tone:** Direct, industry-focused, practical
**Model:** Gemini (technical accuracy)
**Length:** 200-250 words`,
      },
      slide2: {
        title: 'Industry Career Timeline',
        promptTemplate: `Explain the industry R&D career timeline for a Year 3 chemistry student.

**Timeline:**
1. **NOW (Year 3):** Take GATE Chemistry, apply to M.Tech programs (IIT, NIT, top institutes)
2. **M.Tech (2 years, age {agePlus2}-{agePlus4}):** Specialize in {specialization} or Chemical Engineering, do industry internship, build skills
3. **Entry Role (age {agePlus4}-{agePlus6}):** R&D Scientist, Process Engineer (₹6-12 LPA)
4. **Mid-Level (age {agePlus6}-{agePlus10}):** Senior Scientist, Team Lead (₹15-25 LPA)
5. **Senior Role (age {agePlus10}+):** Principal Scientist, R&D Manager (₹25-35 LPA)

**Student Context:**
- Competitive Tier: {competitive_tier}
- Exam Readiness: {competitive_readiness}/100
- Financial Feasibility: {financial_feasibility}
- Income Urgency: {income_urgency_level}

**Important:**
- Total timeline: 2 years M.Tech + career progression
- Financial reality: M.Tech costs ₹5-10L, but entry salary ₹6-12 LPA makes ROI positive
- Growth: Steady progression, good work-life balance
- Comparison: Better than research path financially, but less intellectually deep

**Tone:** Factual, timeline-focused, balanced
**Length:** 200-250 words
**Model:** Gemini (factual accuracy)`,
      },
      slide3: {
        title: 'Skills You Must Build NOW',
        promptTemplate: `Give SPECIFIC, URGENT action steps to a Year 3 chemistry student who wants industry R&D.

**Student Profile:**
- Specialization: {specialization}
- Application Readiness: {application_readiness}/100
- Coding Proficiency: {coding_proficiency}
- Skill Gaps: {skill_gaps}

**CRITICAL Action Items:**

1. **IMMEDIATE (Next 1-2 months):**
   - Take GATE Chemistry (aim for top 1000 for good M.Tech programs)
   - Apply to M.Tech programs in {specialization} or Chemical Engineering
   - Build industry-relevant skills: Process design, scale-up, cost analysis

2. **URGENT (Next 3-6 months):**
   - If {coding_proficiency} === 'low': "Learn Python/R for data analysis - industry needs this"
   - Learn industry software: Aspen Plus, HYSYS (process simulation)
   - Get industry internship (even if unpaid) - critical for M.Tech applications
   - Build portfolio: Industry projects, process design, cost analysis

3. **CRITICAL (Next 6-12 months):**
   - Secure M.Tech admission
   - Focus on industry-relevant coursework: Process Engineering, Industrial Chemistry
   - Network with industry professionals

**Address skill gaps:**
- If {skill_gaps} includes 'coding': "You MUST learn coding - industry R&D requires data analysis"
- If {skill_gaps} includes 'process_design': "Focus on process design courses in M.Tech"
- If {application_readiness} < 60: "Build portfolio NOW - industry values practical experience"

**Tone:** URGENT, directive, industry-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (action-oriented)`,
      },
      slide4: {
        title: 'Industry Career Reality',
        promptTemplate: `Address the reality of industry R&D careers for a Year 3 chemistry student.

**Student Context:**
- Industry Interest: {industry_interest_level}
- Financial Pressure: {financial_pressure}%
- Income Urgency: {income_urgency_level}
- Work Environment Preference: {work_env_preference}

**Industry R&D Reality:**
1. **Salary Progression:**
   - Entry (M.Tech): ₹6-12 LPA
   - Mid-Level (3-5 years): ₹15-25 LPA
   - Senior (5-10 years): ₹25-35 LPA
   - Director (10+ years): ₹35-50 LPA

2. **Work Environment:**
   - R&D Labs: Creative, problem-solving, but budget constraints
   - Process Development: Technical, hands-on, but repetitive
   - Quality Control: Routine, stable, but less creative
   - Scale-up: Challenging, high-stakes, but stressful

3. **Pros:**
   - Good salary progression
   - Work-life balance (better than research)
   - Stable career path
   - Industry exposure

4. **Cons:**
   - Less intellectual depth than research
   - Repetitive work in some roles
   - Company politics
   - Limited creativity in some positions

**Address their fit:**
- If {industry_interest_level} === 'very_high': "Your strong industry interest suggests good fit"
- If {work_env_preference} === 'industry_rd': "Industry R&D aligns with your preference"
- If {income_urgency_level} === 'high': "Industry path offers faster financial stability than research"

**Comparison with Research:**
- Research: ₹30-50k/month stipend (age {agePlus6}), ₹1-3L/month post-PhD (age {agePlus12})
- Industry: ₹6-12 LPA entry (age {agePlus4}), ₹15-25 LPA mid-level (age {agePlus8})

**Tone:** Balanced, realistic, industry-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (balanced perspective)`,
      },
      slide5: {
        title: 'Industry Challenges',
        promptTemplate: `Explain the common challenges in industry R&D careers for a Year 3 student.

**Student Context:**
- Industry Interest: {industry_interest_level}
- Research Interest: {research_interest_level}
- Chemistry Commitment: {chemistry_commitment}%

**Common Challenges:**
1. **Repetitive Work:** "Industry R&D can be repetitive. Process optimization, quality control, routine testing. Can you handle monotony?"
2. **Limited Creativity:** "Less intellectual freedom than research. You work on company priorities, not your curiosity. Can you accept constraints?"
3. **Company Politics:** "Corporate environment has politics. Promotions depend on visibility, not just technical skill. Can you navigate this?"
4. **Budget Constraints:** "R&D budgets are limited. You can't always pursue interesting projects. Can you work within constraints?"
5. **Skill Stagnation:** "Some roles don't require deep chemistry. You might use less of your chemistry knowledge. Can you accept this?"
6. **Comparison with Research:** "Research friends publish papers, attend conferences, pursue curiosity. You optimize processes. Can you handle the comparison?"

**Address their fit:**
- If {research_interest_level} === 'very_high': "High research interest + industry path = potential mismatch. Consider if you'll regret not doing research"
- If {industry_interest_level} === 'very_high': "Strong industry interest suggests good fit despite challenges"
- If {chemistry_commitment} < 50: "Low chemistry commitment + industry path = might pivot to management/MBA later"

**Key Message:** "Industry R&D offers stability and good salary, but less intellectual depth than research. If you're truly passionate about chemistry research ({research_interest_level} interest), you might regret industry path. But if you want practical application and financial stability ({industry_interest_level} interest), industry is a good fit."

**Tone:** Honest, realistic, not discouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (honest assessment)`,
      },
    },
  },

  // Path 3: Direct Industry Job (Pharma/Chemical)
  {
    id: 'chemistry_direct_industry_job_y3',
    title: 'Direct Industry Job Path',
    icon: '💊',
    gradient: 'from-orange-500 to-red-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Job Readiness',
        promptTemplate: `Assess a Year 3 chemistry student's readiness for direct industry jobs.

**Student Profile:**
- Application Readiness: {application_readiness}/100
- Portfolio Strength: {portfolio_strength}
- Coding Proficiency: {coding_proficiency}
- Research Experience: {research_experience}
- Internship Experience: {internship_experience}
- Income Urgency: {income_urgency_level}
- Financial Pressure: {financial_pressure}%

**Context:**
- Year 3 - considering direct job vs M.Sc/M.Tech
- Direct job path: B.Sc → Industry Job (₹4-8 LPA entry, ₹10-18 LPA in 3-5 years)
- Timeline: Start working immediately after graduation

**Your Task:**
Write a 200-250 word description that:
1. Assesses their readiness: "Your {application_readiness}/100 readiness and {portfolio_strength} portfolio suggest..."
2. Explains job opportunities: Pharma QC, Chemical Industry, Lab Technician, Sales
3. Gives SPECIFIC steps: "Focus on building skills NOW: HPLC, GC-MS, GMP compliance"
4. Addresses financial reality: "Entry salary ₹4-8 LPA is modest but immediate income"
5. Uses directive tone: "If income urgency is high, direct job might be necessary"

**Tone:** Direct, practical, realistic
**Model:** Gemini (technical accuracy)
**Length:** 200-250 words`,
      },
      slide2: {
        title: 'Industry Job Timeline',
        promptTemplate: `Explain the direct industry job career timeline for a Year 3 chemistry student.

**Timeline:**
1. **NOW (Year 3):** Build portfolio, apply for jobs, prepare for interviews
2. **Entry Role (age {agePlus1}-{agePlus3}):** QC Analyst, Lab Technician, Sales (₹4-8 LPA)
3. **Mid-Level (age {agePlus3}-{agePlus6}):** Senior Analyst, Team Lead (₹10-18 LPA)
4. **Senior Role (age {agePlus6}+):** Manager, Senior Manager (₹18-30 LPA)

**Student Context:**
- Application Readiness: {application_readiness}/100
- Income Urgency: {income_urgency_level}
- Financial Feasibility: {financial_feasibility}

**Important:**
- Total timeline: Start working immediately, steady progression
- Financial reality: Entry salary ₹4-8 LPA is modest but immediate
- Growth: Slower than M.Tech path, but immediate income
- Comparison: M.Tech friends earn ₹6-12 LPA (age {agePlus4}), you earn ₹4-8 LPA (age {agePlus1})

**Tone:** Factual, timeline-focused, honest about limitations
**Length:** 200-250 words
**Model:** Gemini (factual accuracy)`,
      },
      slide3: {
        title: 'Build Skills NOW',
        promptTemplate: `Give URGENT, SPECIFIC action steps to a Year 3 chemistry student who wants direct industry jobs.

**Student Profile:**
- Application Readiness: {application_readiness}/100
- Portfolio Strength: {portfolio_strength}
- Skill Gaps: {skill_gaps}
- Income Urgency: {income_urgency_level}

**CRITICAL Action Items:**

1. **IMMEDIATE (Next 1-2 months):**
   - Build industry-relevant skills: HPLC, GC-MS, GMP compliance, quality control
   - Get industry certification if possible (GMP, ISO)
   - Build portfolio: Lab projects, quality control experience
   - Start applying for jobs NOW (don't wait for graduation)

2. **URGENT (Next 3-6 months):**
   - If {coding_proficiency} === 'low': "Learn basic data analysis - industry needs this"
   - Get industry internship (even if unpaid) - critical for job applications
   - Network with industry professionals: LinkedIn, industry events
   - Prepare for interviews: Technical questions, industry knowledge

3. **CRITICAL (Next 6-12 months):**
   - Secure job offer before graduation
   - Focus on entry roles: QC Analyst, Lab Technician (don't be picky initially)
   - Build experience, then pivot to better roles

**Address skill gaps:**
- If {skill_gaps} includes 'lab_techniques': "You MUST learn HPLC, GC-MS - industry requires this"
- If {skill_gaps} includes 'quality_control': "Focus on GMP, ISO compliance - pharma needs this"
- If {application_readiness} < 50: "You're not ready. Consider M.Tech to build skills first"

**Tone:** URGENT, directive, practical
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (urgent, actionable)`,
      },
      slide4: {
        title: 'Job Market Reality',
        promptTemplate: `Address the reality of direct industry jobs for a Year 3 chemistry student.

**Student Context:**
- Income Urgency: {income_urgency_level}
- Financial Pressure: {financial_pressure}%
- Application Readiness: {application_readiness}/100

**Job Market Reality:**
1. **Entry Roles:**
   - QC Analyst: ₹4-6 LPA (pharma, chemical)
   - Lab Technician: ₹3-5 LPA (various industries)
   - Sales: ₹4-8 LPA (pharma, chemical)
   - Production: ₹4-7 LPA (chemical industry)

2. **Salary Progression:**
   - Entry: ₹4-8 LPA
   - 3-5 years: ₹10-18 LPA
   - 5-10 years: ₹18-30 LPA
   - 10+ years: ₹30-50 LPA (if you pivot to management)

3. **Pros:**
   - Immediate income (no M.Sc/M.Tech delay)
   - Work experience from day 1
   - Financial independence
   - Industry exposure

4. **Cons:**
   - Lower starting salary than M.Tech (₹4-8 LPA vs ₹6-12 LPA)
   - Slower growth than M.Tech path
   - Limited career options without M.Tech
   - Might hit ceiling without advanced degree

**Address their situation:**
- If {income_urgency_level} === 'very_high': "Direct job offers immediate income - necessary if you need money NOW"
- If {income_urgency_level} === 'low': "Consider M.Tech - better long-term prospects"
- If {application_readiness} < 50: "You're not ready. Consider M.Tech to build skills first"

**Comparison with M.Tech:**
- Direct Job: ₹4-8 LPA entry (age {agePlus1}), ₹10-18 LPA mid-level (age {agePlus4})
- M.Tech: ₹6-12 LPA entry (age {agePlus4}), ₹15-25 LPA mid-level (age {agePlus6})

**Tone:** Realistic, balanced, practical
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (realistic perspective)`,
      },
      slide5: {
        title: 'Job Path Challenges',
        promptTemplate: `Explain the common challenges in direct industry job path for a Year 3 student.

**Student Context:**
- Application Readiness: {application_readiness}/100
- Chemistry Commitment: {chemistry_commitment}%
- Research Interest: {research_interest_level}

**Common Challenges:**
1. **Low Starting Salary:** "Entry salary ₹4-8 LPA is modest. M.Tech friends will earn ₹6-12 LPA. Can you handle the gap?"
2. **Limited Growth:** "Without M.Tech, career growth is slower. You might hit ceiling at ₹18-30 LPA. Can you accept this?"
3. **Repetitive Work:** "QC, lab testing, routine work. Less intellectually stimulating than research. Can you handle monotony?"
4. **Skill Stagnation:** "Some roles don't require deep chemistry. You might forget advanced concepts. Can you accept this?"
5. **Comparison with Peers:** "M.Tech friends advance faster, earn more. Research friends pursue passion. Can you handle comparison?"
6. **Regret Risk:** "You might regret not doing M.Tech later when you see peers advance. Can you accept this risk?"

**Address their fit:**
- If {chemistry_commitment} >= 70: "High chemistry commitment + direct job = potential mismatch. Consider M.Tech to use your chemistry knowledge"
- If {research_interest_level} === 'very_high': "High research interest + direct job = might regret not doing research"
- If {income_urgency_level} === 'very_high': "Income urgency makes direct job necessary, but accept limitations"

**Key Message:** "Direct job offers immediate income but limited growth. If you need money NOW ({income_urgency_level} urgency), it's necessary. But if you can wait 2 years, M.Tech offers better long-term prospects. Be honest about your priorities."

**Tone:** Honest, realistic, not discouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (honest assessment)`,
      },
    },
  },

  // Path 4: Teaching Career Path
  {
    id: 'chemistry_teaching_career_y3',
    title: 'Teaching Career Path',
    icon: '📚',
    gradient: 'from-yellow-500 to-orange-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Teaching Potential',
        promptTemplate: `Assess a Year 3 chemistry student's potential for teaching career.

**Student Profile:**
- Teaching Interest: {teaching_interest}
- Theoretical Score: {theoretical_score}/100
- Communication Skills: Based on application readiness
- Chemistry Commitment: {chemistry_commitment}%
- Financial Pressure: {financial_pressure}%

**Context:**
- Year 3 - considering teaching as career path
- Teaching paths: School (B.Ed route), College (M.Sc + NET), University (PhD route)
- Timeline: Varies by path (2-8 years)

**Your Task:**
Write a 200-250 word description that:
1. Assesses their fit: "Your {teaching_interest} teaching interest and {theoretical_score}/100 theoretical strength suggest..."
2. Explains teaching paths: School teaching (B.Ed), College teaching (M.Sc + NET), University (PhD)
3. Gives SPECIFIC steps: "If teaching interest is high, consider M.Sc + NET route"
4. Addresses financial reality: "Teaching offers ₹35k-₹1L/month depending on level"
5. Uses directive tone: "Test your teaching interest NOW through tutoring"

**Tone:** Supportive, practical, teaching-focused
**Model:** OpenAI GPT-4o (empathy)
**Length:** 200-250 words`,
      },
      slide2: {
        title: 'Teaching Career Timeline',
        promptTemplate: `Explain the teaching career timeline for a Year 3 chemistry student.

**Timeline Options:**
1. **School Teaching (B.Ed route):**
   - B.Ed (1-2 years, age {agePlus1}-{agePlus3}): ₹50k-2L total cost
   - School Teacher (age {agePlus3}+): ₹35k-₹60k/month

2. **College Teaching (M.Sc + NET route):**
   - M.Sc (2 years, age {agePlus2}-{agePlus4}): ₹5-10L total cost
   - NET (age {agePlus4}): Pass NET for eligibility
   - College Lecturer (age {agePlus4}+): ₹60k-₹1L/month

3. **University Teaching (PhD route):**
   - M.Sc (2 years, age {agePlus2}-{agePlus4})
   - PhD (4-6 years, age {agePlus6}-{agePlus10})
   - University Professor (age {agePlus10}+): ₹1-3L/month

**Student Context:**
- Teaching Interest: {teaching_interest}
- Financial Feasibility: {financial_feasibility}
- Income Urgency: {income_urgency_level}

**Important:**
- School: Fastest path, lowest salary, most stable
- College: Moderate path, good salary, requires NET
- University: Longest path, highest salary, requires PhD

**Tone:** Factual, timeline-focused, balanced
**Length:** 200-250 words
**Model:** Gemini (factual accuracy)`,
      },
      slide3: {
        title: 'Build Teaching Skills NOW',
        promptTemplate: `Give SPECIFIC action steps to a Year 3 chemistry student who wants teaching career.

**Student Profile:**
- Teaching Interest: {teaching_interest}
- Application Readiness: {application_readiness}/100
- Communication Skills: Based on portfolio

**CRITICAL Action Items:**

1. **IMMEDIATE (Next 1-2 months):**
   - Test teaching interest: Start tutoring (even if unpaid) - critical to test fit
   - Practice explaining chemistry concepts to others
   - Build communication skills: Public speaking, presentation

2. **URGENT (Next 3-6 months):**
   - If teaching interest confirmed: "Choose path - B.Ed (school) or M.Sc + NET (college)"
   - For college path: Start M.Sc preparation, NET preparation
   - For school path: Start B.Ed preparation
   - Build teaching portfolio: Tutoring experience, teaching demonstrations

3. **CRITICAL (Next 6-12 months):**
   - Secure admission to chosen path (B.Ed or M.Sc)
   - Continue teaching practice: Tutoring, teaching assistantships
   - Prepare for NET (if college path)

**Address their readiness:**
- If {teaching_interest} === 'high': "Strong teaching interest suggests good fit - proceed with confidence"
- If {teaching_interest} === 'low': "Low teaching interest - reconsider if teaching is right path"
- If {application_readiness} < 50: "Build communication skills NOW - teaching requires strong communication"

**Tone:** Supportive, action-oriented, teaching-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (action-oriented)`,
      },
      slide4: {
        title: 'Teaching Career Reality',
        promptTemplate: `Address the reality of teaching careers for a Year 3 chemistry student.

**Student Context:**
- Teaching Interest: {teaching_interest}
- Financial Pressure: {financial_pressure}%
- Income Urgency: {income_urgency_level}

**Teaching Career Reality:**
1. **Salary by Level:**
   - School Teacher: ₹35k-₹60k/month (stable, but lower)
   - College Lecturer: ₹60k-₹1L/month (good, requires NET)
   - University Professor: ₹1-3L/month (best, requires PhD)

2. **Work Environment:**
   - School: Structured, routine, but repetitive content
   - College: More intellectual freedom, research opportunities
   - University: Highest intellectual freedom, research + teaching

3. **Pros:**
   - Job security (especially government)
   - Work-life balance (holidays, fixed hours)
   - Intellectual satisfaction (explaining concepts)
   - Respect in society

4. **Cons:**
   - Lower salary than industry (especially school level)
   - Repetitive content (same syllabus every year)
   - Limited growth (especially school level)
   - Student engagement challenges

**Address their fit:**
- If {teaching_interest} === 'very_high': "Strong teaching interest suggests good fit despite challenges"
- If {income_urgency_level} === 'very_high': "Teaching offers stability but lower salary - consider if acceptable"
- If {financial_pressure} > 70: "Teaching salary might not meet high financial needs - consider industry"

**Comparison with Other Paths:**
- Teaching: ₹35k-₹1L/month (stable, but lower)
- Industry: ₹4-8 LPA entry, ₹10-18 LPA mid-level (higher, but less stable)
- Research: ₹30-50k/month stipend, ₹1-3L/month post-PhD (delayed, but highest)

**Tone:** Balanced, realistic, teaching-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (balanced perspective)`,
      },
      slide5: {
        title: 'Teaching Challenges',
        promptTemplate: `Explain the common challenges in teaching careers for a Year 3 student.

**Student Context:**
- Teaching Interest: {teaching_interest}
- Chemistry Commitment: {chemistry_commitment}%
- Research Interest: {research_interest_level}

**Common Challenges:**
1. **Repetitive Content:** "Same syllabus every year. Teaching same concepts repeatedly. Can you handle repetition?"
2. **Student Engagement:** "Not all students are interested. Maintaining engagement is challenging. Can you handle disinterest?"
3. **Limited Recognition:** "Teaching is less recognized than research. Fewer awards, less prestige. Can you accept this?"
4. **Salary Limitations:** "Teaching salary is lower than industry. School teachers earn ₹35k-₹60k/month. Can you accept this?"
5. **Career Growth:** "Limited growth especially at school level. College/university offers more growth. Can you accept limitations?"
6. **Comparison with Peers:** "Industry friends earn more. Research friends publish papers. Can you handle comparison?"

**Address their fit:**
- If {teaching_interest} === 'very_high': "Strong teaching interest helps overcome challenges"
- If {research_interest_level} === 'very_high': "High research interest + teaching = consider university path (PhD route)"
- If {chemistry_commitment} < 50: "Low chemistry commitment + teaching = might not enjoy explaining chemistry"

**Key Message:** "Teaching offers stability and intellectual satisfaction, but lower salary and repetitive work. If you're truly passionate about teaching ({teaching_interest} interest), you'll find fulfillment. But if you're doing it for stability only, you might regret not pursuing industry or research."

**Tone:** Honest, realistic, not discouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (honest assessment)`,
      },
    },
  },

  // Path 5: Data Science Pivot Path
  {
    id: 'chemistry_data_science_pivot_y3',
    title: 'Data Science Pivot Path',
    icon: '💻',
    gradient: 'from-purple-500 to-pink-600',
    aiModelPreference: 'openai',
    slides: {
      slide1: {
        title: 'Your Tech Pivot Potential',
        promptTemplate: `Assess a Year 3 chemistry student's potential for pivoting to data science.

**Student Profile:**
- Quantitative Score: {quantitative_score}/100
- Coding Proficiency: {coding_proficiency}
- Pivot Openness: {pivot_openness}
- Chemistry Commitment: {chemistry_commitment}%
- Financial Pressure: {financial_pressure}%

**Context:**
- Year 3 - considering pivot to tech/data science
- Pivot paths: M.Sc Computational Chemistry OR Data Science course → Tech roles
- Timeline: 1-2 years learning + career transition

**Your Task:**
Write a 200-250 word description that:
1. Assesses their pivot potential: "Your {quantitative_score}/100 quantitative strength and {coding_proficiency} coding proficiency suggest..."
2. Explains pivot paths: Computational Chemistry M.Sc OR Data Science course
3. Gives SPECIFIC steps: "If pivot openness is high, start learning Python/R NOW"
4. Addresses financial reality: "Tech offers ₹6-12 LPA entry, ₹15-35 LPA mid-level"
5. Uses directive tone: "Test your tech interest NOW through coding projects"

**Tone:** Supportive, practical, tech-focused
**Model:** OpenAI GPT-4o (assessment)
**Length:** 200-250 words`,
      },
      slide2: {
        title: 'Tech Pivot Timeline',
        promptTemplate: `Explain the data science pivot timeline for a Year 3 chemistry student.

**Timeline Options:**
1. **Computational Chemistry Route:**
   - M.Sc Computational Chemistry (2 years, age {agePlus2}-{agePlus4}): ₹5-10L total cost
   - Tech roles (age {agePlus4}+): Data Scientist, ML Engineer (₹6-12 LPA entry, ₹15-35 LPA mid-level)

2. **Data Science Course Route:**
   - Data Science course (6-12 months, age {agePlus1}-{agePlus2}): ₹2-5L total cost
   - Tech roles (age {agePlus2}+): Data Analyst, Data Scientist (₹6-12 LPA entry, ₹15-35 LPA mid-level)

**Student Context:**
- Coding Proficiency: {coding_proficiency}
- Pivot Openness: {pivot_openness}
- Financial Feasibility: {financial_feasibility}

**Important:**
- Computational Chemistry: Longer path, but chemistry + tech combination
- Data Science Course: Faster path, but pure tech (less chemistry)
- Both paths lead to tech roles with good salary

**Tone:** Factual, timeline-focused, balanced
**Length:** 200-250 words
**Model:** Gemini (factual accuracy)`,
      },
      slide3: {
        title: 'Skills You Must Build NOW',
        promptTemplate: `Give URGENT, SPECIFIC action steps to a Year 3 chemistry student who wants to pivot to data science.

**Student Profile:**
- Coding Proficiency: {coding_proficiency}
- Quantitative Score: {quantitative_score}/100
- Pivot Openness: {pivot_openness}
- Application Readiness: {application_readiness}/100

**CRITICAL Action Items:**

1. **IMMEDIATE (Next 1-2 months):**
   - If {coding_proficiency} === 'low': "Start learning Python/R IMMEDIATELY - tech requires this"
   - Build coding projects: Data analysis, machine learning basics
   - Test tech interest: Build a small project, see if you enjoy it

2. **URGENT (Next 3-6 months):**
   - Learn data science fundamentals: Statistics, machine learning, data visualization
   - Build portfolio: Coding projects, data analysis projects
   - Choose path: Computational Chemistry M.Sc OR Data Science course
   - Network with tech professionals: LinkedIn, tech meetups

3. **CRITICAL (Next 6-12 months):**
   - Secure admission to chosen path (M.Sc or course)
   - Continue building tech skills: Advanced Python, ML, data engineering
   - Prepare for tech interviews: Coding challenges, system design

**Address skill gaps:**
- If {coding_proficiency} === 'none': "You MUST learn coding - tech pivot requires this. Start NOW."
- If {quantitative_score} < 60: "Quantitative skills need improvement - focus on statistics, math"
- If {pivot_openness} < 0.3: "Low pivot openness - reconsider if tech pivot is right for you"

**Tone:** URGENT, directive, tech-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (urgent, actionable)`,
      },
      slide4: {
        title: 'Tech Career Reality',
        promptTemplate: `Address the reality of tech/data science careers for a Year 3 chemistry student.

**Student Context:**
- Pivot Openness: {pivot_openness}
- Financial Pressure: {financial_pressure}%
- Chemistry Commitment: {chemistry_commitment}%

**Tech Career Reality:**
1. **Salary Progression:**
   - Entry: ₹6-12 LPA (Data Analyst, Junior Data Scientist)
   - Mid-Level (3-5 years): ₹15-25 LPA (Data Scientist, ML Engineer)
   - Senior (5-10 years): ₹25-35 LPA (Senior Data Scientist, Tech Lead)
   - Director (10+ years): ₹35-50 LPA (Data Science Director)

2. **Work Environment:**
   - Tech companies: Fast-paced, competitive, but high growth
   - Startups: High risk, high reward, but unstable
   - Established companies: Stable, good work-life, but slower growth

3. **Pros:**
   - High salary (better than chemistry roles)
   - High demand (tech industry growing)
   - Good work-life balance (in some companies)
   - Remote work opportunities

4. **Cons:**
   - Less chemistry knowledge used (pivot away from chemistry)
   - Constant learning required (tech changes fast)
   - Competition (many people pivoting to tech)
   - Imposter syndrome (chemistry background in tech)

**Address their fit:**
- If {pivot_openness} >= 0.5: "High pivot openness suggests good fit for tech transition"
- If {chemistry_commitment} >= 70: "High chemistry commitment + tech pivot = potential identity conflict. Consider if you'll regret leaving chemistry"
- If {financial_pressure} > 70: "Tech offers higher salary - good fit if financial pressure is high"

**Comparison with Chemistry Paths:**
- Tech: ₹6-12 LPA entry (age {agePlus2}), ₹15-25 LPA mid-level (age {agePlus6})
- Chemistry Industry: ₹4-8 LPA entry (age {agePlus1}), ₹10-18 LPA mid-level (age {agePlus4})
- Chemistry Research: ₹30-50k/month stipend (age {agePlus6}), ₹1-3L/month post-PhD (age {agePlus12})

**Tone:** Balanced, realistic, tech-focused
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (balanced perspective)`,
      },
      slide5: {
        title: 'Pivot Challenges',
        promptTemplate: `Explain the common challenges in pivoting to tech for a Year 3 chemistry student.

**Student Context:**
- Chemistry Commitment: {chemistry_commitment}%
- Pivot Openness: {pivot_openness}
- Coding Proficiency: {coding_proficiency}

**Common Challenges:**
1. **Imposter Syndrome:** "Chemistry background in tech. CS graduates know more. Can you handle feeling behind?"
2. **Identity Loss:** "You're leaving chemistry. Your chemistry identity is gone. Can you accept this?"
3. **Constant Learning:** "Tech changes fast. You need to learn constantly. Can you keep up?"
4. **Competition:** "Many people pivoting to tech. CS graduates have advantage. Can you compete?"
5. **Regret Risk:** "You might regret leaving chemistry later. Chemistry friends pursue passion. Can you accept this risk?"
6. **Skill Gap:** "Coding proficiency {coding_proficiency} is low. You need to catch up fast. Can you do it?"

**Address their fit:**
- If {chemistry_commitment} >= 70: "High chemistry commitment + tech pivot = high identity conflict risk. Consider if you'll regret leaving chemistry"
- If {pivot_openness} < 0.3: "Low pivot openness - reconsider if tech pivot is right for you"
- If {coding_proficiency} === 'none': "No coding proficiency - you need to learn fast. Can you commit to intensive learning?"

**Key Message:** "Tech pivot offers higher salary but requires leaving chemistry. If you're truly passionate about chemistry ({chemistry_commitment}% commitment), you might regret tech pivot. But if you want financial stability and tech interest ({pivot_openness} openness), tech pivot is viable. Be honest about your priorities and identity."

**Tone:** Honest, realistic, not discouraging
**Length:** 250-300 words
**Model:** OpenAI GPT-4o (honest, encouraging)`,
      },
    },
  },
];





