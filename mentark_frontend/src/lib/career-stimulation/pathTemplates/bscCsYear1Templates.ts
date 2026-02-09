/**
 * B.SC COMPUTER SCIENCE YEAR 1 PATH TEMPLATES
 * 
 * Phase: EXPLORATION & DISCOVERY
 * Student Age: 18-19
 * Mindset: Curious about programming, discovering CS domains
 * Pressure: LOW (2-3 years until career decisions)
 * 
 * Strategy: All Gemini (inspirational + realistic, cost-effective)
 * Cost per student: ~$0.10 (5 paths × $0.02)
 * 
 * Focus: Exploration, skill building, domain discovery, career awareness
 */

import { PathTemplate } from '../bscMathPathGenerator';

export const bscCsYear1Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: SOFTWARE ENGINEERING / INDUSTRY
  // ===========================================================================
  {
    id: 'software_engineering_industry_y1',
    title: 'Software Engineering',
    name: 'The Builder Path',
    icon: '💻',
    gradient: 'from-blue-500 to-cyan-600',
    description: 'Software Developer → Senior Engineer → Tech Lead. Build products, solve problems, ₹8-40 LPA.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Software Engineering Path',
        subheading: 'From Code to Career',
        aiPrompt: `You're a career counselor talking to a Year 1 B.Sc Computer Science student (age {{AGE}}) interested in software engineering.

Give them an honest but inspiring overview of the software engineering career path in India.

**Cover:**
1. **Career trajectory:** Junior Developer (₹6-12 LPA) → Mid-level (₹12-25 LPA) → Senior (₹25-40 LPA) → Tech Lead/Architect (₹40-80 LPA)
2. **Timeline:** 8-12 years to reach senior/lead roles
3. **What engineers do:** Design systems, write code, debug, collaborate, learn new technologies
4. **Work environment:** Product companies (FAANG, startups), IT services, fintech, e-commerce
5. **Success factors:** Strong fundamentals, problem-solving, continuous learning, communication

**Student context:**
- Computational foundation: {{COMPUTATIONAL_FOUNDATION}} ({{COMPUTATIONAL_FOUNDATION_BAND}})
- Career clarity: {{CAREER_CLARITY}}%
- Intrinsic interest: {{INTRINSIC_INTEREST}} (high/moderate/low)

**Tone:** Inspiring but realistic. "It's rewarding but competitive."

Write 250-300 words. Use Gemini's factual, encouraging style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹6-12 LPA', icon: '💰' },
          { label: 'Senior Salary', value: '₹25-40 LPA', icon: '📈' },
          { label: 'Timeline', value: '8-12 yrs', icon: '⏰' },
          { label: 'Demand', value: 'Very High', icon: '🔥' }
        ],
      },
      
      slide2: {
        heading: 'What Software Engineers Actually Do',
        subheading: 'Beyond writing code',
        aiPrompt: `Explain what software engineering work really looks like day-to-day.

**Daily activities:**
1. **Coding (40%):** Writing, reviewing, debugging code
2. **Design (20%):** System design, architecture, planning
3. **Problem-solving (20%):** Debugging complex issues, optimizing performance
4. **Collaboration (15%):** Meetings, code reviews, pair programming
5. **Learning (5%):** Keeping up with new technologies, frameworks, tools

**Types of work:**
- **Backend:** APIs, databases, servers, microservices
- **Frontend:** UI/UX, web apps, mobile apps
- **Full-stack:** Both frontend and backend
- **DevOps:** Deployment, infrastructure, CI/CD
- **Security:** Security engineering, vulnerability assessment

**Real challenges:**
- Debugging production issues at 2 AM
- Learning new frameworks every year
- Working with legacy code
- Balancing technical debt vs new features
- Imposter syndrome (common in tech!)

**Skills beyond coding:**
- Communication (explain technical concepts)
- Teamwork (rarely work alone)
- Time management (deadlines are real)
- Problem decomposition (break large problems into smaller ones)

**Student context:** 
- Debugging resilience: {{DEBUGGING_RESILIENCE}} ({{DEBUGGING_RESILIENCE_BAND}})
- Problem structuring: {{PROBLEM_STRUCTURING}}
- Learning adaptation: {{LEARNING_ADAPTATION}} ({{LEARNING_ADAPTATION_BAND}})

Write 250-300 words. Be honest about both rewards and challenges. Gemini style.`,
        
        callout: {
          type: 'info',
          text: "Year 1 is too early to specialize - explore both frontend and backend to find what you enjoy!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc CS student concrete action items for exploring software engineering.

**Immediate actions (this semester):**
1. **Master fundamentals:** Data structures, algorithms, object-oriented programming - these are timeless
2. **Build projects:** Start small (calculator, todo app) → gradually complex (web app, API)
3. **Learn Git:** Version control is essential (every company uses it)
4. **Practice problem-solving:** LeetCode, HackerRank, CodeChef (start easy, build up)
5. **Read code:** Study open-source projects on GitHub, understand how experienced developers write code

**Skills to develop:**
- **One language deeply:** Python or Java or JavaScript (pick one, master it)
- **Basic tools:** VS Code, terminal/command line, Git
- **Web basics:** HTML, CSS, JavaScript (even if backend-focused)
- **Database basics:** SQL (PostgreSQL, MySQL)

**Projects to try:**
- Personal website/portfolio
- Todo app with database
- Weather app using APIs
- Simple game (tic-tac-toe, snake)
- Calculator with UI

**Community:**
- Join coding clubs at college
- Attend hackathons (local or online)
- Contribute to open source (start small: fix typos, add comments)
- Connect with seniors in tech roles

**Important:** Focus on building, not just learning. Projects > certificates.

**Student's foundation:** {{COMPUTATIONAL_FOUNDATION_BAND}} - adjust pace accordingly.

Write 250-300 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Fundamentals', icon: '📚' },
          { label: 'Projects', value: 'Build 3-5', icon: '🚀' },
          { label: 'Languages', value: 'Master 1', icon: '💻' },
          { label: 'Timeline', value: '2-3 yrs', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'Is Software Engineering for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if software engineering might suit them.

**Signs software engineering MIGHT be for you:**
- You enjoy breaking problems into smaller pieces
- You feel satisfaction when code finally works
- You can debug for hours without giving up
- You're curious about how apps/websites work
- You enjoy learning new technologies
- You're okay with things breaking (and fixing them)
- You like building things people can use
- You're comfortable with constant learning (tech changes fast!)

**Signs software engineering might NOT be for you:**
- You hate debugging (it's 50% of the job)
- You get frustrated when things don't work quickly
- You prefer clear, structured problems (real-world code is messy)
- You dislike reading documentation (you'll read A LOT)
- You want a 9-5 with no learning outside work (rare in tech)
- You're very status-conscious (engineers work behind the scenes)

**Important:** Both preferences are valid! There are other CS careers (research, teaching, product management).

**Student's profile:**
- Problem persistence: {{PROBLEM_PERSISTENCE}} (high/moderate/low)
- Debugging resilience: {{DEBUGGING_RESILIENCE_BAND}}
- Learning adaptation: {{LEARNING_ADAPTATION_BAND}}
- Career interest: {{SOFTWARE_ENGINEERING_INTEREST}} (if high, good sign!)

**Financial context:** With {{FINANCIAL_PRESSURE_LEVEL}} financial pressure, industry path offers faster earning potential.

Write 250-300 words. Non-judgmental, helpful. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective on exploring software engineering.

**Key messages:**
1. **Don't specialize yet:** Year 1 is for exploration - try backend, frontend, mobile, data, etc.
2. **Strong fundamentals help ALL paths:** Data structures, algorithms, problem-solving are universal
3. **You can pivot:** Many engineers switch between domains (backend → data science, frontend → full-stack, etc.)
4. **Watch yourself:** Do you enjoy building? Debugging? Learning new tech? All good signs.
5. **Talk to professionals:** Reach out to software engineers on LinkedIn, ask about their day-to-day

**Different paths within software engineering:**
- **Product companies:** Google, Microsoft, Flipkart, Swiggy (fast-paced, impact)
- **IT services:** TCS, Infosys, Wipro (more stable, structured)
- **Startups:** Fast learning, varied work, equity potential
- **Freelancing:** Flexibility, diverse projects, income uncertainty

**Age context:** At {{AGE}}, you're just starting. Most engineers find their niche in Year 2-3 or even after graduation.

**Comforting facts:**
- CS has the highest job placement rates
- Salary growth is strong (if you keep learning)
- You can work from anywhere (remote opportunities)
- Tech skills transfer globally (international opportunities)

**Year 1 focus:** Build strong fundamentals, explore different domains, enjoy the journey!

**Student's foundation:** With {{COMPUTATIONAL_FOUNDATION_BAND}} foundation, you're on the right track. Keep building!

Write 250-300 words. Reassuring, wisdom-oriented. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Focus on fundamentals now. Specialize when you know what excites you (Year 2-3).'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 2: RESEARCH / ACADEMIA
  // ===========================================================================
  {
    id: 'research_academia_y1',
    title: 'Research & Academia',
    name: 'The Scholar Path',
    icon: '🔬',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'M.Tech/PhD → Researcher → Professor. Deep technical work, long journey, ₹35k-1.5L/month.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Research & Academia Path',
        subheading: 'M.Tech/PhD → Researcher → Professor',
        aiPrompt: `You're a career counselor talking to a Year 1 B.Sc Computer Science student (age {{AGE}}) interested in research and academia.

Give them an honest but inspiring overview of the research/academia path in computer science.

**Cover:**
1. **Career trajectory:** B.Sc → M.Tech/PhD (IIT/IIIT/IISc) → Postdoc → Assistant Professor → Professor
2. **Timeline:** 8-12 years total (2-3 years M.Tech + 4-6 years PhD + 1-3 years postdoc)
3. **What researchers do:** Read papers, propose new algorithms/methods, run experiments, write papers, present at conferences, teach
4. **Workplaces:** IITs, IIITs, IISc, research labs (Microsoft Research, Google Research), foreign universities
5. **Salary range:** ₹35k/month (PhD stipend) → ₹80k/month (Assistant Prof) → ₹1.2-1.5L/month (Professor)

**Student context:**
- Research interest: {{RESEARCH_INTEREST}} (high/moderate/low)
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}} (high/moderate/low)
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}} (important for research path)
- Abstraction/algorithmic thinking: {{ALGORITHMIC_REASONING}} (indicator of research fit)

**Tone:** Inspiring but realistic. "It's intellectually rewarding but financially challenging."

**Important:** Year 1 is too early to decide - just plant the seed of possibility.

Write 250-300 words. Use Gemini's factual, encouraging style.`,
        
        stats: [
          { label: 'PhD Duration', value: '4-6 yrs', icon: '⏰' },
          { label: 'Stipend', value: '₹35k/mo', icon: '💰' },
          { label: 'Professor Salary', value: '₹1.2-1.5L/mo', icon: '🎯' },
          { label: 'Success Rate', value: '20-25%', icon: '📊' }
        ],
      },
      
      slide2: {
        heading: 'What CS Research Actually Is',
        subheading: 'Beyond coding',
        aiPrompt: `Explain what computer science research life actually looks like to a Year 1 student.

**What CS researchers do:**
1. **Read papers (30%):** Stay current with latest research, understand existing work
2. **Propose ideas (20%):** Come up with new algorithms, methods, theoretical frameworks
3. **Implement & experiment (25%):** Code experiments, run simulations, analyze data
4. **Write papers (20%):** Document findings, write proofs, create visualizations
5. **Present & collaborate (5%):** Conference presentations, collaborations with other researchers

**Research areas in CS:**
- **Algorithms:** Design efficient algorithms, complexity theory
- **Machine Learning:** New ML methods, neural architectures
- **Systems:** Operating systems, databases, distributed systems
- **Theory:** Computational theory, cryptography, graph theory
- **AI/ML:** Computer vision, NLP, robotics

**Daily life:**
- 10-12 hour days (research doesn't have clear boundaries)
- 90% of ideas fail - that's normal
- Months/years between breakthroughs
- Heavy reading (papers are dense, technical)
- Imposter syndrome is common (everyone around you is brilliant)

**Skills needed:**
- Strong mathematical foundation
- Deep understanding of fundamentals
- Ability to read dense technical papers
- Persistence (most experiments fail)
- Communication (writing, presenting)

**Student context:**
- Abstraction decomposition: {{ABSTRACTION_DECOMPOSITION}}
- Algorithmic reasoning: {{ALGORITHMIC_REASONING}} (critical for research)
- Conceptual learning: {{CONCEPTUAL_LEARNING}} (important for deep understanding)

**Key message:** Research is about creating NEW knowledge, not just applying existing knowledge. Are you okay with failing 90% of the time?

Write 250-300 words. Be honest about challenges. Gemini style.`,
        
        callout: {
          type: 'info',
          text: "Year 1 is too early to decide - just explore and see if you enjoy deep thinking and reading papers!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc CS student concrete action items for exploring research.

**Action items:**
1. **Build strong fundamentals:** Algorithms, data structures, mathematics (linear algebra, calculus, discrete math) - everything builds on these
2. **Read papers (start easy):** Begin with survey papers, blog posts about research, then move to actual papers (don't worry if you don't understand everything)
3. **Attend seminars:** College seminars, online talks (IIT/IIIT/IISc webinars), research talks - even if you understand 50%, exposure helps
4. **Talk to professors:** Ask about their research, express interest, ask how to get started
5. **Try research-oriented projects:** Implement algorithms from papers, reproduce experiments, explore theoretical CS

**Skills to develop:**
- **Mathematics:** Linear algebra, calculus, probability, statistics, discrete math (research is math-heavy)
- **Theory:** Algorithms, complexity theory, graph theory
- **Reading:** Practice reading dense technical content
- **Writing:** Start writing technical explanations (even blog posts)

**Research areas to explore:**
- **Algorithms:** Design and analysis of algorithms
- **Machine Learning:** ML fundamentals, neural networks
- **Systems:** Operating systems, databases, networks
- **Theory:** Computational complexity, cryptography

**Community:**
- Join research groups at college (if available)
- Attend conferences (some are free for students)
- Connect with PhD students (ask about their experience)
- Follow researchers on Twitter/X, read their blogs

**Important:** Don't decide yet! Just explore. Research requires commitment - make sure you enjoy it before committing.

**Student's algorithmic reasoning:** {{ALGORITHMIC_REASONING}} - good indicator of research potential.

Write 250-300 words. Practical, exploratory. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Fundamentals', icon: '📚' },
          { label: 'Papers', value: 'Read 1-2/month', icon: '📖' },
          { label: 'Math', value: 'Strengthen', icon: '🔢' },
          { label: 'Timeline', value: '2-3 yrs to decide', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'Is Research for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if research might suit them.

**Signs research MIGHT be for you:**
- You love understanding "why" algorithms work, not just "how to use them"
- You enjoy reading about new discoveries in CS
- You're curious about unsolved problems
- You can spend hours thinking about a problem without getting bored
- You're okay with delayed gratification (PhD takes 5-6 years, results take time)
- You enjoy the process of discovery, not just the result
- You're comfortable with uncertainty (research questions don't have answers yet)

**Signs research might NOT be for you:**
- You need financial stability soon (PhD stipends are modest, ₹35k/month)
- You hate reading dense papers
- You prefer quick wins (research can take months/years)
- You want a clear 9-5 job
- You're very status-conscious (PhD takes time, friends will earn more initially)
- You get frustrated with failure (research is 90% failure)

**Important:** Both paths are valid! Industry pays better, research is intellectually rewarding.

**Student's context:**
- Research interest: {{RESEARCH_INTEREST}} (if high, good sign!)
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}} (consider: can you afford 5-6 years on ₹35k/month?)
- Algorithmic reasoning: {{ALGORITHMIC_REASONING}} (critical for research)
- Abstraction comfort: {{ABSTRACTION_DECOMPOSITION}} (important for theory)

**Financial reality:** With {{FINANCIAL_PRESSURE_LEVEL}} financial pressure, research path requires family support or loans. Consider carefully.

Write 250-300 words. Non-judgmental, helpful. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective on exploring research.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration - try research projects, read papers, attend seminars
2. **Strong fundamentals help ALL paths:** Algorithms, mathematics, problem-solving are universal (research, industry, everything)
3. **You can pivot:** Many PhDs go to industry (Google Research, Microsoft Research pay well), many industry folks do part-time PhDs
4. **Research experience helps:** Even if you don't do PhD, research experience (projects, internships) looks great on industry resumes
5. **Talk to PhD students:** Ask honest questions - what's the reality? What are the challenges? Is it worth it?

**Different research paths:**
- **Pure research:** Academia, research labs (IITs, IISc, Microsoft Research)
- **Applied research:** Industry research labs (Google, Microsoft, Adobe Research) - better pay
- **Teaching-focused:** Professor at college/university
- **Research + Industry:** Research scientist roles (hybrid)

**Age context:** At {{AGE}}, you're just starting. Most students decide on research vs industry in Year 2-3, or even after M.Tech.

**Comforting facts:**
- CS research has good job prospects (industry values research experience)
- Research skills (problem-solving, deep thinking) transfer to industry
- You can do research internships in industry (Google, Microsoft offer these)
- Many researchers work in industry labs (best of both worlds: research + good salary)

**Year 1 focus:** Explore, read, attend talks, try projects. No need to commit!

**Student's profile:** With {{ALGORITHMIC_REASONING}} algorithmic reasoning and {{RESEARCH_INTEREST}} research interest, you have potential. Keep exploring!

Write 250-300 words. Reassuring, wisdom-oriented. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Build strong fundamentals now. Research experience (even projects) will help you regardless of path.'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 3: DATA SCIENCE & MACHINE LEARNING
  // ===========================================================================
  {
    id: 'data_science_ml_y1',
    title: 'Data Science & ML',
    name: 'The Data Path',
    icon: '📊',
    gradient: 'from-green-500 to-teal-600',
    description: 'Data Analyst → ML Engineer → Data Scientist. Extract insights from data, build ML models, ₹8-35 LPA.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Data Science & ML Path',
        subheading: 'From Data to Insights',
        aiPrompt: `You're a career counselor talking to a Year 1 B.Sc Computer Science student (age {{AGE}}) interested in data science and machine learning.

Give them an honest but inspiring overview of the data science/ML career path in India.

**Cover:**
1. **Career trajectory:** Data Analyst (₹6-10 LPA) → ML Engineer (₹12-20 LPA) → Data Scientist (₹18-35 LPA) → Senior DS/ML Lead (₹35-60 LPA)
2. **Timeline:** 5-8 years to reach senior data scientist roles
3. **What data scientists do:** Analyze data, build ML models, extract insights, communicate findings, deploy models
4. **Workplaces:** Product companies (e-commerce, fintech, edtech), analytics firms, research labs, consulting
5. **Salary range:** Entry ₹6-10 LPA → Senior ₹35-60 LPA (very competitive field)

**Student context:**
- Data science interest: {{DATA_SCIENCE_INTEREST}} (high/moderate/low)
- Mathematical foundation: {{MATH_FOUNDATION}} (important for ML)
- Problem-solving: {{PROBLEM_STRUCTURING}} (needed for data analysis)
- Learning adaptation: {{LEARNING_ADAPTATION_BAND}} (ML requires continuous learning)

**Tone:** Inspiring but realistic. "It's exciting but requires strong math and programming skills."

Write 250-300 words. Use Gemini's factual, encouraging style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹6-10 LPA', icon: '💰' },
          { label: 'Senior Salary', value: '₹35-60 LPA', icon: '📈' },
          { label: 'Timeline', value: '5-8 yrs', icon: '⏰' },
          { label: 'Demand', value: 'Very High', icon: '🔥' }
        ],
      },
      
      slide2: {
        heading: 'What Data Scientists Actually Do',
        subheading: 'Beyond the hype',
        aiPrompt: `Explain what data science/ML work really looks like day-to-day.

**Daily activities:**
1. **Data cleaning (40%):** Real work is 80% cleaning data, 20% modeling - prepare data, handle missing values, feature engineering
2. **Exploratory analysis (20%):** Visualize data, find patterns, understand distributions, correlations
3. **Modeling (20%):** Build ML models (classification, regression, clustering), tune hyperparameters, evaluate performance
4. **Communication (15%):** Present findings to stakeholders, create dashboards, write reports
5. **Deployment (5%):** Deploy models to production (often ML engineers handle this)

**Types of roles:**
- **Data Analyst:** SQL queries, Excel, basic statistics, dashboards (Tableau, Power BI)
- **ML Engineer:** Build ML systems, deploy models, optimize performance, MLOps
- **Data Scientist:** End-to-end: data → insights → models → deployment (rare, usually specialized)
- **Research Scientist:** Advanced ML research, new algorithms, papers (requires PhD)

**Real challenges:**
- Dirty, messy data (most time is spent cleaning)
- Models don't work as expected (reality vs theory gap)
- Explaining complex models to non-technical stakeholders
- Keeping up with fast-moving field (new papers every week)
- Balancing accuracy vs interpretability vs speed

**Skills needed:**
- **Programming:** Python (NumPy, Pandas, Scikit-learn), SQL, sometimes R
- **Mathematics:** Statistics, probability, linear algebra, calculus
- **ML knowledge:** Algorithms, deep learning frameworks (TensorFlow, PyTorch)
- **Tools:** Jupyter, Git, cloud platforms (AWS, GCP, Azure)

**Student context:**
- Mathematical foundation: {{MATH_FOUNDATION}} (critical for ML)
- Data structure comprehension: {{DATA_STRUCTURE_COMPREHENSION}} (important for working with data)
- Problem structuring: {{PROBLEM_STRUCTURING}} (needed for framing problems)

**Key message:** Data science is 80% data cleaning and problem-framing, 20% modeling. Are you okay with that?

Write 250-300 words. Be honest about the reality. Gemini style.`,
        
        callout: {
          type: 'info',
          text: "Year 1 is too early to specialize in ML - focus on programming, math, and statistics fundamentals first!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc CS student concrete action items for exploring data science/ML.

**Immediate actions:**
1. **Build math foundation:** Statistics, probability, linear algebra, calculus - ML is math-heavy
2. **Learn Python:** Master NumPy, Pandas (data manipulation), Matplotlib/Seaborn (visualization)
3. **Practice SQL:** Data is usually in databases - SQL is essential (PostgreSQL, MySQL)
4. **Work with real data:** Find datasets (Kaggle, UCI ML Repository), clean them, analyze, visualize
5. **Learn basics of ML:** Start with Scikit-learn (simple models: linear regression, decision trees), understand theory

**Projects to try:**
- **Data cleaning:** Clean a messy dataset, handle missing values, outliers
- **EDA (Exploratory Data Analysis):** Analyze a dataset, create visualizations, find insights
- **Simple ML models:** Predict house prices, classify emails (spam/not spam), basic classification/regression
- **Visualization:** Create dashboards, tell stories with data

**Learning resources:**
- **Courses:** Coursera ML course (Andrew Ng), Kaggle Learn micro-courses
- **Books:** "Hands-On Machine Learning" by Aurélien Géron (practical)
- **Practice:** Kaggle competitions (start with beginner-friendly ones)
- **Blogs:** Towards Data Science, Analytics Vidhya (Indian perspective)

**Community:**
- Join data science clubs at college
- Attend ML meetups (online or local)
- Participate in Kaggle competitions
- Connect with data scientists on LinkedIn

**Important:** Focus on fundamentals (math, programming, statistics) before deep learning. Most jobs use classical ML, not deep learning.

**Student's math foundation:** {{MATH_FOUNDATION}} - strengthen this if weak. ML requires strong math.

Write 250-300 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Math + Python', icon: '📚' },
          { label: 'Projects', value: '3-5 ML projects', icon: '🚀' },
          { label: 'Kaggle', value: 'Start competing', icon: '🏆' },
          { label: 'Timeline', value: '2-3 yrs', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'Is Data Science/ML for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if data science/ML might suit them.

**Signs data science/ML MIGHT be for you:**
- You enjoy finding patterns in data
- You're curious about "why" things happen (causation, not just correlation)
- You like math and statistics (ML is math-heavy)
- You enjoy cleaning and organizing data (strange but true - some people do!)
- You're comfortable with uncertainty (models aren't perfect)
- You enjoy explaining complex findings to others
- You're curious about how recommendation systems, search engines work

**Signs data science/ML might NOT be for you:**
- You hate math/statistics (ML requires strong math foundation)
- You get frustrated with messy data (80% of work is data cleaning)
- You want quick, clear answers (data science is often exploratory)
- You dislike explaining findings (communication is important)
- You prefer building products over analyzing data (software engineering might be better)
- You want to avoid continuous learning (ML field moves fast)

**Important:** Both preferences are valid! Data science is not for everyone.

**Student's profile:**
- Data science interest: {{DATA_SCIENCE_INTEREST}} (if high, good sign!)
- Math foundation: {{MATH_FOUNDATION}} (critical - strengthen if weak)
- Problem structuring: {{PROBLEM_STRUCTURING}} (important for framing problems)
- Learning adaptation: {{LEARNING_ADAPTATION_BAND}} (ML requires continuous learning)

**Financial context:** With {{FINANCIAL_PRESSURE_LEVEL}} financial pressure, data science offers good earning potential (₹35-60 LPA at senior level).

Write 250-300 words. Non-judgmental, helpful. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective on exploring data science/ML.

**Key messages:**
1. **Don't specialize yet:** Year 1 is for exploration - try data analysis, ML basics, see what you enjoy
2. **Strong fundamentals help:** Math, programming, statistics are universal (data science, software engineering, research)
3. **You can pivot:** Many data scientists come from CS, many software engineers move to ML engineering
4. **ML is evolving:** Field changes fast - focus on fundamentals (math, programming) which are timeless
5. **Explore different areas:** Analytics, ML engineering, research, business intelligence - all use similar skills

**Different paths within data science:**
- **Analytics:** Business intelligence, dashboards, reporting (more SQL, less ML)
- **ML Engineering:** Build ML systems, deploy models, MLOps (more engineering)
- **Data Science:** End-to-end analysis + modeling (balanced)
- **Research Scientist:** Advanced ML research (requires PhD/M.Tech)

**Age context:** At {{AGE}}, you're just starting. Most students specialize in Year 2-3, or even after graduation.

**Comforting facts:**
- Data science skills are in high demand (every company needs data)
- Skills transfer to other roles (analytics, software engineering, research)
- Remote work opportunities (data work can often be done remotely)
- Good salary growth (if you keep learning)

**Year 1 focus:** Build math foundation, learn Python, work with real data, try simple ML projects. Explore!

**Student's foundation:** With {{MATH_FOUNDATION}} math foundation and {{DATA_SCIENCE_INTEREST}} interest, you have potential. Keep building!

Write 250-300 words. Reassuring, wisdom-oriented. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Focus on math and programming fundamentals now. ML specialization can wait until Year 2-3.'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 4: WEB DEVELOPMENT
  // ===========================================================================
  {
    id: 'web_development_y1',
    title: 'Web Development',
    name: 'The Creator Path',
    icon: '🌐',
    gradient: 'from-orange-500 to-pink-600',
    description: 'Frontend/Backend/Full-stack Developer. Build websites and web apps, ₹6-30 LPA.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Web Development Path',
        subheading: 'Building the Internet',
        aiPrompt: `You're a career counselor talking to a Year 1 B.Sc Computer Science student (age {{AGE}}) interested in web development.

Give them an honest but inspiring overview of the web development career path in India.

**Cover:**
1. **Career trajectory:** Junior Developer (₹4-8 LPA) → Mid-level (₹10-18 LPA) → Senior (₹18-30 LPA) → Tech Lead/Architect (₹30-50 LPA)
2. **Timeline:** 5-8 years to reach senior/lead roles
3. **What web developers do:** Build websites, web applications, APIs, user interfaces, maintain and optimize sites
4. **Specializations:** Frontend (UI/UX), Backend (APIs, servers), Full-stack (both), DevOps (deployment)
5. **Workplaces:** Startups, product companies, agencies, freelancing, remote work opportunities

**Student context:**
- Web development interest: {{WEB_DEV_INTEREST}} (high/moderate/low)
- Creative interest: {{CREATIVE_INTEREST}} (important for frontend)
- Learning adaptation: {{LEARNING_ADAPTATION_BAND}} (web tech changes fast)
- Problem-solving: {{PROBLEM_STRUCTURING}} (important for web dev)

**Tone:** Inspiring but realistic. "It's creative and practical, but requires continuous learning."

Write 250-300 words. Use Gemini's factual, encouraging style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹4-8 LPA', icon: '💰' },
          { label: 'Senior Salary', value: '₹18-30 LPA', icon: '📈' },
          { label: 'Timeline', value: '5-8 yrs', icon: '⏰' },
          { label: 'Flexibility', value: 'High (Remote)', icon: '🌍' }
        ],
      },
      
      slide2: {
        heading: 'What Web Developers Actually Do',
        subheading: 'More than just websites',
        aiPrompt: `Explain what web development work really looks like day-to-day.

**Daily activities:**
1. **Coding (50%):** Writing HTML/CSS/JavaScript, backend code (Node.js, Python, Java), debugging
2. **Design & UX (15%):** Creating user interfaces, ensuring responsive design, improving user experience
3. **Testing (15%):** Writing tests, fixing bugs, ensuring cross-browser compatibility
4. **Deployment & DevOps (10%):** Deploying to servers, managing databases, CI/CD
5. **Communication (10%):** Meetings with designers, product managers, clients

**Types of web development:**
- **Frontend:** HTML, CSS, JavaScript, React/Vue/Angular (what users see)
- **Backend:** Node.js, Python (Django/Flask), Java (Spring), APIs, databases (what users don't see)
- **Full-stack:** Both frontend and backend (most common)
- **DevOps:** Deployment, servers, infrastructure (AWS, Docker, Kubernetes)

**Real challenges:**
- Cross-browser compatibility (Chrome vs Firefox vs Safari)
- Responsive design (mobile, tablet, desktop)
- Performance optimization (slow sites lose users)
- Keeping up with frameworks (React, Vue, Angular, Next.js - new one every year!)
- Client/designer feedback cycles (iterative changes)
- Security vulnerabilities (web apps are attack targets)

**Skills needed:**
- **Frontend:** HTML, CSS, JavaScript, React/Vue/Angular, responsive design
- **Backend:** Node.js/Python/Java, APIs (REST, GraphQL), databases (SQL, MongoDB)
- **Tools:** Git, VS Code, browser DevTools, Postman (API testing)
- **Design sense:** UI/UX basics (even backend devs need this)

**Student context:**
- Learning adaptation: {{LEARNING_ADAPTATION_BAND}} (web tech changes fast - need continuous learning)
- Problem structuring: {{PROBLEM_STRUCTURING}} (important for breaking down web apps)
- Visual learning: {{VISUAL_LEARNING}} (helpful for frontend/design work)

**Key message:** Web development is creative AND technical. You build things people actually use!

Write 250-300 words. Be honest about both rewards and challenges. Gemini style.`,
        
        callout: {
          type: 'info',
          text: "Year 1 is perfect to start! Web development is beginner-friendly - build a personal website this semester!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc CS student concrete action items for exploring web development.

**Immediate actions:**
1. **Learn HTML/CSS/JavaScript:** Core web technologies - start here (HTML for structure, CSS for styling, JS for interactivity)
2. **Build a personal website/portfolio:** Start simple, add features gradually (best way to learn)
3. **Learn a framework:** React (most popular) or Vue (easier to learn) - don't skip fundamentals though
4. **Try backend basics:** Node.js + Express, create simple APIs, connect to database
5. **Deploy your projects:** GitHub Pages (free), Vercel, Netlify (free hosting) - see your work live!

**Projects to build:**
- **Personal portfolio website** (best first project!)
- **Todo app** (learn state management, databases)
- **Weather app** (learn API calls, fetching data)
- **Blog/CMS** (learn backend, databases, CRUD operations)
- **E-commerce clone** (full-stack project: frontend + backend + database)

**Skills to develop:**
- **Frontend:** HTML, CSS, JavaScript, React, responsive design (mobile-first)
- **Backend:** Node.js, Express, APIs, databases (MongoDB, PostgreSQL)
- **Tools:** Git/GitHub, VS Code, browser DevTools, Postman

**Learning resources:**
- **Free:** freeCodeCamp (comprehensive), MDN Web Docs (reference), YouTube tutorials
- **Practice:** Frontend Mentor (design challenges), Codewars (coding practice)
- **Community:** GitHub (contribute to open source), Dev.to (blogging platform)

**Important:** Build projects, don't just watch tutorials! Building is the best way to learn.

**Student's learning adaptation:** {{LEARNING_ADAPTATION_BAND}} - web dev requires continuous learning, good to start early!

Write 250-300 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'HTML/CSS/JS', icon: '📚' },
          { label: 'Projects', value: 'Build 5-7 sites', icon: '🚀' },
          { label: 'Deploy', value: 'GitHub Pages', icon: '🌐' },
          { label: 'Timeline', value: 'Start now!', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'Is Web Development for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if web development might suit them.

**Signs web development MIGHT be for you:**
- You enjoy building things people can see and use
- You like solving visual/design problems (frontend) OR logical/system problems (backend)
- You're comfortable with continuous learning (frameworks change every year!)
- You enjoy seeing immediate results (code → browser → see changes instantly)
- You like working with others (designers, product managers, clients)
- You're okay with iterative changes (feedback, redesigns, tweaks)
- You enjoy problem-solving (why isn't this CSS working? Why is this API failing?)

**Signs web development might NOT be for you:**
- You hate debugging (web dev is 50% debugging)
- You get frustrated with design changes (clients change minds often)
- You prefer backend-only work without UI (consider backend engineering instead)
- You want deep, theoretical work (web dev is practical, not theoretical)
- You dislike learning new frameworks constantly (web tech evolves fast)
- You want a 9-5 with no learning outside work (web dev requires staying current)

**Important:** Both preferences are valid! Web dev is not the only CS career.

**Student's profile:**
- Web dev interest: {{WEB_DEV_INTEREST}} (if high, good sign!)
- Learning adaptation: {{LEARNING_ADAPTATION_BAND}} (important - web tech changes fast)
- Problem structuring: {{PROBLEM_STRUCTURING}} (important for breaking down web apps)
- Creative interest: {{CREATIVE_INTEREST}} (helpful for frontend/design)

**Financial context:** With {{FINANCIAL_PRESSURE_LEVEL}} financial pressure, web dev offers good earning potential and flexibility (remote work, freelancing).

Write 250-300 words. Non-judgmental, helpful. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective on exploring web development.

**Key messages:**
1. **Don't specialize yet:** Year 1 is for exploration - try frontend, backend, see what you enjoy
2. **Web dev skills are universal:** HTML/CSS/JS, APIs, databases - these help in ALL CS careers
3. **You can pivot:** Many web devs become full-stack engineers, some move to mobile, some to DevOps
4. **Web dev is beginner-friendly:** You can start building real projects in Year 1 (unlike ML/research which need more foundation)
5. **Build a portfolio:** Every project is a portfolio piece - show employers what you can build!

**Different paths within web development:**
- **Frontend-focused:** UI/UX, React/Vue specialist, design systems
- **Backend-focused:** API development, database design, server architecture
- **Full-stack:** End-to-end development (most common, most versatile)
- **Freelancing:** Build websites for clients, flexibility, income varies
- **Startups:** Fast-paced, varied work, learn quickly

**Age context:** At {{AGE}}, you're perfect age to start! Many successful web devs started building in college.

**Comforting facts:**
- Web dev has high demand (every business needs a website/app)
- Remote work opportunities (web dev is perfect for remote)
- Good salary growth (₹18-30 LPA at senior level, ₹30-50 LPA at lead)
- Creative + technical (best of both worlds)
- Portfolio matters more than degree (projects > certificates)

**Year 1 focus:** Build a personal website, learn HTML/CSS/JS, deploy projects, build a portfolio. Start building!

**Student's foundation:** With {{LEARNING_ADAPTATION_BAND}} learning adaptation, you can handle web dev's fast pace. Keep building!

Write 250-300 words. Reassuring, wisdom-oriented. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Web development is beginner-friendly - start building your portfolio website this semester!'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 5: STARTUP / ENTREPRENEURSHIP
  // ===========================================================================
  {
    id: 'startup_entrepreneurship_y1',
    title: 'Startup & Entrepreneurship',
    name: 'The Builder-Entrepreneur Path',
    icon: '🚀',
    gradient: 'from-red-500 to-yellow-600',
    description: 'Build products, start companies, create impact. High risk, high reward, ₹0-100+ LPA (variable).',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Startup & Entrepreneurship Path',
        subheading: 'Build Something of Your Own',
        aiPrompt: `You're a career counselor talking to a Year 1 B.Sc Computer Science student (age {{AGE}}) interested in startups and entrepreneurship.

Give them an honest but inspiring overview of the startup/entrepreneurship path in India.

**Cover:**
1. **What it means:** Build your own product/company, solve real problems, create value, potentially high financial rewards
2. **Reality:** 90% of startups fail, but successful ones can change your life (financially and personally)
3. **Timeline:** Can start anytime (even in college), but most successful founders have some experience first
4. **Earning potential:** ₹0 (during building phase) → ₹10-50 LPA (if product succeeds) → ₹50-200+ LPA (if company scales) OR nothing (if it fails)
5. **Skills needed:** Technical (build product), business (understand market, customers), resilience (handle failure)

**Student context:**
- Startup interest: {{STARTUP_INTEREST}} (high/moderate/low)
- Self-learning activity: {{SELF_LEARNING_ACTIVITY}} (important - founders learn everything)
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}} (critical - startups have financial risk)
- Risk tolerance: {{RISK_TOLERANCE}} (startups are high risk)

**Tone:** Inspiring but brutally honest. "It's exciting but risky. Most fail, but some succeed spectacularly."

**Important:** Year 1 is too early to start a company, but perfect time to build skills and try small projects.

Write 250-300 words. Use Gemini's factual, balanced style.`,
        
        stats: [
          { label: 'Success Rate', value: '10%', icon: '📊' },
          { label: 'Risk', value: 'Very High', icon: '⚠️' },
          { label: 'Potential', value: '₹50-200+ LPA', icon: '💰' },
          { label: 'Timeline', value: 'Any time', icon: '⏰' }
        ],
      },
      
      slide2: {
        heading: 'What Startup Life Actually Is',
        subheading: 'The real story',
        aiPrompt: `Explain what startup/entrepreneurship life really looks like.

**Daily reality:**
1. **Wearing multiple hats (80%):** You do everything - coding, marketing, sales, customer support, accounting, legal (initially)
2. **Long hours (90%):** 12-16 hour days, 7 days a week (especially in early stages)
3. **Constant problem-solving (80%):** Problems every day - technical, business, customer, financial, legal
4. **Uncertainty (100%):** No guaranteed salary, no job security, no clear path forward
5. **Emotional rollercoaster (100%):** Highs (customers love product!) and lows (product doesn't work, customers leave)

**What founders actually do:**
- **Product building:** Write code, design features, build MVP (Minimum Viable Product)
- **Customer discovery:** Talk to potential customers, understand problems, validate ideas
- **Marketing & sales:** Get users, acquire customers, grow business (hardest part!)
- **Fundraising (if needed):** Pitch to investors, manage finances, handle legal
- **Team building:** Hire, manage, fire (when you can afford it)

**Real challenges:**
- **Financial stress:** No steady income, personal savings at risk, family pressure
- **Isolation:** Working alone (initially), no colleagues, no mentorship (unless you seek it)
- **Failure:** 90% of startups fail - can you handle it?
- **Competition:** Big companies can copy your idea, execute faster
- **Work-life balance:** There is none (initially)

**Rewards (if successful):**
- Financial independence (potentially)
- Creative freedom (build what you want)
- Impact (solve real problems, help users)
- Learning (you learn EVERYTHING)
- Network (meet amazing people)

**Student context:**
- Self-learning: {{SELF_LEARNING_ACTIVITY}} (critical - founders learn everything themselves)
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}} (important - can you afford financial risk?)
- Problem-solving: {{PROBLEM_STRUCTURING}} (critical - founders solve problems constantly)

**Key message:** Startup life is hard, risky, but rewarding IF you succeed. Most don't. Are you okay with that?

Write 250-300 words. Be brutally honest about challenges. Gemini style.`,
        
        callout: {
          type: 'warning',
          text: "Year 1 is NOT the time to start a company - but perfect time to build skills and try small projects!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc CS student concrete action items for exploring entrepreneurship (NOT starting a company yet).

**Action items (Year 1 focus):**
1. **Build technical skills:** Learn full-stack development (frontend + backend) - you'll need to build MVP yourself initially
2. **Build small projects:** Build 5-10 projects, solve real problems, get users (even if just friends/family)
3. **Learn business basics:** Read "The Lean Startup" (Eric Ries), understand customer validation, MVP concept
4. **Talk to people:** Find problems people have, validate ideas before building, practice customer interviews
5. **Join startup communities:** Startup clubs at college, local meetups, online communities (Indie Hackers, Product Hunt)

**Projects to try (start small):**
- **Solve a personal problem:** Build something YOU need (task manager, expense tracker, etc.)
- **Build for friends:** Solve a problem your friends have (college club management, event planning tool)
- **Clone + improve:** Build a clone of existing product, add features you wish existed
- **Open source contribution:** Contribute to startup tools, learn how products are built

**Skills to develop:**
- **Technical:** Full-stack development (you'll build MVP), deployment, basic DevOps
- **Business:** Customer validation, product-market fit, marketing basics
- **Soft skills:** Communication (pitching ideas), sales (getting users), resilience (handling rejection)

**Community:**
- **College:** Join entrepreneurship clubs, attend startup events
- **Online:** Indie Hackers (community), Product Hunt (discover products), Twitter/X (follow founders)
- **Local:** Startup meetups, hackathons (practice building quickly)

**Important:** DON'T start a company in Year 1. Focus on building skills, trying projects, learning. Start company in Year 3-4 or after graduation (when you have experience and network).

**Student's self-learning:** {{SELF_LEARNING_ACTIVITY}} - good indicator of entrepreneurial mindset (founders learn everything themselves).

Write 250-300 words. Practical, skill-focused. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Build Skills', icon: '📚' },
          { label: 'Projects', value: '5-10 small', icon: '🚀' },
          { label: 'Start Company', value: 'Not yet!', icon: '⏸️' },
          { label: 'Timeline', value: 'Year 3-4+', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'Is Entrepreneurship for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if entrepreneurship might suit them.

**Signs entrepreneurship MIGHT be for you:**
- You enjoy solving problems you personally face
- You're comfortable with uncertainty and risk
- You can learn anything on your own (self-learning is critical)
- You're okay with failure (90% of startups fail - can you handle it?)
- You enjoy wearing multiple hats (coding, marketing, sales, everything)
- You're intrinsically motivated (no boss telling you what to do)
- You can work 12-16 hours/day (especially in early stages)
- You're okay with delayed financial rewards (might earn ₹0 for months/years)

**Signs entrepreneurship might NOT be for you:**
- You need financial stability (startups have no guaranteed income)
- You hate risk (startups are high risk)
- You prefer structure (startups are chaotic)
- You need work-life balance (startups require everything, especially initially)
- You get discouraged by failure easily (you'll fail A LOT)
- You prefer working on one thing deeply (founders do everything)
- You need mentorship/guidance (founders often work alone initially)
- You're very status-conscious (friends will have stable jobs, you might not)

**Important:** Both preferences are valid! Most people are NOT meant to be entrepreneurs (and that's okay!).

**Student's profile:**
- Startup interest: {{STARTUP_INTEREST}} (if high, good sign!)
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}} (critical - can you afford financial risk?)
- Self-learning: {{SELF_LEARNING_ACTIVITY}} (critical - founders learn everything themselves)
- Risk tolerance: {{RISK_TOLERANCE}} (important - startups are high risk)

**Financial reality:** With {{FINANCIAL_PRESSURE_LEVEL}} financial pressure, starting a company is risky. Consider: Can you afford to earn ₹0 for 6-12 months? Do you have family support?

**Alternative:** Join a startup as an employee first (learn, reduce risk, get experience), then start your own later.

Write 250-300 words. Non-judgmental, realistic. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective on exploring entrepreneurship.

**Key messages:**
1. **DON'T start a company in Year 1:** Focus on building skills, trying projects, learning. Start company in Year 3-4 or after graduation.
2. **Entrepreneurship is NOT for everyone:** Most people are not meant to be founders (and that's okay!). You can still work in startups as an employee.
3. **Startup experience (as employee) is valuable:** Work at a startup first - learn how they operate, reduce your risk, build network, then start your own if you still want to.
4. **Build skills now:** Technical skills, business understanding, problem-solving - these help regardless of path (entrepreneurship, industry, research).
5. **Try small projects:** Build 5-10 small projects, solve real problems, get users. This is how you learn entrepreneurship without the risk.

**Different paths:**
- **Founder (own company):** Highest risk, highest potential reward, most control
- **Co-founder:** Share risk with others, complementary skills, still high risk
- **Early employee (startup):** Learn how startups work, equity potential, less risk than founder
- **Employee → Founder:** Work at startup first, learn, then start your own (safest path)

**Age context:** At {{AGE}}, you're too young to start a serious company. Build skills, try projects, learn. Most successful founders start companies in their mid-20s to early-30s (after gaining experience).

**Comforting facts:**
- Entrepreneurship skills (problem-solving, self-learning, resilience) help in ALL careers
- You can work at a startup without being a founder (learn, reduce risk)
- Many successful founders worked in industry first (gained experience, network, savings)
- Small projects/ideas in college often lead to real companies later (if you persist)

**Year 1 focus:** Build technical skills, try small projects, learn business basics, join startup communities. DON'T start a company yet!

**Student's profile:** With {{SELF_LEARNING_ACTIVITY}} self-learning activity and {{STARTUP_INTEREST}} startup interest, you have potential. But build skills first, start company later!

Write 250-300 words. Reassuring, wisdom-oriented. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Build skills and try small projects now. Start a company in Year 3-4 or after graduation (when you have experience).'
        }
      }
    }
  },
];

