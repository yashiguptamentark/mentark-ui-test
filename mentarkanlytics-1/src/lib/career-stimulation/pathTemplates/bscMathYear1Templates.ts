/**
 * B.SC MATHEMATICS YEAR 1 PATH TEMPLATES
 * 
 * Phase: EXPLORATION
 * Student Age: 18-19
 * Mindset: Curious, discovering mathematics
 * Pressure: LOW (2-3 years until decisions)
 * 
 * Strategy: All Gemini (inspirational + realistic)
 * Cost per student: ~$0.08 (4 paths × $0.02)
 */

import { PathTemplate } from '../bscMathPathGenerator';

export const bscMathYear1Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: PURE MATHEMATICS RESEARCH
  // ===========================================================================
  {
    id: 'pure_mathematics_research_y1',
    title: 'Pure Mathematics Research',
    name: 'The Academic Journey',
    icon: '🔬',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'M.Sc → PhD → Professor/Researcher. Deep theoretical work, long journey, modest pay.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Academic Journey',
        subheading: 'M.Sc → PhD → Professor',
        aiPrompt: `You're a mathematics career counselor talking to an enthusiastic Year 1 B.Sc Mathematics student (age {{AGE}}).

They're interested in pure mathematics research but haven't done any real research yet. Give them an honest but inspiring overview of the academic research path.

**Cover:**
1. What the path looks like: B.Sc → M.Sc (IIT/IISER/ISI) → PhD → Postdoc → Professor/Scientist
2. Timeline: 10-12 years total
3. What researchers actually do (proving theorems, writing papers, teaching, attending conferences)
4. Peak salary: ₹1-1.5L/month (professor), ₹60-80k/month (scientist)
5. Success rate: Only 15-20% complete the full journey

**Tone:** Inspiring but realistic. "It's beautiful but hard."

**Important:** Don't scare them, but don't lie. They're Year 1 - just plant the seed.

Write 200-250 words. Use Gemini's factual style.`,
        
        stats: [
          { label: 'Duration', value: '10-12 yrs', icon: '⏰' },
          { label: 'Success Rate', value: '15-20%', icon: '📊' },
          { label: 'Initial Salary', value: '₹35k/mo', icon: '💰' },
          { label: 'Peak Salary', value: '₹1.5L/mo', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'What Research Actually Is',
        subheading: 'Beyond solving problems',
        aiPrompt: `Explain what PhD/research life actually looks like to a Year 1 mathematics student who has never done research.

**Cover:**
1. It's NOT just solving textbook problems
2. It's: Reading papers, proving theorems, finding counterexamples, writing proofs, presenting at conferences
3. Daily life: 10-12 hour days, 90% failures, months/years between breakthroughs
4. Social aspect: Collaborations, advisor relationship (critical!), peer discussions
5. Mental aspect: Imposter syndrome, comparison with peers, delayed gratification

**Tone:** Neutral, educational. "Here's what it's really like."

**Key message:** Research is about creating new knowledge, not just learning existing knowledge. Are you okay with failing 90% of the time?

Write 200-250 words. Gemini style.`,
        
        callout: {
          type: 'info',
          text: "Year 1 is too early to decide - just explore and see if you enjoy deep thinking more than exam-solving!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc Mathematics student (age {{AGE}}) concrete action items if they're interested in exploring research.

**Action items:**
1. **Build fundamentals:** Focus on core mathematics (calculus, linear algebra, real analysis, abstract algebra) - everything builds on these
2. **Talk to professors:** Ask seniors/professors about their research, attend math seminars
3. **Read popular mathematics:** Not papers yet, but books/articles about mathematical discoveries
4. **Try proof-based problems:** Olympiad problems, Putnam problems, proof-writing practice
5. **Attend seminars:** Even if you don't understand 80%, get exposed to research-level mathematics

**Important:** Don't decide yet! Just explore. You have 2-3 years.

**Stats to mention:**
- Abstraction readiness at {{ABSTRACTION_READINESS}} - good/needs work?
- Proof comfort at {{PROOF_COMFORT}} - indicator of fit
- Focus on fundamentals now, specialize later

Write 200-250 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Fundamentals', icon: '📚' },
          { label: 'Timeline', value: '2-3 yrs to decide', icon: '⏱️' },
          { label: 'Action', value: 'Talk to profs', icon: '👥' }
        ]
      },
      
      slide4: {
        heading: 'Is This Path for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if research might suit them.

**Signs research MIGHT be for you:**
- You love the "why" questions more than "how to solve exam questions"
- You can spend hours on a proof without getting bored
- You enjoy reading about mathematical discoveries
- You're okay with delayed gratification (PhD takes 5-6 years)
- You're comfortable with abstraction and uncertainty
- You enjoy the process of proving, not just the result

**Signs research might NOT be for you:**
- You need financial stability soon (family pressure, loans)
- You hate reading long proofs/papers
- You prefer quick wins (exams have answers, research doesn't)
- You want a clear 9-5 job with weekends off
- You're very status-conscious (PhDs earn less than engineers/tech)

**Important:** No judgment either way! Both paths are valid.

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - consider this
- Abstraction readiness: {{ABSTRACTION_READINESS}} - indicator of fit
- Proof comfort: {{PROOF_COMFORT}} - critical for research

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration, not commitment
2. **Build fundamentals:** Strong basics help ALL paths (research, industry, teaching, pivots)
3. **Try different things:** Proofs, applications, coding, teaching juniors, internships
4. **Watch yourself:** Do you enjoy understanding deeply or solving quickly? Both are fine!
5. **Talk to seniors:** Year 3/4 students and recent graduates - ask honest questions

**Comforting facts:**
- Most students don't know in Year 1 (and that's okay!)
- You can pivot in Year 2 or even Year 3
- Mathematics opens many doors (not just research)

**Age context:** At {{AGE}}, you're young. No rush.

Write 200-250 words. Reassuring, wisdom-oriented. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Build strong fundamentals now. Specialize when you have clarity (Year 2-3).'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 2: APPLIED MATHEMATICS & INDUSTRY
  // ===========================================================================
  {
    id: 'applied_mathematics_industry_y1',
    title: 'Applied Mathematics & Industry',
    name: 'Mathematics in the Real World',
    icon: '🏭',
    gradient: 'from-orange-500 to-red-600',
    description: 'R&D labs, tech companies, finance. Apply mathematics to solve real problems.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Mathematics in Industry',
        subheading: 'R&D, Tech, Finance',
        aiPrompt: `Explain to Year 1 B.Sc Mathematics student how mathematics graduates work in industry.

**Industry roles for math grads:**
1. **R&D Labs:** Mathematical modeling, optimization, simulations
2. **Tech Companies:** Data science, algorithms, machine learning (many math PhDs at Google, Microsoft)
3. **Finance:** Quantitative analysis, risk modeling, algorithmic trading
4. **Engineering Firms:** Technical roles (optimization, control systems)

**Salary range:**
- B.Sc: ₹4-8 LPA (limited roles)
- M.Sc/M.Tech: ₹10-18 LPA (better opportunities)
- PhD: ₹18-35 LPA (R&D scientist roles)

**Reality check:**
- Most industry roles prefer M.Sc/M.Tech over B.Sc
- Coding skills help a LOT (Python, MATLAB, R)
- Industry pays better than academia

**Student context:** Age {{AGE}}, early to decide but good to know options exist.

Write 200-250 words. Practical, opportunity-focused. Gemini.`,
        
        stats: [
          { label: 'B.Sc Salary', value: '₹4-8 LPA', icon: '💰' },
          { label: 'M.Sc Salary', value: '₹10-18 LPA', icon: '📈' },
          { label: 'PhD Salary', value: '₹18-35 LPA', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'What Applied Math Looks Like',
        subheading: 'Real-world problem solving',
        aiPrompt: `Explain what applied mathematics work actually involves.

**What applied mathematicians do:**
1. **Modeling:** Create mathematical models of real systems (weather, markets, traffic)
2. **Optimization:** Find best solutions (supply chains, resource allocation)
3. **Simulation:** Run computer simulations to predict outcomes
4. **Data Analysis:** Extract insights from large datasets
5. **Algorithm Design:** Create efficient algorithms for computation

**Daily work:**
- 60% coding/implementation
- 30% mathematical analysis
- 10% meetings/presentations

**Skills needed:**
- Strong mathematical foundation
- Programming (Python, MATLAB, R)
- Problem-solving mindset
- Communication skills

**Student context:** Computational skills at {{COMPUTATIONAL_SKILLS}} - good indicator.

Write 200-250 words. Practical, skill-focused. Gemini.`,
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 student concrete action items for exploring applied mathematics.

**Action items:**
1. **Build math fundamentals:** Calculus, linear algebra, probability, statistics
2. **Learn programming:** Python (most important), MATLAB, R
3. **Try projects:** Data analysis projects, optimization problems, simulations
4. **Explore applications:** Read about math in finance, tech, engineering
5. **Internships:** Look for summer internships in tech/finance companies

**Important:** Don't decide yet! Just explore.

**Stats to mention:**
- Abstraction readiness: {{ABSTRACTION_READINESS}} - still important for applied math
- Computational skills: {{COMPUTATIONAL_SKILLS}} - focus here if interested
- Learning stability: {{LEARNING_STABILITY}} - indicator of success

Write 200-250 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Math + Coding', icon: '💻' },
          { label: 'Timeline', value: '2-3 yrs to decide', icon: '⏱️' },
          { label: 'Action', value: 'Build projects', icon: '🚀' }
        ]
      },
      
      slide4: {
        heading: 'Is This Path for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if applied mathematics might suit them.

**Signs applied math MIGHT be for you:**
- You enjoy solving practical problems
- You're interested in coding/programming
- You want faster financial independence
- You like seeing immediate impact of your work
- You're comfortable with both theory and implementation

**Signs applied math might NOT be for you:**
- You only enjoy pure theoretical mathematics
- You hate coding/programming
- You prefer abstract thinking over practical applications
- You want to prove theorems, not solve business problems

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - applied math offers faster income
- Computational skills: {{COMPUTATIONAL_SKILLS}} - important indicator
- Learning stability: {{LEARNING_STABILITY}} - needed for industry

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration
2. **Build fundamentals:** Strong math helps ALL paths
3. **Try different things:** Pure math, applied math, coding, teaching
4. **Watch yourself:** Do you prefer theory or applications? Both are valid!
5. **Talk to seniors:** Ask about their internships, jobs, experiences

**Comforting facts:**
- Most students don't know in Year 1
- You can pivot between pure and applied math
- Mathematics opens many doors

**Age context:** At {{AGE}}, you're young. No rush.

Write 200-250 words. Reassuring. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Build strong math fundamentals + coding skills. Both pure and applied paths will benefit.'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 3: DATA SCIENCE & TECH
  // ===========================================================================
  {
    id: 'data_science_tech_y1',
    title: 'Data Science & Tech',
    name: 'The Tech Pivot',
    icon: '💻',
    gradient: 'from-blue-500 to-cyan-600',
    description: 'Data science, machine learning, software engineering. High demand, good pay.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Mathematics → Tech',
        subheading: 'Data Science, ML, Software',
        aiPrompt: `Explain to Year 1 B.Sc Mathematics student how mathematics graduates transition to tech.

**Tech roles for math grads:**
1. **Data Science:** Statistical analysis, machine learning, predictive modeling
2. **Machine Learning:** Algorithm development, model training, research
3. **Software Engineering:** Algorithm-heavy roles, fintech, quant trading
4. **Quantitative Analysis:** Finance, risk modeling, algorithmic trading

**Salary range:**
- Entry (B.Sc + skills): ₹6-12 LPA
- With M.Sc: ₹12-25 LPA
- Senior: ₹25-50+ LPA

**Reality check:**
- Math background is HUGE advantage in tech
- Coding skills are essential (Python, SQL, etc.)
- Tech pays very well, especially in India

**Student context:** Age {{AGE}}, early to explore but good to know this option exists.

Write 200-250 words. Opportunity-focused, practical. Gemini.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹6-12 LPA', icon: '💰' },
          { label: 'With M.Sc', value: '₹12-25 LPA', icon: '📈' },
          { label: 'Senior', value: '₹25-50+ LPA', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'Why Math Grads Excel in Tech',
        subheading: 'Your mathematical advantage',
        aiPrompt: `Explain why mathematics graduates have a strong advantage in tech.

**Why math helps:**
1. **Problem-solving:** Math trains logical thinking, pattern recognition
2. **Algorithms:** Understanding complexity, optimization comes naturally
3. **Statistics:** Essential for data science, machine learning
4. **Abstract thinking:** Helps with system design, architecture
5. **Proof skills:** Translates to debugging, testing, quality assurance

**What you need to add:**
- Programming (Python, SQL, etc.)
- Domain knowledge (finance, healthcare, etc.)
- Communication skills
- Project experience

**Student context:** Computational skills at {{COMPUTATIONAL_SKILLS}} - good starting point.

Write 200-250 words. Encouraging, skill-focused. Gemini.`,
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 student concrete action items for exploring tech.

**Action items:**
1. **Learn Python:** Most important language for data science/ML
2. **Build projects:** Data analysis projects, simple ML models
3. **Learn SQL:** Essential for data work
4. **Explore domains:** Finance, healthcare, e-commerce - see what interests you
5. **Join communities:** Kaggle, GitHub, data science forums

**Important:** Don't decide yet! Just explore.

**Stats to mention:**
- Computational skills: {{COMPUTATIONAL_SKILLS}} - focus here
- Abstraction readiness: {{ABSTRACTION_READINESS}} - helps with algorithms
- Learning stability: {{LEARNING_STABILITY}} - needed for continuous learning

Write 200-250 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Python + Projects', icon: '💻' },
          { label: 'Timeline', value: '2-3 yrs to decide', icon: '⏱️' },
          { label: 'Action', value: 'Build portfolio', icon: '🚀' }
        ]
      },
      
      slide4: {
        heading: 'Is This Path for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if tech might suit them.

**Signs tech MIGHT be for you:**
- You enjoy coding/programming
- You want faster financial independence
- You're interested in data, algorithms, systems
- You like building things that people use
- You're comfortable with continuous learning

**Signs tech might NOT be for you:**
- You hate coding/programming
- You only enjoy pure theoretical mathematics
- You prefer academic research over industry
- You want slower-paced, stable work

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - tech offers faster income
- Computational skills: {{COMPUTATIONAL_SKILLS}} - important indicator
- Learning stability: {{LEARNING_STABILITY}} - tech changes fast

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration
2. **Build fundamentals:** Strong math helps in tech too
3. **Try different things:** Pure math, applied math, coding, projects
4. **Watch yourself:** Do you enjoy building things or proving theorems?
5. **Talk to seniors:** Ask about their tech internships, jobs

**Comforting facts:**
- Math + coding is a powerful combination
- You can always pivot between academia and tech
- Many successful tech people have math backgrounds

**Age context:** At {{AGE}}, you're young. No rush.

Write 200-250 words. Reassuring. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Build strong math fundamentals + coding skills. Both paths (academia and tech) will benefit.'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 4: TEACHING & EDUCATION
  // ===========================================================================
  {
    id: 'teaching_education_y1',
    title: 'Teaching & Education',
    name: 'Shaping Minds',
    icon: '📚',
    gradient: 'from-green-500 to-teal-600',
    description: 'School teacher, college lecturer, coaching. Stable, meaningful, moderate pay.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Teaching Mathematics',
        subheading: 'School, College, Coaching',
        aiPrompt: `Explain to Year 1 B.Sc Mathematics student the teaching career path.

**Teaching roles:**
1. **School Teacher:** K-12 mathematics, stable hours, moderate pay
2. **College Lecturer:** Undergraduate teaching, research optional
3. **Coaching:** Competitive exam preparation, good pay potential
4. **Online Education:** EdTech companies, content creation

**Salary range:**
- School Teacher: ₹3-6 LPA
- College Lecturer: ₹5-10 LPA
- Coaching: ₹8-20+ LPA (varies widely)
- EdTech: ₹6-15 LPA

**Reality check:**
- Teaching is stable but pays less than industry
- Requires good communication skills
- Can be very rewarding
- Some roles require B.Ed/M.Ed

**Student context:** Age {{AGE}}, early to decide but good to know this option exists.

Write 200-250 words. Respectful, realistic. Gemini.`,
        
        stats: [
          { label: 'School Teacher', value: '₹3-6 LPA', icon: '💰' },
          { label: 'College Lecturer', value: '₹5-10 LPA', icon: '📈' },
          { label: 'Coaching', value: '₹8-20+ LPA', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'What Teaching Actually Is',
        subheading: 'Beyond explaining concepts',
        aiPrompt: `Explain what teaching mathematics actually involves.

**What teachers do:**
1. **Lesson Planning:** Design curriculum, create materials
2. **Classroom Management:** Handle students, maintain discipline
3. **Assessment:** Create tests, grade papers, provide feedback
4. **Student Support:** Help struggling students, mentor
5. **Professional Development:** Continuous learning, training

**Daily work:**
- 40% teaching in classroom
- 30% preparation/grading
- 20% student support
- 10% administrative work

**Skills needed:**
- Strong mathematical knowledge
- Communication skills
- Patience
- Empathy
- Classroom management

**Student context:** Conceptual understanding at {{CONCEPTUAL_UNDERSTANDING}} - important for teaching.

Write 200-250 words. Realistic, skill-focused. Gemini.`,
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 student concrete action items for exploring teaching.

**Action items:**
1. **Build strong fundamentals:** Master core mathematics concepts
2. **Practice explaining:** Try teaching concepts to juniors/friends
3. **Volunteer:** Tutor underprivileged students, teach at coaching centers
4. **Observe teachers:** Pay attention to how your professors teach
5. **Explore education:** Read about pedagogy, teaching methods

**Important:** Don't decide yet! Just explore.

**Stats to mention:**
- Conceptual understanding: {{CONCEPTUAL_UNDERSTANDING}} - important for teaching
- Learning stability: {{LEARNING_STABILITY}} - helps with consistency
- Abstraction readiness: {{ABSTRACTION_READINESS}} - helps explain complex ideas

Write 200-250 words. Practical, actionable. Gemini.`,
        
        stats: [
          { label: 'Focus', value: 'Fundamentals + Communication', icon: '📚' },
          { label: 'Timeline', value: '2-3 yrs to decide', icon: '⏱️' },
          { label: 'Action', value: 'Try tutoring', icon: '👥' }
        ]
      },
      
      slide4: {
        heading: 'Is This Path for You?',
        subheading: 'Early signs to watch',
        aiPrompt: `Help Year 1 student identify if teaching might suit them.

**Signs teaching MIGHT be for you:**
- You enjoy explaining concepts to others
- You find satisfaction in helping others learn
- You want stable, predictable work
- You're patient and empathetic
- You don't need very high income

**Signs teaching might NOT be for you:**
- You need high income quickly
- You hate explaining things to others
- You prefer research over teaching
- You want fast-paced, high-growth career

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - teaching pays less
- Conceptual understanding: {{CONCEPTUAL_UNDERSTANDING}} - important indicator
- Learning stability: {{LEARNING_STABILITY}} - helps with consistency

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration
2. **Build fundamentals:** Strong math helps in teaching
3. **Try different things:** Teaching, research, industry, coding
4. **Watch yourself:** Do you enjoy helping others learn?
5. **Talk to teachers:** Ask about their experiences, challenges, rewards

**Comforting facts:**
- Teaching can be very rewarding
- You can combine teaching with research
- Many paths in education (school, college, coaching, EdTech)

**Age context:** At {{AGE}}, you're young. No rush.

Write 200-250 words. Reassuring. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Build strong math fundamentals + communication skills. Teaching requires both deep knowledge and clear explanation.'
        }
      }
    }
  }
];


