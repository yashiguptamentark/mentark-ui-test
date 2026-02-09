/**
 * B.SC COMPUTER SCIENCE YEAR 2 PATH TEMPLATES
 * 
 * Phase: SPECIALIZATION & DECISION-MAKING
 * Student Age: 19-20
 * Mindset: Choosing specialization, deciding M.Tech vs Job
 * Pressure: MODERATE-HIGH (1-2 years until career decisions)
 * 
 * Strategy: Mixed AI models (GPT-4o for critical decisions, Gemini for exploratory)
 * Cost per student: ~$0.15-0.20 (5 paths × $0.03-0.04)
 * 
 * Focus: Specialization choice, M.Tech vs Job, interview prep, competitive positioning
 */

import { PathTemplate } from '../bscMathPathGenerator';

export const bscCsYear2Templates: PathTemplate[] = [
  // ===========================================================================
  // PATH 1: SYSTEMS & SOFTWARE ENGINEERING (Job Path)
  // ===========================================================================
  {
    id: 'systems_software_engineering_y2',
    title: 'Systems & Software Engineering',
    name: 'The Systems Builder',
    icon: '⚙️',
    gradient: 'from-blue-500 to-indigo-600',
    description: 'Backend/Systems Engineer → Senior Engineer → Tech Lead. Build scalable systems, ₹10-50 LPA.',
    aiModelPreference: 'gpt4o', // Year 2 is decision-critical
    
    slides: {
      slide1: {
        heading: 'The Systems & Software Engineering Path',
        subheading: 'Building the Foundations of Tech',
        aiPrompt: `You're a career counselor talking to a Year 2 B.Sc Computer Science student (age {{AGE}}) interested in systems and software engineering, likely pursuing a job after graduation.

Give them a focused, realistic overview of the systems/software engineering career path in India, specifically for students targeting jobs after B.Sc.

**Cover:**
1. **Career trajectory:** Junior Backend Engineer (₹8-15 LPA) → Mid-level Engineer (₹15-30 LPA) → Senior Engineer (₹30-50 LPA) → Tech Lead/Architect (₹50-80 LPA)
2. **Timeline:** 6-10 years to reach senior/lead roles (faster than M.Tech path due to early industry entry)
3. **What systems engineers do:** Design distributed systems, build APIs, optimize databases, scale infrastructure, ensure reliability
4. **Workplaces:** Product companies (FAANG, Flipkart, Swiggy, Razorpay), fintech, e-commerce, SaaS companies
5. **Key skills:** Data structures & algorithms, system design, databases, APIs, cloud platforms, distributed systems

**Student context:**
- Advanced foundations: {{ADVANCED_FOUNDATIONS_SCORE}}% ({{ADVANCED_FOUNDATIONS_BAND}})
- Specialization clarity: {{SPECIALIZATION_CLARITY}}%
- Competitive positioning: {{COMPETITIVE_POSITIONING}}% ({{COMPETITIVE_POSITIONING_BAND}})
- Career decision: {{RECOMMENDED_PATH}} (likely job-focused)

**Tone:** Direct, practical. "Year 2 is decision time - focus on building skills for placement interviews."

Write 250-300 words. Use GPT-4o's analytical, decisive style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹8-15 LPA', icon: '💰' },
          { label: 'Senior Salary', value: '₹30-50 LPA', icon: '📈' },
          { label: 'Timeline', value: '6-10 yrs', icon: '⏰' },
          { label: 'Placement Rate', value: '85-90%', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'What Systems Engineers Actually Build',
        subheading: 'Real-world systems and challenges',
        aiPrompt: `Explain what systems/software engineering work really involves at top tech companies.

**Daily work:**
1. **System design (30%):** Design APIs, databases, microservices architecture, scalability solutions
2. **Coding (35%):** Write backend code (Java, Python, Go), implement features, refactor code
3. **Debugging & optimization (20%):** Fix production bugs, optimize queries, improve performance
4. **Code review & collaboration (10%):** Review PRs, pair programming, design discussions
5. **Operations (5%):** Deployments, monitoring, incident response

**Types of systems:**
- **Distributed systems:** Microservices, load balancing, service discovery
- **Databases:** SQL (PostgreSQL, MySQL), NoSQL (MongoDB, Redis), data modeling
- **APIs:** REST, GraphQL, API design, versioning
- **Infrastructure:** AWS/GCP/Azure, containers (Docker, Kubernetes), CI/CD
- **Scalability:** Caching, CDN, database sharding, horizontal scaling

**Real challenges:**
- System goes down at midnight - you're on call
- Database query taking 5 seconds - need to optimize NOW
- Handling 10x traffic spike during sale events
- Working with legacy code (sometimes 10+ years old)
- Balancing technical debt vs new features (business pressure)

**Skills needed:**
- Strong DSA (critical for interviews)
- System design (how systems work at scale)
- Database knowledge (SQL, NoSQL, optimization)
- Cloud platforms (AWS/GCP/Azure)
- Problem-solving (debugging complex issues)

**Student context:**
- Advanced foundations: {{ADVANCED_FOUNDATIONS_BAND}}
- Skill building momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}
- Interview readiness: {{CODING_INTERVIEW_READINESS}}

**Key message:** Systems engineering is about building reliable, scalable systems that handle millions of users. It's challenging but rewarding.

Write 250-300 words. Practical, technical. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Year 2 focus: Master DSA for interviews, build system design projects, prepare for coding rounds"
        }
      },
      
      slide3: {
        heading: 'Year 2 Action Plan',
        subheading: 'Interview prep and skill building',
        aiPrompt: `Give Year 2 B.Sc CS student concrete action items for preparing for software engineering interviews and building systems skills.

**Immediate actions (this semester):**
1. **DSA mastery:** LeetCode (200+ problems), competitive programming (CodeChef, CodeForces), focus on: arrays, strings, trees, graphs, dynamic programming, greedy
2. **System design:** Start learning (Grokking System Design, High Scalability blog), understand: load balancing, caching, databases, APIs
3. **Build projects:** 
   - Backend API with database (REST API with PostgreSQL)
   - Real-time chat application (WebSocket, message queues)
   - URL shortener (like bit.ly) - system design practice
4. **Database expertise:** Learn SQL deeply, understand indexing, query optimization, ACID properties
5. **Cloud basics:** AWS/GCP free tier - deploy a project (even simple web app)

**Skills to master:**
- **Programming:** One language deeply (Java OR Python OR Go) - master it, not just basics
- **DSA:** Arrays, strings, trees, graphs, DP, greedy (interview must-haves)
- **System design:** Load balancing, caching, databases, APIs, scalability patterns
- **Tools:** Git, Docker basics, API testing (Postman)

**Interview prep timeline:**
- **Semester 1 (Year 2):** Build DSA foundation (100+ problems), start system design learning
- **Semester 2 (Year 2):** Interview prep intensifies (200+ problems), mock interviews, system design practice
- **Summer:** Internship (if possible) OR intensive interview prep
- **Year 3:** Placement season begins (Aug-Oct)

**Portfolio projects:**
- 2-3 backend projects on GitHub (with proper README, deployment)
- Competitive programming profile (CodeChef/CodeForces - aim for 4+ star rating)
- Contributions to open source (even small fixes help)

**Student's positioning:**
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Interview readiness: {{CODING_INTERVIEW_READINESS}}
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}

**Reality check:** Top companies (FAANG) get 100K+ applications. Your DSA skills + projects + resume need to stand out. Start NOW.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        stats: [
          { label: 'DSA Problems', value: '200+', icon: '📚' },
          { label: 'Projects', value: '2-3', icon: '🚀' },
          { label: 'Timeline', value: '12-18 months', icon: '⏱️' },
          { label: 'Interview Prep', value: 'Daily', icon: '🔥' }
        ]
      },
      
      slide4: {
        heading: 'M.Tech vs Job: The Trade-off',
        subheading: 'Making the right decision for you',
        aiPrompt: `Discuss the M.Tech vs Job decision specifically for systems/software engineering, helping Year 2 student make an informed choice.

**Job after B.Sc (This Path):**
**Pros:**
- Start earning early (₹8-15 LPA → ₹30-50 LPA in 6-8 years)
- Learn industry skills (real-world systems, production code, scale)
- Faster career growth (if you're good, you can become senior engineer in 6-8 years)
- No financial burden (earn while learning)
- Experience matters (many companies value experience over degree)

**Cons:**
- May miss deep theoretical knowledge (systems theory, advanced algorithms)
- Harder to get research roles (if you want research later)
- Some companies prefer M.Tech for specialized roles (ML, systems research)
- Degree matters for some roles (academia, research labs)

**M.Tech Path:**
**Pros:**
- Deep theoretical foundation (advanced algorithms, systems theory, research methods)
- Better for research/academia (if you want PhD later)
- Specialized knowledge (ML, systems, distributed computing)
- Some companies prefer M.Tech (research labs, specialized roles)
- Stipend (₹35k/month) - covers expenses

**Cons:**
- 2-3 more years (opportunity cost: ₹20-30 LPA × 2-3 years = ₹40-90L lost)
- Still need interview prep (M.Tech doesn't guarantee job, still need DSA)
- May be overqualified for some roles (some companies prefer B.Tech for junior roles)

**Student context:**
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}}
- Career decision: {{RECOMMENDED_PATH}} (job score: {{JOB_SCORE}}, M.Tech score: {{MTECH_SCORE}})

**Recommendation logic:**
- **Job if:** Financial pressure HIGH, want to earn early, practical/industry-focused, strong coding skills, good competitive positioning
- **M.Tech if:** Want deep knowledge, interested in research, financial pressure LOW, want specialized roles, interested in PhD

**For systems engineering:** Job path is very viable. Many top engineers are B.Tech/B.Sc only. M.Tech helps but not required for most roles.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "Year 2 is decision time. Choose job OR M.Tech - don't prepare for both (you'll do poorly in both)."
        }
      },
      
      slide5: {
        heading: 'What Success Looks Like',
        subheading: '5-8 year roadmap',
        aiPrompt: `Paint a realistic picture of what success looks like for systems/software engineering path from Year 2 to 5-8 years later.

**Timeline:**
- **Year 2-3:** Build skills, interview prep, get internship (₹20-50k/month) or full-time offer (₹8-15 LPA)
- **Year 3-4 (Fresh graduate):** Junior Backend Engineer - learn production systems, write code, fix bugs, on-call rotations
- **Year 4-6 (2-3 years exp):** Mid-level Engineer - design features, lead small projects, mentor juniors, system design ownership
- **Year 6-8 (4-5 years exp):** Senior Engineer - design systems, tech decisions, mentor team, solve complex problems
- **Year 8+ (5-7 years exp):** Tech Lead/Architect - system architecture, tech strategy, team leadership, ₹50-80 LPA

**Salary progression (typical):**
- Year 1: ₹8-15 LPA (entry level)
- Year 2-3: ₹15-25 LPA (promotion/move)
- Year 4-5: ₹25-40 LPA (senior)
- Year 6-8: ₹40-60 LPA (tech lead)
- Year 8+: ₹60-80+ LPA (architect, or move to better company)

**Skills progression:**
- **Year 1-2:** Coding, debugging, learning production systems
- **Year 2-4:** System design, leading projects, mentorship
- **Year 4-6:** Architecture, tech decisions, team leadership
- **Year 6+:** Strategic thinking, cross-functional leadership

**Different paths within systems:**
- **Backend engineer:** APIs, databases, business logic (most common)
- **Infrastructure engineer:** DevOps, cloud, infrastructure (growing field)
- **Database engineer:** Database optimization, data architecture (specialized)
- **Security engineer:** Security systems, vulnerability assessment (niche, high demand)

**Reality:**
- 70% stay in backend engineering (good career, stable)
- 20% move to infrastructure/DevOps (better pay, growing field)
- 10% move to specialized roles (security, database, architecture)

**Student context:**
- Trajectory health: {{TRAJECTORY_STATUS}}
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Confidence: {{CONFIDENCE_SCORE}}%

**Key message:** Systems engineering offers a clear, stable career path with good salary growth. Year 2 focus: build skills for Year 3 placement interviews.

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Start interview prep NOW. Top companies recruit in Year 3 (Aug-Oct). You have 12-18 months to prepare.'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 2: AI/ML & DATA SCIENCE (M.Tech or Job Path)
  // ===========================================================================
  {
    id: 'ai_ml_data_science_y2',
    title: 'AI/ML & Data Science',
    name: 'The Data Scientist',
    icon: '🤖',
    gradient: 'from-purple-500 to-pink-600',
    description: 'ML Engineer → Data Scientist → ML Lead. Build AI models, extract insights, ₹12-50 LPA.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'The AI/ML & Data Science Path',
        subheading: 'Building Intelligence',
        aiPrompt: `You're a career counselor talking to a Year 2 B.Sc Computer Science student (age {{AGE}}) interested in AI/ML and data science, considering M.Tech or Job path.

Give them a focused overview of the AI/ML/data science career path in India, covering both M.Tech and Job options.

**Cover:**
1. **Career trajectory:** 
   - Job path: ML Engineer (₹10-18 LPA) → Data Scientist (₹18-35 LPA) → ML Lead (₹35-60 LPA)
   - M.Tech path: M.Tech (2 years) → Research Scientist/ML Engineer (₹20-35 LPA) → Senior DS (₹35-60 LPA)
2. **Timeline:** 6-8 years to reach senior roles (M.Tech adds 2 years but provides deeper foundation)
3. **What ML engineers do:** Build ML models, analyze data, deploy models, optimize algorithms, research new methods
4. **Workplaces:** Product companies (FAANG, Flipkart, Zomato), fintech, edtech, research labs, startups
5. **Key skills:** Machine learning, deep learning, Python, statistics, mathematics, data analysis, model deployment

**Student context:**
- AI/ML affinity: {{AI_ML_AFFINITY}} (from specialization profile)
- Research readiness: {{RESEARCH_READINESS}}% ({{RESEARCH_READINESS_BAND}})
- Advanced foundations: {{ADVANCED_FOUNDATIONS_SCORE}}% ({{ADVANCED_FOUNDATIONS_BAND}})
- Career decision: {{RECOMMENDED_PATH}} (M.Tech score: {{MTECH_SCORE}}, Job score: {{JOB_SCORE}})

**Tone:** Analytical, decision-focused. "AI/ML often benefits from M.Tech but job path is viable too."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹10-18 LPA', icon: '💰' },
          { label: 'Senior Salary', value: '₹35-60 LPA', icon: '📈' },
          { label: 'M.Tech Benefit', value: 'High', icon: '🎓' },
          { label: 'Demand', value: 'Very High', icon: '🔥' }
        ],
      },
      
      slide2: {
        heading: 'M.Tech vs Job: The AI/ML Decision',
        subheading: 'Making the right choice',
        aiPrompt: `Discuss the M.Tech vs Job decision specifically for AI/ML/data science, helping Year 2 student make an informed choice.

**M.Tech Path (Recommended for AI/ML):**
**Why M.Tech helps:**
- **Deep knowledge:** ML theory, neural networks, optimization, advanced algorithms (hard to learn on job)
- **Research experience:** Papers, research projects, publications (valuable for industry too)
- **Better roles:** Research scientist, ML engineer (companies prefer M.Tech for ML roles)
- **PhD option:** Easier to pursue PhD later (if interested)
- **Network:** Connect with researchers, professors, industry experts

**Timeline:**
- 2 years M.Tech (₹35k/month stipend)
- Entry: Research Scientist/ML Engineer (₹20-35 LPA)
- Career: Similar to job path after 2 years

**Job Path (Viable but harder):**
**Why job path works:**
- Start earning early (₹10-18 LPA)
- Learn practical ML (real-world problems, production systems)
- Faster career (if you're good)
- Self-learning is possible (courses, projects, papers)

**Challenges:**
- Harder to get ML roles (companies prefer M.Tech for ML)
- May end up in data analysis (not ML engineering)
- Self-learning curve is steep (theory is hard to learn alone)
- Less research experience (harder to move to research later)

**Student context:**
- Research readiness: {{RESEARCH_READINESS_BAND}}
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Recommended path: {{RECOMMENDED_PATH}}

**Recommendation logic:**
- **M.Tech if:** Research-ready, interested in deep ML, financial pressure LOW, want research roles, interested in PhD
- **Job if:** Financial pressure HIGH, strong self-learner, practical-focused, okay with data analysis roles first

**For AI/ML:** M.Tech is generally recommended but job path is viable if you're a strong self-learner.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "For AI/ML, M.Tech provides significant advantage. But job path is viable if you're a strong self-learner."
        }
      },
      
      slide3: {
        heading: 'Year 2 Action Plan',
        subheading: 'Building ML skills',
        aiPrompt: `Give Year 2 B.Sc CS student concrete action items for building AI/ML skills, whether targeting M.Tech or Job.

**Immediate actions (this semester):**
1. **Mathematics foundation:** Linear algebra, calculus, probability, statistics (CRITICAL for ML - can't skip this)
2. **ML basics:** Take courses (Coursera ML by Andrew Ng, Fast.ai), implement algorithms from scratch (linear regression, logistic regression, neural networks)
3. **Python & libraries:** Master NumPy, Pandas, Matplotlib, Scikit-learn, TensorFlow/PyTorch
4. **Projects:** 
   - Image classification (CNN)
   - Sentiment analysis (NLP)
   - Regression problem (house prices, etc.)
   - Kaggle competitions (start easy, build up)
5. **Read papers:** Start with easy papers (blog posts, summaries), then actual papers (don't worry if you don't understand everything)

**Skills to master:**
- **Mathematics:** Linear algebra (vectors, matrices), calculus (derivatives, gradients), probability, statistics
- **Programming:** Python (deep), NumPy, Pandas, Scikit-learn, TensorFlow/PyTorch
- **ML concepts:** Supervised learning, unsupervised learning, neural networks, deep learning
- **Data skills:** Data cleaning, feature engineering, model evaluation, hyperparameter tuning

**Timeline:**
- **Semester 1 (Year 2):** Math foundation, ML basics, first projects
- **Semester 2 (Year 2):** Advanced ML, deep learning, Kaggle competitions, research projects
- **Summer:** Internship (if job path) OR research projects (if M.Tech path)
- **Year 3:** Placement interviews (job path) OR M.Tech applications (M.Tech path)

**Portfolio projects:**
- 3-4 ML projects on GitHub (with proper documentation, visualizations)
- Kaggle profile (participate in competitions, aim for top 50%)
- Research projects (if M.Tech path) OR industry projects (if job path)

**Student's readiness:**
- Research readiness: {{RESEARCH_READINESS_BAND}}
- Mathematical foundation: {{MATHEMATICAL_FOUNDATION_CS}}
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}

**Reality check:** ML requires strong math + programming + research skills. M.Tech provides structured learning. Job path requires exceptional self-learning.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        stats: [
          { label: 'Math Foundation', value: 'Critical', icon: '📐' },
          { label: 'Projects', value: '3-4 ML', icon: '🚀' },
          { label: 'Kaggle', value: 'Compete', icon: '🏆' },
          { label: 'Timeline', value: '12-18 months', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'What Success Looks Like',
        subheading: '5-8 year roadmap',
        aiPrompt: `Paint a realistic picture of what success looks like for AI/ML/data science path, both M.Tech and Job routes.

**M.Tech Path Timeline:**
- **Year 2-3:** Build skills, apply to M.Tech programs (IIT, IIIT, IISc)
- **Year 3-5 (M.Tech):** Deep ML knowledge, research projects, papers, internships
- **Year 5-6 (Fresh M.Tech):** Research Scientist/ML Engineer (₹20-35 LPA) - build production ML systems
- **Year 6-8 (2-3 years exp):** Senior Data Scientist/ML Lead (₹35-60 LPA) - lead ML projects, research
- **Year 8+:** Principal ML Engineer/Research Scientist (₹60-80+ LPA) - strategic ML work, research

**Job Path Timeline:**
- **Year 2-3:** Build skills, self-learning, projects, apply for ML roles (harder to get)
- **Year 3-4 (Fresh graduate):** Data Analyst/ML Engineer (₹10-18 LPA) - may start in data analysis, move to ML
- **Year 4-6 (2-3 years exp):** Data Scientist/ML Engineer (₹18-35 LPA) - build ML models, production systems
- **Year 6-8 (4-5 years exp):** Senior Data Scientist/ML Lead (₹35-60 LPA) - lead ML projects
- **Year 8+:** Principal ML Engineer (₹60-80+ LPA) - strategic ML work

**Salary comparison:**
- M.Tech path: Starts 2 years later but catches up quickly (better roles, faster growth)
- Job path: Starts earlier but may plateau earlier (unless exceptional self-learner)

**Different paths within ML:**
- **ML Engineer:** Build ML models, deploy to production (most common)
- **Research Scientist:** Research new ML methods, publish papers (M.Tech/PhD preferred)
- **Data Scientist:** Analyze data, build models, insights (both paths viable)
- **MLOps Engineer:** Deploy, monitor, maintain ML systems (growing field)

**Reality:**
- 60% are ML engineers (building production ML)
- 20% are research scientists (research labs, M.Tech/PhD)
- 20% are data scientists (analysis + ML)

**Student context:**
- Trajectory: {{TRAJECTORY_STATUS}}
- Recommended path: {{RECOMMENDED_PATH}}
- Confidence: {{CONFIDENCE_SCORE}}%

**Key message:** AI/ML offers exciting career with strong growth. M.Tech provides advantage but job path is viable for strong self-learners.

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'For AI/ML, focus on math + programming + projects. M.Tech recommended but job path viable if you are exceptional.'
        }
      },
      
      slide5: {
        heading: 'Decision Time: Choose Your Path',
        subheading: 'M.Tech or Job - make the call',
        aiPrompt: `Help Year 2 student make final decision between M.Tech and Job for AI/ML path, based on their profile.

**Decision framework:**
1. **Financial situation:** Can you afford 2 years with ₹35k/month stipend? If NO → Job path
2. **Research interest:** Do you enjoy reading papers, research? If YES → M.Tech path
3. **Self-learning ability:** Can you learn ML theory independently? If NO → M.Tech path
4. **Career goals:** Want research roles, PhD? If YES → M.Tech path
5. **Urgency:** Need to earn soon? If YES → Job path

**Student's profile:**
- Research readiness: {{RESEARCH_READINESS_BAND}} ({{RESEARCH_READINESS}}%)
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Recommended path: {{RECOMMENDED_PATH}} (M.Tech: {{MTECH_SCORE}}, Job: {{JOB_SCORE}})

**My recommendation (based on profile):**
- **If recommended = M.Tech:** Research-ready, interested in deep ML, financial pressure LOW → M.Tech path
- **If recommended = Job:** Financial pressure HIGH, practical-focused, strong self-learner → Job path
- **If undecided:** Build skills, keep options open, apply to both (but don't prepare for both - choose one primary focus)

**What to do NOW:**
- **M.Tech path:** Focus on math, ML theory, research projects, prepare for GATE (if needed), build portfolio
- **Job path:** Focus on ML projects, Kaggle, production ML skills, interview prep (DSA + ML), build portfolio

**Key insight:** You can't do both well. Choose one path and commit. You can always switch later (M.Tech → Job is easy, Job → M.Tech is harder but possible).

**Final thought:** Year 2 is decision time. Choose M.Tech OR Job - don't try to do both. Commit and excel.

Write 250-300 words. Decisive, final. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "Year 2 is decision time. Choose M.Tech OR Job - don't prepare for both (you'll do poorly in both)."
        }
      }
    }
  },

  // ===========================================================================
  // PATH 3: WEB & MOBILE DEVELOPMENT (Job Path)
  // ===========================================================================
  {
    id: 'web_mobile_development_y2',
    title: 'Web & Mobile Development',
    name: 'The Frontend Builder',
    icon: '🌐',
    gradient: 'from-green-500 to-teal-600',
    description: 'Frontend/Mobile Engineer → Senior Engineer → Tech Lead. Build user interfaces, ₹8-45 LPA.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'The Web & Mobile Development Path',
        subheading: 'Building User Experiences',
        aiPrompt: `You're a career counselor talking to a Year 2 B.Sc Computer Science student (age {{AGE}}) interested in web and mobile development, pursuing job path.

Give them a focused overview of the web/mobile development career path in India, specifically for students targeting jobs after B.Sc.

**Cover:**
1. **Career trajectory:** Frontend Engineer (₹6-12 LPA) → Mid-level (₹12-25 LPA) → Senior (₹25-45 LPA) → Tech Lead (₹45-70 LPA)
2. **Timeline:** 6-9 years to reach senior/lead roles
3. **What web developers do:** Build user interfaces, create responsive designs, optimize performance, collaborate with designers, deploy applications
4. **Workplaces:** Product companies (startups, mid-size), agencies, e-commerce, fintech, edtech
5. **Key skills:** JavaScript, React/Angular/Vue, HTML/CSS, mobile frameworks, UI/UX basics, APIs

**Student context:**
- Web/mobile affinity: {{WEB_MOBILE_AFFINITY}}
- Advanced foundations: {{ADVANCED_FOUNDATIONS_SCORE}}% ({{ADVANCED_FOUNDATIONS_BAND}})
- Competitive positioning: {{COMPETITIVE_POSITIONING}}% ({{COMPETITIVE_POSITIONING_BAND}})
- Career decision: {{RECOMMENDED_PATH}}

**Tone:** Practical, encouraging. "Web development offers fast entry into tech with good growth potential."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹6-12 LPA', icon: '💰' },
          { label: 'Senior Salary', value: '₹25-45 LPA', icon: '📈' },
          { label: 'Timeline', value: '6-9 yrs', icon: '⏰' },
          { label: 'Entry Ease', value: 'Moderate', icon: '🎯' }
        ],
      },
      
      slide2: {
        heading: 'What Web Developers Build',
        subheading: 'Real-world applications',
        aiPrompt: `Explain what web/mobile development work involves day-to-day.

**Daily work:**
1. **Coding (45%):** Write React/Vue/Angular code, HTML/CSS, JavaScript, mobile code (React Native, Flutter)
2. **UI/UX (25%):** Implement designs, create responsive layouts, optimize user experience
3. **Debugging (15%):** Fix UI bugs, browser compatibility issues, performance problems
4. **Collaboration (10%):** Work with designers, backend engineers, product managers
5. **Learning (5%):** Keep up with new frameworks, tools, best practices

**Types of development:**
- **Frontend web:** React, Vue, Angular - build user interfaces for web apps
- **Mobile apps:** React Native, Flutter, native (iOS/Android) - build mobile applications
- **Full-stack:** Frontend + backend (small companies prefer this)
- **UI/UX focused:** More design-oriented, CSS expert, animations

**Real challenges:**
- Browser compatibility (Chrome works, Safari breaks)
- Responsive design (mobile, tablet, desktop - all look good)
- Performance optimization (page loads slowly - users leave)
- Framework changes (React updates, breaking changes)
- Design-to-code translation (designer's vision vs reality)

**Skills needed:**
- JavaScript (deep understanding - core skill)
- Frontend framework (React OR Vue OR Angular - master one)
- HTML/CSS (fundamental - can't skip)
- UI/UX basics (understanding design principles)
- APIs (calling backend, handling data)
- Tools (Git, VS Code, Chrome DevTools)

**Student context:**
- Advanced foundations: {{ADVANCED_FOUNDATIONS_BAND}}
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}
- Creative interest: {{CREATIVE_INTEREST}}

**Key message:** Web development is about creating great user experiences. It's creative + technical, and entry is easier than systems engineering.

Write 250-300 words. Practical, engaging. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Web development entry is easier than backend, but competition is high. Focus on building great portfolios."
        }
      },
      
      slide3: {
        heading: 'Year 2 Action Plan',
        subheading: 'Building web skills and portfolio',
        aiPrompt: `Give Year 2 B.Sc CS student concrete action items for preparing for web development interviews and building skills.

**Immediate actions (this semester):**
1. **JavaScript mastery:** Deep understanding (closures, async/await, promises, ES6+) - CRITICAL
2. **Frontend framework:** Choose React OR Vue OR Angular - master one (React is most popular)
3. **Build projects:**
   - Personal portfolio website (showcase your work)
   - Todo app with backend (full-stack practice)
   - E-commerce frontend (complex UI, state management)
   - Weather app (API integration, responsive design)
   - Social media clone (complex UI, real-time features)
4. **UI/UX basics:** Learn design principles, CSS animations, responsive design
5. **APIs:** Practice calling APIs, handling data, error handling

**Skills to master:**
- **JavaScript:** Deep understanding (closures, async, promises, ES6+)
- **Frontend framework:** React OR Vue OR Angular (master one)
- **HTML/CSS:** Fundamentals, responsive design, animations
- **Tools:** Git, VS Code, Chrome DevTools, package managers (npm/yarn)

**Interview prep:**
- **Coding rounds:** JavaScript fundamentals, algorithms (easier than backend interviews)
- **System design:** Frontend architecture, component design, state management
- **Portfolio:** 3-5 projects on GitHub (with live demos, proper README)

**Timeline:**
- **Semester 1 (Year 2):** JavaScript mastery, framework basics, 2-3 projects
- **Semester 2 (Year 2):** Advanced framework, complex projects, interview prep
- **Summer:** Internship (if possible) OR intensive portfolio building
- **Year 3:** Placement season begins

**Portfolio projects:**
- 3-5 projects on GitHub (with live demos deployed)
- Personal portfolio website (showcase all projects)
- Contributions to open source (even small fixes help)

**Student's positioning:**
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}
- Creative interest: {{CREATIVE_INTEREST}}

**Reality check:** Web development is competitive (many candidates). Strong portfolio + JavaScript skills + framework mastery = good chances.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        stats: [
          { label: 'Projects', value: '3-5', icon: '🚀' },
          { label: 'Framework', value: 'Master 1', icon: '⚛️' },
          { label: 'JavaScript', value: 'Deep', icon: '💻' },
          { label: 'Timeline', value: '12-18 months', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'M.Tech vs Job: Web Development',
        subheading: 'The trade-off',
        aiPrompt: `Discuss the M.Tech vs Job decision specifically for web/mobile development.

**Job after B.Sc (This Path):**
**Pros:**
- Start earning early (₹6-12 LPA → ₹25-45 LPA in 6-8 years)
- Learn industry skills (real-world projects, production code, user feedback)
- Faster career growth (if you're good, senior in 6-8 years)
- No financial burden (earn while learning)
- Portfolio matters more than degree (web dev is practical)

**Cons:**
- May miss deep CS knowledge (algorithms, systems theory)
- Harder to get research roles (if you want research later)
- Some companies prefer M.Tech (rare for web dev)

**M.Tech Path:**
**Pros:**
- Deep theoretical foundation (CS theory, algorithms, systems)
- Better for research/academia (if you want PhD later)
- Specialized knowledge (HCI, graphics, web technologies)

**Cons:**
- 2-3 more years (opportunity cost: ₹20-30 LPA × 2-3 years)
- Web dev doesn't require M.Tech (practical skills matter more)
- May be overqualified (some companies prefer B.Tech for web dev)

**Student context:**
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Career decision: {{RECOMMENDED_PATH}} (job score: {{JOB_SCORE}}, M.Tech score: {{MTECH_SCORE}})

**Recommendation logic:**
- **Job if:** Financial pressure HIGH, practical-focused, want to build products, portfolio is strong
- **M.Tech if:** Want deep CS knowledge, interested in research, financial pressure LOW, want specialized roles

**For web development:** Job path is very viable (most web developers are B.Tech/B.Sc). M.Tech not required unless you want research.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "For web development, portfolio matters more than degree. Focus on building great projects, not necessarily M.Tech."
        }
      },
      
      slide5: {
        heading: 'Success Roadmap',
        subheading: '5-8 year journey',
        aiPrompt: `Paint realistic picture of web development career from Year 2 to 5-8 years later.

**Timeline:**
- **Year 2-3:** Build skills, create portfolio, get internship (₹20-50k/month) or full-time offer (₹6-12 LPA)
- **Year 3-4 (Fresh graduate):** Frontend Engineer - build UI, fix bugs, learn production code
- **Year 4-6 (2-3 years exp):** Mid-level Engineer - lead features, mentor juniors, optimize performance
- **Year 6-8 (4-5 years exp):** Senior Engineer - design architecture, tech decisions, team leadership
- **Year 8+:** Tech Lead - frontend strategy, team leadership, ₹45-70 LPA

**Salary progression:**
- Year 1: ₹6-12 LPA
- Year 2-3: ₹12-20 LPA
- Year 4-5: ₹20-35 LPA
- Year 6-8: ₹35-50 LPA
- Year 8+: ₹50-70+ LPA

**Skills progression:**
- **Year 1-2:** JavaScript, framework basics, HTML/CSS
- **Year 2-4:** Advanced framework, state management, performance optimization
- **Year 4-6:** Architecture, team leadership, mentorship
- **Year 6+:** Strategic thinking, cross-functional leadership

**Different paths:**
- **Frontend engineer:** React/Vue/Angular specialist (most common)
- **Mobile developer:** React Native/Flutter/native (growing field)
- **Full-stack:** Frontend + backend (small companies prefer)
- **UI/UX engineer:** Design-focused, CSS expert (niche)

**Reality:**
- 70% stay in frontend (good career, stable)
- 20% move to full-stack (better pay, more opportunities)
- 10% move to specialized roles (mobile, UI/UX, architecture)

**Student context:**
- Trajectory: {{TRAJECTORY_STATUS}}
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Confidence: {{CONFIDENCE_SCORE}}%

**Key message:** Web development offers stable career with good growth. Year 2 focus: build portfolio + JavaScript mastery + framework expertise.

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Start building projects NOW. Portfolio matters more than degree in web development. Deploy live demos!'
        }
      }
    }
  },

  // ===========================================================================
  // PATH 4: M.TECH / RESEARCH PATH (Higher Studies)
  // ===========================================================================
  {
    id: 'mtech_research_path_y2',
    title: 'M.Tech / Research',
    name: 'The Scholar Path',
    icon: '🎓',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'M.Tech → Research Scientist → PhD (optional). Deep technical work, ₹35k-1.5L/month.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'The M.Tech & Research Path',
        subheading: 'Deep Knowledge & Research',
        aiPrompt: `You're a career counselor talking to a Year 2 B.Sc Computer Science student (age {{AGE}}) interested in M.Tech and research, considering higher studies path.

Give them a focused overview of the M.Tech/research career path in India, covering academia and industry research.

**Cover:**
1. **Career trajectory:** B.Sc → M.Tech (IIT/IIIT/IISc, 2 years) → Research Scientist/PhD (optional, 4-6 years) → Professor/Industry Researcher
2. **Timeline:** 6-10 years total (2 years M.Tech + optional 4-6 years PhD)
3. **What researchers do:** Read papers, propose new methods, run experiments, write papers, present at conferences, teach (if academia)
4. **Workplaces:** IITs, IIITs, IISc, research labs (Microsoft Research, Google Research), industry research labs
5. **Salary range:** ₹35k/month (PhD stipend) → ₹80k/month (Assistant Prof) → ₹1.2-1.5L/month (Professor) OR ₹20-35 LPA (Industry Research)

**Student context:**
- Research readiness: {{RESEARCH_READINESS}}% ({{RESEARCH_READINESS_BAND}})
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}}
- Advanced foundations: {{ADVANCED_FOUNDATIONS_SCORE}}% ({{ADVANCED_FOUNDATIONS_BAND}})
- Career decision: {{RECOMMENDED_PATH}} (M.Tech score: {{MTECH_SCORE}}, Job score: {{JOB_SCORE}})
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}

**Tone:** Analytical, realistic. "M.Tech/research is intellectually rewarding but financially challenging. Year 2 is decision time."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'M.Tech Duration', value: '2 yrs', icon: '⏰' },
          { label: 'Stipend', value: '₹35k/mo', icon: '💰' },
          { label: 'Professor Salary', value: '₹1.2-1.5L/mo', icon: '🎯' },
          { label: 'Success Rate', value: '25-30%', icon: '📊' }
        ],
      },
      
      slide2: {
        heading: 'M.Tech vs Job: The Research Decision',
        subheading: 'Making the right choice',
        aiPrompt: `Discuss the M.Tech vs Job decision specifically for research/academia path, helping Year 2 student make informed choice.

**M.Tech Path (This Path):**
**Why M.Tech helps:**
- **Deep knowledge:** Advanced algorithms, systems theory, ML theory, research methods (hard to learn on job)
- **Research experience:** Papers, research projects, publications (valuable for industry too)
- **Better roles:** Research scientist, specialized engineer (companies prefer M.Tech for research roles)
- **PhD option:** Easier to pursue PhD later (if interested)
- **Network:** Connect with researchers, professors, industry experts
- **Stipend:** ₹35k/month (covers expenses, not savings)

**Timeline:**
- 2 years M.Tech (IIT/IIIT/IISc - competitive admission)
- Entry: Research Scientist/ML Engineer (₹20-35 LPA) OR PhD (4-6 more years)
- Career: Academia (Professor) OR Industry Research (Research Scientist)

**Job Path:**
**Why job path is harder for research:**
- Harder to get research roles (companies prefer M.Tech/PhD for research)
- Self-learning research is very difficult (theory is hard to learn alone)
- Less research experience (harder to move to research later)
- May end up in software engineering (not research)

**Student context:**
- Research readiness: {{RESEARCH_READINESS_BAND}} ({{RESEARCH_READINESS}}%)
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Recommended path: {{RECOMMENDED_PATH}}

**Recommendation logic:**
- **M.Tech if:** Research-ready, interested in deep CS, financial pressure LOW, want research roles, interested in PhD
- **Job if:** Financial pressure HIGH, practical-focused, okay with software engineering (not research)

**For research:** M.Tech is generally recommended. Job path is viable for software engineering but not for research.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "For research/academia, M.Tech is strongly recommended. Job path is viable for software engineering but not research."
        }
      },
      
      slide3: {
        heading: 'Year 2 Action Plan',
        subheading: 'Preparing for M.Tech',
        aiPrompt: `Give Year 2 B.Sc CS student concrete action items for preparing for M.Tech admission and research path.

**Immediate actions (this semester):**
1. **GATE preparation:** Start GATE prep (if targeting IITs) OR prepare for specific entrance exams (IIITs, IISc)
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
- **Semester 1 (Year 2):** Start GATE prep, build fundamentals, research projects
- **Semester 2 (Year 2):** Intensive GATE prep, mock tests, research projects
- **Summer:** Full-time GATE prep OR research internship
- **Year 3:** GATE exam (Feb), M.Tech applications (Mar-Apr), results (May-Jun)

**Research areas to explore:**
- **Algorithms:** Design and analysis of algorithms
- **Machine Learning:** ML theory, neural networks, deep learning
- **Systems:** Operating systems, databases, distributed systems
- **Theory:** Computational complexity, cryptography, graph theory

**Portfolio for M.Tech:**
- Research projects (with professors)
- Publications (if possible - even small papers help)
- Strong GATE score (top 1000 for good IITs)
- Good GPA (8.5+ helps)

**Student's readiness:**
- Research readiness: {{RESEARCH_READINESS_BAND}}
- Advanced foundations: {{ADVANCED_FOUNDATIONS_BAND}}
- Academic performance: {{GPA_COMPETITIVE_STANDING}}

**Reality check:** M.Tech admission is competitive (GATE top 1000 for IITs). Start prep NOW. Research experience helps.

Write 250-300 words. Direct, actionable. GPT-4o style.`,
        
        stats: [
          { label: 'GATE Prep', value: 'Start Now', icon: '📚' },
          { label: 'Research', value: 'Try Projects', icon: '🔬' },
          { label: 'Papers', value: 'Read Daily', icon: '📄' },
          { label: 'Timeline', value: '12-18 months', icon: '⏱️' }
        ]
      },
      
      slide4: {
        heading: 'What Success Looks Like',
        subheading: '6-10 year roadmap',
        aiPrompt: `Paint realistic picture of M.Tech/research career from Year 2 to 6-10 years later.

**Timeline:**
- **Year 2-3:** GATE prep, M.Tech applications, research projects
- **Year 3-5 (M.Tech):** Deep CS knowledge, research projects, papers, internships, thesis
- **Year 5-6 (Fresh M.Tech):** Research Scientist/ML Engineer (₹20-35 LPA) OR PhD (4-6 more years)
- **Year 6-10 (PhD route):** PhD (4-6 years, ₹35k/month stipend) → Postdoc (1-2 years) → Assistant Professor (₹80k/month) → Professor (₹1.2-1.5L/month)
- **Year 5-10 (Industry route):** Research Scientist (₹20-35 LPA) → Senior Researcher (₹35-60 LPA) → Principal Researcher (₹60-80+ LPA)

**Salary comparison:**
- **Academia:** Lower salary (₹80k/month → ₹1.2-1.5L/month) but stable, research freedom
- **Industry research:** Better salary (₹20-35 LPA → ₹60-80 LPA) but more applied research

**Different paths:**
- **Professor (Academia):** Teaching + research, stable career, lower salary, research freedom
- **Industry researcher:** Applied research, better salary, product impact, less research freedom
- **Research scientist:** Hybrid (industry research labs - best of both worlds)

**Reality:**
- 30% go to academia (Professor route)
- 40% go to industry research (Research Scientist)
- 30% go to software engineering (despite M.Tech - practical choice)

**Student context:**
- Trajectory: {{TRAJECTORY_STATUS}}
- Recommended path: {{RECOMMENDED_PATH}}
- Research readiness: {{RESEARCH_READINESS_BAND}}

**Key message:** M.Tech/research offers intellectually rewarding career but financially challenging. Year 2 focus: GATE prep + research projects + strong fundamentals.

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'For research, M.Tech is the right path. Start GATE prep NOW. Research experience (even projects) helps admission.'
        }
      },
      
      slide5: {
        heading: 'Decision Time: Commit to Research',
        subheading: 'M.Tech or Job - make the call',
        aiPrompt: `Help Year 2 student make final decision between M.Tech and Job for research path, based on their profile.

**Decision framework:**
1. **Research interest:** Do you enjoy reading papers, research, deep thinking? If YES → M.Tech path
2. **Financial situation:** Can you afford 2 years with ₹35k/month stipend? If NO → Job path (not research)
3. **Career goals:** Want research roles, PhD, academia? If YES → M.Tech path
4. **Self-learning:** Can you learn research independently? If NO → M.Tech path
5. **Urgency:** Need to earn soon? If YES → Job path (but not research)

**Student's profile:**
- Research readiness: {{RESEARCH_READINESS_BAND}} ({{RESEARCH_READINESS}}%)
- Higher studies interest: {{HIGHER_STUDIES_INTEREST}}
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Recommended path: {{RECOMMENDED_PATH}} (M.Tech: {{MTECH_SCORE}}, Job: {{JOB_SCORE}})

**My recommendation (based on profile):**
- **If recommended = M.Tech:** Research-ready, interested in deep CS, financial pressure LOW → M.Tech path
- **If recommended = Job:** Financial pressure HIGH, practical-focused → Job path (but NOT research - software engineering instead)
- **If undecided:** Build skills, try research projects, keep options open (but choose one primary focus)

**What to do NOW:**
- **M.Tech path:** Focus on GATE prep, research projects, strong fundamentals, papers
- **Job path:** Focus on software engineering (not research - research needs M.Tech)

**Key insight:** You can't do research without M.Tech (very hard). Job path = software engineering, not research. Choose M.Tech if you want research.

**Final thought:** Year 2 is decision time. Choose M.Tech for research OR Job for software engineering - don't try to do research without M.Tech.

Write 250-300 words. Decisive, final. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "For research, M.Tech is necessary. Job path = software engineering (not research). Choose M.Tech if you want research."
        }
      }
    }
  },

  // ===========================================================================
  // PATH 5: INTERVIEW PREP & COMPETITIVE POSITIONING (Job Path)
  // ===========================================================================
  {
    id: 'interview_prep_competitive_y2',
    title: 'Interview Prep & Competitive',
    name: 'The Competitive Path',
    icon: '🏆',
    gradient: 'from-yellow-500 to-orange-600',
    description: 'Top-tier placements, FAANG, competitive programming. ₹15-50 LPA entry.',
    aiModelPreference: 'gpt4o',
    
    slides: {
      slide1: {
        heading: 'The Competitive Placement Path',
        subheading: 'Top-Tier Companies & FAANG',
        aiPrompt: `You're a career counselor talking to a Year 2 B.Sc Computer Science student (age {{AGE}}) interested in top-tier placements (FAANG, product companies), pursuing competitive path.

Give them a focused overview of the competitive placement path in India, targeting top companies.

**Cover:**
1. **Target companies:** FAANG (Google, Amazon, Microsoft, Meta), product companies (Flipkart, Swiggy, Razorpay), startups (Ola, Paytm), fintech (Razorpay, PhonePe)
2. **Entry salary:** ₹15-30 LPA (FAANG) → ₹30-50 LPA (2-3 years) → ₹50-80 LPA (4-5 years)
3. **Timeline:** 12-18 months prep (Year 2-3) → Placement season (Year 3, Aug-Oct)
4. **Key requirements:** Strong DSA, system design, competitive programming, projects, communication
5. **Success rate:** 5-10% of CS graduates get FAANG (highly competitive)

**Student context:**
- Competitive positioning: {{COMPETITIVE_POSITIONING}}% ({{COMPETITIVE_POSITIONING_BAND}})
- Advanced foundations: {{ADVANCED_FOUNDATIONS_SCORE}}% ({{ADVANCED_FOUNDATIONS_BAND}})
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}
- Interview readiness: {{CODING_INTERVIEW_READINESS}}

**Tone:** Direct, competitive. "Top placements are achievable but require intense prep. Year 2 is when you commit."

Write 250-300 words. GPT-4o style.`,
        
        stats: [
          { label: 'Entry Salary', value: '₹15-30 LPA', icon: '💰' },
          { label: 'Success Rate', value: '5-10%', icon: '📊' },
          { label: 'Prep Time', value: '12-18 months', icon: '⏰' },
          { label: 'Intensity', value: 'Very High', icon: '🔥' }
        ],
      },
      
      slide2: {
        heading: 'What Top Companies Look For',
        subheading: 'The complete package',
        aiPrompt: `Explain what top companies (FAANG, product companies) actually look for in candidates.

**Technical skills (70% weight):**
1. **DSA mastery:** Arrays, strings, trees, graphs, DP, greedy (must solve medium+ problems in interview)
2. **System design:** Design scalable systems, databases, APIs, caching, load balancing (for 2+ years exp roles)
3. **Problem-solving:** Break down problems, optimize solutions, handle edge cases
4. **Coding skills:** Clean code, correct syntax, efficient algorithms

**Soft skills (20% weight):**
1. **Communication:** Explain approach clearly, discuss trade-offs, ask clarifying questions
2. **Collaboration:** Work well with others, accept feedback, pair programming
3. **Learning ability:** Quick learner, adaptable, keeps up with tech

**Experience (10% weight):**
1. **Projects:** Real projects on GitHub (not just tutorials), deployed applications
2. **Internships:** Prior internships (huge advantage)
3. **Competitive programming:** CodeChef/CodeForces ratings (shows problem-solving)

**Interview process (typical):**
- **Round 1:** DSA coding (2 problems, 45-60 min)
- **Round 2:** System design OR DSA (depends on role)
- **Round 3:** System design (for 2+ years exp)
- **Round 4:** Behavioral (culture fit, problem-solving approach)
- **Round 5:** Bar raiser (senior engineer, high bar)

**Student context:**
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Interview readiness: {{CODING_INTERVIEW_READINESS}}
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}

**Key message:** Top companies want strong DSA + system design + communication + projects. All must be excellent.

Write 250-300 words. Direct, competitive. GPT-4o style.`,
        
        callout: {
          type: 'info',
          text: "Top companies get 100K+ applications. You need excellent DSA + system design + projects + communication to stand out."
        }
      },
      
      slide3: {
        heading: 'Year 2 Intensive Prep Plan',
        subheading: '12-18 months to placement',
        aiPrompt: `Give Year 2 B.Sc CS student intensive action plan for competitive placement prep.

**Immediate actions (this semester):**
1. **DSA mastery:** LeetCode (300+ problems), CodeChef (aim for 4+ star), CodeForces (aim for expert), focus: arrays, strings, trees, graphs, DP, greedy
2. **System design:** Start learning (Grokking System Design, High Scalability blog), understand: load balancing, caching, databases, APIs
3. **Projects:** 2-3 strong projects on GitHub (deployed, with README, real users if possible)
4. **Competitive programming:** Daily practice (CodeChef, CodeForces), aim for good rating
5. **Communication:** Practice explaining approach, mock interviews, peer coding

**Skills to master:**
- **DSA:** 300+ LeetCode problems (medium+), competitive programming (4+ star CodeChef)
- **System design:** Load balancing, caching, databases, APIs, scalability patterns
- **Coding:** Clean code, efficient algorithms, correct syntax
- **Communication:** Explain approach clearly, discuss trade-offs

**Prep timeline:**
- **Semester 1 (Year 2):** DSA foundation (100+ problems), system design basics, 1-2 projects
- **Semester 2 (Year 2):** Intensive DSA (200+ problems), system design mastery, 2-3 projects, mock interviews
- **Summer:** Full-time interview prep (300+ problems), internships (if possible), system design practice
- **Year 3 (Aug-Oct):** Placement season begins - be ready!

**Daily routine (if targeting FAANG):**
- Morning: DSA practice (2-3 problems)
- Afternoon: System design OR projects
- Evening: Competitive programming OR mock interviews
- Weekly: 1-2 mock interviews with peers

**Student's positioning:**
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Skill momentum: {{SKILL_BUILDING_MOMENTUM_BAND}}
- Interview readiness: {{CODING_INTERVIEW_READINESS}}

**Reality check:** FAANG is extremely competitive (5-10% success rate). Requires 12-18 months intensive prep. Start NOW.

Write 250-300 words. Intensive, competitive. GPT-4o style.`,
        
        stats: [
          { label: 'LeetCode', value: '300+', icon: '📚' },
          { label: 'Daily Practice', value: '4-6 hrs', icon: '🔥' },
          { label: 'CodeChef', value: '4+ star', icon: '🏆' },
          { label: 'Timeline', value: '12-18 months', icon: '⏰' }
        ]
      },
      
      slide4: {
        heading: 'M.Tech vs Job: Competitive Path',
        subheading: 'The trade-off',
        aiPrompt: `Discuss the M.Tech vs Job decision specifically for competitive placement path.

**Job after B.Sc (This Path):**
**Pros:**
- Start earning early (₹15-30 LPA entry for FAANG)
- Learn industry skills (production code, scale, real problems)
- Faster career growth (if you're good, senior in 6-8 years)
- No financial burden (earn while learning)
- Experience matters (many companies value experience over degree)

**Cons:**
- Miss deep CS knowledge (algorithms, systems theory)
- Harder to get research roles (if you want research later)
- Some companies prefer M.Tech (rare for top companies)

**M.Tech Path:**
**Pros:**
- Deep theoretical foundation (advanced algorithms, systems theory)
- Better for research (if you want research later)
- Some companies prefer M.Tech (research labs, specialized roles)

**Cons:**
- 2-3 more years (opportunity cost: ₹30-50 LPA × 2-3 years = ₹60-150L lost)
- Still need interview prep (M.Tech doesn't guarantee job, still need DSA)
- Top companies don't require M.Tech (B.Tech/B.Sc is fine)

**Student context:**
- Financial pressure: {{FINANCIAL_PRESSURE_LEVEL}}
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Recommended path: {{RECOMMENDED_PATH}} (job score: {{JOB_SCORE}}, M.Tech score: {{MTECH_SCORE}})

**Recommendation logic:**
- **Job if:** Competitive positioning HIGH, strong DSA skills, want to earn early, financial pressure HIGH
- **M.Tech if:** Want deep knowledge, interested in research, financial pressure LOW, want specialized roles

**For competitive placements:** Job path is very viable (most FAANG engineers are B.Tech/B.Sc). M.Tech not required.

Write 250-300 words. Balanced, decision-focused. GPT-4o style.`,
        
        callout: {
          type: 'warning',
          text: "For top placements, strong DSA + system design matter more than degree. M.Tech not required for FAANG."
        }
      },
      
      slide5: {
        heading: 'Success Roadmap',
        subheading: '5-8 year journey',
        aiPrompt: `Paint realistic picture of competitive placement career from Year 2 to 5-8 years later.

**Timeline:**
- **Year 2-3:** Intensive interview prep (300+ LeetCode, system design, projects)
- **Year 3 (Aug-Oct):** Placement season - target FAANG/product companies (₹15-30 LPA entry)
- **Year 3-5 (0-2 years exp):** Software Engineer (FAANG/product company) - learn production systems, scale
- **Year 5-7 (2-4 years exp):** Senior Engineer - design systems, lead projects, mentorship
- **Year 7-9 (4-6 years exp):** Tech Lead/Architect - system architecture, tech strategy, team leadership
- **Year 9+:** Principal Engineer/Architect - strategic work, cross-functional leadership, ₹80-120+ LPA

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

**Different paths:**
- **FAANG engineer:** High salary, impact, prestige, competitive
- **Product company engineer:** Good salary, impact, growing companies
- **Startup engineer:** Equity potential, fast growth, varied work
- **Fintech engineer:** Good salary, challenging problems, financial systems

**Reality:**
- 5-10% get FAANG (extremely competitive)
- 20-30% get product companies (competitive)
- 70% get good companies (still good career)

**Student context:**
- Trajectory: {{TRAJECTORY_STATUS}}
- Competitive positioning: {{COMPETITIVE_POSITIONING_BAND}}
- Confidence: {{CONFIDENCE_SCORE}}%

**Key message:** Competitive placements offer best career (salary + impact + growth). Year 2 focus: intensive DSA + system design + projects + interview prep.

Write 250-300 words. Realistic, motivating. GPT-4o style.`,
        
        callout: {
          type: 'success',
          text: 'Start intensive prep NOW. FAANG placement season is in Year 3 (Aug-Oct). You have 12-18 months to prepare. Every day counts!'
        }
      }
    }
  },
];

