/**
 * B.SC CHEMISTRY YEAR 1 PATH TEMPLATES
 * 
 * Phase: EXPLORATION
 * Student Age: 18-19
 * Mindset: Curious, discovering chemistry
 * Pressure: LOW (2-3 years until decisions)
 * 
 * Strategy: All Gemini (inspirational + realistic)
 */

import { PathTemplate } from '../bscChemistryPathGenerator';

export const bscChemistryYear1Templates: PathTemplate[] = [
  // Path 1: Research Scholar Path
  {
    id: 'chemistry_research_scholar',
    title: 'Research Scholar Path',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    slides: {
      slide1: {
        title: 'The Academic Journey',
        promptTemplate: `You're a chemistry career counselor talking to an enthusiastic Year 1 B.Sc Chemistry student (age {age}).

They're romanticizing research but haven't done any real research yet. Give them an honest but inspiring overview of the academic research path.

**Cover:**
1. What the path looks like: B.Sc → M.Sc (IIT/IISER/CSIR) → PhD → Postdoc → Professor/Scientist
2. Timeline: 10-12 years total
3. What researchers actually do (not just study - papers, grants, conferences, teaching)
4. Peak salary: ₹1-1.5L/month (professor), ₹60-80k/month (CSIR scientist)
5. Success rate: Only 15% complete the full journey

**Tone:** Inspiring but realistic. "It's beautiful but hard."

**Important:** Don't scare them, but don't lie. They're Year 1 - just plant the seed.

Write 200-250 words. Use Gemini's factual style.`,
      },
      slide2: {
        title: 'What Research Actually Is',
        promptTemplate: `Explain what PhD/research life actually looks like to a Year 1 chemistry student who has never done research.

**Cover:**
1. It's NOT just studying advanced textbooks
2. It's: Reading papers, designing syntheses, running reactions, analyzing data (NMR, IR, HPLC), writing papers, presenting at conferences
3. Daily life: 10-12 hour days, 70% failed reactions, months between breakthroughs
4. Social aspect: Collaborations, lab mates, advisor relationship (critical!)
5. Mental aspect: Imposter syndrome, comparison with peers, delayed gratification

**Tone:** Neutral, educational. "Here's what it's really like."

**Key message:** Research is problem-solving, not just learning. Are you okay with failing 70% of the time?

Write 200-250 words. Gemini style.`,
      },
      slide3: {
        title: 'What to Do NOW',
        promptTemplate: `Give Year 1 B.Sc Chemistry student (age {year}) concrete action items if they're interested in exploring research.

**Action items:**
1. **Build fundamentals:** Focus on core chemistry (organic, inorganic, physical) - everything builds on these
2. **Talk to professors:** Ask seniors/professors about their research, visit labs
3. **Read popular science:** Not papers yet, but books/articles about cutting-edge chemistry
4. **Try simple projects:** Home chemistry experiments (safely!), computational chemistry projects
5. **Attend seminars:** Even if you don't understand 80%, get exposed

**Important:** Don't decide yet! Just explore. You have 2-3 years.

**Stats to mention:**
- Foundation readiness at {foundation_readiness}/100 - good/needs work?
- Focus on fundamentals now, specialize later

Write 200-250 words. Practical, actionable. Gemini.`,
      },
      slide4: {
        title: 'Is This Path for You?',
        promptTemplate: `Help Year 1 student identify if research might suit them.

**Signs research MIGHT be for you:**
- You love the "why" questions more than "how to solve exam questions"
- You can spend hours on a problem without getting bored
- You enjoy reading about chemistry discoveries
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
- Financial pressure: Consider this
- Foundation readiness: Indicator of fit

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      slide5: {
        title: 'Keep Your Options Open',
        promptTemplate: `Reassure Year 1 student and give them perspective.

**Key messages:**
1. **Don't decide now:** Year 1 is for exploration, not commitment
2. **Build fundamentals:** Strong basics help ALL paths (research, industry, teaching, pivots)
3. **Try different things:** Labs, coding, teaching juniors, internships
4. **Watch yourself:** Do you enjoy understanding deeply or solving quickly? Both are fine!
5. **Talk to seniors:** Year 3/4 students and recent graduates - ask honest questions

**Comforting facts:**
- Most students don't know in Year 1 (and that's okay!)
- You can pivot in Year 2 or even Year 3
- Chemistry opens many doors (not just research)

**Age context:** At {age}, you're young. No rush.

Write 200-250 words. Reassuring, wisdom-oriented. Gemini.`,
      },
    },
    aiModelPreference: 'gemini',
  },

  // Path 2: Pharma Industry Path
  {
    id: 'chemistry_pharma_industry',
    title: 'Pharma Industry Path',
    icon: '💊',
    gradient: 'from-green-500 to-teal-600',
    slides: {
      slide1: {
        title: 'Chemistry in Industry',
        promptTemplate: `Explain to Year 1 B.Sc Chemistry student how chemistry graduates work in pharmaceutical and chemical industry.

**Industry roles for chemistry grads:**
1. **Pharmaceutical R&D:** Drug development, synthesis optimization, process development
2. **Quality Control:** Analytical testing, HPLC, GC-MS, compliance
3. **Process Development:** Scale up lab processes to industrial production
4. **Chemical Industry:** Manufacturing, R&D, quality assurance

**Salary range:**
- B.Sc: ₹4-8 LPA (limited roles)
- M.Sc: ₹8-15 LPA (better opportunities)
- PhD: ₹15-35 LPA (R&D scientist roles)

**Reality check:**
- Most industry roles prefer M.Sc over B.Sc
- Lab skills and analytical techniques are crucial
- Industry pays better than academia

**Student context:** Age {age}, early to decide but good to know options exist.

Write 200-250 words. Gemini.`,
      },
      slide2: {
        title: 'Skills That Matter',
        promptTemplate: `Tell Year 1 chemistry student what skills industry actually values.

**Must-have skills:**
1. **Analytical techniques:** HPLC, GC-MS, NMR, IR, UV-Vis
2. **Lab skills:** Synthesis, purification, safety protocols
3. **Quality systems:** GMP, ISO, documentation
4. **Communication:** Explain complex things simply (presentations, reports)
5. **Problem-solving:** Apply chemistry to real-world constraints

**What to start building NOW (Year 1):**
- Master lab techniques in practicals
- Learn analytical instruments
- Build strong fundamentals (organic, analytical, physical)
- Internships (even small ones) in Year 2

**Student's current level:**
- Experimental score: Check where you stand
- These skills open doors to industry + research

Write 200-250 words. Practical. Gemini.`,
      },
      slide3: {
        title: 'Career Timeline',
        promptTemplate: `Map out realistic timeline for chemistry student aiming for industry.

**Path 1: B.Sc → Job (Direct)**
- Age {age} now → Age {age_plus_3}: Graduate with B.Sc
- Jobs: ₹4-8 LPA (QC analyst, junior chemist)
- Reality: Limited opportunities, consider M.Sc

**Path 2: B.Sc → M.Sc → Industry (Common)**
- Age {age_plus_3}: M.Sc admission (IIT JAM, GATE Chemistry)
- Age {age_plus_5}: M.Sc complete, job at ₹8-15 LPA
- Age {age_plus_8}: Senior chemist, ₹18-30 LPA

**Path 3: B.Sc → M.Sc → PhD → R&D (Best salary)**
- Age {age_plus_10}: PhD complete, R&D scientist at ₹20-40 LPA

**Reality:**
- B.Sc alone has limited industry scope
- M.Sc opens better doors
- Industry pays better than academia

Write 200-250 words. Timeline-focused. Gemini.`,
      },
      slide4: {
        title: 'Pros & Cons',
        promptTemplate: `Compare industry path vs research path for Year 1 student.

**Industry PROS:**
- Better salary (₹8-15 LPA vs ₹35k stipend)
- Work-life balance (weekends off, mostly)
- Faster financial independence
- Job security (stable companies)
- Apply chemistry to real products

**Industry CONS:**
- Less "pure chemistry" (more applied/process-oriented)
- Corporate politics, targets, deadlines
- May not use advanced chemistry knowledge
- Less intellectual freedom than research

**When to choose industry:**
- Financial pressure (family needs income)
- Prefer applied over theoretical
- Want work-life balance
- Enjoy teamwork and project deadlines

**Student context:**
- Financial pressure: Consider this
- Both paths are respectable!

Write 200-250 words. Balanced. Gemini.`,
      },
      slide5: {
        title: 'Year 1 Action Plan',
        promptTemplate: `Give Year 1 student action plan for industry preparation.

**Immediate actions:**
1. **Master lab skills:** Excel in practicals, learn instruments
2. **Build fundamentals:** Strong organic, analytical, physical chemistry
3. **Learn analytical techniques:** HPLC, GC-MS basics
4. **Communication:** Practice explaining chemistry concepts simply
5. **Internships:** Look for summer internships (Year 2 onwards)

**Key insight:** Skills for industry also help research!
- Lab skills help experimental research
- Analytical skills help all chemistry paths
- Communication helps grant writing

**Stay flexible:** Build fundamentals, specialize later.

At age {age}, you have time. Focus on becoming a well-rounded chemist.

Write 200-250 words. Actionable. Gemini.`,
      },
    },
    aiModelPreference: 'gemini',
  },

  // Path 3: Analytical Chemist Path
  {
    id: 'chemistry_analytical',
    title: 'Analytical Chemist Path',
    icon: '🔍',
    gradient: 'from-indigo-500 to-purple-600',
    slides: {
      slide1: {
        title: 'Analytical Chemistry Career',
        promptTemplate: `Explain analytical chemistry career to Year 1 B.Sc Chemistry student.

**Analytical chemistry roles:**
1. **QC Analyst:** Pharmaceutical, food, chemical industries
2. **Environmental Analyst:** Testing water, air, soil samples
3. **Forensic Chemist:** Crime labs, evidence analysis
4. **Research Analyst:** Supporting R&D with analytical data

**Salary range:**
- B.Sc: ₹4-7 LPA (entry)
- M.Sc (Analytical): ₹8-15 LPA
- Senior Analyst: ₹12-25 LPA
- Lab Manager: ₹20-35 LPA

**Reality:**
- High demand (every industry needs QC)
- Stable career path
- Repetitive but secure
- Good work-life balance

**Student context:** Age {year}, analytical chemistry offers immediate employability.

Write 200-250 words. Gemini.`,
      },
      slide2: {
        title: 'What Analytical Chemists Do',
        promptTemplate: `Explain daily work of analytical chemist to Year 1 student.

**Daily tasks:**
1. **Sample preparation:** Prepare samples for analysis
2. **Instrument operation:** HPLC, GC-MS, FTIR, UV-Vis, ICP-MS
3. **Data analysis:** Interpret results, calculate concentrations
4. **Documentation:** Maintain records, write reports
5. **Quality control:** Ensure methods are validated

**Work environment:**
- Lab-based (mostly)
- Structured routine
- Team collaboration
- Safety protocols critical

**Skills needed:**
- Attention to detail
- Instrument proficiency
- Data interpretation
- Documentation skills

**Reality:** It's precise, methodical work. Not for everyone, but very stable.

Write 200-250 words. Descriptive. Gemini.`,
      },
      slide3: {
        title: 'Career Progression',
        promptTemplate: `Map career progression in analytical chemistry.

**Timeline:**
- **Year 1 (Now):** Build analytical chemistry fundamentals
- **Year 3:** Graduate, apply for QC analyst roles
- **Year 5:** Experienced analyst, ₹8-12 LPA
- **Year 8:** Senior analyst, ₹15-22 LPA
- **Year 10:** Lab manager, ₹25-35 LPA

**Growth paths:**
1. **Technical track:** Master → Senior → Principal Analyst
2. **Management track:** Analyst → Supervisor → Lab Manager
3. **Specialization:** Environmental, pharmaceutical, food safety

**Reality:**
- Clear progression path
- Salary growth is steady but modest
- Job security is high
- Work-life balance is good

**At age {year}, analytical chemistry offers a clear, stable path.**

Write 200-250 words. Timeline-focused. Gemini.`,
      },
      slide4: {
        title: 'The Reality',
        promptTemplate: `Give realistic picture of analytical chemistry career.

**The good:**
- Job security (always needed)
- Stable schedule (9-5 mostly)
- Good work-life balance
- Clear career path
- Respectable profession

**The challenging:**
- Repetitive work (same tests daily)
- Limited creativity
- Modest salary compared to R&D
- Can feel like "technician" work
- Less intellectual challenge

**The truth:**
- It's NOT easy (precision matters)
- Good analysts are highly valued
- Burnout from repetition is real
- But if you enjoy precision, it's satisfying

**Financial reality:**
- Can you accept ₹60-80k salary when R&D friends earn ₹1.5L?
- If yes (and you value stability), go for it!

Write 200-250 words. Honest but fair. Gemini.`,
      },
      slide5: {
        title: 'Year 1 Exploration',
        promptTemplate: `Give Year 1 student ways to explore analytical chemistry NOW.

**Try these (low commitment):**
1. **Focus on analytical practicals:** Excel in titrations, spectroscopy
2. **Learn instruments:** Ask professors to show HPLC, GC-MS
3. **Read about QC:** Understand quality control in industries
4. **Internships:** Look for QC lab internships (Year 2)
5. **Reflect:** Do you enjoy precision and routine?

**Benefits of trying now:**
- Build analytical skills (helps ALL paths)
- Discover if you enjoy methodical work
- Develop attention to detail
- Understand industry needs

**Decision timeline:**
- Year 1-2: Explore analytical chemistry
- Year 3: Decide if M.Sc (Analytical) route

**At age {age}, you have time. Experiment without pressure!**

Write 200-250 words. Encouraging. Gemini.`,
      },
    },
    aiModelPreference: 'gemini',
  },

  // Path 4: Teaching Path
  {
    id: 'chemistry_teaching',
    title: 'Teaching Path',
    icon: '👨‍🏫',
    gradient: 'from-yellow-500 to-orange-600',
    slides: {
      slide1: {
        title: 'Chemistry Teaching Career',
        promptTemplate: `Explain teaching career options to Year 1 B.Sc Chemistry student (age {year}).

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

**3. Online Educator/Content Creator:**
- Need: B.Sc (if you're good at teaching)
- Salary: ₹30k-2L+/month (varies widely)
- Pros: High earning potential if you're good
- Cons: High stress, long hours, competitive

**Reality:** Teaching is respectable and fulfilling if you enjoy explaining.

Write 200-250 words. Gemini.`,
      },
      slide2: {
        title: 'Is Teaching for You?',
        promptTemplate: `Help Year 1 student figure out if teaching suits them.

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
- Make YouTube videos explaining chemistry
- Tutor school students part-time
- Watch how you feel - energized or drained?

**Career fact:** Good teachers are HIGHLY respected in India (and needed!).

Write 200-250 words. Self-assessment style. Gemini.`,
      },
      slide3: {
        title: 'Career Progression',
        promptTemplate: `Map career progression in teaching for chemistry graduate.

**Timeline example:**

**Age {age} (Now):** B.Sc Year 1

**Age {age_plus_3}:** Graduate, do B.Ed (if school teaching)

**Age {age_plus_5} (Early career):**
- Junior teacher: ₹30-40k/month
- Building reputation, learning pedagogy

**Age {age_plus_8} (Mid-career):**
- Experienced teacher: ₹50-80k/month
- Known for good results, students seek you

**Age {age_plus_10} (Senior):**
- Senior teacher/HOD: ₹80k-1.5L/month
- Or: Started own coaching (₹1-3L/month if successful)

**Ceiling:** Top coaching teachers earn ₹2-5L/month, but that's top 1%. Most earn ₹50k-1L.

**Comparison:** Lower than pharma/tech (₹20-30 LPA), but better work-life balance.

Write 200-250 words. Timeline-focused. Gemini.`,
      },
      slide4: {
        title: 'The Reality',
        promptTemplate: `Give realistic picture of teaching career to Year 1 student.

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
- Can you accept ₹60-80k salary when pharma friends earn ₹20 LPA?
- If yes (and you love teaching), go for it!

Write 200-250 words. Honest but fair. Gemini.`,
      },
      slide5: {
        title: 'Year 1 Exploration',
        promptTemplate: `Give Year 1 student ways to explore teaching NOW.

**Try these (low commitment):**
1. **Teach juniors:** Offer free help in chemistry to Year 1/12th students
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

**At age {age}, you have time. Experiment without pressure!**

Write 200-250 words. Encouraging. Gemini.`,
      },
    },
    aiModelPreference: 'gemini',
  },

  // Path 5: Data Science Pivot Path
  {
    id: 'chemistry_data_science',
    title: 'Data Science Pivot Path',
    icon: '💻',
    gradient: 'from-pink-500 to-red-600',
    slides: {
      slide1: {
        title: 'Chemistry + Data Science',
        promptTemplate: `Explain to Year 1 B.Sc Chemistry student (age {year}) how chemistry degree opens data science doors.

**Chemistry + Data Science paths:**

**1. Computational Chemistry:**
- Use software and algorithms to model reactions
- Drug design, materials prediction
- Salary: ₹8-15 LPA (entry), ₹20-40 LPA (experienced)

**2. Data Science (Chemistry Domain):**
- Apply ML/AI to chemical data
- Drug discovery, process optimization
- Salary: ₹6-12 LPA (entry), ₹15-35 LPA (experienced)

**3. Cheminformatics:**
- Bridge chemistry and computer science
- Drug discovery, materials design
- Salary: ₹7-14 LPA (entry), ₹18-40 LPA (experienced)

**Key insight:** Chemistry knowledge + Coding = High demand niche!

Write 200-250 words. Expansive, encouraging. Gemini.`,
      },
      slide2: {
        title: 'Why Chemistry Grads Pivot',
        promptTemplate: `Explain why many chemistry students pivot to data science.

**Honest reasons students pivot:**

**1. Financial pressure:**
- PhD takes 10 years, low stipend
- Family needs money sooner
- Data Science pays faster

**2. Interest evolution:**
- Love chemistry concepts, but discover coding
- Enjoy problem-solving with algorithms
- Both are valid!

**3. Competitive reality:**
- Only 15% succeed in research path
- Better odds in tech/data science

**4. Lifestyle preferences:**
- Want work-life balance (PhD is intense)
- Want to work remotely
- Want financial freedom faster

**Important:** Pivoting is NOT failure!
- Many successful people have chemistry background
- Skills are transferable
- Chemistry teaches problem-solving (applies anywhere)

**At age {age}, it's normal to not know. Stay open-minded.**

Write 200-250 words. Non-judgmental. Gemini.`,
      },
      slide3: {
        title: 'Skill Building for Pivot',
        promptTemplate: `Tell Year 1 student what skills help if they pivot later.

**Universal skills (help ANY career):**

**1. Coding:**
- Python, R, SQL
- Helps: Data science, computational chemistry, tech industry
- Start NOW (free on YouTube/Coursera)

**2. Data analysis:**
- Statistics, Excel, SQL
- Helps: Any analytical role
- Projects: Analyze chemical data sets

**3. Chemistry fundamentals:**
- Strong basics help computational chemistry
- Domain knowledge is your differentiator

**Smart strategy:**
- Build strong chemistry fundamentals (don't neglect core!)
- Add complementary skills (coding, data analysis)
- This gives you OPTIONS in Year 3

**At {age}, versatility > specialization.**

Write 200-250 words. Practical. Gemini.`,
      },
      slide4: {
        title: 'Success Stories',
        promptTemplate: `Share inspiring examples of chemistry graduates who succeeded in data science.

**Real examples:**

**1. Computational chemists everywhere:**
- Chemistry PhDs dominate drug design software
- Schrodinger, Dassault Systèmes, etc.

**2. Data scientists in pharma:**
- Chemistry grads excel in ML/AI for drug discovery
- Domain knowledge is huge advantage

**3. Cheminformatics specialists:**
- Bridge chemistry and computer science
- High demand, good salaries

**Key pattern:**
- Chemistry teaches you to THINK
- Coding teaches you to BUILD
- Together = Powerful combination

**Your chemistry degree is an ASSET, not a limitation!**

At age {age}, don't see chemistry as narrow. It's a launchpad.

Write 200-250 words. Inspiring. Gemini.`,
      },
      slide5: {
        title: 'Year 1 Strategy',
        promptTemplate: `Give Year 1 student strategy to keep future options open.

**Smart Year 1 approach:**

**1. Excel in core chemistry:**
- Strong fundamentals help ALL paths
- Don't neglect your major!

**2. Learn complementary skills:**
- Python (for data science/computational chemistry)
- Basic statistics
- Data analysis basics

**3. Explore broadly:**
- Try different things: labs, coding, projects
- See what energizes you
- No commitment needed yet

**4. Build portfolio:**
- GitHub projects (chemistry + coding)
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

**At {age}, having options is more important than having clarity.**

Write 200-250 words. Strategic. Gemini.`,
      },
    },
    aiModelPreference: 'gemini',
  },
];


