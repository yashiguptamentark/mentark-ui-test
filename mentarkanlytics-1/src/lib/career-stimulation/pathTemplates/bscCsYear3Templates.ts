/**
 * B.SC COMPUTER SCIENCE YEAR 3 PATH TEMPLATES
 * 
 * Phase: PLACEMENT & FINAL CAREER DECISIONS
 * Student Age: 20-21
 * Mindset: Placement season, job offers, final career decisions
 * Pressure: VERY HIGH (immediate placement decisions)
 * 
 * Strategy: Mixed AI models (GPT-4o for critical decisions, Gemini for support)
 * Cost per student: ~$0.15-0.20 (5 paths × $0.03-0.04)
 * 
 * Focus: Placement readiness, interview performance, offer evaluation, career commitment, specialization finalization
 */

import { PathTemplate } from '../bscMathPathGenerator';

export const bscCsYear3Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: PLACEMENT & JOB PATH - SOFTWARE ENGINEERING
  // ===========================================================================
  {
    id: 'placement_software_engineering_y3',
    title: 'Placement & Software Engineering',
    name: 'The Placement Path',
    icon: '💼',
    gradient: 'from-blue-500 to-indigo-600',
    description: 'Backend/Systems Engineer → Senior Engineer → Tech Lead. Secure placement, ₹10-50 LPA.',
    aiModelPreference: 'gpt4o', // Year 3 is decision-critical
    
    slides: {
      slide1: {
        heading: 'Your Placement Journey Starts Now',
        subheading: 'Software Engineering Placement Path',
        aiPrompt: `You're a career counselor talking to a Year 3 B.Sc Computer Science student (age {{AGE}}) actively preparing for placement in software engineering roles.

Give them a focused, realistic overview of software engineering placement in India, specifically for Year 3 students entering placement season.

**Cover:**
1. **Placement timeline:** Year 3 (Aug-Oct) is placement season - companies visit campus, off-campus applications ongoing
2. **Entry salaries:** ₹8-15 LPA (campus) to ₹15-30 LPA (off-campus/FAANG) for software engineering roles
3. **What software engineers do:** Build backend systems, APIs, databases, microservices, scalable infrastructure
4. **Target companies:** FAANG, product companies (Flipkart, Swiggy, Razorpay), fintech, startups, IT services
5. **Success factors:** Strong DSA, system design, coding skills, portfolio, interview performance

**Student context:**
- Placement readiness: {{PLACEMENT_READINESS_SCORE}}% ({{PLACEMENT_READINESS_BAND}})
- Interview performance: {{INTERVIEW_PERFORMANCE_SCORE}}% ({{INTERVIEW_PERFORMANCE_BAND}})
- Job search strategy: {{JOB_SEARCH_STRATEGY_SCORE}}% ({{JOB_SEARCH_STRATEGY_BAND}})
- Overall placement readiness: {{OVERALL_PLACEMENT_READINESS}}% ({{OVERALL_PLACEMENT_BAND}})
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}

**Tone:** Direct, realistic, supportive. "Placement season is here. Focus on your strengths, prepare well, and make informed decisions."

Write 250-300 words. Use GPT-4o's analytical, decisive style.`,
        
        stats: [
          { label: 'Placement Season', value: 'Aug-Oct', icon: '📅' },
          { label: 'Entry Salary', value: '₹8-30 LPA', icon: '💰' },
          { label: 'Success Rate', value: '70-85%', icon: '🎯' },
          { label: 'Readiness', value: '{{OVERALL_PLACEMENT_BAND}}', icon: '📊' }
        ],
      },
      
      slide2: {
        heading: 'Interview Performance & Readiness',
        subheading: 'Where you stand and what matters',
        aiPrompt: `Explain interview performance and readiness for software engineering placement, helping Year 3 student understand their current position.

**Interview performance analysis:**
- **Coding rounds:** {{CODING_INTERVIEW_READINESS}} - critical for software engineering roles (arrays, strings, trees, graphs, DP)
- **System design:** {{SYSTEM_DESIGN_READINESS}} - important for senior roles (scalability, databases, microservices)
- **Behavioral rounds:** How well you communicate, problem-solving approach, cultural fit
- **Overall performance:** {{INTERVIEW_PERFORMANCE_SCORE}}% ({{INTERVIEW_PERFORMANCE_BAND}})

**What companies look for:**
1. **Strong DSA skills:** 200+ LeetCode problems, clean code, time/space complexity understanding
2. **System design basics:** Load balancing, caching, databases, APIs (even for entry roles)
3. **Projects:** 2-3 good projects on GitHub (backend systems, APIs, databases)
4. **Communication:** Clear explanation of approach, problem-solving thinking
5. **Cultural fit:** Collaboration, learning attitude, work ethics

**Your readiness:**
- Coding interview: {{CODING_INTERVIEW_READINESS}}
- System design: {{SYSTEM_DESIGN_READINESS}}
- Portfolio: {{PORTFOLIO_STRENGTH}}
- Interview rounds cleared: {{INTERVIEW_ROUNDS_CLEARED}}

**Reality check:**
- Top companies (FAANG): 5-10% placement rate (extremely competitive)
- Good product companies: 20-30% placement rate (competitive)
- Standard companies: 70-80% placement rate (achievable with preparation)

**Key message:** Your interview performance ({{INTERVIEW_PERFORMANCE_BAND}}) indicates your placement readiness. Focus on coding rounds (most critical) and system design (differentiator).

Write 250-300 words. Practical, honest. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Focus on coding rounds (most critical) and system design (differentiator). Interview performance is key for placement success."
        }
      },
      
      slide3: {
        heading: 'Job Search Strategy & Targeting',
        subheading: 'Strategic approach to placement',
        aiPrompt: `Discuss job search strategy and company targeting for Year 3 placement season, helping student optimize their approach.

**Job search strategy:**
- **Campus placements:** Primary channel - companies visit campus (Aug-Oct), high placement rate, standard salaries
- **Off-campus applications:** Secondary channel - direct applications, higher salaries, competitive
- **Networking:** Alumni, referrals, LinkedIn connections - can help with referrals
- **Application volume:** {{JOB_SEARCH_STRATEGY_SCORE}}% ({{JOB_SEARCH_STRATEGY_BAND}}) - strategic vs volume approach

**Company targeting tiers:**
1. **Tier 1 (FAANG/product):** Highest salaries (₹15-30 LPA), competitive (5-10% success), focus on DSA + system design
2. **Tier 2 (Product companies):** Good salaries (₹10-20 LPA), competitive (20-30% success), balance skills
3. **Tier 3 (IT services/startups):** Standard salaries (₹8-15 LPA), achievable (70-80% success), solid fundamentals

**Your strategy:**
- Job search effectiveness: {{JOB_SEARCH_STRATEGY_BAND}}
- Placement readiness: {{PLACEMENT_READINESS_BAND}}
- Recommended approach: Based on readiness ({{OVERALL_PLACEMENT_BAND}})

**Strategic recommendations:**
- **If readiness is "ready":** Target Tier 1 companies, focus on FAANG/product companies, prepare intensively
- **If readiness is "almost-ready":** Mix Tier 1 and Tier 2, apply widely, prepare well
- **If readiness is "getting-ready":** Focus on Tier 2 and Tier 3, build skills, secure placement first
- **If readiness is "needs-work":** Focus on Tier 3, intensive preparation, secure any placement

**Action items:**
1. Apply to companies matching your readiness level
2. Prepare for coding interviews (DSA, LeetCode)
3. Practice system design (even basics help)
4. Build/refine portfolio projects
5. Practice behavioral interviews

**Key message:** Strategic targeting based on your readiness ({{OVERALL_PLACEMENT_BAND}}) increases success rate. Balance ambition with reality.

Write 250-300 words. Strategic, actionable. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "Balance ambition with reality. Target companies matching your readiness level ({{OVERALL_PLACEMENT_BAND}}) for best success rate."
        }
      },
      
      slide4: {
        heading: 'Offer Evaluation & Decision Making',
        subheading: 'Making the right choice',
        aiPrompt: `Guide Year 3 student on evaluating job offers and making placement decisions, helping them choose wisely.

**Offer evaluation framework:**
- **Salary & compensation:** ₹8-30 LPA range (campus vs off-campus), consider CTC vs take-home, bonuses, stock options
- **Company & role:** Product company vs IT services, backend vs full-stack, growth opportunities
- **Location & lifestyle:** Metro cities (higher cost, more opportunities) vs tier-2 cities (lower cost, fewer opportunities)
- **Career growth:** Learning opportunities, mentorship, promotion path, skill development
- **Financial decisions:** Loan burden, family expectations, financial independence urgency

**Your evaluation readiness:**
- Offer evaluation clarity: {{OFFER_EVALUATION_READINESS}}% ({{OFFER_EVALUATION_BAND}})
- Financial decision clarity: {{FINANCIAL_DECISION_CLARITY}}% ({{FINANCIAL_DECISION_BAND}})
- Offers received: {{JOB_OFFERS_RECEIVED}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}

**Decision factors (prioritize based on your situation):**
1. **If financial pressure is HIGH:** Prioritize salary, secure placement quickly, accept good offer
2. **If financial pressure is LOW:** Prioritize role/growth, consider multiple offers, negotiate
3. **If career commitment is HIGH:** Prioritize learning/growth, accept best learning opportunity
4. **If uncertain:** Prioritize security, accept reasonable offer, plan for future growth

**Negotiation tips:**
- Research market salaries (Levels.fyi, Glassdoor, peer data)
- Leverage multiple offers (if available)
- Negotiate respectfully (salary, joining bonus, stock options)
- Consider long-term growth over short-term salary

**Decision timeline:**
- Placement season: Aug-Oct (companies offer during this period)
- Decision window: 1-2 weeks typically (may vary)
- Consider: Don't wait too long, but don't rush either

**Key message:** Evaluate offers based on your priorities (financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}, career commitment: {{CAREER_COMMITMENT_BAND}}). Make informed decisions, but don't overthink.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: "Evaluate offers based on your priorities (financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}, career commitment: {{CAREER_COMMITMENT_BAND}}). Make informed decisions."
        }
      },
      
      slide5: {
        heading: 'Success Roadmap: 5-10 Years Ahead',
        subheading: 'Your software engineering career journey',
        aiPrompt: `Paint realistic picture of software engineering career from Year 3 placement to 5-10 years later, helping student visualize their future.

**Career timeline:**
- **Year 3 (Now):** Placement season - secure software engineering role (₹8-30 LPA entry)
- **Year 1-2 (0-2 years exp):** Junior Software Engineer - learn production systems, scale, collaboration, ₹10-25 LPA
- **Year 3-5 (2-4 years exp):** Mid-level Engineer - design systems, lead projects, mentorship, ₹20-40 LPA
- **Year 5-7 (4-6 years exp):** Senior Engineer - system architecture, tech leadership, team leadership, ₹35-60 LPA
- **Year 7-10 (6-9 years exp):** Tech Lead/Architect - strategic work, cross-functional leadership, ₹60-100+ LPA

**Salary progression (realistic):**
- Year 1: ₹8-30 LPA (entry, varies by company)
- Year 2-3: ₹15-35 LPA (promotion/move, 30-50% increase common)
- Year 4-5: ₹25-50 LPA (senior, 40-60% increase)
- Year 6-8: ₹40-80 LPA (tech lead, 50-70% increase)
- Year 8+: ₹60-120+ LPA (principal/architect, or move to better company)

**Skills progression:**
- **Year 1-2:** Production code, systems, scale, collaboration, debugging
- **Year 2-4:** System design, leading projects, mentorship, architecture basics
- **Year 4-6:** Architecture, tech decisions, team leadership, strategic thinking
- **Year 6+:** Strategic work, cross-functional leadership, technical vision

**Career paths:**
- **Individual contributor:** Senior → Staff → Principal Engineer (deep technical)
- **Technical leadership:** Tech Lead → Engineering Manager → Director (people + tech)
- **Architecture:** Senior Engineer → Architect → Principal Architect (systems design)
- **Entrepreneurship:** Engineer → Tech Lead → Co-founder/CTO (startups)

**Reality:**
- Top performers (10-20%): Fast growth, high salaries, leadership roles
- Average performers (60-70%): Steady growth, good salaries, technical roles
- Others (10-20%): Slower growth, standard salaries, may pivot

**Your positioning:**
- Placement readiness: {{OVERALL_PLACEMENT_BAND}} (indicates starting position)
- Career commitment: {{CAREER_COMMITMENT_BAND}} (indicates long-term potential)
- Specialization: {{SPECIALIZATION_CHOICE}} (indicates focus area)

**Key message:** Your placement ({{OVERALL_PLACEMENT_BAND}}) determines starting position, but long-term growth depends on continuous learning, skills, and career commitment ({{CAREER_COMMITMENT_BAND}}).

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Your placement readiness ({{OVERALL_PLACEMENT_BAND}}) determines your starting position. Long-term growth depends on continuous learning and career commitment ({{CAREER_COMMITMENT_BAND}}).'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 2: PLACEMENT & JOB PATH - AI/ML/DATA SCIENCE
  // ===========================================================================
  {
    id: 'placement_ai_ml_data_science_y3',
    title: 'Placement & AI/ML/Data Science',
    name: 'The AI Path',
    icon: '🤖',
    gradient: 'from-purple-500 to-pink-600',
    description: 'ML Engineer → Data Scientist → Research Scientist. Secure AI/ML placement, ₹12-40 LPA.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'AI/ML/Data Science Placement Path',
        subheading: 'The AI revolution in placement',
        aiPrompt: `You're a career counselor talking to a Year 3 B.Sc Computer Science student (age {{AGE}}) interested in AI/ML/Data Science placement.

Give them a focused overview of AI/ML/Data Science placement in India, specifically for Year 3 students entering placement season.

**Cover:**
1. **Placement timeline:** Year 3 (Aug-Oct) - AI/ML roles are competitive, fewer openings than software engineering
2. **Entry salaries:** ₹12-25 LPA (campus) to ₹20-40 LPA (off-campus/FAANG) for ML/Data Science roles
3. **What ML engineers do:** Build ML models, data pipelines, feature engineering, model deployment, research
4. **Target companies:** FAANG (Google AI, Amazon ML), product companies (Flipkart ML, Swiggy Data), fintech, edtech, startups
5. **Success factors:** Strong ML fundamentals, projects, math/statistics, coding skills, interview performance

**Student context:**
- Placement readiness: {{PLACEMENT_READINESS_SCORE}}% ({{PLACEMENT_READINESS_BAND}})
- Interview performance: {{INTERVIEW_PERFORMANCE_SCORE}}% ({{INTERVIEW_PERFORMANCE_BAND}})
- Specialization: {{SPECIALIZATION_CHOICE}}
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}

**Tone:** Realistic, encouraging. "AI/ML placement is competitive but rewarding. Focus on fundamentals and projects."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'Placement Season', value: 'Aug-Oct', icon: '📅' },
          { label: 'Entry Salary', value: '₹12-40 LPA', icon: '💰' },
          { label: 'Success Rate', value: '40-60%', icon: '🎯' },
          { label: 'Competition', value: 'High', icon: '🔥' }
        ],
      },
      
      slide2: {
        heading: 'AI/ML Interview Readiness',
        subheading: 'ML fundamentals and projects',
        aiPrompt: `Explain AI/ML interview readiness and what companies look for in ML/Data Science candidates.

**AI/ML interview structure:**
1. **Coding rounds (DSA):** Standard LeetCode problems (arrays, strings, DP) - same as software engineering
2. **ML fundamentals:** Algorithms (linear regression, logistic regression, decision trees, neural networks), math (linear algebra, calculus, statistics)
3. **ML system design:** Model training pipeline, feature engineering, model deployment, scalability
4. **Projects:** ML projects on GitHub (recommendation systems, classification, NLP, computer vision)
5. **Behavioral rounds:** Problem-solving approach, communication, technical discussions

**What companies look for:**
- **Strong fundamentals:** ML algorithms, math (linear algebra, statistics), coding skills
- **Projects:** 2-3 good ML projects (real-world problems, clean code, documentation)
- **Experience:** Internships, research projects, Kaggle competitions (even participation helps)
- **Communication:** Clear explanation of ML concepts, model choices, trade-offs

**Your readiness:**
- Coding interview: {{CODING_INTERVIEW_READINESS}}
- System design: {{SYSTEM_DESIGN_READINESS}}
- Portfolio: {{PORTFOLIO_STRENGTH}}
- Specialization: {{SPECIALIZATION_CHOICE}} ({{SPECIALIZATION_FINALIZATION_BAND}})

**Reality check:**
- AI/ML roles: 40-60% placement rate (more competitive than software engineering)
- FAANG AI/ML: 5-8% placement rate (extremely competitive, prefer M.Tech/PhD)
- Product companies: 15-25% placement rate (competitive, prefer strong projects)
- Startups: 30-50% placement rate (achievable with good projects)

**Key message:** AI/ML placement requires strong fundamentals (ML algorithms, math) and projects. Your specialization ({{SPECIALIZATION_CHOICE}}) and portfolio ({{PORTFOLIO_STRENGTH}}) matter.

Write 250-300 words. Technical, realistic. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "AI/ML placement requires strong fundamentals (ML algorithms, math) and projects. Focus on ML fundamentals and portfolio projects."
        }
      },
      
      slide3: {
        heading: 'M.Tech vs Job: AI/ML Path',
        subheading: 'The higher studies decision',
        aiPrompt: `Discuss the M.Tech vs Job decision specifically for AI/ML path, helping Year 3 student make informed choice.

**Job Path (This Path):**
**Pros:**
- Start earning early (₹12-40 LPA entry for ML roles)
- Learn industry ML (production systems, real problems)
- Faster career growth (if you're good, senior in 6-8 years)
- No financial burden (earn while learning)

**Cons:**
- Harder to get research roles (companies prefer M.Tech/PhD for research)
- May end up in applied ML (not research ML)
- Less deep theoretical foundation

**M.Tech Path:**
**Pros:**
- Deep ML foundation (advanced algorithms, research methods)
- Better for research roles (Research Scientist, PhD)
- Stronger theoretical background
- Better network (researchers, professors)

**Cons:**
- 2-3 more years (opportunity cost: ₹30-60 LPA × 2-3 years)
- Financial burden (stipend only: ₹35k/month)
- Still need interview prep (M.Tech doesn't guarantee job)

**Student context:**
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- M.Tech consideration: {{MTECH_CONSIDERATION}}
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Specialization: {{SPECIALIZATION_CHOICE}}

**Recommendation logic:**
- **Job if:** Want applied ML, financial pressure HIGH, okay with production ML (not research)
- **M.Tech if:** Want research ML, interested in PhD, financial pressure LOW, want deep knowledge

**For AI/ML:** Job path is viable for applied ML roles, but M.Tech helps for research roles. Most FAANG AI/ML engineers have M.Tech/PhD.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "For AI/ML research roles, M.Tech is strongly recommended. Job path is viable for applied ML roles. Your recommendation: {{MTECH_JOB_RECOMMENDATION}}"
        }
      },
      
      slide4: {
        heading: 'Year 3 Action Plan: AI/ML Placement',
        subheading: 'Immediate actions for placement',
        aiPrompt: `Give Year 3 student concrete action items for AI/ML placement preparation.

**Immediate actions (this semester):**
1. **Strengthen ML fundamentals:** Review ML algorithms (linear regression, logistic regression, decision trees, neural networks), math (linear algebra, statistics)
2. **Build ML projects:** 2-3 good projects on GitHub (recommendation systems, classification, NLP, computer vision) - real-world problems, clean code
3. **Practice coding:** LeetCode (200+ problems) - same as software engineering, coding rounds are standard
4. **ML system design:** Learn model training pipeline, feature engineering, model deployment (even basics help)
5. **Prepare ML interviews:** Practice explaining ML concepts, model choices, trade-offs

**Skills to master:**
- **ML algorithms:** Linear regression, logistic regression, decision trees, neural networks, clustering
- **Math:** Linear algebra, calculus, statistics, probability
- **Coding:** Python (pandas, numpy, scikit-learn, TensorFlow/PyTorch), SQL
- **Projects:** Real-world ML problems (recommendation, classification, NLP, computer vision)

**Interview prep timeline:**
- **Now (Year 3):** Strengthen fundamentals, build projects, practice coding
- **Aug-Oct (Placement season):** Apply to companies, interview prep, mock interviews
- **Placement offers:** Evaluate offers, negotiate, decide

**Portfolio projects:**
- 2-3 ML projects on GitHub (clean code, documentation, real-world problems)
- Kaggle competitions (even participation helps)
- Research projects (if available)
- Internships (if available)

**Student's positioning:**
- Placement readiness: {{PLACEMENT_READINESS_BAND}}
- Specialization: {{SPECIALIZATION_CHOICE}} ({{SPECIALIZATION_FINALIZATION_BAND}})
- Portfolio: {{PORTFOLIO_STRENGTH}}

**Reality check:** AI/ML placement is competitive (40-60% success rate). Strong fundamentals (ML algorithms, math) and projects matter most. Start NOW.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'AI/ML placement is competitive. Focus on ML fundamentals, projects, and coding skills. Your placement readiness: {{PLACEMENT_READINESS_BAND}}'
        }
      },
      
      slide5: {
        heading: 'AI/ML Career Journey: 5-10 Years',
        subheading: 'Your AI/ML career roadmap',
        aiPrompt: `Paint realistic picture of AI/ML career from Year 3 placement to 5-10 years later.

**Career timeline:**
- **Year 3 (Now):** Placement season - secure ML/Data Science role (₹12-40 LPA entry)
- **Year 1-2 (0-2 years exp):** ML Engineer - learn production ML, model deployment, ₹15-30 LPA
- **Year 3-5 (2-4 years exp):** Senior ML Engineer - design ML systems, lead projects, ₹30-50 LPA
- **Year 5-7 (4-6 years exp):** ML Lead/Research Scientist - ML strategy, team leadership, ₹50-80 LPA
- **Year 7-10 (6-9 years exp):** Principal ML Engineer/Research Scientist - strategic ML, cross-functional leadership, ₹80-120+ LPA

**Salary progression:**
- Year 1: ₹12-40 LPA (entry, varies by company)
- Year 2-3: ₹20-45 LPA (promotion/move)
- Year 4-5: ₹35-60 LPA (senior)
- Year 6-8: ₹50-90 LPA (ML lead)
- Year 8+: ₹70-130+ LPA (principal/research scientist)

**Skills progression:**
- **Year 1-2:** Production ML, model deployment, feature engineering, data pipelines
- **Year 2-4:** ML system design, leading ML projects, model optimization, research basics
- **Year 4-6:** ML strategy, team leadership, research, technical vision
- **Year 6+:** Strategic ML, cross-functional leadership, research publications

**Career paths:**
- **Applied ML:** ML Engineer → Senior ML Engineer → ML Lead (production ML)
- **Research ML:** Research Scientist → Senior Research Scientist → Principal Research Scientist (requires M.Tech/PhD)
- **Management:** ML Engineer → ML Lead → Engineering Manager (people + tech)

**Reality:**
- Applied ML (70%): Steady growth, good salaries, production ML
- Research ML (20%): Requires M.Tech/PhD, higher salaries, research work
- Management (10%): Leadership roles, people management

**Your positioning:**
- Placement readiness: {{OVERALL_PLACEMENT_BAND}}
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- Specialization: {{SPECIALIZATION_CHOICE}}

**Key message:** Your AI/ML career starts with placement ({{OVERALL_PLACEMENT_BAND}}). Long-term growth depends on continuous learning, research (if M.Tech), and career commitment ({{CAREER_COMMITMENT_BAND}}).

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Your AI/ML career starts with placement ({{OVERALL_PLACEMENT_BAND}}). Long-term growth depends on continuous learning and career commitment ({{CAREER_COMMITMENT_BAND}}).'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 3: M.TECH / RESEARCH PATH (Higher Studies)
  // ===========================================================================
  {
    id: 'mtech_research_path_y3',
    title: 'M.Tech / Research',
    name: 'The Scholar Path',
    icon: '🎓',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'M.Tech → Research Scientist → PhD (optional). Deep technical work, ₹35k-1.5L/month.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'M.Tech & Research Path for Year 3',
        subheading: 'Higher studies decision',
        aiPrompt: `You're a career counselor talking to a Year 3 B.Sc Computer Science student (age {{AGE}}) considering M.Tech and research path.

Give them a focused overview of M.Tech/research path in India, specifically for Year 3 students making the decision now.

**Cover:**
1. **M.Tech timeline:** GATE exam (Feb Year 3), M.Tech admission (Apr-Jun), 2-year program (Year 4-5)
2. **Entry salaries after M.Tech:** ₹20-35 LPA (industry) to ₹35k/month (PhD stipend) to ₹1.2-1.5L/month (Professor)
3. **What researchers do:** Read papers, propose new methods, run experiments, write papers, present at conferences, teach (if academia)
4. **Workplaces:** IITs, IIITs, IISc, research labs (Microsoft Research, Google Research), industry research labs
5. **Success factors:** Strong fundamentals, research interest, GATE score, financial feasibility

**Student context:**
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- M.Tech consideration: {{MTECH_CONSIDERATION}}
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Specialization: {{SPECIALIZATION_CHOICE}}

**Tone:** Analytical, realistic. "M.Tech/research is intellectually rewarding but financially challenging. Year 3 is decision time."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'M.Tech Duration', value: '2 yrs', icon: '⏰' },
          { label: 'Stipend', value: '₹35k/mo', icon: '💰' },
          { label: 'Professor Salary', value: '₹1.2-1.5L/mo', icon: '🎯' },
          { label: 'Success Rate', value: '25-30%', icon: '📊' }
        ],
      },
      
      slide2: {
        heading: 'M.Tech vs Job: Final Decision',
        subheading: 'Making the right choice',
        aiPrompt: `Discuss the M.Tech vs Job decision for Year 3 students, helping them make informed choice.

**M.Tech Path (This Path):**
**Why M.Tech helps:**
- **Deep knowledge:** Advanced algorithms, systems theory, ML theory, research methods (hard to learn on job)
- **Research experience:** Papers, research projects, publications (valuable for industry too)
- **Better roles:** Research scientist, specialized engineer (companies prefer M.Tech for research roles)
- **PhD option:** Easier to pursue PhD later (if interested)
- **Network:** Connect with researchers, professors, industry experts
- **Stipend:** ₹35k/month (covers expenses, not savings)

**Job Path:**
**Why job path is harder for research:**
- Harder to get research roles (companies prefer M.Tech/PhD for research)
- Self-learning research is very difficult (theory is hard to learn alone)
- Less research experience (harder to move to research later)
- May end up in software engineering (not research)

**Student context:**
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- M.Tech consideration: {{MTECH_CONSIDERATION}}

**Recommendation logic:**
- **M.Tech if:** Want research, interested in deep CS, financial pressure LOW, want research roles, interested in PhD
- **Job if:** Financial pressure HIGH, practical-focused, okay with software engineering (not research)

**For research:** M.Tech is strongly recommended. Job path is viable for software engineering but not for research.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "For research/academia, M.Tech is strongly recommended. Job path is viable for software engineering but not research. Your recommendation: {{MTECH_JOB_RECOMMENDATION}}"
        }
      },
      
      slide3: {
        heading: 'Year 3 Action Plan: M.Tech Preparation',
        subheading: 'GATE prep and applications',
        aiPrompt: `Give Year 3 student concrete action items for M.Tech preparation and GATE exam.

**Immediate actions (this semester):**
1. **GATE preparation:** Start intensive GATE prep (if targeting IITs) OR prepare for specific entrance exams (IIITs, IISc)
2. **Build strong fundamentals:** Algorithms, data structures, mathematics (linear algebra, calculus, discrete math) - GATE focuses on fundamentals
3. **Research projects:** Try research projects with professors, implement algorithms from papers, explore research areas
4. **Read papers:** Start with survey papers, blog posts, then actual papers (don't worry if you don't understand everything)
5. **Academic performance:** Maintain good GPA (GATE + GPA matter for M.Tech admission)

**Skills to develop:**
- **Mathematics:** Linear algebra, calculus, probability, statistics, discrete math (critical for research)
- **Algorithms:** Deep understanding (GATE focuses heavily on algorithms)
- **Theory:** Computational complexity, graph theory, systems theory
- **Research skills:** Reading papers, implementing algorithms, writing technical content

**GATE preparation timeline:**
- **Now (Year 3):** Intensive GATE prep, build fundamentals, research projects
- **Feb (Year 3):** GATE exam
- **Mar-Apr (Year 3):** M.Tech applications, interviews (if applicable)
- **May-Jun (Year 3):** Results, admission decisions
- **Year 4-5:** M.Tech program

**Research areas to explore:**
- **Algorithms:** Design and analysis of algorithms
- **Machine Learning:** ML theory, deep learning, research methods
- **Systems:** Distributed systems, operating systems, databases
- **Security:** Cryptography, network security, cybersecurity

**Student's positioning:**
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}

**Reality check:** M.Tech admission is competitive (25-30% success rate for top institutes). Strong fundamentals (algorithms, math) and GATE score matter most. Start NOW.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'M.Tech admission is competitive. Focus on GATE prep, fundamentals, and research projects. Your career commitment: {{CAREER_COMMITMENT_BAND}}'
        }
      },
      
      slide4: {
        heading: 'Financial Considerations',
        subheading: 'The cost-benefit analysis',
        aiPrompt: `Discuss financial considerations for M.Tech path, helping Year 3 student understand costs and benefits.

**Financial considerations:**
- **M.Tech costs:** 2-year program (opportunity cost: ₹30-60 LPA × 2 years = ₹60-120L lost), tuition fees (varies by institute), living expenses
- **M.Tech benefits:** Stipend (₹35k/month covers expenses), deeper knowledge, better research roles, PhD option
- **Job path comparison:** Start earning immediately (₹8-30 LPA), learn on job, no tuition costs
- **Long-term:** M.Tech leads to research roles (₹20-35 LPA entry) or PhD (₹35k/month stipend, ₹1.2-1.5L/month professor)

**Financial decision:**
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Financial decision clarity: {{FINANCIAL_DECISION_CLARITY}}% ({{FINANCIAL_DECISION_BAND}})

**Decision factors:**
1. **If financial pressure is HIGH:** Job path may be better (earn immediately, no opportunity cost)
2. **If financial pressure is LOW:** M.Tech path is viable (stipend covers expenses, long-term benefits)
3. **If career commitment is HIGH:** M.Tech path makes sense (research interest, long-term career)
4. **If uncertain:** Consider job path first, M.Tech later (if still interested)

**Financial planning:**
- **Scholarships:** Explore scholarships, teaching assistantships, research assistantships
- **Loans:** Consider education loans (if needed), repayment after M.Tech
- **Part-time work:** Consider part-time work during M.Tech (if allowed)
- **Family support:** Discuss with family, understand expectations

**Key message:** Financial considerations matter. Your financial pressure ({{FINANCIAL_PRESSURE_LEVEL}}) and decision clarity ({{FINANCIAL_DECISION_BAND}}) should inform your choice.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "Financial considerations matter. Your financial pressure ({{FINANCIAL_PRESSURE_LEVEL}}) should inform your M.Tech vs Job decision."
        }
      },
      
      slide5: {
        heading: 'M.Tech Career Journey: 5-10 Years',
        subheading: 'Your research career roadmap',
        aiPrompt: `Paint realistic picture of M.Tech/research career from Year 3 decision to 5-10 years later.

**Career timeline:**
- **Year 3 (Now):** Decision time - choose M.Tech vs Job
- **Year 4-5 (M.Tech):** 2-year M.Tech program (research, papers, projects), ₹35k/month stipend
- **Year 1-2 (After M.Tech):** Research Scientist/ML Engineer (₹20-35 LPA) OR PhD (₹35k/month stipend)
- **Year 3-5 (After M.Tech):** Senior Research Scientist/PhD candidate (₹30-50 LPA OR stipend)
- **Year 5-7 (After M.Tech):** Principal Research Scientist/PhD → Postdoc/Assistant Prof (₹50-80 LPA OR ₹80k/month)
- **Year 7-10 (After M.Tech):** Senior Research Scientist/Professor (₹80-120+ LPA OR ₹1.2-1.5L/month)

**Salary progression (Industry Research):**
- After M.Tech: ₹20-35 LPA (entry, research roles)
- Year 2-3: ₹30-50 LPA (promotion)
- Year 4-5: ₹50-70 LPA (senior)
- Year 6-8: ₹70-100 LPA (principal)
- Year 8+: ₹100-150+ LPA (senior principal)

**Salary progression (Academia):**
- PhD: ₹35k/month (stipend)
- Postdoc: ₹50-70k/month (stipend)
- Assistant Prof: ₹80k-1L/month (starting)
- Associate Prof: ₹1-1.2L/month (mid-career)
- Professor: ₹1.2-1.5L/month (senior)

**Skills progression:**
- **M.Tech:** Deep CS knowledge, research methods, publications
- **PhD (optional):** Advanced research, publications, teaching
- **Career:** Research leadership, publications, industry/academia

**Career paths:**
- **Industry Research:** Research Scientist → Senior Research Scientist → Principal Research Scientist
- **Academia:** PhD → Postdoc → Assistant Prof → Associate Prof → Professor
- **Hybrid:** Research Scientist → Professor → Industry Consultant

**Reality:**
- Industry Research (60%): Good salaries, research work, industry focus
- Academia (30%): Lower salaries initially, teaching, research freedom
- Industry (10%): Software engineering roles (not research)

**Your positioning:**
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- Recommended path: {{MTECH_JOB_RECOMMENDATION}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}

**Key message:** M.Tech path leads to research careers (industry OR academia). Your career commitment ({{CAREER_COMMITMENT_BAND}}) and financial pressure ({{FINANCIAL_PRESSURE_LEVEL}}) should guide your decision.

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'M.Tech path leads to research careers. Your career commitment ({{CAREER_COMMITMENT_BAND}}) and financial pressure ({{FINANCIAL_PRESSURE_LEVEL}}) should guide your decision.'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 4: INTERVIEW PREP & COMPETITIVE POSITIONING
  // ===========================================================================
  {
    id: 'interview_prep_competitive_y3',
    title: 'Interview Prep & Competitive',
    name: 'The Competitive Path',
    icon: '🏆',
    gradient: 'from-yellow-500 to-orange-600',
    description: 'Top-tier placements, FAANG, competitive positioning. ₹15-50 LPA entry.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'Competitive Placement Path',
        subheading: 'Top-tier companies & FAANG',
        aiPrompt: `You're a career counselor talking to a Year 3 B.Sc Computer Science student (age {{AGE}}) interested in top-tier placements (FAANG, product companies).

Give them a focused overview of competitive placement path in India, targeting top companies.

**Cover:**
1. **Target companies:** FAANG (Google, Amazon, Microsoft, Meta), product companies (Flipkart, Swiggy, Razorpay), startups (Ola, Paytm)
2. **Entry salary:** ₹15-30 LPA (FAANG) → ₹30-50 LPA (2-3 years) → ₹50-80 LPA (4-5 years)
3. **Timeline:** Placement season (Year 3, Aug-Oct) - intensive prep NOW
4. **Key requirements:** Strong DSA (300+ LeetCode), system design, competitive programming, projects, communication
5. **Success rate:** 5-10% of CS graduates get FAANG (extremely competitive)

**Student context:**
- Placement readiness: {{PLACEMENT_READINESS_SCORE}}% ({{PLACEMENT_READINESS_BAND}})
- Interview performance: {{INTERVIEW_PERFORMANCE_SCORE}}% ({{INTERVIEW_PERFORMANCE_BAND}})
- Overall placement: {{OVERALL_PLACEMENT_READINESS}}% ({{OVERALL_PLACEMENT_BAND}})
- Career commitment: {{CAREER_COMMITMENT_BAND}}

**Tone:** Direct, competitive. "Top placements are achievable but require intense prep. Year 3 is when you execute."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹15-30 LPA', icon: '💰' },
          { label: 'Success Rate', value: '5-10%', icon: '📊' },
          { label: 'Prep Intensity', value: 'Very High', icon: '🔥' },
          { label: 'Readiness', value: '{{OVERALL_PLACEMENT_BAND}}', icon: '📈' }
        ],
      },
      
      slide2: {
        heading: 'What Top Companies Look For',
        subheading: 'The complete package',
        aiPrompt: `Explain what top companies (FAANG, product companies) look for in Year 3 placement candidates.

**Technical skills (70% weight):**
1. **DSA mastery:** 300+ LeetCode problems (medium-hard), clean code, time/space complexity, problem-solving
2. **System design:** Load balancing, caching, databases, APIs, scalability patterns (even basics help)
3. **Projects:** 2-3 impressive projects on GitHub (backend systems, APIs, databases, deployment)
4. **Competitive programming:** CodeChef 4+ star, CodeForces (helps but not required)

**Soft skills (20% weight):**
1. **Communication:** Clear explanation of approach, problem-solving thinking
2. **Collaboration:** Teamwork, code reviews, design discussions
3. **Learning attitude:** Continuous learning, adaptability, growth mindset

**Differentiators (10% weight):**
1. **Research/Publications:** Papers, research projects (rare for B.Sc, valuable)
2. **Open source:** Contributions to open source projects
3. **Internships:** Previous internships (even at startups help)
4. **Competitions:** Hackathons, coding competitions

**Your positioning:**
- Placement readiness: {{PLACEMENT_READINESS_BAND}}
- Interview performance: {{INTERVIEW_PERFORMANCE_BAND}}
- Coding readiness: {{CODING_INTERVIEW_READINESS}}
- System design: {{SYSTEM_DESIGN_READINESS}}
- Portfolio: {{PORTFOLIO_STRENGTH}}

**Reality check:**
- FAANG: 5-10% placement rate (extremely competitive, requires 300+ LeetCode, system design, strong projects)
- Product companies: 20-30% placement rate (competitive, requires 200+ LeetCode, system design basics, good projects)
- Success factors: DSA mastery (most critical), system design (differentiator), projects (important), communication (must-have)

**Key message:** Top placements require DSA mastery (300+ LeetCode), system design, and strong projects. Your readiness ({{OVERALL_PLACEMENT_BAND}}) indicates your positioning.

Write 250-300 words. Direct, realistic. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "Top placements require DSA mastery (300+ LeetCode), system design, and strong projects. Your readiness: {{OVERALL_PLACEMENT_BAND}}"
        }
      },
      
      slide3: {
        heading: 'Year 3 Intensive Prep Plan',
        subheading: 'Last-minute preparation',
        aiPrompt: `Give Year 3 student concrete action items for intensive competitive placement preparation.

**Immediate actions (NOW):**
1. **Intensive LeetCode:** 300+ problems (medium-hard focus), daily practice (4-6 hours), focus on: arrays, strings, trees, graphs, DP, greedy
2. **System design:** Study basics (Grokking System Design), practice designing systems (Twitter, URL shortener, chat system)
3. **Mock interviews:** Pramp, interviewing.io, college placement cell - practice coding rounds, system design, behavioral
4. **Projects:** Refine 2-3 projects (clean code, deployment, documentation, impressive features)
5. **Resume:** Perfect resume (highlight DSA skills, projects, achievements, competitive programming)

**Skills to master (priority order):**
1. **DSA (highest priority):** 300+ LeetCode problems, clean code, time/space complexity
2. **System design (high priority):** Load balancing, caching, databases, APIs, scalability patterns
3. **Projects (medium priority):** 2-3 impressive projects, deployment, documentation
4. **Communication (must-have):** Clear explanation, problem-solving thinking, behavioral interviews

**Prep timeline (Year 3):**
- **Now-Aug:** Intensive prep (LeetCode 300+, system design, projects, mock interviews)
- **Aug-Oct:** Placement season (apply to companies, interview prep, mock interviews)
- **Oct-Dec:** Interview rounds, offers, decisions

**Competitive positioning:**
- Placement readiness: {{OVERALL_PLACEMENT_BAND}}
- Interview performance: {{INTERVIEW_PERFORMANCE_BAND}}
- Job search strategy: {{JOB_SEARCH_STRATEGY_BAND}}

**Reality check:** FAANG placement is extremely competitive (5-10% success rate). Requires 300+ LeetCode, system design, strong projects, and excellent communication. Start NOW.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'FAANG placement is extremely competitive. Requires 300+ LeetCode, system design, strong projects. Start NOW. Your readiness: {{OVERALL_PLACEMENT_BAND}}'
        }
      },
      
      slide4: {
        heading: 'Decision Anxiety & Management',
        subheading: 'Managing placement stress',
        aiPrompt: `Discuss decision anxiety during placement season, helping Year 3 student manage stress and make decisions.

**Decision anxiety factors:**
- **Placement pressure:** Competition, time pressure, peer comparison, rejection fear
- **Decision paralysis:** Multiple offers, fear of wrong choice, comparison with peers
- **Financial pressure:** Loan burden, family expectations, financial independence urgency
- **Career uncertainty:** Specialization choices, company choices, role choices

**Your anxiety level:**
- Decision anxiety: {{DECISION_ANXIETY_LEVEL}} ({{DECISION_ANXIETY_INDEX}}%)
- Placement readiness: {{OVERALL_PLACEMENT_BAND}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}

**Anxiety management strategies:**
1. **Focus on preparation:** Control what you can (prep, interviews), accept what you can't (outcomes)
2. **Realistic expectations:** Top placements are competitive (5-10%), but good placements are achievable (70-80%)
3. **Avoid comparison:** Focus on your journey, don't compare with peers excessively
4. **Support system:** Talk to family, friends, mentors, counselors
5. **Decision framework:** Define priorities (salary, growth, location), evaluate offers systematically

**Decision-making process:**
1. **Define priorities:** Salary, growth, location, company, role (what matters most to you)
2. **Evaluate offers:** Compare offers based on priorities, not just salary
3. **Set deadline:** Don't wait too long, but don't rush either (1-2 weeks typically)
4. **Seek advice:** Talk to mentors, seniors, family (but make your own decision)
5. **Accept decision:** Once decided, move forward (no second-guessing)

**Key message:** Decision anxiety is normal during placement season. Your anxiety level ({{DECISION_ANXIETY_LEVEL}}) should inform your approach. Focus on preparation, realistic expectations, and systematic decision-making.

Write 250-300 words. Supportive, practical. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Decision anxiety is normal during placement season. Focus on preparation, realistic expectations, and systematic decision-making. Your anxiety level: {{DECISION_ANXIETY_LEVEL}}"
        }
      },
      
      slide5: {
        heading: 'Competitive Career Journey: 5-10 Years',
        subheading: 'Your top-tier career roadmap',
        aiPrompt: `Paint realistic picture of competitive placement career from Year 3 to 5-10 years later.

**Career timeline:**
- **Year 3 (Now):** Placement season - target FAANG/product companies (₹15-30 LPA entry)
- **Year 1-2 (0-2 years exp):** Software Engineer (FAANG/product) - learn production systems, scale, ₹20-40 LPA
- **Year 3-5 (2-4 years exp):** Senior Engineer - design systems, lead projects, mentorship, ₹35-60 LPA
- **Year 5-7 (4-6 years exp):** Tech Lead/Architect - system architecture, tech strategy, team leadership, ₹60-90 LPA
- **Year 7-10 (6-9 years exp):** Principal Engineer/Architect - strategic work, cross-functional leadership, ₹90-150+ LPA

**Salary progression (FAANG/product companies):**
- Year 1: ₹15-30 LPA (entry, FAANG)
- Year 2-3: ₹30-50 LPA (promotion/move)
- Year 4-5: ₹50-70 LPA (senior)
- Year 6-8: ₹70-100 LPA (tech lead)
- Year 8+: ₹100-150+ LPA (principal engineer, or move to better company)

**Skills progression:**
- **Year 1-2:** Production code, systems, scale, collaboration
- **Year 2-4:** System design, leading projects, mentorship
- **Year 4-6:** Architecture, tech decisions, team leadership
- **Year 6+:** Strategic thinking, cross-functional leadership

**Career paths:**
- **FAANG engineer:** High salary, impact, prestige, competitive
- **Product company engineer:** Good salary, impact, growing companies
- **Startup engineer:** Equity potential, fast growth, varied work
- **Fintech engineer:** Good salary, challenging problems, financial systems

**Reality:**
- 5-10% get FAANG (extremely competitive)
- 20-30% get product companies (competitive)
- 70% get good companies (still good career)

**Your positioning:**
- Placement readiness: {{OVERALL_PLACEMENT_BAND}}
- Career commitment: {{CAREER_COMMITMENT_BAND}}
- Interview performance: {{INTERVIEW_PERFORMANCE_BAND}}

**Key message:** Competitive placements offer best career (salary + impact + growth). Your placement readiness ({{OVERALL_PLACEMENT_BAND}}) determines starting position, but long-term growth depends on continuous learning and career commitment ({{CAREER_COMMITMENT_BAND}}).

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Competitive placements offer best career. Your placement readiness ({{OVERALL_PLACEMENT_BAND}}) determines starting position. Long-term growth depends on continuous learning and career commitment ({{CAREER_COMMITMENT_BAND}}).'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 5: PLACEMENT & JOB PATH - WEB/MOBILE DEVELOPMENT
  // ===========================================================================
  {
    id: 'placement_web_mobile_y3',
    title: 'Placement & Web/Mobile Development',
    name: 'The Frontend Path',
    icon: '🌐',
    gradient: 'from-green-500 to-teal-600',
    description: 'Frontend/Mobile Engineer → Senior Engineer → Tech Lead. Secure web/mobile placement, ₹8-45 LPA.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'Web/Mobile Development Placement',
        subheading: 'Building user experiences',
        aiPrompt: `You're a career counselor talking to a Year 3 B.Sc Computer Science student (age {{AGE}}) interested in web/mobile development placement.

Give them a focused overview of web/mobile development placement in India for Year 3 students.

**Cover:**
1. **Placement timeline:** Year 3 (Aug-Oct) - web/mobile roles are accessible, good placement rates
2. **Entry salaries:** ₹6-12 LPA (campus) to ₹12-25 LPA (off-campus/product companies) for frontend/mobile roles
3. **What web/mobile developers do:** Build user interfaces, create responsive designs, develop mobile apps, optimize performance
4. **Target companies:** Product companies (startups, mid-size), agencies, e-commerce, fintech, edtech
5. **Success factors:** JavaScript, React/Angular/Vue, HTML/CSS, mobile frameworks, portfolio, interview performance

**Student context:**
- Placement readiness: {{PLACEMENT_READINESS_SCORE}}% ({{PLACEMENT_READINESS_BAND}})
- Interview performance: {{INTERVIEW_PERFORMANCE_SCORE}}% ({{INTERVIEW_PERFORMANCE_BAND}})
- Job search strategy: {{JOB_SEARCH_STRATEGY_SCORE}}% ({{JOB_SEARCH_STRATEGY_BAND}})
- Career commitment: {{CAREER_COMMITMENT_BAND}}

**Tone:** Practical, encouraging. "Web/mobile placement is accessible. Focus on portfolio and coding skills."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'Placement Season', value: 'Aug-Oct', icon: '📅' },
          { label: 'Entry Salary', value: '₹6-25 LPA', icon: '💰' },
          { label: 'Success Rate', value: '75-85%', icon: '🎯' },
          { label: 'Entry Ease', value: 'Moderate', icon: '📊' }
        ],
      },
      
      slide2: {
        heading: 'Web/Mobile Interview Readiness',
        subheading: 'Frontend skills and portfolio',
        aiPrompt: `Explain web/mobile interview readiness and what companies look for in frontend/mobile candidates.

**Web/mobile interview structure:**
1. **Coding rounds (DSA):** Standard LeetCode problems (arrays, strings, trees) - same as software engineering
2. **Frontend coding:** React/Vue/Angular coding challenges, component building, state management
3. **System design:** Frontend architecture, state management, API integration, performance optimization
4. **Projects:** Web/mobile projects on GitHub (web apps, mobile apps, UI/UX focused)
5. **Behavioral rounds:** Problem-solving approach, communication, design thinking

**What companies look for:**
- **Strong fundamentals:** JavaScript (deep understanding), React/Vue/Angular, HTML/CSS
- **Projects:** 2-3 good projects on GitHub (web apps, mobile apps, clean code, deployment)
- **UI/UX sense:** Design understanding, responsive design, user experience
- **Communication:** Clear explanation of approach, design decisions

**Your readiness:**
- Coding interview: {{CODING_INTERVIEW_READINESS}}
- Portfolio: {{PORTFOLIO_STRENGTH}}
- Interview performance: {{INTERVIEW_PERFORMANCE_BAND}}

**Reality check:**
- Web/mobile roles: 75-85% placement rate (accessible, good placement rates)
- Product companies: 50-70% placement rate (competitive, prefer strong portfolio)
- Startups: 70-85% placement rate (achievable with good projects)
- IT services: 80-90% placement rate (accessible, standard salaries)

**Key message:** Web/mobile placement requires strong fundamentals (JavaScript, frameworks) and portfolio. Your portfolio ({{PORTFOLIO_STRENGTH}}) and interview performance ({{INTERVIEW_PERFORMANCE_BAND}}) matter.

Write 250-300 words. Practical, realistic. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Web/mobile placement requires strong fundamentals (JavaScript, frameworks) and portfolio. Focus on portfolio projects and coding skills."
        }
      },
      
      slide3: {
        heading: 'Year 3 Action Plan: Web/Mobile Placement',
        subheading: 'Immediate actions for placement',
        aiPrompt: `Give Year 3 student concrete action items for web/mobile placement preparation.

**Immediate actions (this semester):**
1. **Strengthen JavaScript:** Deep understanding (closures, promises, async/await, ES6+), practice coding
2. **Master framework:** React OR Vue OR Angular - master one, understand state management, hooks/components
3. **Build projects:** 2-3 good projects on GitHub (web apps, mobile apps) - clean code, deployment, documentation
4. **Practice coding:** LeetCode (150+ problems) - arrays, strings, trees (focus on frontend-relevant problems)
5. **UI/UX basics:** Learn responsive design, CSS (Flexbox, Grid), design principles

**Skills to master:**
- **JavaScript:** Deep understanding (closures, promises, async/await, ES6+)
- **Framework:** React OR Vue OR Angular (master one)
- **HTML/CSS:** Fundamentals, responsive design, CSS frameworks (Tailwind, Bootstrap)
- **Mobile:** React Native OR Flutter (for mobile roles)
- **Tools:** Git, VS Code, Chrome DevTools, deployment (Netlify, Vercel)

**Interview prep timeline:**
- **Now (Year 3):** Strengthen JavaScript, build projects, practice coding
- **Aug-Oct (Placement season):** Apply to companies, interview prep, mock interviews
- **Placement offers:** Evaluate offers, negotiate, decide

**Portfolio projects:**
- 2-3 web/mobile projects on GitHub (clean code, deployment, documentation)
- Real-world problems (e-commerce, social media, productivity apps)
- Mobile apps (React Native/Flutter) - if targeting mobile roles

**Student's positioning:**
- Placement readiness: {{PLACEMENT_READINESS_BAND}}
- Portfolio: {{PORTFOLIO_STRENGTH}}
- Interview performance: {{INTERVIEW_PERFORMANCE_BAND}}

**Reality check:** Web/mobile placement is accessible (75-85% success rate). Strong fundamentals (JavaScript, frameworks) and portfolio matter most. Start NOW.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Web/mobile placement is accessible. Focus on JavaScript, frameworks, and portfolio projects. Your placement readiness: {{PLACEMENT_READINESS_BAND}}'
        }
      },
      
      slide4: {
        heading: 'Offer Evaluation & Career Growth',
        subheading: 'Making the right choice',
        aiPrompt: `Guide Year 3 student on evaluating web/mobile job offers and career growth.

**Offer evaluation framework:**
- **Salary & compensation:** ₹6-25 LPA range (varies by company type), consider growth opportunities
- **Company & role:** Product company vs agency, frontend vs full-stack, growth opportunities
- **Location & lifestyle:** Metro cities (more opportunities) vs tier-2 cities (lower cost)
- **Career growth:** Learning opportunities, mentorship, skill development, promotion path
- **Financial decisions:** Loan burden, family expectations, financial independence urgency

**Your evaluation readiness:**
- Offer evaluation clarity: {{OFFER_EVALUATION_READINESS}}% ({{OFFER_EVALUATION_BAND}})
- Financial decision clarity: {{FINANCIAL_DECISION_CLARITY}}% ({{FINANCIAL_DECISION_BAND}})
- Offers received: {{JOB_OFFERS_RECEIVED}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}

**Career growth considerations:**
- **Product companies:** Better learning, growth opportunities, higher salaries (long-term)
- **Agencies:** Variety of projects, client work, stable salaries
- **Startups:** Fast growth, equity potential, varied work, risk
- **IT services:** Stable, standard salaries, slower growth

**Decision factors:**
1. **If financial pressure is HIGH:** Prioritize salary, secure placement quickly
2. **If financial pressure is LOW:** Prioritize growth, consider product companies
3. **If career commitment is HIGH:** Prioritize learning/growth, accept best opportunity
4. **If uncertain:** Prioritize security, accept reasonable offer, plan for growth

**Key message:** Evaluate offers based on your priorities (financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}, career commitment: {{CAREER_COMMITMENT_BAND}}). Consider long-term growth over short-term salary.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Evaluate offers based on your priorities (financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}, career commitment: {{CAREER_COMMITMENT_BAND}}). Consider long-term growth."
        }
      },
      
      slide5: {
        heading: 'Web/Mobile Career Journey: 5-10 Years',
        subheading: 'Your frontend career roadmap',
        aiPrompt: `Paint realistic picture of web/mobile career from Year 3 placement to 5-10 years later.

**Career timeline:**
- **Year 3 (Now):** Placement season - secure frontend/mobile role (₹6-25 LPA entry)
- **Year 1-2 (0-2 years exp):** Frontend Engineer - learn production code, frameworks, ₹8-20 LPA
- **Year 3-5 (2-4 years exp):** Mid-level Engineer - design UI, lead projects, ₹15-35 LPA
- **Year 5-7 (4-6 years exp):** Senior Engineer - architecture, team leadership, ₹30-50 LPA
- **Year 7-10 (6-9 years exp):** Tech Lead/Architect - strategic work, cross-functional leadership, ₹50-80+ LPA

**Salary progression:**
- Year 1: ₹6-25 LPA (entry, varies by company)
- Year 2-3: ₹12-30 LPA (promotion/move)
- Year 4-5: ₹20-40 LPA (senior)
- Year 6-8: ₹35-60 LPA (tech lead)
- Year 8+: ₹50-90+ LPA (principal/architect)

**Skills progression:**
- **Year 1-2:** Production code, frameworks, UI/UX, responsive design
- **Year 2-4:** Frontend architecture, state management, performance optimization, leading projects
- **Year 4-6:** Architecture, tech decisions, team leadership, design systems
- **Year 6+:** Strategic work, cross-functional leadership, technical vision

**Career paths:**
- **Individual contributor:** Frontend Engineer → Senior Engineer → Principal Engineer
- **Technical leadership:** Tech Lead → Engineering Manager → Director
- **UI/UX focus:** Frontend Engineer → UI/UX Engineer → Design Systems Lead
- **Full-stack:** Frontend Engineer → Full-stack Engineer → Tech Lead

**Reality:**
- Top performers (15-20%): Fast growth, high salaries, leadership roles
- Average performers (60-70%): Steady growth, good salaries, technical roles
- Others (10-15%): Slower growth, standard salaries

**Your positioning:**
- Placement readiness: {{OVERALL_PLACEMENT_BAND}}
- Career commitment: {{CAREER_COMMITMENT_BAND}}

**Key message:** Your web/mobile career starts with placement ({{OVERALL_PLACEMENT_BAND}}). Long-term growth depends on continuous learning, skills, and career commitment ({{CAREER_COMMITMENT_BAND}}).

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Your web/mobile career starts with placement ({{OVERALL_PLACEMENT_BAND}}). Long-term growth depends on continuous learning and career commitment ({{CAREER_COMMITMENT_BAND}}).'
        }
      }
    }
  },
];


