/**
 * B.Sc Biology Content - Career Clusters & Stimulation Paths
 * Defines career options and progression paths for biology students
 */

export interface BScBiologySimulationPath {
  id: string;
  path_id: string;
  career_cluster_id: string;
  phase: 'Year 1' | 'Year 2' | 'Year 3';
  title: string;
  name: string;
  icon: string;
  gradient: string;
  description: string;
  
  eligibility: {
    min_research_interest?: number;
    min_experimental_score?: number;
    min_systems_thinking?: number;
    max_financial_pressure?: number;
    archetype_match?: string[];
  };
  
  slides: {
    slide1: string;
    slide2: string;
    slide3: string;
    slide4: string;
    slide5: string;
  };
}

/**
 * B.Sc Biology Year 1 Simulation Paths (5-6 main paths)
 */
export const bscBiologySimulationPathsY1: BScBiologySimulationPath[] = [
  // Path 1: Research & PhD (Academic Biology)
  {
    id: 'research_phd_biology',
    path_id: 'research_phd_biology',
    career_cluster_id: 'research_academia',
    phase: 'Year 1',
    title: 'Research & PhD Path',
    name: 'The Academic Research Route',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    description: 'B.Sc → M.Sc → PhD in Biology. Pure research in cell biology, genetics, ecology, or molecular biology. 8-10 years of study, then research career.',
    
    eligibility: {
      min_research_interest: 0.6,
      min_systems_thinking: 0.5,
      max_financial_pressure: 0.6,
      archetype_match: ['theorist', 'systems_thinker', 'balanced'],
    },
    
    slides: {
      slide1: `**Your Research Decision (Next 6 Months):**

**M.Sc Options:**
• M.Sc Biology (General) - 2 years
• M.Sc Biotechnology - 2 years
• M.Sc Zoology/Botany (Specialized) - 2 years
• Integrated PhD (IISc, IISER) - 5 years direct

**Entrance Exams:**
• CSIR-NET (for fellowship: ₹31k/month)
• GATE Life Sciences (for IIT admission)
• JAM Biology (for IIT admission)
• TIFR/NIMHANS/BARC entrance (research institutes)
• IISER/IISc entrance (integrated PhD)

**Reality Check:** Your research interest and systems thinking scores indicate if this path aligns with your profile. Check your analytics to assess your readiness.

**Why Research?**
• Discovery and contribution to science
• Intellectual fulfillment
• Academic career (Professor)
• But: Low income for 8-10 years (₹25-40k/month stipend)`,

      slide2: `**M.Sc Life (Year 1-2, 2026-2028):**

**Coursework (Semester 1-2):**
• Advanced cell biology, molecular biology, genetics
• Lab work (4-6 hours daily)
• Projects and seminars
• Stipend: ₹5-12k/month (varies by institute)

**Research Projects (Semester 3-4):**
• Thesis work under professor
• Lab techniques: PCR, gel electrophoresis, microscopy
• Paper writing (some students publish)
• Goal: Strong research profile for PhD admission

**PhD Preparation (Month 18-24):**
• PhD entrance exams (GATE, NET, institute-specific)
• Applications to IISc, IISER, TIFR, CSIR labs
• PhD Stipend: ₹31k/month (NET qualified) or ₹12-25k/month

**Your Life:**
• Low income but intellectually stimulating
• Lab work can be isolating
• Competition is high (top institutes have 5% acceptance)`,
      
      slide3: `**PhD & Postdoc Career (Year 3-12, 2028-2038):**

**PhD Years (Age 25-30):**
• Stipend: ₹31-35k/month (if NET qualified)
• Work: 50-60 hours/week in lab
• Publications: Need 2-3 good papers for postdoc
• Goal: Complete PhD in 4-6 years

**Postdoc (Age 30-34):**
• Salary: ₹50-80k/month (India) or $40-60k/year (abroad)
• 2-4 years of postdoc (may need 2-3 postdocs)
• Goal: Build strong publication record for faculty position

**Faculty Position (Age 34-40):**
• Assistant Professor: ₹1-1.5L/month
• Associate Professor: ₹1.5-2L/month (after 5-6 years)
• Work: Teaching + Research + Grant writing

**Age 40 Projection:** Established researcher. Earning ₹1.5-2.5L/month. Publications. Students. Respected in field. But started earning late.`,
      
      slide4: `**Hidden Costs (The Research Route):**

**Financial Sacrifice:**
• 10 years of low income (₹25-40k/month)
• Friends from B.Tech/MBA earning ₹15-40 LPA while you're at ₹4 LPA
• Can't support family financially during PhD/postdoc
• House purchase delayed by 10-15 years

**Uncertainty:**
• PhD admission: 10-20% acceptance rate at top institutes
• Postdoc positions: Competitive, need publications
• Faculty positions: 1000 applicants for 1 position (real numbers)
• 60-70% of PhD graduates never get faculty position

**Work-Life Balance:**
• Lab experiments don't wait for weekends
• 60-hour weeks are normal
• Stress from failed experiments
• Burnout by age 35-40 is common

**Geographic Mobility:**
• PhD in one city, postdoc in another, faculty in third city
• Spouse career affected
• Family roots disrupted
• May need to go abroad for postdoc (good for career, hard on relationships)`,
      
      slide5: `**What Typically Breaks First:**

**For 40% - PhD Admission Failure (Year 1, Age 22-23):**

You finished M.Sc. Applied to 15 PhD programs. Got 2 interviews. Rejected by both. Your research profile wasn't strong enough.

**What breaks:** The academic dream. You take industry job (₹8-12 LPA). Fine career but not research. You watch colleagues do PhD, feeling left behind.

**For 25% - Postdoc Uncertainty (Year 5-7, Age 30-32):**

You finished PhD at age 29. Applied to 50 postdoc positions. Got 5 interviews. 1 offer (abroad, $35k/year). Your partner can't relocate. You take research associate job in India (₹50k/month, temporary).

**What breaks:** Career trajectory. You're stuck in temporary positions. Faculty positions require better profile. You consider industry but feel like "selling out."

**For 20% - Faculty Position Failure (Year 8-12, Age 34-38):**

You did 2 postdocs. Good publications. Applied to 100 faculty positions over 4 years. Got 8 interviews. No offer. Competition is brutal.

**What breaks:** The dream. You accept industry research role (₹12-18 LPA). Good job but not academia. Regret about 12 years invested.

**For 10% - Burnout at Peak (Year 10-15, Age 38-43):**

You got faculty position! Earning ₹1.5L/month. But you're burnt out. 60-hour weeks. Grant writing stress. Teaching load. Family life suffers.

**What breaks:** Health or relationships. Midlife crisis hits. Some switch to industry (better work-life). Some push through but aren't happy.

**For 5% - It Actually Works:**

You love research. Got faculty position at good institute. Earning ₹1.5-2L/month by 35. Publications. Students. Respected. Happy. Rare but possible.`,
    },
  },

  // Path 2: Biotechnology Industry
  {
    id: 'biotech_industry',
    path_id: 'biotech_industry',
    career_cluster_id: 'biotech_pharma',
    phase: 'Year 1',
    title: 'Biotechnology Industry',
    name: 'The Applied Biology Route',
    icon: '🧬',
    gradient: 'from-green-500 to-emerald-600',
    description: 'B.Sc → M.Sc Biotechnology/Microbiology → Industry R&D. Work in pharma, biotech companies. Better salary than research. 6-8 years total.',
    
    eligibility: {
      min_experimental_score: 0.6,
      min_research_interest: 0.4,
      max_financial_pressure: 0.7,
    },
    
    slides: {
      slide1: `**The Industry Path (Next 6 Months):**

**M.Sc Options:**
• M.Sc Biotechnology (applied focus) - 2 years
• M.Sc Microbiology (industry-relevant) - 2 years
• M.Sc Industrial Biotechnology - 2 years
• M.Tech Biotechnology (IIT/NIT) - 2 years (better placement)

**Entrance Exams:**
• GATE Biotechnology (for M.Tech IIT)
• GATE Life Sciences (for M.Sc admission)
• University entrance exams (state universities)

**Prep Strategy:**
• Focus on lab skills (PCR, fermentation, protein purification)
• Industrial internships (crucial for placement)
• Learn Good Laboratory Practices (GLP)

**Why Industry?**
• Better salary than research (₹12-25 LPA starting vs ₹6-8 LPA for research)
• Job security (pharma/biotech companies are stable)
• Applied work (products, not just papers)
• Still technical and scientific`,
      
      slide2: `**M.Sc + Industry Prep (Year 1-2, 2026-2028):**

**M.Sc Biotechnology Life:**
• Coursework: Industrial microbiology, bioprocess engineering, fermentation
• Lab work: Pilot plant, fermentation, downstream processing
• Internships: Summer internships in pharma/biotech companies (₹15-25k/month stipend)
• Projects: Industry-sponsored projects (great for resume)

**Placement Prep (Month 18-24):**
• Companies: Biocon, Dr. Reddy's, Serum Institute, Zydus Cadila, etc.
• Roles: R&D Scientist, Quality Control, Production, Process Development
• Placement: 70-80% placement rate in good M.Sc programs
• Salary: ₹8-15 LPA (varies by company and institute)

**First Job Reality:**
• Starting salary: ₹8-12 LPA (Tier 2 cities), ₹12-18 LPA (metros)
• Work: 40-45 hours/week (better than PhD but still lab work)
• Location: Usually in industrial areas (outside city center)`,
      
      slide3: `**Industry Career (Year 3-10, 2028-2036):**

**First 3 Years (Age 24-27):**
• Role: Junior Scientist / Research Associate
• Salary: ₹10-18 LPA
• Work: Lab work, experiments, documentation
• Learning: GMP, regulatory compliance, scale-up processes

**Mid-Career (Year 4-7, Age 28-31):**
• Senior Scientist / Team Lead
• Salary: ₹18-35 LPA
• Work: Project management, leading experiments, team coordination
• Specialization: R&D, Production, Quality, Regulatory Affairs

**Settled Phase (Year 8-10, Age 32-35):**
• Principal Scientist / Manager
• Salary: ₹30-50 LPA
• Work: Strategic projects, cross-functional teams
• Growth: Can move to management or stay technical

**Age 35 Projection:** ₹35-60 LPA. Manager or Senior Scientist. House bought (maybe). Stable career. Better work-life than research.`,
      
      slide4: `**Hidden Costs (The Industry Route):**

**Salary Ceiling:**
• Industry R&D caps at ₹50-70 LPA (age 40-45)
• Research track has higher ceiling but takes longer
• Management track: Need MBA for higher roles (₹1 Cr+)
• Technical track: Limited after Principal Scientist level

**Work Meaning:**
• You're optimizing processes, not discovering new biology
• Regulatory constraints limit innovation
• Pressure to show "results" every quarter
• Less intellectual freedom than academia

**Geographic Constraints:**
• Pharma hubs: Hyderabad, Mumbai, Pune, Bangalore
• Biotech: Bangalore, Pune, Chennai
• May need to relocate for better opportunities
• Industrial areas (not city center living)

**Innovation vs Compliance:**
• Industry focuses on proven processes
• Innovation is incremental, not breakthrough
• Regulatory compliance (FDA, WHO) is time-consuming
• Red tape can be frustrating for research-oriented people`,
      
      slide5: `**What Typically Breaks First:**

**For 30% - Placement Disappointment (Month 24 of M.Sc):**

You finished M.Sc. Companies visited. But offers were ₹6-8 LPA for Quality Control (not R&D). You wanted research but got routine testing work.

**What breaks:** Expectations. You take the job. It's monotonous. You spend 2-3 years, then switch to another company or pivot to data science.

**For 25% - Salary Stagnation (Year 4-6, Age 28-30):**

You're earning ₹18 LPA. Friends in software are at ₹30-40 LPA. Your growth is slower. You realize industry biology has lower salary ceiling.

**What breaks:** Financial satisfaction. Some pivot to business development (better pay). Some switch to MBA. Some accept lower earning potential.

**For 20% - Meaning Crisis (Year 5-7, Age 29-31):**

You're optimizing fermentation yields, not discovering biology. Work feels... industrial? Your PhD friends are publishing papers. You feel like you "sold out."

**What breaks:** Purpose. Some quit and attempt PhD (rare). Most stay but resent the lack of intellectual challenge. Therapy might help.

**For 15% - Company Shutdown/Layoff (Year 3-8, Any Age):**

Your company's R&D center downsizes. You're laid off. Market is okay but not great for experienced biologists. You scramble for jobs.

**What breaks:** Security. You take lower-paying role or pivot to different field (data science, MBA, consulting).

**For 10% - It Works Well:**

You like applied biology. Salary is good enough (₹35-50 LPA by 30). Work-life balance maintained. Stable career. No regrets.`,
    },
  },

  // Path 3: Teaching & Education
  {
    id: 'teaching_biology',
    path_id: 'teaching_biology',
    career_cluster_id: 'teaching_education',
    phase: 'Year 1',
    title: 'Teaching Career',
    name: 'The Noble & Stable Route',
    icon: '👨‍🏫',
    gradient: 'from-teal-600 to-cyan-700',
    description: 'B.Sc → B.Ed → Teaching (schools/coaching). Or M.Sc → NET → College teaching. Stable income, summers off. But salary ceiling is real.',
    
    eligibility: {
      min_experimental_score: 0.3,
      max_financial_pressure: 0.7,
    },
    
    slides: {
      slide1: `**The Teaching Path (Next 6 Months):**

**Two Routes:**

**Route A: School Teaching**
• B.Ed (1-2 years) after B.Sc
• PGT exam (Post Graduate Teacher)
• Salary: ₹35-70k/month (varies by school type)

**Route B: College Teaching**
• M.Sc Biology (2 years)
• NET/SET exam (Assistant Professor eligibility)
• PhD preferred but not mandatory initially
• Salary: ₹60k-1.5L/month

**Teaching Opportunities:**
• Schools: CBSE/ICSE/State Board
• Coaching: Biology/Science (₹30-80k/month if good)
• Colleges: B.Sc/M.Sc Biology teaching
• Online: Unacademy, Physics Wallah, etc.

**Why Teaching?**
• Early income start (age 23-24)
• Summers off (3 months!)
• Respect in society
• Can do tuitions for extra income
• Job security (especially government schools)`,
      
      slide2: `**Teaching Life (Year 1-5, 2026-2031):**

**If School Teaching:**
• B.Ed year: Pedagogy, internship, lesson planning
• First job: ₹35-50k/month (private), ₹50-70k/month (government)
• Workload: 30-35 periods per week
• Summers: Free! (travel/relax/tuitions)
• Side income: Tuitions = ₹15-30k/month extra

**If College Teaching:**
• M.Sc (2 years) → NET → Assistant Professor
• Starting: ₹60k-80k/month
• Work: Teaching + administrative duties
• Research: Encouraged but not mandatory
• Growth: Requires PhD for promotion

**Total Income:**
• School + Tuitions: ₹50-80k/month (age 24-26)
• College: ₹60k-1L/month (age 25-27)
• Lifestyle: Stable, predictable, summers off`,
      
      slide3: `**Teaching Career Long-Term (Year 6-15, 2032-2041):**

**School Teaching:**
• Year 6-10: Senior Teacher, ₹50-70k/month + tuitions
• Year 11-15: Head of Department, ₹70k-1L/month
• Government: Can reach ₹1-1.5L/month (Principal level)
• Job security: Excellent

**College Teaching:**
• Year 6-10: Assistant Professor → Associate (after PhD)
• Salary: ₹1-1.5L/month (Associate Professor)
• Year 11-15: Professor (requires strong research profile)
• Salary: ₹1.5-2.5L/month

**Online Teaching (If You Build Brand):**
• YouTube channel + online courses
• 5-10 years to build audience
• Top creators: ₹2-10L/month
• Most: ₹50k-2L/month

**Age 35 Realistic:** ₹70k-1.5L/month total. Stable life. Summers off. House in hometown.`,
      
      slide4: `**Hidden Costs (The Teaching Route):**

**Salary Ceiling:**
• School teacher: Caps at ₹1-1.5L/month (age 45-50)
• College teacher: ₹2-3L/month (age 50+, if Professor)
• B.Tech friends: ₹3-8L/month by same age
• Lifetime earnings gap: Significant

**Intellectual Stagnation:**
• Teaching same syllabus for 20 years
• Class 11-12 biology: Cell, genetics, ecology (repeated)
• Brain atrophies if you don't self-study
• Research dreams die by age 28-30

**Work Stress:**
• Student behavior (disrespectful, unmotivated)
• Parents blame you for poor marks
• Management sides with parents (revenue > teacher)
• Emotional toll is real

**Respect vs Income:**
• High social respect ("teacher ji")
• Low financial status (relative to tech/industry)
• Internal conflict: Respected but not wealthy`,
      
      slide5: `**What Typically Breaks First:**

**For 40% - Financial Pressure (Year 3-6, Age 26-29):**

You're earning ₹50k/month (school + tuitions). Friends are at ₹18-25 LPA. Marriage proposals ask "only teacher?" Parents' medical needs. Can't afford.

**What breaks:** Financial sufficiency. Some leave teaching, do MBA or data science bootcamp. Some stay but resent. Bitterness builds.

**For 25% - Monotony Fatigue (Year 5-8, Age 28-31):**

You explained "mitosis" for the 500th time. Same doubt as last year. You realize you'll do this for 25 more years. Existential dread.

**What breaks:** Motivation. You become mediocre teacher (just collecting salary). Or quit and try something else. Usually fails, you come back.

**For 20% - Respect Crisis (Year 4-10, Age 27-33):**

Family event. Cousin works at Google (₹40 LPA). You teach school (₹50k/month). Relatives' tone is pitying. You feel small despite being "respected."

**What breaks:** Self-esteem. You overcompensate by acting superior but inside feel inferior. Therapy might help.

**For 10% - Student Trauma (Year 2-5, Age 24-27):**

Disrespectful students. Principal sided with complaining parent. Your self-worth shattered. Teaching isn't as noble as you thought.

**What breaks:** Idealism. You become cynical teacher. Or leave teaching, feel guilty forever.

**For 5% - It Works Well:**

You genuinely love teaching. Impact on students fulfills you. Money is enough (₹70k-1L/month by 30). Simple life. Happy. Rare but possible.`,
    },
  },

  // Path 4: Bioinformatics/Data Science Pivot
  {
    id: 'bioinformatics_pivot',
    path_id: 'bioinformatics_pivot',
    career_cluster_id: 'tech_computational',
    phase: 'Year 1',
    title: 'Bioinformatics Pivot',
    name: 'The Computational Biology Route',
    icon: '💻',
    gradient: 'from-purple-600 to-pink-700',
    description: 'B.Sc → Learn coding (Python, R) → Bioinformatics/Data Science. Combines biology knowledge with programming. Better salary than pure biology.',
    
    eligibility: {
      max_financial_pressure: 0.6,
      archetype_match: ['systems_thinker', 'theorist'],
    },
    
    slides: {
      slide1: `**The Bioinformatics Path (Next 12 Months):**

**What is Bioinformatics?**
Using programming and data science to analyze biological data (genomics, proteomics, drug discovery).

**The Plan:**
• Month 1-6: Learn Python, R, SQL intensively
• Month 3-12: Bioinformatics courses (Coursera, edX, NPTEL)
• Month 6-12: Build projects (genome analysis, protein structure prediction)
• Month 12-18: Job applications (₹8-20 LPA target)

**Skills Needed:**
• Programming: Python (NumPy, Pandas, BioPython), R
• Biology: Genomics, molecular biology, statistics
• Tools: BLAST, sequence alignment, phylogenetic analysis
• Soft skills: Communication (explaining to biologists and coders)

**Your Current State:**
• Biology knowledge: Strong (you have this!)
• Coding: Need to learn (6-12 months intensive)
• Systems thinking: Helps in understanding complex biological systems

**Reality Check:** Combines your biology passion with better salary prospects. Growing field.`,
      
      slide2: `**Learning Phase (Year 1-2, 2026-2028):**

**Self-Study (6-12 months):**
• Python basics → BioPython → Advanced Python
• R for statistics → Bioconductor packages
• SQL for databases → Biological databases (NCBI, UniProt)
• Machine Learning basics (for genomics analysis)

**Courses:**
• NPTEL: Bioinformatics (free, IIT courses)
• Coursera: Bioinformatics specialization (₹3-5k/month)
• Books: "Bioinformatics Algorithms" (free online)
• Projects: Analyze real genomic data, build portfolio

**M.Sc Option (If You Want):**
• M.Sc Bioinformatics (2 years) - better job prospects
• Or: M.Sc Biology + learn coding on side
• Or: Skip M.Sc, focus on coding bootcamp + biology projects

**Internship Hunt:**
• Bioinformatics companies: Strand Life Sciences, MedGenome
• Pharma: Data science roles in R&D
• Stipend: ₹15-30k/month (if you get it)`,
      
      slide3: `**Bioinformatics Career (Year 3-10, 2028-2036):**

**First Job (Year 1-3, Age 24-27):**
• Role: Junior Bioinformatician / Data Analyst
• Company: Biotech, pharma, genomics companies
• Salary: ₹8-15 LPA starting
• Work: Analyzing genomic data, building pipelines, supporting biologists

**Mid-Career (Year 4-7, Age 28-31):**
• Senior Bioinformatician / Data Scientist
• Salary: ₹18-35 LPA
• Work: Leading projects, building ML models, publishing (sometimes)
• Specialization: Genomics, drug discovery, personalized medicine

**Settled Phase (Year 8-10, Age 32-35):**
• Lead Bioinformatician / Principal Scientist
• Salary: ₹35-60 LPA
• Work: Strategic projects, cross-functional teams, mentoring

**Age 35 Projection:** ₹40-70 LPA. Combines biology passion with good salary. Work-life balance: Better than pure research, worse than software.`,
      
      slide4: `**Hidden Costs (The Bioinformatics Route):**

**Identity Crisis:**
• You studied biology for 3 years
• Now you're writing code more than doing biology
• Biologists see you as "coder," coders see you as "biologist"
• You're neither fish nor fowl

**Skill Treadmill:**
• New tools every year (new sequencing tech = new analysis methods)
• Programming languages evolve
• Need to keep learning (forever)
• Burnout risk if you don't enjoy coding

**Biology vs Code Tension:**
• Pure biologists: "You're not doing real biology"
• Pure coders: "Your code is not as good as CS people"
• You're constantly justifying your existence

**Job Market:**
• Smaller market than pure software/data science
• Niche field (fewer opportunities than general biology or general coding)
• Location dependent (Bangalore, Hyderabad, Pune mainly)
• May need to relocate`,
      
      slide5: `**What Typically Breaks First:**

**For 35% - Entry Barrier (Year 1, Age 23-24):**

You learned coding for 12 months. Applied to 100 companies. Got 5 interviews. No offer. Your coding skills weren't strong enough, or biology background wasn't valued.

**What breaks:** The pivot dream. You take data analyst role (₹8-12 LPA, no biology). Or go back to pure biology path. 12 months "wasted."

**For 25% - Code Fatigue (Year 2-4, Age 25-27):**

You got bioinformatics job! But you're coding 80% of the time. Debugging scripts. Database queries. Less biology than you thought. You miss lab work.

**What breaks:** Biology passion. You realize you're becoming a coder who happens to work on biology data. Some pivot to pure software (better pay). Some go back to M.Sc for lab biology.

**For 20% - Salary Ceiling (Year 4-7, Age 28-31):**

You're earning ₹22 LPA. Pure software friends are at ₹35-50 LPA. Bioinformatics has lower ceiling than general data science. You feel underpaid.

**What breaks:** Financial satisfaction. Some pivot to pure data science (better pay, less biology). Some accept lower ceiling but stay in field they love.

**For 15% - Field Stagnation (Year 5-8, Age 29-32):**

Bioinformatics tools are becoming automated. AI is doing sequence analysis. Your role is becoming less technical, more "run this tool and report results."

**What breaks:** Career trajectory. You're becoming tool operator, not scientist. Some upskill to ML/AI (hard pivot). Some accept reduced role.

**For 5% - It Actually Works:**

You love combining biology and coding. Salary is good (₹35-50 LPA by 30). Work is interesting. Growing field. No regrets.`,
    },
  },
];

/**
 * B.Sc Biology Year 2 Simulation Paths
 * NOTE: Year 2 paths are generated dynamically using AI (careerPathGenerator.ts)
 * No static templates - paths are generated on-demand based on user analytics
 */
export const bscBiologySimulationPathsY2: BScBiologySimulationPath[] = [];

/**
 * B.Sc Biology Year 3 Simulation Paths (4-5 main paths)
 */
export const bscBiologySimulationPathsY3: BScBiologySimulationPath[] = [
  // Path 1: M.Sc → PhD (Research Path)
  {
    id: 'msc_phd_research',
    path_id: 'msc_phd_research',
    career_cluster_id: 'research_academia',
    phase: 'Year 3',
    title: 'M.Sc → PhD Research Path',
    name: 'The Academic Research Route',
    icon: '🔬',
    gradient: 'from-blue-500 to-purple-600',
    description: 'B.Sc → M.Sc → PhD in Biology. Pure research in molecular biology, genetics, ecology, or specialized fields. 8-10 years of study, then research career in academia or research institutes.',
    
    eligibility: {
      min_research_interest: 0.6,
      max_financial_pressure: 0.6,
      archetype_match: ['theorist', 'systems_thinker', 'balanced'],
    },
    
    slides: {
      slide1: `**Your Research Decision (Next 6 Months):**

**M.Sc Options:**
• M.Sc Biology (General) - 2 years
• M.Sc Biotechnology - 2 years
• M.Sc Molecular Biology/Genetics - 2 years
• M.Sc Ecology/Environmental Biology - 2 years
• Integrated PhD (IISc, IISER) - 5 years direct

**Entrance Exams:**
• CSIR-NET (for fellowship: ₹31k/month)
• GATE Life Sciences (for IIT admission)
• JAM Biology (for IIT admission)
• TIFR/NIMHANS/BARC entrance (research institutes)
• IISER/IISc entrance (integrated PhD)

**Reality Check:** Your research interest and specialization clarity indicate if this path aligns with your profile. Check your analytics to assess your readiness.

**Why Research?**
• Discovery and contribution to science
• Intellectual fulfillment
• Academic career (Professor)
• But: Low income for 8-10 years (₹25-40k/month stipend)`,

      slide2: `**M.Sc Life (Year 1-2, 2026-2028):**

**Coursework (Semester 1-2):**
• Advanced cell biology, molecular biology, genetics
• Lab work (4-6 hours daily)
• Projects and seminars
• Stipend: ₹5-12k/month (varies by institute)

**Research Projects (Semester 3-4):**
• Thesis work under professor
• Lab techniques: PCR, gel electrophoresis, microscopy, sequencing
• Paper writing (some students publish)
• Goal: Strong research profile for PhD admission

**PhD Preparation (Month 18-24):**
• PhD entrance exams (GATE, NET, institute-specific)
• Applications to IISc, IISER, TIFR, CSIR labs, IITs
• PhD Stipend: ₹31k/month (NET qualified) or ₹12-25k/month

**Your Life:**
• Academic focus, less social life
• Lab work is demanding but intellectually rewarding
• Building research network`,

      slide3: `**PhD Life (Year 3-8, 2028-2033):**

**First 2 Years (Coursework + Lab Rotation):**
• Advanced courses in specialization
• Lab rotations to find advisor
• Stipend: ₹31k/month (NET) or ₹12-25k/month
• Age: 24-26, still student life

**Research Phase (Year 3-6):**
• Independent research project
• Lab work: 50-60 hours/week
• Paper writing and publications
• Conference presentations
• Stipend: ₹31-35k/month (NET) or ₹20-28k/month

**Thesis Writing (Year 7-8):**
• Writing dissertation
• Defense preparation
• Job applications (postdoc or faculty)
• Age: 30-32, still student income

**Reality:** PhD is long (5-7 years), low income, but intellectually fulfilling if you love research.`,

      slide4: `**Post-PhD Career (Year 9-15, 2033-2039):**

**Postdoc (2-4 years, Age 32-36):**
• Salary: ₹40-60k/month (India) or $45-55k/year (abroad)
• Research in different lab
• Building publication record
• Goal: Faculty position or industry research

**Assistant Professor (Age 36-40):**
• Salary: ₹70k-1.2 LPA (state universities) or ₹1.5-2.5 LPA (central universities)
• Teaching + research
• Grant writing (crucial for career)
• Tenure track (6-7 years to associate)

**Associate Professor (Age 40-45):**
• Salary: ₹1.5-3 LPA
• Established researcher
• More teaching, less lab work
• Mentoring PhD students

**Age 45 Projection:** ₹2-4 LPA. Professor or Senior Scientist. Research career established. Lower income than industry but intellectual freedom.`,

      slide5: `**What Typically Breaks First:**

**For 40% - Financial Reality (Year 2-3 of PhD):**

You're 26-27, still earning ₹31k/month. Friends in industry are earning ₹15-20 LPA. Family pressure increases. You question if research is worth the financial sacrifice.

**What breaks:** Financial patience. Some continue, some pivot to industry after PhD, some leave PhD for industry jobs.

**For 30% - Research Burnout (Year 4-5 of PhD):**

Lab work is repetitive. Experiments fail. Publications are slow. You realize research is 90% failure, 10% success. The intellectual fulfillment you expected isn't there.

**What breaks:** Research passion. Some finish PhD but don't pursue academic career, some switch to industry research, some leave academia entirely.

**For 20% - Academic Job Market (Post-PhD):**

You finish PhD at 32. Academic jobs are scarce. You do 2-3 postdocs (age 32-38). Still no faculty position. Competition is intense. You realize academic career is uncertain.

**What breaks:** Academic career dream. Many PhDs end up in industry or teaching positions, not research faculty.

**The 10% Who Thrive:**
• Genuinely love research (not just the idea of it)
• Financial support (family or savings)
• Strong publication record
• Good advisor and network
• Get faculty position by age 35-38`,
    },
  },

  // Path 2: M.Tech → Industry R&D
  {
    id: 'mtech_industry',
    path_id: 'mtech_industry',
    career_cluster_id: 'industry_rd',
    phase: 'Year 3',
    title: 'M.Tech → Industry R&D',
    name: 'The Industry Research Route',
    icon: '🏭',
    gradient: 'from-green-500 to-teal-600',
    description: 'B.Sc → M.Tech Biotechnology → Industry R&D. Applied research in pharma/biotech companies. Better salary than research, job security, but less intellectual freedom.',
    
    eligibility: {
      min_research_interest: 0.4,
      max_financial_pressure: 0.7,
      archetype_match: ['practical', 'balanced', 'experimental'],
    },
    
    slides: {
      slide1: `**Your Industry Decision (Next 6 Months):**

**M.Tech Options:**
• M.Tech Biotechnology (IIT/NIT) - 2 years
• M.Tech Industrial Biotechnology - 2 years
• M.Tech Biochemical Engineering - 2 years
• M.Sc Biotechnology (applied focus) - 2 years

**Entrance Exams:**
• GATE Biotechnology (for M.Tech IIT)
• GATE Life Sciences (for M.Tech admission)
• University entrance exams

**Prep Strategy:**
• Focus on lab skills (PCR, fermentation, protein purification)
• Industrial internships (crucial for placement)
• Learn Good Laboratory Practices (GLP)

**Why Industry?**
• Better salary than research (₹12-25 LPA starting vs ₹6-8 LPA for research)
• Job security (pharma/biotech companies are stable)
• Applied work (products, not just papers)
• Still technical and scientific`,

      slide2: `**M.Tech Life (Year 1-2, 2026-2028):**

**M.Tech Biotechnology Life:**
• Coursework: Industrial microbiology, bioprocess engineering, fermentation
• Lab work: Pilot plant, fermentation, downstream processing
• Internships: Summer internships in pharma/biotech companies (₹15-25k/month stipend)
• Projects: Industry-sponsored projects (great for resume)

**Placement Prep (Month 18-24):**
• Companies: Biocon, Dr. Reddy's, Serum Institute, Zydus Cadila, Cipla, etc.
• Roles: R&D Scientist, Quality Control, Production, Process Development
• Placement: 70-80% placement rate in good M.Tech programs
• Salary: ₹8-15 LPA (varies by company and institute)

**First Job Reality:**
• Starting salary: ₹8-12 LPA (Tier 2 cities), ₹12-18 LPA (metros)
• Work: 40-45 hours/week (better than PhD but still lab work)
• Location: Usually in industrial areas (outside city center)`,

      slide3: `**Industry Career (Year 3-10, 2028-2036):**

**First 3 Years (Age 24-27):**
• Role: Junior Scientist / Research Associate
• Salary: ₹10-18 LPA
• Work: Lab work, experiments, documentation
• Learning: GMP, regulatory compliance, scale-up processes

**Mid-Career (Year 4-7, Age 28-31):**
• Senior Scientist / Team Lead
• Salary: ₹18-35 LPA
• Work: Project management, leading experiments, team coordination
• Specialization: R&D, Production, Quality, Regulatory Affairs

**Settled Phase (Year 8-10, Age 32-35):**
• Principal Scientist / Manager
• Salary: ₹30-50 LPA
• Work: Strategic projects, cross-functional teams
• Growth: Can move to management or stay technical

**Age 35 Projection:** ₹35-60 LPA. Manager or Senior Scientist. House bought (maybe). Stable career. Better work-life than research.`,

      slide4: `**Hidden Costs (The Industry Route):**

**Salary Ceiling:**
• Industry R&D caps at ₹50-70 LPA (age 40-45)
• Research track has higher ceiling but takes longer
• Management track: Need MBA for higher roles (₹1 Cr+)
• Technical track: Limited after Principal Scientist level

**Work Meaning:**
• You're optimizing processes, not discovering new biology
• Regulatory constraints limit innovation
• Pressure to show "results" every quarter
• Less intellectual freedom than academia

**Geographic Constraints:**
• Pharma hubs: Hyderabad, Mumbai, Pune, Bangalore
• Biotech: Bangalore, Pune, Chennai
• May need to relocate for better opportunities
• Industrial areas (not city center living)

**Innovation vs Compliance:**
• Industry focuses on proven processes
• Innovation is incremental, not breakthrough
• Regulatory compliance (FDA, WHO) is time-consuming
• Red tape can be frustrating for research-oriented people`,

      slide5: `**What Typically Breaks First:**

**For 30% - Placement Disappointment (Month 24 of M.Tech):**

You finished M.Tech. Companies visited. But offers were ₹6-8 LPA for Quality Control (not R&D). You wanted research but got routine testing work.

**What breaks:** Expectations. You take the job. It's monotonous. You spend 2-3 years, then switch to another company or pivot to data science.

**For 25% - Salary Stagnation (Age 28-30):**

You're a Senior Scientist earning ₹20 LPA. Peers in IT/consulting are earning ₹30-40 LPA. You realize biology salaries are lower than other fields.

**What breaks:** Financial satisfaction. Some stay (they like the work), some pivot to MBA/consulting, some switch to data science.

**For 20% - Intellectual Dissatisfaction (Year 3-5):**

You realize industry R&D is about optimization, not discovery. You miss the intellectual freedom of research. But you can't go back (financial commitments).

**What breaks:** Career satisfaction. Some find meaning in applied work, some pivot to startups, some do part-time PhD.

**The 25% Who Thrive:**
• Enjoy applied, practical work
• Comfortable with industry pace
• Good at process optimization
• Find meaning in products, not papers
• Advance to management or technical leadership`,
    },
  },

  // Path 3: Direct Industry Job (Pharma/Biotech)
  {
    id: 'direct_industry_job',
    path_id: 'direct_industry_job',
    career_cluster_id: 'industry_jobs',
    phase: 'Year 3',
    title: 'Direct Industry Job',
    name: 'The Immediate Employment Route',
    icon: '💼',
    gradient: 'from-orange-500 to-red-600',
    description: 'B.Sc → Direct job in pharma/biotech. Quality control, production, sales. Immediate income, but limited growth without M.Sc/M.Tech.',
    
    eligibility: {
      max_financial_pressure: 0.8,
      archetype_match: ['practical', 'immediate'],
    },
    
    slides: {
      slide1: `**Your Direct Job Decision (Next 6 Months):**

**Job Options:**
• Quality Control (QC) - Testing and validation
• Production - Manufacturing processes
• Sales & Marketing - Pharma/biotech products
• Clinical Research - Trial coordination
• Regulatory Affairs - Compliance and documentation

**Companies:**
• Pharma: Cipla, Sun Pharma, Dr. Reddy's, Lupin
• Biotech: Biocon, Serum Institute, Bharat Biotech
• CROs: Syngene, GVK Bio, Jubilant Biosys

**Reality Check:**
• Starting salary: ₹3-6 LPA (QC/Production), ₹4-8 LPA (Sales)
• Growth: Limited without M.Sc/M.Tech
• Work: Routine, less technical than R&D
• But: Immediate income, job security

**Why Direct Job?**
• Financial urgency (need income now)
• Family constraints
• Not interested in further studies
• Prefer practical work over research`,

      slide2: `**First Job Life (Year 1-3, 2026-2029):**

**Quality Control Role:**
• Testing samples (drugs, biologics)
• Documentation and compliance
• Shift work (some companies)
• Salary: ₹3-5 LPA (Tier 2), ₹4-6 LPA (metros)
• Age: 21-24, entry-level

**Production Role:**
• Manufacturing processes
• Batch records and documentation
• Shift work (common)
• Salary: ₹3-5 LPA
• Work: Repetitive but stable

**Sales Role:**
• Pharma/biotech product sales
• Field work, customer visits
• Commission-based (variable income)
• Salary: ₹4-8 LPA (base + commission)
• Work: Travel, relationship building

**Reality:** Work is routine, less intellectually challenging, but provides immediate income and stability.`,

      slide3: `**Career Growth (Year 4-8, 2029-2033):**

**Without Further Education:**
• Senior QC/Production Executive
• Salary: ₹5-8 LPA (age 25-28)
• Limited growth ceiling
• May need to switch companies for raises

**With Part-Time M.Sc/M.Tech:**
• Can move to R&D or technical roles
• Salary: ₹8-12 LPA (age 26-29)
• Better growth prospects
• But: Balancing work and studies is hard

**Career Pivots:**
• Sales → Business Development (₹8-15 LPA)
• QC → Regulatory Affairs (₹6-10 LPA)
• Production → Process Development (₹7-12 LPA)

**Age 30 Projection:** ₹8-15 LPA. Mid-level role. Stable but limited growth. Many consider M.Sc/M.Tech for career advancement.`,

      slide4: `**Hidden Costs (The Direct Job Route):**

**Growth Ceiling:**
• Without M.Sc/M.Tech: ₹8-12 LPA max (age 30-35)
• With M.Sc/M.Tech: ₹15-25 LPA possible
• Management roles: Need MBA (₹20-40 LPA)
• Technical roles: Limited without advanced degree

**Intellectual Satisfaction:**
• Work is routine and repetitive
• Less technical challenge
• Limited learning opportunities
• May feel "stuck" in routine work

**Career Regret:**
• Many wish they did M.Sc/M.Tech earlier
• Hard to go back to studies after work
• Financial commitments make further education difficult
• Age becomes a factor (30+ for M.Sc is harder)

**Comparison with Peers:**
• Friends with M.Sc/M.Tech: ₹12-20 LPA (age 26-28)
• You: ₹6-8 LPA (age 26-28)
• Salary gap widens over time
• Career opportunities are limited`,

      slide5: `**What Typically Breaks First:**

**For 40% - Growth Frustration (Age 25-27):**

You've been working 2-3 years. Salary is ₹5-6 LPA. You see peers with M.Sc/M.Tech earning ₹12-15 LPA. You realize you need further education.

**What breaks:** Career satisfaction. Some do part-time M.Sc, some quit for full-time M.Sc, some switch to sales/business development.

**For 30% - Routine Burnout (Year 2-3):**

Work is repetitive. Same tests, same processes, same documentation. You miss intellectual challenge. You realize you want more technical work.

**What breaks:** Job satisfaction. Some pivot to R&D roles (with M.Sc), some switch companies, some leave biology entirely.

**For 20% - Financial Regret (Age 28-30):**

You took the job for immediate income. But now you're earning ₹8 LPA while peers with M.Sc/M.Tech are earning ₹18-25 LPA. The initial income advantage is gone.

**What breaks:** Financial satisfaction. Many regret not doing M.Sc/M.Tech earlier. Some do it now (harder at 28-30), some accept the trade-off.

**The 10% Who Thrive:**
• Genuinely enjoy practical, routine work
• Good at sales/business development
• Advance to management (with MBA)
• Find meaning in stability and security
• Don't need intellectual challenge`,
    },
  },

  // Path 4: Teaching Career
  {
    id: 'teaching_career',
    path_id: 'teaching_career',
    career_cluster_id: 'teaching_academia',
    phase: 'Year 3',
    title: 'Teaching Career',
    name: 'The Academic Teaching Route',
    icon: '📚',
    gradient: 'from-purple-500 to-pink-600',
    description: 'B.Sc → M.Sc → Teaching position or research fellowship. Teaching in colleges, coaching institutes, or research fellowships. Lower salary but stable and meaningful.',
    
    eligibility: {
      min_research_interest: 0.3,
      archetype_match: ['theorist', 'balanced'],
    },
    
    slides: {
      slide1: `**Your Teaching Decision (Next 6 Months):**

**Teaching Options:**
• M.Sc → College Lecturer (state/private colleges)
• M.Sc → Coaching Institute (NEET/Biology coaching)
• M.Sc → Research Fellowship (teaching + research)
• M.Sc → Government School Teacher (after B.Ed)

**Requirements:**
• M.Sc Biology (minimum)
• NET/SET (for college lecturer)
• B.Ed (for school teacher)
• Teaching experience (preferred)

**Reality Check:**
• Starting salary: ₹3-6 LPA (private colleges), ₹5-8 LPA (government)
• Coaching: ₹4-10 LPA (varies by institute)
• Research fellowship: ₹5-8 LPA
• Work: Teaching + some research (colleges)

**Why Teaching?**
• Meaningful work (shaping students)
• Stable career
• Academic environment
• But: Lower salary than industry`,

      slide2: `**M.Sc + Teaching Prep (Year 1-2, 2026-2028):**

**M.Sc Life:**
• Coursework in biology specialization
• Teaching assistantship (if available)
• NET/SET preparation (for college lecturer)
• B.Ed (if interested in school teaching)

**Teaching Experience:**
• Tutoring (part-time)
• Teaching assistant in college
• Coaching classes (NEET/Biology)
• Build teaching portfolio

**NET/SET Exam:**
• CSIR-NET (for college lecturer)
• SET (state-level)
• GATE (for some positions)
• Preparation: 6-12 months

**Reality:** Teaching requires M.Sc minimum. NET/SET increases opportunities. Teaching experience is crucial.`,

      slide3: `**Teaching Career (Year 3-10, 2028-2036):**

**College Lecturer (Age 24-30):**
• Private colleges: ₹3-6 LPA
• Government colleges: ₹5-8 LPA (after NET)
• Work: Teaching + some research
• Job security: Moderate (private), High (government)

**Senior Lecturer/Assistant Professor (Age 30-35):**
• Salary: ₹6-12 LPA (private), ₹8-15 LPA (government)
• More teaching, some research
• Administrative duties
• Growth: Slow but steady

**Associate Professor (Age 35-40):**
• Salary: ₹10-18 LPA
• Established teacher
• Research (if interested)
• Mentoring students

**Age 40 Projection:** ₹12-20 LPA. Associate Professor or Senior Lecturer. Stable career. Lower income than industry but meaningful work.`,

      slide4: `**Hidden Costs (The Teaching Route):**

**Salary Ceiling:**
• Teaching salaries are lower than industry
• Private colleges: ₹8-15 LPA max (age 40-45)
• Government colleges: ₹15-25 LPA (with PhD)
• Coaching: Variable (₹10-20 LPA possible)

**Career Growth:**
• Slow promotion (seniority-based)
• Need PhD for higher positions
• Limited research opportunities (without PhD)
• Administrative roles (if interested)

**Work-Life Balance:**
• Teaching load: 15-20 hours/week
• Preparation time: 10-15 hours/week
• Research (if doing): Additional time
• Summers: Free (colleges) or coaching (extra income)

**Comparison with Industry:**
• Industry: ₹15-25 LPA (age 28-30)
• Teaching: ₹6-10 LPA (age 28-30)
• Salary gap is significant
• But: Teaching offers stability and meaning`,

      slide5: `**What Typically Breaks First:**

**For 35% - Salary Dissatisfaction (Age 26-28):**

You're a college lecturer earning ₹5 LPA. Friends in industry are earning ₹12-15 LPA. You question if teaching is worth the financial sacrifice.

**What breaks:** Financial satisfaction. Some stay (they love teaching), some pivot to coaching (better pay), some leave for industry.

**For 25% - Teaching Burnout (Year 3-5):**

Teaching the same courses year after year. Students are disinterested. Administrative work is frustrating. You miss research or industry challenge.

**What breaks:** Career satisfaction. Some do PhD (for research), some pivot to coaching (better pay), some switch to industry.

**For 20% - Career Stagnation (Age 30-35):**

You're still a lecturer. Promotion is slow. You realize you need PhD for growth. But doing PhD at 30+ is hard (financial, family commitments).

**What breaks:** Career growth. Some do part-time PhD, some accept stagnation, some pivot to coaching or industry.

**The 20% Who Thrive:**
• Genuinely love teaching
• Find meaning in student success
• Comfortable with lower salary
• Good at coaching (better pay)
• Advance to administrative roles`,
    },
  },
];

/**
 * Get eligible simulation paths based on analytics (Year 1, 2, or 3)
 * Year 2: Returns empty array - paths are generated dynamically via AI
 * Year 1 & 3: Returns eligible paths from static templates
 */
export function getEligibleBScBiologySimulationPaths(
  analytics: any
): BScBiologySimulationPath[] {
  const { indices, signals, primary_analytics } = analytics;
  
  // Determine year from analytics structure
  let year = 1;
  if (primary_analytics?.specialization_profile) {
    year = 2;
  } else if (indices?.decision_confidence_score !== undefined || indices?.specialization_clarity_score !== undefined) {
    year = 3;
  }
  
  // Year 2: No static templates - paths generated dynamically via AI
  if (year === 2) {
    return [];
  }
  
  // Year 3: Filter static templates based on recommended paths
  if (year === 3) {
    const recommendedPaths = analytics.recommended_paths || [];
    const pathIds = new Set(recommendedPaths.map((p: any) => p.path_id));
    
    return bscBiologySimulationPathsY3.filter((path) => {
      // Include if path is in recommended paths
      if (pathIds.has(path.path_id)) {
        return true;
      }
      
      // Also check eligibility criteria
      const { eligibility } = path;
      
      // Check research interest (for research paths)
      if (eligibility.min_research_interest && (signals?.research_interest_very_high || 0) < eligibility.min_research_interest) {
        return false;
      }
      
      // Check financial pressure
      if (eligibility.max_financial_pressure) {
        const financialPressure = signals?.income_urgency_very_high || signals?.income_urgency_high || 0;
        if (financialPressure > eligibility.max_financial_pressure) {
          return false;
        }
      }
      
      return true;
    });
  }
  
  // Year 1: Filter static templates
  return bscBiologySimulationPathsY1.filter((path) => {
    const { eligibility } = path;
    
    // Check research interest
    if (eligibility.min_research_interest && signals.research_interest < eligibility.min_research_interest) {
      return false;
    }
    
    // Check experimental score
    if (eligibility.min_experimental_score && indices.experimental_biology_score / 100 < eligibility.min_experimental_score) {
      return false;
    }
    
    // Check systems thinking
    if (eligibility.min_systems_thinking && indices.systems_thinking_score / 100 < eligibility.min_systems_thinking) {
      return false;
    }
    
    // Check financial pressure (max means this path is NOT good for high financial pressure)
    if (eligibility.max_financial_pressure && signals.financial_pressure > eligibility.max_financial_pressure) {
      return false;
    }
    
    // Check archetype match
    const archetype = indices.biology_archetype || 'balanced';
    if (eligibility.archetype_match && !eligibility.archetype_match.includes(archetype)) {
      return false;
    }
    
    return true;
  });
}

/**
 * Get simulation path by ID (Year 1, 2, or 3)
 */
export function getBScBiologySimulationPathById(pathId: string, year?: number): BScBiologySimulationPath | null {
  // Year 2: Search Y2 paths (empty, but check anyway)
  if (year === 2) {
    return bscBiologySimulationPathsY2.find((p) => p.id === pathId || p.path_id === pathId) || null;
  }
  
  // Year 3: Search Y3 paths
  if (year === 3) {
    return bscBiologySimulationPathsY3.find((p) => p.id === pathId || p.path_id === pathId) || null;
  }
  
  // Year 1: Search Y1 paths
  return bscBiologySimulationPathsY1.find((p) => p.id === pathId || p.path_id === pathId) || null;
}

