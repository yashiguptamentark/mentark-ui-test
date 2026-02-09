/**
 * B.SC MATHEMATICS YEAR 2 PATH TEMPLATES
 * 
 * Phase: SPECIALIZATION & DECISION
 * Student Age: 19-20
 * Mindset: Exploring specialization, planning for M.Sc/industry
 * Pressure: MODERATE (1-2 years until decisions)
 * 
 * Strategy: Mix of Gemini and OpenAI (inspirational + realistic + financial awareness)
 * Cost per student: ~$0.12 (5 paths × $0.024)
 * 
 * Focus: Financial feasibility, competitive positioning, research readiness
 */

import { PathTemplate } from '../bscMathPathGenerator';

export const bscMathYear2Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: PURE MATHEMATICS RESEARCH (M.Sc → PhD → Professor)
  // ===========================================================================
  {
    id: 'pure_mathematics_research_y2',
    title: 'Pure Mathematics Research',
    name: 'The Academic Journey',
    icon: '🔬',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'M.Sc (IIT/IISER) → PhD → Postdoc → Professor. Deep theoretical work, long journey, financial considerations.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Research Path',
        subheading: 'M.Sc → PhD → Professor',
        aiPrompt: `You're a mathematics career counselor talking to a Year 2 B.Sc Mathematics student (age {{AGE}}) who's considering pure mathematics research.

They've completed Year 2, have some exposure to advanced courses, and are thinking about M.Sc/PhD. Give them a realistic but inspiring overview.

**Cover:**
1. Path: B.Sc → M.Sc (IIT/IISER/ISI/TIFR) → PhD (India/Abroad) → Postdoc → Professor/Scientist
2. Timeline: 8-10 years from now
3. Financial reality: M.Sc stipend ₹30-40k/month, PhD ₹30-50k/month, Postdoc ₹60-80k/month, Professor ₹1-1.5L/month
4. Success rate: 20-25% complete the journey
5. What researchers do: Prove theorems, write papers, teach, attend conferences, collaborate

**Context:**
- Specialization clarity: {{SPECIALIZATION_CLARITY}}
- Research readiness: {{RESEARCH_READINESS}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Abstraction readiness: {{ABSTRACTION_READINESS}}

**Tone:** Realistic but inspiring. "It's beautiful and hard. Here's what to consider."

Write 200-250 words. Use Gemini's factual style.`,
        
        stats: [
          { label: 'Duration', value: '8-10 yrs', icon: '⏰' },
          { label: 'Success Rate', value: '20-25%', icon: '📊' },
          { label: 'M.Sc Stipend', value: '₹30-40k/mo', icon: '💰' },
          { label: 'Peak Salary', value: '₹1.5L/mo', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'Is Research for You?',
        subheading: 'Year 2 reflection',
        aiPrompt: `Help Year 2 student assess if research is a good fit for them.

**Signs research MIGHT be for you:**
- You've read at least 1-2 research papers and enjoyed it (even if you didn't understand everything)
- You've done a project/mini-thesis and felt excited about it
- You prefer understanding "why" over memorizing "how"
- You can work on a proof for hours without getting frustrated
- You're okay with uncertainty and not having answers
- You enjoy the process of learning, not just results

**Signs research might NOT be for you:**
- You need to start earning money soon (family pressure, loans)
- You hate reading papers and find them boring
- You prefer clear deadlines and structure (research is open-ended)
- You want financial security within 3-5 years
- You're very competitive and compare yourself to others constantly
- You don't enjoy spending long hours alone with problems

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - this matters for research path
- Research readiness: {{RESEARCH_READINESS}} - indicator of fit
- Stipend acceptance: {{STIPEND_ACCEPTANCE}} - critical for long path
- Specialization clarity: {{SPECIALIZATION_CLARITY}} - helps to have some direction

**Important:** Be honest. Research is hard but rewarding for the right people. If financial pressure is HIGH and stipend acceptance is LOW, mention this.

Write 200-250 words. Honest, reflective. Gemini.`,
        
        callout: {
          type: 'warning',
          text: "Financial consideration: Research stipends (₹30-50k/month) are 50-70% lower than industry salaries. If you need to support family, consider this carefully."
        }
      },
      
      slide3: {
        heading: 'What to Do NOW (Year 2)',
        subheading: 'Build research readiness',
        aiPrompt: `Give Year 2 student concrete action items to build research readiness and prepare for M.Sc applications.

**Action items (Year 2-3):**
1. **Read research papers:** Start with survey papers or recent papers in your area of interest. Don't worry if you don't understand 80% - that's normal.
2. **Get involved in projects:** If you have a mini-thesis or project, go deep. Work beyond requirements. This shows research interest.
3. **Approach professors:** Ask questions about their research. Visit office hours. Show curiosity. This helps with letters of recommendation.
4. **Strengthen fundamentals:** Master Year 2-3 courses (real analysis, abstract algebra, topology). These are tested in JAM/NET.
5. **Start exam preparation:** If aiming for IIT/IISER, start JAM/NET preparation now. Don't wait until Year 3.
6. **Attend seminars:** Go to math seminars even if you don't understand much. Exposure matters.

**Stats to mention:**
- Research readiness: {{RESEARCH_READINESS}} - work on this
- Exam preparation: {{EXAM_PREPARATION}} - start now if serious
- Mentorship seeking: {{MENTORSHIP_SEEKING}} - important for research path

**Timeline:** 
- Now (Year 2): Explore, build skills, start prep
- Year 3: Take JAM/NET, apply to M.Sc programs
- After B.Sc: M.Sc (2 years) → PhD (5-6 years)

Write 200-250 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Build skills', icon: '📚' },
          { label: 'Timeline', value: '1 yr to decide', icon: '⏱️' },
          { label: 'Action', value: 'Start JAM prep', icon: '📝' }
        ]
      },
      
      slide4: {
        heading: 'Financial Feasibility',
        subheading: 'The reality check',
        aiPrompt: `Give Year 2 student a realistic financial breakdown of the research path.

**Financial timeline:**
- **M.Sc (2 years):** Stipend ₹30-40k/month. Total income: ~₹7-10L over 2 years
- **PhD (5-6 years):** Stipend ₹30-50k/month. Total income: ~₹18-36L over 5-6 years
- **Postdoc (2-3 years):** Stipend ₹60-80k/month. Total income: ~₹14-29L over 2-3 years
- **Total (9-11 years):** ~₹39-75L total income

**Comparison:**
- Industry starting salary after B.Sc: ₹8-12L/year
- Industry after 9-11 years: ₹20-40L/year
- Research path: Lower income initially, higher intellectual satisfaction

**Financial considerations:**
- Can you live on ₹30-50k/month for 7-8 years?
- Do you have family support or financial obligations?
- Are you okay with delayed financial independence?
- Is intellectual satisfaction worth the financial trade-off?

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Family support: {{FAMILY_SUPPORT}}
- Stipend acceptance: {{STIPEND_ACCEPTANCE}}
- Career timeline patience: {{CAREER_TIMELINE_PATIENCE}}

**Tone:** Empathetic but realistic. Don't scare them, but don't sugarcoat. Research is a financial sacrifice for intellectual reward.

Write 200-250 words. Honest, empathetic. Gemini.`,
      },
      
      slide5: {
        heading: 'Decision Time Approaching',
        subheading: 'Year 2 to Year 3 transition',
        aiPrompt: `Help Year 2 student understand that decisions are coming soon and how to prepare.

**Key messages:**
1. **Year 2 is exploration phase:** You still have time, but decisions are approaching
2. **Year 3 is decision phase:** JAM/NET exams happen in Year 3. Applications start early Year 3.
3. **You don't have to decide now:** But you should have 2-3 paths you're seriously considering
4. **Build options:** Even if you want research, build computational skills as backup
5. **Financial planning:** If research path, discuss with family about financial support for 7-10 years

**Decision framework:**
- **High research readiness + Low financial pressure + High stipend acceptance = Strong research fit**
- **High research readiness + High financial pressure = Consider hybrid path (M.Sc → Industry research)**
- **Low research readiness + High computational skills = Consider applied/industry path**

**Student's profile:**
- Research readiness: {{RESEARCH_READINESS}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Specialization clarity: {{SPECIALIZATION_CLARITY}}

**Next steps:**
1. Continue building research skills (read papers, do projects)
2. Start JAM/NET preparation if serious about M.Sc
3. Build computational skills as backup
4. Discuss financial situation with family/mentors
5. Talk to seniors and recent graduates for honest perspectives

Write 200-250 words. Supportive, planning-focused. Gemini.`,
      },
    },
  },

  // ===========================================================================
  // PATH 2: APPLIED MATHEMATICS & INDUSTRY
  // ===========================================================================
  {
    id: 'applied_mathematics_industry_y2',
    title: 'Applied Mathematics & Industry',
    name: 'Mathematics in Industry',
    icon: '🏭',
    gradient: 'from-blue-500 to-cyan-600',
    description: 'M.Sc Applied Math → Industry roles. Solving real-world problems, faster financial returns, practical applications.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Applied Mathematics in Industry',
        subheading: 'Solving real-world problems',
        aiPrompt: `You're a mathematics career counselor talking to a Year 2 B.Sc Mathematics student (age {{AGE}}) interested in applied mathematics and industry careers.

**Cover:**
1. **Path:** B.Sc → M.Sc Applied Math (IIT/NIT) OR Direct Industry → Quantitative Analyst, Data Scientist, Operations Research, Mathematical Modeling
2. **Timeline:** 2-3 years to industry entry (with M.Sc), or direct after B.Sc
3. **Salary:** Starting ₹8-15L/year (with M.Sc), ₹6-10L/year (direct). After 5 years: ₹20-35L/year
4. **What applied mathematicians do:** Mathematical modeling, optimization, simulation, algorithm design, data analysis
5. **Industries:** Finance, technology, consulting, manufacturing, logistics, healthcare

**Context:**
- Applied math affinity: {{APPLIED_MATH_AFFINITY}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Industry orientation: {{INDUSTRY_ORIENTATION}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Tone:** Practical, opportunity-focused. "Mathematics in industry is about solving real problems and getting paid well."

Write 200-250 words. Gemini.`,
        
        stats: [
          { label: 'Timeline', value: '2-3 yrs', icon: '⏰' },
          { label: 'Starting Salary', value: '₹8-15L/yr', icon: '💰' },
          { label: 'After 5 years', value: '₹20-35L/yr', icon: '📈' },
          { label: 'Growth Rate', value: 'High', icon: '🚀' }
        ],
      },
      
      slide2: {
        heading: 'Career Options in Industry',
        subheading: 'Where math skills are valued',
        aiPrompt: `Explain different industry career paths for applied mathematics students.

**Career paths:**
1. **Quantitative Analyst (Finance):** Mathematical modeling for trading, risk management, derivatives pricing. Salary: ₹15-40L/year
2. **Data Scientist:** Statistical modeling, machine learning, predictive analytics. Salary: ₹12-30L/year
3. **Operations Research Analyst:** Optimization, logistics, supply chain management. Salary: ₹10-25L/year
4. **Mathematical Modeler:** Build models for various industries (healthcare, manufacturing, energy). Salary: ₹10-22L/year
5. **Algorithm Engineer:** Design algorithms for tech companies (Google, Amazon, etc.). Salary: ₹15-35L/year

**Skills needed:**
- Strong mathematical foundations (calculus, linear algebra, optimization, statistics)
- Programming (Python, R, MATLAB)
- Problem-solving and analytical thinking
- Communication skills (explain math to non-mathematicians)

**Student's context:**
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Portfolio status: {{PORTFOLIO_STATUS}}
- Skill building momentum: {{SKILL_BUILDING_MOMENTUM}}
- Industry orientation: {{INDUSTRY_ORIENTATION}}

**Who fits:**
- Enjoy applying mathematics to real problems
- Want faster financial returns
- Comfortable with programming and technology
- Prefer structured work environments

Write 200-250 words. Practical, opportunity-focused. Gemini.`,
      },
      
      slide3: {
        heading: 'What to Do NOW (Year 2)',
        subheading: 'Build industry-ready skills',
        aiPrompt: `Give Year 2 student action items to build industry-ready skills.

**Action items:**
1. **Learn programming:** Python is essential. Also useful: R, MATLAB, SQL. Build projects.
2. **Build portfolio:** Create projects that solve real problems. GitHub portfolio is important.
3. **Take applied courses:** Focus on optimization, numerical methods, statistics, probability
4. **Internships:** Apply for summer internships in tech/finance/consulting companies
5. **Network:** Attend industry talks, connect with alumni working in industry
6. **Learn business context:** Understand how mathematics is used in industry (read case studies)

**Skills to build:**
- **Programming:** Python, R, MATLAB (priority order)
- **Mathematical:** Optimization, statistics, linear algebra applications
- **Soft skills:** Communication, presentation, problem-solving
- **Domain knowledge:** Finance, technology, or industry of interest

**Student's context:**
- Computational readiness: {{COMPUTATIONAL_READINESS}} - focus on building this
- Portfolio status: {{PORTFOLIO_STATUS}} - start building projects
- Skill investment level: {{SKILL_INVESTMENT_LEVEL}} - increase this
- Skill building momentum: {{SKILL_BUILDING_MOMENTUM}} - maintain this

**Timeline:**
- Year 2: Build skills, start portfolio
- Year 3: Complete portfolio, apply for internships
- After B.Sc: Apply for jobs OR M.Sc Applied Math → Industry

Write 200-250 words. Action-oriented, practical. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Build skills', icon: '💻' },
          { label: 'Portfolio', value: 'Start now', icon: '📁' },
          { label: 'Timeline', value: '1-2 yrs', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'M.Sc vs Direct Entry',
        subheading: 'Path comparison',
        aiPrompt: `Help Year 2 student understand whether to do M.Sc Applied Math or enter industry directly.

**M.Sc Applied Math (2 years) → Industry:**
- **Pros:** Higher starting salary (₹12-18L vs ₹6-10L), better roles, deeper mathematical knowledge
- **Cons:** 2 more years of study, opportunity cost
- **Best for:** Want to work in quantitative finance, research-heavy roles, want deeper math foundations

**Direct Entry (After B.Sc):**
- **Pros:** Start earning sooner, 2 years of experience, no tuition/stipend trade-off
- **Cons:** Lower starting salary, fewer opportunities, less mathematical depth
- **Best for:** High computational skills, strong portfolio, need to earn money soon

**Decision factors:**
- **Financial situation:** Can you afford 2 more years?
- **Career goals:** Do you need M.Sc for your target roles?
- **Skills:** Do you have strong portfolio without M.Sc?
- **Competition:** Are M.Sc holders preferred in your target industry?

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Portfolio status: {{PORTFOLIO_STATUS}}
- Academic path commitment: {{ACADEMIC_PATH_COMMITMENT}}

**Recommendation framework:**
- **High financial pressure + High portfolio → Direct entry**
- **Low financial pressure + Low portfolio → M.Sc**
- **Medium on both → Depends on target industry**

Write 200-250 words. Comparative, decision-supporting. Gemini.`,
      },
      
      slide5: {
        heading: 'Financial Comparison',
        subheading: 'Research vs Industry',
        aiPrompt: `Compare financial outcomes of research path vs industry path for Year 2 student.

**Research Path (9-11 years):**
- Total income: ~₹39-75L over 9-11 years
- Peak salary (Professor): ₹1.5L/month (~₹18L/year)
- Intangible rewards: Intellectual satisfaction, knowledge creation

**Industry Path (9-11 years):**
- Total income: ~₹100-250L over 9-11 years
- Peak salary (Senior Analyst/Manager): ₹30-50L/year
- Intangible rewards: Problem-solving impact, career growth

**Financial Reality:**
- **Industry path:** 2-3x higher total income over 10 years
- **Research path:** Lower income but intellectual satisfaction
- **Both paths:** Valid choices, different priorities

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Financial independence urgency: {{FINANCIAL_INDEPENDENCE_URGENCY}}
- Career timeline patience: {{CAREER_TIMELINE_PATIENCE}}

**Key message:** 
- If financial security is priority → Industry path makes more sense
- If intellectual satisfaction is priority → Research path is worth the sacrifice
- Many people do M.Sc Applied Math and work in industry → Hybrid approach

**Don't judge either choice.** Both are valid. The question is: What matters more to you?

Write 200-250 words. Balanced, non-judgmental. Gemini.`,
      },
    },
  },

  // ===========================================================================
  // PATH 3: DATA SCIENCE & TECH
  // ===========================================================================
  {
    id: 'data_science_tech_y2',
    title: 'Data Science & Tech',
    name: 'Mathematics Meets Technology',
    icon: '💻',
    gradient: 'from-green-500 to-teal-600',
    description: 'B.Sc → M.Sc OR Bootcamp → Data Scientist/ML Engineer. Fast-growing field, high demand, good salaries.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'Data Science & Technology',
        subheading: 'Mathematics in the tech world',
        aiPrompt: `You're a data science career advisor talking to a Year 2 B.Sc Mathematics student (age {{AGE}}) interested in data science and technology.

**Cover:**
1. **Path:** B.Sc → M.Sc Data Science/Statistics OR Bootcamp/Certification → Data Scientist, ML Engineer, Quantitative Developer
2. **Timeline:** 1-3 years to entry (bootcamp) or 2-3 years (M.Sc)
3. **Salary:** Starting ₹10-20L/year, After 5 years: ₹25-50L/year
4. **What data scientists do:** Statistical modeling, machine learning, predictive analytics, data engineering, AI development
5. **Industries:** Technology, finance, e-commerce, healthcare, consulting

**Context:**
- Data science orientation: {{DATA_SCIENCE_ORIENTATION}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Skill building momentum: {{SKILL_BUILDING_MOMENTUM}}
- CS interdisciplinary: {{CS_INTERDISCIPLINARY}}

**Tone:** Exciting, opportunity-focused. "Data science is where mathematics meets technology - high demand, good pay, exciting problems."

Write 200-250 words. OpenAI style.`,
        
        stats: [
          { label: 'Timeline', value: '1-3 yrs', icon: '⏰' },
          { label: 'Starting Salary', value: '₹10-20L/yr', icon: '💰' },
          { label: 'Growth Rate', value: 'Very High', icon: '🚀' },
          { label: 'Demand', value: 'High', icon: '📈' }
        ],
      },
      
      slide2: {
        heading: 'Why Mathematics is Perfect for Data Science',
        subheading: 'Your competitive advantage',
        aiPrompt: `Explain why mathematics background gives Year 2 student a competitive advantage in data science.

**Why math students excel in data science:**
1. **Statistical foundations:** You understand probability, distributions, hypothesis testing - core of data science
2. **Linear algebra:** Essential for machine learning (matrix operations, eigenvectors, SVD)
3. **Calculus:** Gradient descent, optimization algorithms - you already know the math
4. **Abstract thinking:** Ability to think in high dimensions, understand complex models
5. **Problem-solving:** Mathematical training develops logical thinking and problem-solving skills

**What you need to add:**
- **Programming:** Python, SQL, maybe R (most math students can learn quickly)
- **Tools:** Jupyter, pandas, scikit-learn, TensorFlow/PyTorch
- **Domain knowledge:** Understand business context of problems

**Your advantage:**
- Most data scientists come from CS/Statistics backgrounds
- Your pure math background gives you deeper understanding of algorithms
- You can understand "why" models work, not just "how" to use them
- This depth helps in research, optimization, and innovation

**Student's context:**
- Abstraction readiness: {{ABSTRACTION_READINESS}} - strong advantage
- Computational readiness: {{COMPUTATIONAL_READINESS}} - work on this
- Statistics/data science orientation: {{STATISTICS_DATA_SCIENCE_ORIENTATION}}

**Message:** Your mathematics background is a superpower in data science. Just add programming.

Write 200-250 words. Empowering, advantage-focused. OpenAI.`,
      },
      
      slide3: {
        heading: 'Building Data Science Skills',
        subheading: 'Year 2 action plan',
        aiPrompt: `Give Year 2 student a concrete plan to build data science skills.

**Learning path (Year 2-3):**
1. **Learn Python:** Essential. Start with basics, then pandas, numpy, matplotlib
2. **Statistics & Probability:** Strengthen this - you already have foundation from math courses
3. **Machine Learning:** Take online courses (Coursera ML course, Andrew Ng), read "Introduction to Statistical Learning"
4. **Build projects:** Start with Kaggle competitions, analyze datasets, build models
5. **Portfolio:** GitHub portfolio with 3-5 projects showing end-to-end data science workflow

**Projects to build:**
- **Beginner:** Titanic survival prediction, house price prediction
- **Intermediate:** Sentiment analysis, recommendation systems
- **Advanced:** Time series forecasting, image classification, NLP projects

**Skills to prioritize:**
- **Must have:** Python, pandas, scikit-learn, SQL
- **Nice to have:** TensorFlow/PyTorch, cloud platforms (AWS, GCP), big data tools

**Student's context:**
- Coding proficiency: {{CODING_PROFICIENCY}}
- Portfolio status: {{PORTFOLIO_STATUS}}
- Self-learning activity: {{SELF_LEARNING_ACTIVITY}}
- Skill building momentum: {{SKILL_BUILDING_MOMENTUM}}

**Timeline:**
- Now (Year 2): Learn Python, start projects
- Year 3: Build portfolio, apply for internships
- After B.Sc: Job applications OR M.Sc Data Science

Write 200-250 words. Practical, step-by-step. OpenAI.`,
        
        stats: [
          { label: 'Priority', value: 'Python', icon: '🐍' },
          { label: 'Projects', value: '3-5 needed', icon: '📁' },
          { label: 'Timeline', value: '1-2 yrs', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'Career Paths in Data Science',
        subheading: 'Different roles, different paths',
        aiPrompt: `Explain different career paths within data science for Year 2 student.

**Data Science Roles:**
1. **Data Scientist:** Statistical modeling, ML algorithms, predictive analytics. Salary: ₹12-30L/year
2. **ML Engineer:** Building and deploying ML models at scale. Salary: ₹15-35L/year
3. **Research Scientist:** Developing new ML algorithms, publishing papers. Salary: ₹20-50L/year
4. **Quantitative Developer:** Financial modeling, algorithmic trading. Salary: ₹18-45L/year
5. **Data Analyst:** Business intelligence, reporting, insights. Salary: ₹8-18L/year

**Path options:**
- **M.Sc Data Science/Statistics:** 2 years, deeper foundations, higher starting salary
- **Bootcamp/Certification:** 6-12 months, faster entry, focus on practical skills
- **Self-learning + Projects:** 1-2 years, cheapest, requires discipline

**Which path?**
- **Want depth + higher salary → M.Sc**
- **Want speed + save money → Bootcamp/Self-learning**
- **Have strong portfolio → Can apply directly**

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Autonomous learning: {{AUTONOMOUS_LEARNING}}
- Portfolio status: {{PORTFOLIO_STATUS}}

**Recommendation:** If you have strong self-learning ability and can build portfolio, consider self-learning path. If you want structured learning and credentials, M.Sc is good.

Write 200-250 words. Comparative, role-focused. OpenAI.`,
      },
      
      slide5: {
        heading: 'Financial Feasibility & Timeline',
        subheading: 'Fast-growing, well-paying field',
        aiPrompt: `Give Year 2 student financial comparison of data science path vs other paths.

**Data Science Path (7-10 years):**
- **M.Sc Path:** 2 years study (stipend ₹30-40k/month) → Job ₹12-18L/year → After 5 years ₹25-40L/year
- **Bootcamp Path:** 6-12 months (cost ₹2-5L) → Job ₹10-15L/year → After 5 years ₹25-35L/year
- **Self-learning Path:** 1-2 years (low cost) → Job ₹10-18L/year → After 5 years ₹25-40L/year
- **Total 10-year income:** ~₹120-250L (depends on path and growth)

**Comparison:**
- **vs Research Path:** 2-3x higher income, faster entry
- **vs Pure Applied Math:** Similar salaries, more opportunities
- **vs Direct B.Sc Jobs:** Higher starting salaries, better growth

**Growth trajectory:**
- **Year 1-2:** ₹10-18L/year
- **Year 3-5:** ₹18-28L/year
- **Year 5-10:** ₹25-50L/year (depends on role and company)

**Advantages:**
- Fast-growing field (high demand)
- Good work-life balance (tech companies)
- Continuous learning (field evolves rapidly)
- Remote work options
- Good exit opportunities (can pivot to other tech roles)

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Career timeline patience: {{CAREER_TIMELINE_PATIENCE}}
- Skill building momentum: {{SKILL_BUILDING_MOMENTUM}}

**Message:** Data science offers good financial returns and exciting work. If you enjoy mathematics and technology, this is a strong path.

Write 200-250 words. Opportunity-focused, financially aware. OpenAI.`,
      },
    },
  },

  // ===========================================================================
  // PATH 4: QUANTITATIVE FINANCE
  // ===========================================================================
  {
    id: 'quantitative_finance_y2',
    title: 'Quantitative Finance',
    name: 'Mathematics in Finance',
    icon: '💹',
    gradient: 'from-yellow-500 to-orange-600',
    description: 'M.Sc → Quantitative Analyst/Trader. High salaries, challenging work, finance + mathematics combination.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'Quantitative Finance',
        subheading: 'Mathematics meets Wall Street',
        aiPrompt: `You're a quantitative finance career advisor talking to a Year 2 B.Sc Mathematics student (age {{AGE}}) interested in quantitative finance.

**Cover:**
1. **Path:** B.Sc → M.Sc (Mathematics/Statistics/Financial Engineering) → Quantitative Analyst, Trader, Risk Manager
2. **Timeline:** 2-3 years to entry (with M.Sc)
3. **Salary:** Starting ₹15-30L/year (M.Sc), After 5 years: ₹40-80L/year (can go higher with bonuses)
4. **What quants do:** Mathematical modeling for trading, risk management, derivatives pricing, algorithmic trading
5. **Companies:** Investment banks (Goldman Sachs, JPMorgan), hedge funds, trading firms, fintech

**Context:**
- Finance interdisciplinary: {{FINANCE_INTERDISCIPLINARY}}
- Applied math affinity: {{APPLIED_MATH_AFFINITY}}
- Computational readiness: {{COMPUTATIONAL_READINESS}}
- Competitive readiness: {{COMPETITIVE_READINESS}}

**Tone:** Exciting, high-stakes. "Quant finance is where mathematics meets high finance - challenging, well-paid, intellectually stimulating."

Write 200-250 words. OpenAI style.`,
        
        stats: [
          { label: 'Timeline', value: '2-3 yrs', icon: '⏰' },
          { label: 'Starting Salary', value: '₹15-30L/yr', icon: '💰' },
          { label: 'Peak Salary', value: '₹80L+/yr', icon: '🎯' },
          { label: 'Competition', value: 'Very High', icon: '🏆' }
        ],
      },
      
      slide2: {
        heading: 'What Quantitative Finance Really Is',
        subheading: 'Beyond the glamour',
        aiPrompt: `Give Year 2 student a realistic picture of quantitative finance careers.

**What quants actually do:**
1. **Quantitative Analysts:** Build mathematical models for pricing derivatives, risk management, portfolio optimization
2. **Traders:** Use mathematical models to make trading decisions, manage positions, execute strategies
3. **Risk Managers:** Measure and manage financial risk using mathematical models
4. **Research Quants:** Develop new models and strategies, publish research

**Skills required:**
- **Mathematics:** Stochastic calculus, probability, statistics, optimization, linear algebra
- **Programming:** C++, Python, MATLAB (C++ is often preferred in trading)
- **Finance knowledge:** Understanding of markets, derivatives, risk management
- **Problem-solving:** High-pressure, fast-paced environment

**Work environment:**
- **High pressure:** Fast-paced, deadlines matter
- **Competitive:** Only top performers succeed
- **Rewarding:** High salaries, bonuses, intellectual challenge
- **Demanding:** Long hours, especially in trading

**Student's context:**
- Abstraction readiness: {{ABSTRACTION_READINESS}} - important for complex models
- Computational readiness: {{COMPUTATIONAL_READINESS}} - critical
- Competitive readiness: {{COMPETITIVE_READINESS}} - need to be competitive
- Stress resilience: {{STRESS_RESILIENCE}} - important for high-pressure work

**Reality check:** This is not for everyone. It's high-stakes, competitive, demanding. But if you thrive under pressure and love mathematics, it's rewarding.

Write 200-250 words. Realistic, detailed. OpenAI.`,
      },
      
      slide3: {
        heading: 'How to Prepare (Year 2)',
        subheading: 'Build quantitative skills',
        aiPrompt: `Give Year 2 student action plan to prepare for quantitative finance careers.

**Preparation plan:**
1. **Strengthen mathematics:** Focus on probability, statistics, stochastic processes, optimization (critical for quant finance)
2. **Learn programming:** C++ is preferred in trading, Python for research. Start with Python, then learn C++ basics.
3. **Learn finance:** Take finance courses, read finance books, understand markets and derivatives
4. **Build projects:** Implement pricing models (Black-Scholes), build trading strategies, risk management tools
5. **Competitive exams:** Prepare for competitive exams (many quant firms have rigorous entrance tests)
6. **Network:** Connect with quants, attend finance events, internships in finance companies

**Skills to build:**
- **Mathematics:** Probability, statistics, stochastic calculus, numerical methods
- **Programming:** Python, C++, MATLAB, R
- **Finance:** Derivatives, risk management, portfolio theory
- **Problem-solving:** Practice coding interviews, mathematical puzzles

**Student's context:**
- Competitive readiness: {{COMPETITIVE_READINESS}} - need to improve this
- Computational readiness: {{COMPUTATIONAL_READINESS}} - critical
- Exam preparation intensity: {{EXAM_PREPARATION_INTENSITY}}
- Portfolio status: {{PORTFOLIO_STATUS}}

**Timeline:**
- Year 2: Build foundation, start learning finance
- Year 3: M.Sc applications or job applications
- After B.Sc: M.Sc (if needed) OR Direct entry (if strong portfolio)

**Important:** Quant finance is very competitive. You need strong mathematical and programming skills, plus finance knowledge.

Write 200-250 words. Action-oriented, competitive-aware. OpenAI.`,
        
        stats: [
          { label: 'Priority', value: 'Math + Coding', icon: '📊' },
          { label: 'Competition', value: 'Very High', icon: '🏆' },
          { label: 'Timeline', value: '2-3 yrs', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'M.Sc vs Direct Entry',
        subheading: 'Which path to take?',
        aiPrompt: `Help Year 2 student understand whether M.Sc is necessary for quantitative finance.

**M.Sc Path (2 years):**
- **Pros:** Higher starting salary (₹20-30L vs ₹10-15L), better roles, deeper knowledge, credentials
- **Cons:** 2 more years, opportunity cost
- **Best for:** Want top-tier roles, need deeper mathematical foundations, want credentials

**Direct Entry (After B.Sc):**
- **Pros:** Start earning sooner, 2 years of experience
- **Cons:** Lower starting salary, fewer opportunities, less knowledge
- **Best for:** Exceptional skills + portfolio, can get into top firms without M.Sc

**Reality:**
- **Top quant firms (Goldman Sachs, JPMorgan, etc.):** Prefer M.Sc/M.Tech holders
- **Mid-tier firms:** May accept strong B.Sc candidates
- **Hedge funds/trading firms:** Value skills over degrees (if you can prove skills)

**Decision factors:**
- **Target companies:** Top-tier firms require M.Sc
- **Financial situation:** Can you afford 2 more years?
- **Skills:** Do you have exceptional skills/portfolio?
- **Competition:** M.Sc gives you competitive advantage

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Competitive readiness: {{COMPETITIVE_READINESS}}
- Portfolio status: {{PORTFOLIO_STATUS}}
- Top tier confidence: {{TOP_TIER_CONFIDENCE}}

**Recommendation:** For quant finance, M.Sc is usually worth it (higher salaries justify the time). Exception: If you have exceptional skills and can get into top firms without M.Sc.

Write 200-250 words. Decision-supporting, realistic. OpenAI.`,
      },
      
      slide5: {
        heading: 'Financial Reality Check',
        subheading: 'High rewards, high demands',
        aiPrompt: `Give Year 2 student financial breakdown of quantitative finance path.

**Quantitative Finance Path (10 years):**
- **M.Sc (2 years):** Stipend ₹30-40k/month (~₹8-10L total)
- **Job Year 1-2:** ₹20-30L/year (~₹40-60L total)
- **Job Year 3-5:** ₹35-50L/year (~₹105-150L total)
- **Job Year 5-10:** ₹50-80L/year (~₹250-400L total)
- **Total 10-year income:** ~₹403-620L (higher with bonuses)

**Comparison:**
- **vs Research Path:** 5-8x higher income
- **vs Data Science:** 1.5-2x higher income
- **vs Applied Math Industry:** 1.5-2x higher income

**Advantages:**
- **Highest salaries** in mathematics-related careers
- **Bonuses:** Can be significant (50-200% of base salary)
- **Fast growth:** Promotion to senior roles leads to higher salaries
- **Intellectual challenge:** Complex mathematical problems

**Trade-offs:**
- **High pressure:** Fast-paced, demanding work environment
- **Competition:** Very competitive field, only top performers succeed
- **Work-life balance:** Can be demanding (especially in trading)
- **Stress:** High-stakes decisions, financial markets volatility

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - quant finance helps with this
- Stress resilience: {{STRESS_RESILIENCE}} - important for this path
- Competitive readiness: {{COMPETITIVE_READINESS}} - need to be competitive

**Key message:** If you can handle the pressure and competition, quant finance offers the highest financial rewards. But it's not for everyone.

Write 200-250 words. Financial, trade-off focused. OpenAI.`,
      },
    },
  },

  // ===========================================================================
  // PATH 5: TEACHING & ACADEMIA
  // ===========================================================================
  {
    id: 'teaching_academia_y2',
    title: 'Teaching & Academia',
    name: 'Inspiring Future Mathematicians',
    icon: '👨‍🏫',
    gradient: 'from-purple-500 to-pink-600',
    description: 'M.Sc → PhD → Professor OR M.Sc → School Teacher. Inspiring students, stable career, intellectual satisfaction.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Teaching & Academia',
        subheading: 'Inspiring future mathematicians',
        aiPrompt: `You're a mathematics education advisor talking to a Year 2 B.Sc Mathematics student (age {{AGE}}) interested in teaching and academia.

**Cover:**
1. **Path:** B.Sc → M.Sc → PhD → Professor (Universities) OR M.Sc → B.Ed → School Teacher
2. **Timeline:** 8-10 years (Professor) OR 2-3 years (School Teacher)
3. **Salary:** Professor ₹1-1.5L/month, School Teacher ₹40-80k/month (varies by institution)
4. **What teachers do:** Teach mathematics, inspire students, research (for professors), curriculum development
5. **Institutions:** Universities, colleges, schools, coaching institutes

**Context:**
- Teaching interest: {{TEACHING_INTEREST}}
- Research orientation: {{RESEARCH_ORIENTATION}}
- Academic path commitment: {{ACADEMIC_PATH_COMMITMENT}}
- Financial pressure: {{FINANCIAL_PRESSURE}}

**Tone:** Inspiring, purpose-focused. "Teaching is about inspiring the next generation of mathematicians."

Write 200-250 words. Gemini.`,
        
        stats: [
          { label: 'University Path', value: '8-10 yrs', icon: '⏰' },
          { label: 'School Path', value: '2-3 yrs', icon: '⏱️' },
          { label: 'Professor Salary', value: '₹1-1.5L/mo', icon: '💰' },
          { label: 'Satisfaction', value: 'High', icon: '❤️' }
        ],
      },
      
      slide2: {
        heading: 'Why Teaching Mathematics Matters',
        subheading: 'Impact beyond yourself',
        aiPrompt: `Explain why teaching mathematics is a meaningful career choice for Year 2 student.

**Why teaching matters:**
1. **Inspire future mathematicians:** You help students discover their love for mathematics
2. **Shape minds:** Develop critical thinking, problem-solving skills in students
3. **Make mathematics accessible:** Break down complex concepts, help students overcome math anxiety
4. **Intellectual satisfaction:** Deep understanding required to teach well
5. **Stable career:** Teaching is a stable profession with good work-life balance

**Two paths:**
- **University Professor:** Research + teaching, higher pay, intellectual freedom
- **School Teacher:** Focus on teaching, stable hours, making a difference in young lives

**Who fits:**
- Enjoy explaining concepts to others
- Patient with students struggling with concepts
- Want to make a difference in education
- Value intellectual satisfaction over high salaries
- Comfortable with moderate salaries for meaningful work

**Student's context:**
- Teaching interest: {{TEACHING_INTEREST}}
- Research orientation: {{RESEARCH_ORIENTATION}}
- Conceptual understanding: Strong (for teaching)
- Learning stability: {{LEARNING_STABILITY}}

**Message:** Teaching is not just a job - it's a calling. If you enjoy helping others learn mathematics, this is a rewarding path.

Write 200-250 words. Purpose-focused, meaningful. Gemini.`,
      },
      
      slide3: {
        heading: 'What to Do NOW (Year 2)',
        subheading: 'Build teaching readiness',
        aiPrompt: `Give Year 2 student action plan to prepare for teaching career.

**Action items:**
1. **Strengthen fundamentals:** Master core mathematics (calculus, algebra, analysis). You need deep understanding to teach well.
2. **Practice explaining:** Teach concepts to juniors, help friends with problems. Teaching requires clear communication.
3. **Explore teaching:** Tutoring, teaching assistant roles, volunteer teaching
4. **For University path:** Build research skills (read papers, do projects, prepare for M.Sc/PhD)
5. **For School path:** Understand curriculum, learn pedagogy (how children learn mathematics)
6. **Network:** Connect with teachers, professors, understand their experiences

**Skills to build:**
- **Content knowledge:** Deep understanding of mathematics
- **Communication:** Ability to explain complex concepts simply
- **Patience:** Working with students at different levels
- **Pedagogy:** How people learn mathematics (especially for school teaching)

**Student's context:**
- Research readiness: {{RESEARCH_READINESS}} - important for university path
- Academic path commitment: {{ACADEMIC_PATH_COMMITMENT}}
- Mentorship seeking: {{MENTORSHIP_SEEKING}} - helps understand teaching
- Masters intention: {{MASTERS_INTENTION}} - required for both paths

**Timeline:**
- Year 2-3: Build skills, explore teaching
- After B.Sc: M.Sc (required for both paths)
- After M.Sc: PhD (university) OR B.Ed + School (school teacher)

**Decision point:** Do you want to do research (university) or focus on teaching (school)? Both are valid.

Write 200-250 words. Practical, path-focused. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Fundamentals', icon: '📚' },
          { label: 'Practice', value: 'Explain concepts', icon: '🗣️' },
          { label: 'Decision', value: 'Univ vs School', icon: '🎯' }
        ]
      },
      
      slide4: {
        heading: 'University vs School Teaching',
        subheading: 'Two different paths',
        aiPrompt: `Help Year 2 student understand the difference between university and school teaching careers.

**University Professor Path:**
- **Requirements:** M.Sc → PhD (5-6 years) → Postdoc (2-3 years)
- **Work:** Teaching (40%) + Research (50%) + Service (10%)
- **Salary:** ₹1-1.5L/month (varies by institution)
- **Freedom:** Intellectual freedom, research autonomy
- **Timeline:** 8-10 years to become professor
- **Best for:** Love research AND teaching, want intellectual freedom

**School Teacher Path:**
- **Requirements:** M.Sc → B.Ed (1-2 years)
- **Work:** Teaching (80%) + Administrative (20%)
- **Salary:** ₹40-80k/month (varies by school)
- **Impact:** Direct impact on young minds, shaping futures
- **Timeline:** 2-3 years to become teacher
- **Best for:** Love teaching, want stable career, want to make difference in schools

**Comparison:**
- **University:** Higher pay, research opportunities, longer path, more competitive
- **School:** Faster entry, stable hours, direct impact, lower pay, less research

**Decision factors:**
- **Research interest:** Do you want to do research (university) or just teach (school)?
- **Timeline:** Can you commit 8-10 years (university) or want faster entry (school)?
- **Salary:** Is higher pay worth longer path (university)?
- **Impact:** Do you want to work with young students (school) or older students (university)?

**Student's context:**
- Research orientation: {{RESEARCH_ORIENTATION}}
- Teaching interest: {{TEACHING_INTEREST}}
- Financial pressure: {{FINANCIAL_PRESSURE}}
- Career timeline patience: {{CAREER_TIMELINE_PATIENCE}}

Write 200-250 words. Comparative, decision-supporting. Gemini.`,
      },
      
      slide5: {
        heading: 'Financial Feasibility of Teaching',
        subheading: 'Moderate pay, high satisfaction',
        aiPrompt: `Give Year 2 student financial breakdown of teaching path.

**University Professor Path (10 years):**
- **M.Sc (2 years):** Stipend ₹30-40k/month (~₹8-10L total)
- **PhD (5-6 years):** Stipend ₹30-50k/month (~₹18-36L total)
- **Postdoc (2-3 years):** Stipend ₹60-80k/month (~₹14-29L total)
- **Professor (starting):** ₹1L/month (~₹12L/year)
- **Total 10-year income:** ~₹52-87L (continues to grow as professor)

**School Teacher Path (10 years):**
- **M.Sc (2 years):** Stipend ₹30-40k/month (~₹8-10L total)
- **B.Ed (1 year):** Varies (₹1-3L)
- **School Teacher (Year 1-2):** ₹40-60k/month (~₹9.6-14.4L/year)
- **School Teacher (Year 3-10):** ₹50-80k/month (~₹60-96L over 7 years)
- **Total 10-year income:** ~₹78-123L

**Comparison:**
- **vs Research (Pure Math):** Similar salaries, teaching adds teaching satisfaction
- **vs Industry:** Lower salaries, but better work-life balance and satisfaction
- **vs Quant Finance:** Much lower salaries, but more meaningful work (for many)

**Realities:**
- **Moderate pay:** Teaching doesn't pay as well as industry, but offers stability
- **Work-life balance:** Teaching offers better work-life balance than many careers
- **Satisfaction:** High satisfaction from inspiring students (intangible value)
- **Stability:** Teaching is a stable profession with job security

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - teaching pays moderately
- Stipend acceptance: {{STIPEND_ACCEPTANCE}} - need to accept moderate pay
- Career timeline patience: {{CAREER_TIMELINE_PATIENCE}} - longer path for university

**Key message:** Teaching offers moderate financial rewards but high satisfaction and impact. If teaching is your passion, the moderate pay is worth it.

Write 200-250 words. Financial, satisfaction-focused. Gemini.`,
      },
    },
  },
];




