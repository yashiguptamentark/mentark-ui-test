/**
 * B.SC PHYSICS YEAR 1 PATH TEMPLATES
 * 
 * Phase: EXPLORATION
 * Student Age: 18-19
 * Mindset: Curious, discovering physics
 * Pressure: LOW (2-3 years until decisions)
 * 
 * Strategy: All Gemini (inspirational + realistic)
 * Cost per student: ~$0.08 (4 paths × $0.02)
 */

import { PathTemplate } from '../bscPhysicsPathGenerator';

export const bscPhysicsYear1Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: RESEARCH SCHOLAR EXPLORATION
  // ===========================================================================
  {
    id: 'research_scholar_exploration_y1',
    title: 'Research Scholar Path',
    name: 'The Academic Journey',
    icon: '🎓',
    gradient: 'from-blue-500 to-indigo-600',
    description: 'M.Sc → PhD → Professor/Researcher. Long journey, big questions, modest pay.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'The Academic Journey',
        subheading: 'M.Sc → PhD → Professor',
        aiPrompt: `You're a physics career counselor talking to an enthusiastic Year 1 B.Sc Physics student (age {{AGE}}).

They're romanticizing research but haven't done any real research yet. Give them an honest but inspiring overview of the academic research path.

**Cover:**
1. What the path looks like: B.Sc → M.Sc (IIT/IISER) → PhD → Postdoc → Professor/Scientist
2. Timeline: 10-12 years total
3. What researchers actually do (not just study - papers, grants, conferences, teaching)
4. Peak salary: ₹1-1.5L/month (professor), ₹60-80k/month (scientist)
5. Success rate: Only 15% complete the full journey

**Tone:** Inspiring but realistic. "It's beautiful but hard."

**Important:** Don't scare them, but don't lie. They're Year 1 - just plant the seed.

Write 200-250 words. Use Gemini's factual style.`,
        
        stats: [
          { label: 'Duration', value: '10-12 yrs', icon: '⏰' },
          { label: 'Success Rate', value: '15%', icon: '📊' },
          { label: 'Initial Salary', value: '₹35k/mo', icon: '💰' },
          { label: 'Peak Salary', value: '₹1.5L/mo', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'What Research Actually Is',
        subheading: 'Beyond textbook studying',
        aiPrompt: `Explain what PhD/research life actually looks like to a Year 1 physics student who has never done research.

**Cover:**
1. It's NOT just studying advanced textbooks
2. It's: Reading papers, designing experiments/simulations, analyzing data, writing papers, presenting at conferences
3. Daily life: 10-12 hour days, 70% failures, months between breakthroughs
4. Social aspect: Collaborations, lab mates, advisor relationship (critical!)
5. Mental aspect: Imposter syndrome, comparison with peers, delayed gratification

**Tone:** Neutral, educational. "Here's what it's really like."

**Key message:** Research is problem-solving, not just learning. Are you okay with failing 70% of the time?

Write 200-250 words. Gemini style.`,
        
        callout: {
          type: 'info',
          text: "Year 1 is too early to decide - just explore and see if you enjoy problem-solving more than exam-solving!"
        }
      },
      
      slide3: {
        heading: 'What to Do NOW',
        subheading: 'Year 1 action items',
        aiPrompt: `Give Year 1 B.Sc Physics student (age {{AGE}}) concrete action items if they're interested in exploring research.

**Action items:**
1. **Build fundamentals:** Focus on core physics (mechanics, E&M, quantum) - everything builds on these
2. **Talk to professors:** Ask seniors/professors about their research, visit labs
3. **Read popular science:** Not papers yet, but books/articles about cutting-edge physics
4. **Try simple projects:** Computational physics projects, Arduino/Raspberry Pi experiments
5. **Attend seminars:** Even if you don't understand 80%, get exposed

**Important:** Don't decide yet! Just explore. You have 2-3 years.

**Stats to mention:**
- Math readiness at {{MATH_READINESS}} - good/needs work?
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
- You can spend hours on a problem without getting bored
- You enjoy reading about physics discoveries
- You're okay with delayed gratification (PhD takes 5-6 years)
- You're comfortable with uncertainty

**Signs research might NOT be for you:**
- You need financial stability soon (family pressure, loans)
- You hate reading long papers/books
- You prefer quick wins (exams have answers, research doesn't)
- You want a clear 9-5 job with weekends off
- You're very status-conscious (PhDs earn less than engineers)

**Important:** No judgment either way! Both paths are valid.

**Student's context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - consider this
- Math readiness: {{MATH_READINESS}} - indicator of fit

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      
      slide5: {
        heading: 'Keep Your Options Open',
        subheading: 'Year 1 wisdom',
        aiPrompt: `Reassure Year 1 student and give them perspective.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration, not commitment
2. **Build fundamentals:** Strong basics help ALL paths (research, industry, teaching, pivots)
3. **Try different things:** Labs, coding, teaching juniors, internships
4. **Watch yourself:** Do you enjoy understanding deeply or solving quickly? Both are fine!
5. **Talk to seniors:** Year 3/4 students and recent graduates - ask honest questions

**Comforting facts:**
- Most students don't know in Year 1 (and that's okay!)
- You can pivot in Year 2 or even Year 3
- Physics opens many doors (not just research)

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
  // PATH 2: INDUSTRY & ENGINEERING
  // ===========================================================================
  {
    id: 'industry_engineering_y1',
    title: 'Industry & Engineering',
    name: 'Physics in the Real World',
    icon: '🏭',
    gradient: 'from-orange-500 to-red-600',
    description: 'R&D labs, tech companies, engineering roles. Apply physics to solve real problems.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Physics in Industry',
        subheading: 'R&D, Tech, Engineering',
        aiPrompt: `Explain to Year 1 B.Sc Physics student how physics graduates work in industry.

**Industry roles for physics grads:**
1. **R&D Labs:** Product development, testing (semiconductors, materials, optics)
2. **Tech Companies:** Data science, software, hardware (many physics PhDs at Google, Microsoft)
3. **Engineering Firms:** Technical roles (instrumentation, quality control)
4. **Startups:** Deep tech, hardware, AI/ML

**Salary range:**
- B.Sc: ₹3-6 LPA (limited roles)
- M.Sc/M.Tech: ₹8-15 LPA (better opportunities)
- PhD: ₹15-30 LPA (R&D scientist roles)

**Reality check:**
- Most industry roles prefer M.Sc/M.Tech over B.Sc
- Coding skills help a LOT (Python, MATLAB, data analysis)
- Industry pays better than academia

**Student context:** Age {{AGE}}, early to decide but good to know options exist.

Write 200-250 words. Gemini.`,
        
        stats: [
          { label: 'B.Sc Salary', value: '₹3-6 LPA', icon: '💰' },
          { label: 'M.Tech Salary', value: '₹8-15 LPA', icon: '📈' },
          { label: 'Work-Life', value: 'Moderate', icon: '⚖️' }
        ]
      },
      
      slide2: {
        heading: 'Skills That Matter',
        subheading: 'Industry wants these',
        aiPrompt: `Tell Year 1 physics student what skills industry actually values.

**Must-have skills:**
1. **Coding:** Python (data analysis, simulations), C++ (performance), MATLAB
2. **Data analysis:** Statistics, machine learning basics
3. **Lab skills:** Instrumentation, measurement techniques
4. **Communication:** Explain complex things simply (presentations, reports)
5. **Problem-solving:** Apply physics to real-world constraints

**What to start building NOW (Year 1):**
- Learn Python (free on YouTube/Coursera)
- Do small projects (simulate physics problems, Arduino experiments)
- Join college tech clubs
- Internships (even small ones) in Year 2

**Student's current level:**
- Computational skills: Check where you stand
- These skills open doors to industry + research

Write 200-250 words. Practical. Gemini.`,
        
        stats: [
          { label: 'Key Skill', value: 'Python', icon: '💻' },
          { label: 'Start Now', value: 'Projects', icon: '🔨' },
          { label: 'Goal', value: 'Portfolio', icon: '📁' }
        ]
      },
      
      slide3: {
        heading: 'Career Timeline',
        subheading: 'B.Sc to Industry',
        aiPrompt: `Map out realistic timeline for physics student aiming for industry.

**Path 1: B.Sc → Job (Direct)**
- Age {{AGE}} now → Age {{AGE_PLUS_3}}: Graduate with B.Sc
- Jobs: ₹3-6 LPA (technical support, quality control, junior analyst)
- Reality: Limited opportunities, consider M.Sc/M.Tech

**Path 2: B.Sc → M.Tech → Industry (Common)**
- Age {{AGE_PLUS_3}}: M.Tech admission (GATE exam)
- Age {{AGE_PLUS_5}}: M.Tech complete, job at ₹8-15 LPA
- Age {{AGE_PLUS_8}}: Senior engineer, ₹18-25 LPA

**Path 3: B.Sc → M.Sc → PhD → R&D (Best salary)**
- Age {{AGE_PLUS_10}}: PhD complete, R&D scientist at ₹15-30 LPA

**Reality:**
- B.Sc alone has limited industry scope
- M.Tech or M.Sc opens better doors
- Industry pays better than academia

Write 200-250 words. Timeline-focused. Gemini.`,
      },
      
      slide4: {
        heading: 'Pros & Cons',
        subheading: 'Industry vs Academia',
        aiPrompt: `Compare industry path vs research path for Year 1 student.

**Industry PROS:**
- Better salary (₹8-15 LPA vs ₹35k stipend)
- Work-life balance (weekends off, mostly)
- Faster financial independence
- Job security (stable companies)
- Apply physics to real products

**Industry CONS:**
- Less "pure physics" (more applied/engineering)
- Corporate politics, targets, deadlines
- May not use advanced physics knowledge
- Less intellectual freedom than research

**When to choose industry:**
- Financial pressure (family needs income)
- Prefer applied over theoretical
- Want work-life balance
- Enjoy teamwork and project deadlines

**Student context:**
- Financial pressure: {{FINANCIAL_PRESSURE}} - consider this
- Both paths are respectable!

Write 200-250 words. Balanced. Gemini.`,
      },
      
      slide5: {
        heading: 'Year 1 Action Plan',
        subheading: 'Build versatile skills',
        aiPrompt: `Give Year 1 student action plan for industry preparation.

**Immediate actions:**
1. **Learn Python:** Start with simple physics simulations
2. **Build projects:** Document them (GitHub portfolio)
3. **Core subjects:** Excel in physics fundamentals
4. **Communication:** Practice explaining physics concepts simply
5. **Internships:** Look for summer internships (Year 2 onwards)

**Key insight:** Skills for industry also help research!
- Coding helps computational physics research
- Lab skills help experimental physics
- Communication helps grant writing

**Stay flexible:** Build fundamentals, specialize later.

At age {{AGE}}, you have time. Focus on becoming a well-rounded physicist.

Write 200-250 words. Actionable. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Industry skills (coding, projects) also help research. Win-win!'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 3: TEACHING CAREER
  // ===========================================================================
  {
    id: 'teaching_career_y1',
    title: 'Teaching Career',
    name: 'Inspire the Next Generation',
    icon: '👨‍🏫',
    gradient: 'from-green-500 to-emerald-600',
    description: 'Schools, coaching institutes, colleges. Share your love of physics with students.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Physics Teaching Path',
        subheading: 'Schools, Coaching, Colleges',
        aiPrompt: `Explain teaching career options to Year 1 B.Sc Physics student (age {{AGE}}).

**Teaching paths:**

**1. School Teacher (JEE/NEET coaching or CBSE):**
- Need: B.Sc + B.Ed (1 year course)
- Salary: ₹30-60k/month (govt), ₹40k-1L/month (private coaching)
- Pros: Summer vacations, job security, respect
- Cons: Repetitive content, dealing with parents

**2. College Lecturer:**
- Need: M.Sc + NET (or PhD)
- Salary: ₹40-80k/month (govt college), ₹30-60k/month (private)
- Pros: Intellectual environment, research opportunities
- Cons: Slow promotions, modest pay

**3. Coaching Institute (JEE/NEET):**
- Need: B.Sc (if you're good at teaching)
- Salary: ₹50k-2L/month (depends on reputation)
- Pros: High earning potential if you're good
- Cons: High stress, long hours, competitive

**Reality:** Teaching is respectable and fulfilling if you enjoy explaining.

Write 200-250 words. Gemini.`,
        
        stats: [
          { label: 'School (B.Ed)', value: '₹30-60k', icon: '🏫' },
          { label: 'Coaching (Top)', value: '₹1-2L', icon: '🎓' },
          { label: 'Work-Life', value: 'Good', icon: '☀️' }
        ]
      },
      
      slide2: {
        heading: 'Is Teaching for You?',
        subheading: 'Honest assessment',
        aiPrompt: `Help Year 1 student figure out if teaching suits them.

**You might love teaching if:**
- You enjoy explaining concepts to friends
- You feel satisfied when others understand
- You're patient with repeated questions
- You like stable routine and predictability
- Work-life balance matters to you

**Teaching might not suit you if:**
- You get frustrated explaining basics repeatedly
- You want cutting-edge challenges
- You're uncomfortable with public speaking
- You want very high salary (₹50L+ is rare in teaching)
- You prefer research over interaction

**Test it out (Year 1):**
- Teach juniors/batchmates for fun
- Make YouTube videos explaining physics
- Tutor school students part-time
- Watch how you feel - energized or drained?

**Career fact:** Good teachers are HIGHLY respected in India (and needed!).

Write 200-250 words. Self-assessment style. Gemini.`,
      },
      
      slide3: {
        heading: 'Career Progression',
        subheading: 'Teacher to master teacher',
        aiPrompt: `Map career progression in teaching for physics graduate.

**Timeline example:**

**Age {{AGE}} (Now):** B.Sc Year 1

**Age {{AGE_PLUS_3}}:** Graduate, do B.Ed (if school teaching)

**Age {{AGE_PLUS_5}} (Early career):**
- Junior teacher: ₹30-40k/month
- Building reputation, learning pedagogy

**Age {{AGE_PLUS_8}} (Mid-career):**
- Experienced teacher: ₹50-80k/month
- Known for good results, students seek you

**Age {{AGE_PLUS_10}} (Senior):**
- Senior teacher/HOD: ₹80k-1.5L/month
- Or: Started own coaching (₹1-3L/month if successful)

**Ceiling:** Top coaching teachers earn ₹2-5L/month, but that's top 1%. Most earn ₹50k-1L.

**Comparison:** Lower than engineering/tech (₹20-30 LPA), but better work-life balance.

Write 200-250 words. Timeline-focused. Gemini.`,
      },
      
      slide4: {
        heading: 'The Reality',
        subheading: 'Beyond the romance',
        aiPrompt: `Give realistic picture of teaching career to Year 1 student.

**The good:**
- Summers off (2-3 months)
- Stable schedule (9 AM - 5 PM mostly)
- Job security (especially government)
- Respected profession
- See student success (fulfilling!)

**The challenging:**
- Repetitive content (same topics every year)
- Dealing with parents (complaints, pressure)
- Modest salary compared to tech/industry
- Slow career growth
- Administrative burden (marking, reports)

**The truth:**
- It's NOT easy (contrary to perception)
- Good teachers work hard preparing engaging lessons
- Burnout is real (emotional labor)
- But if you love it, it's worth it

**Financial reality:**
- Can you accept ₹60-80k salary when B.Tech friends earn ₹20 LPA?
- If yes (and you love teaching), go for it!

Write 200-250 words. Honest but fair. Gemini.`,
      },
      
      slide5: {
        heading: 'Year 1 Exploration',
        subheading: 'Try teaching now',
        aiPrompt: `Give Year 1 student ways to explore teaching NOW.

**Try these (low commitment):**
1. **Teach juniors:** Offer free help in physics to Year 1/12th students
2. **Create content:** YouTube videos explaining concepts
3. **Tutor part-time:** Take 2-3 school students, earn pocket money
4. **Observe:** Visit coaching classes, see how teachers teach
5. **Reflect:** Do you feel energized or drained after teaching?

**Benefits of trying now:**
- Earn while learning (₹500-1000/hour tutoring)
- Build confidence
- Discover if you actually enjoy it
- Develop communication skills (helps ANY career!)

**Decision timeline:**
- Year 1-2: Explore teaching casually
- Year 3: Decide if B.Ed or M.Sc route

**At age {{AGE}}, you have time. Experiment without pressure!**

Write 200-250 words. Encouraging. Gemini.`,
        
        callout: {
          type: 'info',
          text: 'Teaching skills help ALL careers. Even researchers need to teach and present!'
        }
      }
    }
  },
  
  // ===========================================================================
  // PATH 4: BEYOND PHYSICS (PIVOT OPTIONS)
  // ===========================================================================
  {
    id: 'pivot_options_y1',
    title: 'Beyond Physics',
    name: 'Other Doors Open',
    icon: '🔄',
    gradient: 'from-purple-500 to-pink-600',
    description: 'MBA, Data Science, Finance, Law. Physics opens unexpected doors.',
    aiModelPreference: 'gemini',
    
    slides: {
      slide1: {
        heading: 'Physics Opens Many Doors',
        subheading: 'Not just physics careers',
        aiPrompt: `Explain to Year 1 B.Sc Physics student (age {{AGE}}) how physics degree opens non-physics doors.

**Common pivots for physics grads:**

**1. MBA (Most common):**
- After B.Sc or after 2 years work experience
- Physics grads do well in MBA (analytical skills)
- Roles: Consulting, finance, general management
- Salary: ₹12-25 LPA (top B-schools)

**2. Data Science:**
- Physics + Coding = Data science fit
- Learn Python, ML, statistics
- Salary: ₹8-15 LPA (entry), ₹25-50 LPA (experienced)

**3. Quant Finance:**
- Math-heavy physics grads excel here
- Investment banks, hedge funds, trading
- Salary: ₹15-50 LPA (very high but very competitive)

**4. Law (Patent Law):**
- B.Sc + LLB → Patent attorney
- Tech law specialist
- Salary: ₹8-20 LPA

**Key insight:** Physics teaches you to think, and thinking is universally valuable!

Write 200-250 words. Expansive, encouraging. Gemini.`,
        
        stats: [
          { label: 'MBA Route', value: '₹12-25L', icon: '💼' },
          { label: 'Data Science', value: '₹8-15L', icon: '💻' },
          { label: 'Quant Finance', value: '₹15-50L', icon: '📊' }
        ]
      },
      
      slide2: {
        heading: 'Why Physics Grads Pivot',
        subheading: 'Common reasons',
        aiPrompt: `Explain why many physics students pivot to other fields.

**Honest reasons students pivot:**

**1. Financial pressure:**
- PhD takes 10 years, low stipend
- Family needs money sooner
- MBA/Data Science pays faster

**2. Interest evolution:**
- Love physics concepts, but don't want research
- Discover interest in business/finance
- Both are valid!

**3. Competitive reality:**
- Only 15% succeed in research path
- Better odds in industry/business

**4. Lifestyle preferences:**
- Want work-life balance (PhD is intense)
- Want to travel, live in different cities
- Want financial freedom faster

**Important:** Pivoting is NOT failure!
- Many successful people have physics background
- Skills are transferable
- Physics teaches problem-solving (applies anywhere)

**At age {{AGE}}, it's normal to not know. Stay open-minded.**

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      
      slide3: {
        heading: 'Skill Building for Pivots',
        subheading: 'Prepare for flexibility',
        aiPrompt: `Tell Year 1 student what skills help if they pivot later.

**Universal skills (help ANY career):**

**1. Coding:**
- Python, R, MATLAB
- Helps: Data science, quant finance, tech industry
- Start NOW (free on YouTube/Coursera)

**2. Communication:**
- Writing, presentation, storytelling
- Helps: MBA, consulting, law
- Practice: Blog, teach, present

**3. Business basics:**
- Economics, finance, management concepts
- Helps: MBA, startups, business roles
- Read: Business news, case studies

**4. Data analysis:**
- Statistics, Excel, SQL
- Helps: Any analytical role
- Projects: Analyze data sets

**Smart strategy:**
- Build strong physics fundamentals (don't neglect core!)
- Add complementary skills (coding, communication)
- This gives you OPTIONS in Year 3

**At {{AGE}}, versatility > specialization.**

Write 200-250 words. Practical. Gemini.`,
        
        stats: [
          { label: 'Must Learn', value: 'Python', icon: '🐍' },
          { label: 'Must Build', value: 'Portfolio', icon: '📁' },
          { label: 'Must Practice', value: 'Communication', icon: '🗣️' }
        ]
      },
      
      slide4: {
        heading: 'Success Stories',
        subheading: 'Physics grads who pivoted',
        aiPrompt: `Share inspiring examples of physics graduates who succeeded in other fields.

**Real examples:**

**1. Sundar Pichai (Google CEO):**
- B.Tech Metallurgy + MBA → Tech leadership
- Physics/Engineering background helps tech understanding

**2. Many management consultants:**
- Physics → MBA → McKinsey/BCG
- Analytical thinking is huge advantage

**3. Quant traders on Wall Street:**
- Physics PhDs dominate quantitative trading
- Math skills translate perfectly

**4. Data scientists everywhere:**
- Physics grads excel in ML/AI roles
- Problem-solving mindset is gold

**Key pattern:**
- Physics teaches you to THINK
- Thinking is valuable everywhere
- Specific domain knowledge can be learned later

**Your physics degree is an ASSET, not a limitation!**

At age {{AGE}}, don't see physics as narrow. It's a launchpad.

Write 200-250 words. Inspiring. Gemini.`,
      },
      
      slide5: {
        heading: 'Year 1 Strategy',
        subheading: 'Keep options open',
        aiPrompt: `Give Year 1 student strategy to keep future options open.

**Smart Year 1 approach:**

**1. Excel in core physics:**
- Strong fundamentals help ALL paths
- Don't neglect your major!

**2. Learn complementary skills:**
- Python (for data science/tech)
- Writing (for communication)
- Basic finance concepts (for MBA/business)

**3. Explore broadly:**
- Try different things: teaching, coding, projects
- See what energizes you
- No commitment needed yet

**4. Build portfolio:**
- GitHub projects
- Blog posts
- Certifications
- These help ANY career

**5. Talk to people:**
- Seniors who pivoted
- Alumni in different fields
- Ask honest questions

**Timeline:**
- Year 1-2: Explore widely
- Year 3: Specialize/decide

**At {{AGE}}, having options is more important than having clarity.**

Write 200-250 words. Strategic. Gemini.`,
        
        callout: {
          type: 'success',
          text: 'Physics + Coding + Communication = You are prepared for anything!'
        }
      }
    }
  }
];


