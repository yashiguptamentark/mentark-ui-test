/**
 * ENGINEERING EXAMPLES LIBRARY
 * 
 * Real-life engineering career stories and examples for all engineering branches.
 * Used to make analytics descriptions more relatable and engaging.
 * 
 * Tone: Big-brother/sister sharing experiences
 * Format: Short, punchy stories with lessons
 */

import { EngineeringBranch, getBranchConfig } from '../engineering/engineeringBranchConfig';

export interface EngineeringExample {
  story: string;
  lesson: string;
  context: 'year1' | 'year2' | 'year3' | 'year4' | 'all';
  category: 'success' | 'learning' | 'pivot' | 'financial' | 'skill' | 'career_path' | 'higher_studies';
  location?: 'mumbai' | 'delhi' | 'bangalore' | 'tier2' | 'all';
  career_cluster?: 'software_engineering' | 'data_engineering' | 'ml_engineering' | 'backend' | 'frontend' | 'fullstack' | 'systems' | 'cloud_devops' | 'security' | 'product' | 'design_engineering' | 'automotive' | 'thermal_engineering' | 'production_engineering' | 'project_management' | 'research_development' | 'power_systems' | 'control_systems' | 'renewable_energy' | 'electrical_design' | 'manufacturing' | 'embedded_systems' | 'vlsi' | 'signal_processing' | 'telecommunications' | 'consumer_electronics';
}

/**
 * Year 1 Examples - Foundation & Adjustment
 */
export const ENGINEERING_Y1_EXAMPLES: EngineeringExample[] = [
  {
    story: "I know Arjun from Bangalore - he was overwhelmed in Year 1, juggling programming, math, physics, and engineering drawing. By mid-semester, he was struggling with time management. Then he focused on just one thing: mastering one programming language (Python). He built 3 small projects, contributed to open source, and landed a summer internship at a startup. That one skill opened doors.",
    lesson: "Focus beats spreading thin. Master one programming language deeply rather than dabbling in many.",
    context: 'year1',
    category: 'skill',
    location: 'bangalore',
    career_cluster: 'software_engineering'
  },
  {
    story: "Remember Priya? She thought CSE was all about coding. First semester hit her hard - failed Data Structures. Reality check: CSE needs problem-solving, logic, and persistence, not just syntax. She adjusted, started solving problems daily on LeetCode, and by Year 2, she was acing DSA exams.",
    lesson: "CSE isn't just coding. Problem-solving, algorithms, and consistent practice matter more than memorizing syntax.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call him Rohan. He was confused about specializations in Year 1, tried web development, then machine learning, then cybersecurity. By Year 2, he had clarity because he did 3 small projects in different areas. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different domains, but reflect on what you learn from each project.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I've seen students who built a simple GitHub portfolio in Year 1 - just 3-4 projects: a calculator, a todo app, a basic website. Nothing fancy. But when internship season came, they stood out. One student got an internship just because the recruiter liked their GitHub activity.",
    lesson: "Small actions compound. A GitHub profile, a few projects, one skill - these add up.",
    context: 'year1',
    category: 'success',
    location: 'all'
  },
  {
    story: "I know someone from Mumbai who struggled with math in Year 1. Failed Discrete Math. Instead of giving up, they joined study groups, practiced daily, and by Year 2, they were helping others. Math is foundational - don't skip it.",
    lesson: "Math foundations matter. Discrete Math, Linear Algebra, Calculus - these are used in algorithms, ML, and systems.",
    context: 'year1',
    category: 'learning',
    location: 'mumbai'
  },
  // ME (Mechanical Engineering) Year 1 Examples
  {
    story: "I know Vikram from Pune - he was overwhelmed in Year 1, juggling CAD, thermodynamics, mechanics, and engineering drawing. By mid-semester, he was struggling with time management. Then he focused on just one thing: mastering CAD (SolidWorks). He designed 5 components, built a portfolio, and landed a summer internship at an automotive company. That one skill opened doors.",
    lesson: "Focus beats spreading thin. Master one CAD software deeply (SolidWorks, CATIA, AutoCAD) rather than dabbling in many.",
    context: 'year1',
    category: 'skill',
    location: 'tier2',
    career_cluster: 'design_engineering'
  },
  {
    story: "Remember Anjali? She thought Mechanical Engineering was all about theory. First semester hit her hard - failed Engineering Mechanics. Reality check: ME needs problem-solving, visualization, and hands-on practice, not just memorizing formulas. She adjusted, started solving problems daily, built physical models, and by Year 2, she was acing design exams.",
    lesson: "ME isn't just theory. Problem-solving, visualization, and hands-on practice matter more than memorizing formulas.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call him Rahul. He was confused about specializations in Year 1, tried automotive design, then thermal systems, then manufacturing. By Year 2, he had clarity because he did 3 small projects in different areas. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different domains (design, thermal, manufacturing), but reflect on what you learn from each project.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I've seen students who built a simple portfolio in Year 1 - just 3-4 CAD designs: a gear mechanism, a bracket, a simple assembly. Nothing fancy. But when internship season came, they stood out. One student got an internship just because the recruiter liked their CAD portfolio.",
    lesson: "Small actions compound. A CAD portfolio, a few designs, one skill - these add up.",
    context: 'year1',
    category: 'success',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  {
    story: "I know someone from Chennai who struggled with thermodynamics in Year 1. Failed Heat Transfer. Instead of giving up, they joined study groups, practiced daily, and by Year 2, they were helping others. Thermodynamics is foundational - don't skip it.",
    lesson: "Thermodynamics foundations matter. Heat Transfer, Fluid Mechanics, Energy Systems - these are used in thermal engineering, HVAC, and energy systems.",
    context: 'year1',
    category: 'learning',
    location: 'tier2',
    career_cluster: 'thermal_engineering'
  },
  // ECE (Electronics & Communication Engineering) Year 1 Examples
  {
    story: "I know Ravi from Bangalore - he was overwhelmed in Year 1, juggling circuit theory, digital electronics, signals, and communication systems. By mid-semester, he was struggling with time management. Then he focused on just one thing: mastering circuit analysis (SPICE simulation). He analyzed 10 circuits, built a portfolio, and landed a summer internship at an electronics company. That one skill opened doors.",
    lesson: "Focus beats spreading thin. Master one analysis tool deeply (SPICE, MATLAB, Simulink) rather than dabbling in many.",
    context: 'year1',
    category: 'skill',
    location: 'bangalore',
    career_cluster: 'embedded_systems'
  },
  {
    story: "Remember Sneha? She thought ECE was all about theory. First semester hit her hard - failed Digital Electronics. Reality check: ECE needs problem-solving, circuit design, and hands-on practice, not just memorizing formulas. She adjusted, started building circuits daily, did breadboard projects, and by Year 2, she was acing design exams.",
    lesson: "ECE isn't just theory. Problem-solving, circuit design, and hands-on practice matter more than memorizing formulas.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call him Karan. He was confused about specializations in Year 1, tried embedded systems, then VLSI, then signal processing. By Year 2, he had clarity because he did 3 small projects in different areas. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different domains (embedded, VLSI, signal processing), but reflect on what you learn from each project.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I've seen students who built a simple portfolio in Year 1 - just 3-4 circuit designs: a power supply, a microcontroller project, a simple communication system. Nothing fancy. But when internship season came, they stood out. One student got an internship just because the recruiter liked their circuit design portfolio.",
    lesson: "Small actions compound. A circuit design portfolio, a few projects, one skill - these add up.",
    context: 'year1',
    category: 'success',
    location: 'all',
    career_cluster: 'embedded_systems'
  },
  {
    story: "I know someone from Hyderabad who struggled with signals and systems in Year 1. Failed Signal Processing. Instead of giving up, they joined study groups, practiced daily, and by Year 2, they were helping others. Signals and systems is foundational - don't skip it.",
    lesson: "Signals and systems foundations matter. Signal Processing, Communication Systems, Digital Signal Processing - these are used in embedded systems, VLSI, and communication engineering.",
    context: 'year1',
    category: 'learning',
    location: 'tier2',
    career_cluster: 'signal_processing'
  },
  // EE (Electrical Engineering) Year 1 Examples
  {
    story: "I know Aditya from Hyderabad - he was overwhelmed in Year 1, juggling circuit theory, power systems, control systems, and electrical machines. By mid-semester, he was struggling with time management. Then he focused on just one thing: mastering circuit analysis (MATLAB/Simulink). He analyzed 10 circuits, built a portfolio, and landed a summer internship at a power company. That one skill opened doors.",
    lesson: "Focus beats spreading thin. Master one analysis tool deeply (MATLAB, Simulink, PSpice) rather than dabbling in many.",
    context: 'year1',
    category: 'skill',
    location: 'tier2',
    career_cluster: 'power_systems'
  },
  {
    story: "Remember Kavya? She thought Electrical Engineering was all about theory. First semester hit her hard - failed Circuit Theory. Reality check: EE needs problem-solving, circuit analysis, and hands-on practice, not just memorizing formulas. She adjusted, started solving problems daily, built circuit models, and by Year 2, she was acing design exams.",
    lesson: "EE isn't just theory. Problem-solving, circuit analysis, and hands-on practice matter more than memorizing formulas.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student I know - let's call him Suresh. He was confused about specializations in Year 1, tried power systems, then control systems, then renewable energy. By Year 2, he had clarity because he did 3 small projects in different areas. Exploration works, but do it intentionally.",
    lesson: "Confusion is normal in Year 1. Try different domains (power systems, control systems, renewable energy), but reflect on what you learn from each project.",
    context: 'year1',
    category: 'learning',
    location: 'all'
  },
  {
    story: "I've seen students who built a simple portfolio in Year 1 - just 3-4 circuit designs: a power supply, a motor controller, a simple automation system. Nothing fancy. But when internship season came, they stood out. One student got an internship just because the recruiter liked their circuit design portfolio.",
    lesson: "Small actions compound. A circuit design portfolio, a few projects, one skill - these add up.",
    context: 'year1',
    category: 'success',
    location: 'all',
    career_cluster: 'electrical_design'
  },
  {
    story: "I know someone from Kolkata who struggled with power systems in Year 1. Failed Electrical Machines. Instead of giving up, they joined study groups, practiced daily, and by Year 2, they were helping others. Power systems is foundational - don't skip it.",
    lesson: "Power systems foundations matter. Electrical Machines, Power Electronics, Control Systems - these are used in power generation, transmission, and automation.",
    context: 'year1',
    category: 'learning',
    location: 'tier2',
    career_cluster: 'power_systems'
  }
];

/**
 * Year 2 Examples - Skill Building & Specialization
 */
export const ENGINEERING_Y2_EXAMPLES: EngineeringExample[] = [
  {
    story: "I know someone who built a portfolio in Year 2 - 3 projects: one full-stack web app (React + Node.js), one data analysis project (Python + Pandas), one mobile app (Flutter). Nothing fancy, but real work. They got a ₹12LPA job right after graduation. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can build, not just what you know.",
    context: 'year2',
    category: 'success',
    location: 'all'
  },
  {
    story: "There's a student from Delhi who was average academically (65% marks) but got into a top M.Tech program because of their projects - they built a recommendation system, contributed to open source, and had strong GitHub activity. Grades matter, but projects matter more.",
    lesson: "M.Tech admissions look at the whole profile. Projects, open source contributions, and practical skills matter as much as grades.",
    context: 'year2',
    category: 'success',
    location: 'delhi',
    career_cluster: 'ml_engineering'
  },
  {
    story: "Let me tell you about someone who focused on backend development in Year 2 - learned Node.js, built REST APIs, deployed on AWS, did 2 internships. Now works at a top startup in Bangalore earning ₹15LPA. Specialization beats being a generalist.",
    lesson: "Pick one stack, go deep. Specialized skills (backend, frontend, ML, DevOps) command higher salaries.",
    context: 'year2',
    category: 'skill',
    location: 'bangalore',
    career_cluster: 'backend'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 technologies superficially - React basics, Python basics, ML basics, cloud basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master one stack deeply > knowing 10 technologies superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all'
  },
  {
    story: "There's this student who got their internship through a college senior. How? They engaged with the senior's LinkedIn posts, contributed to their open source project, built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first - contribute to projects, engage meaningfully.",
    context: 'year2',
    category: 'career_path',
    location: 'all'
  },
  {
    story: "I know someone who pivoted from web development to data engineering in Year 2. How? They did one data project, loved it, then focused on Python, SQL, and cloud. Now they're a data engineer earning ₹18LPA. It's okay to pivot if you find your interest.",
    lesson: "It's normal to pivot in Year 2. Try different domains, find what excites you, then go deep.",
    context: 'year2',
    category: 'pivot',
    location: 'all',
    career_cluster: 'data_engineering'
  },
  // ME (Mechanical Engineering) Year 2 Examples
  {
    story: "I know someone who built a portfolio in Year 2 - 3 projects: one automotive component design (CATIA), one thermal system analysis (ANSYS), one manufacturing process design. Nothing fancy, but real work. They got a ₹8LPA job right after graduation. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can design and analyze, not just what you know.",
    context: 'year2',
    category: 'success',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  {
    story: "There's a student from Coimbatore who was average academically (65% marks) but got into a top M.Tech program because of their projects - they designed a complete gearbox, optimized a heat exchanger, and had strong CAD portfolio. Grades matter, but projects matter more.",
    lesson: "M.Tech admissions look at the whole profile. Design projects, CAD skills, and practical experience matter as much as grades.",
    context: 'year2',
    category: 'success',
    location: 'tier2',
    career_cluster: 'design_engineering'
  },
  {
    story: "Let me tell you about someone who focused on automotive design in Year 2 - learned CATIA, designed vehicle components, did FEA analysis, did 2 internships at automotive companies. Now works at a top automotive company earning ₹10LPA. Specialization beats being a generalist.",
    lesson: "Pick one domain, go deep. Specialized skills (automotive design, thermal systems, manufacturing) command higher salaries.",
    context: 'year2',
    category: 'skill',
    location: 'all',
    career_cluster: 'automotive'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 CAD software superficially - SolidWorks basics, CATIA basics, ANSYS basics, AutoCAD basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master one CAD software deeply > knowing 10 software superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  {
    story: "There's this student who got their internship through a college senior working at an automotive company. How? They engaged with the senior's LinkedIn posts, contributed to their design project, built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first - contribute to design projects, engage meaningfully.",
    context: 'year2',
    category: 'career_path',
    location: 'all',
    career_cluster: 'automotive'
  },
  {
    story: "I know someone who pivoted from design engineering to thermal engineering in Year 2. How? They did one HVAC project, loved it, then focused on heat transfer, fluid mechanics, and energy systems. Now they're a thermal engineer earning ₹9LPA. It's okay to pivot if you find your interest.",
    lesson: "It's normal to pivot in Year 2. Try different domains (design, thermal, manufacturing), find what excites you, then go deep.",
    context: 'year2',
    category: 'pivot',
    location: 'all',
    career_cluster: 'thermal_engineering'
  },
  // EE (Electrical Engineering) Year 2 Examples
  {
    story: "I know someone who built a portfolio in Year 2 - 3 projects: one power system analysis (MATLAB), one control system design (Simulink), one renewable energy system design. Nothing fancy, but real work. They got a ₹7LPA job right after graduation. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can design and analyze, not just what you know.",
    context: 'year2',
    category: 'success',
    location: 'all',
    career_cluster: 'power_systems'
  },
  {
    story: "There's a student from Ahmedabad who was average academically (65% marks) but got into a top M.Tech program because of their projects - they designed a complete power distribution system, optimized a control system, and had strong MATLAB portfolio. Grades matter, but projects matter more.",
    lesson: "M.Tech admissions look at the whole profile. Design projects, analysis skills, and practical experience matter as much as grades.",
    context: 'year2',
    category: 'success',
    location: 'tier2',
    career_cluster: 'control_systems'
  },
  {
    story: "Let me tell you about someone who focused on renewable energy in Year 2 - learned solar system design, wind energy systems, did power system analysis, did 2 internships at renewable energy companies. Now works at a top renewable energy company earning ₹9LPA. Specialization beats being a generalist.",
    lesson: "Pick one domain, go deep. Specialized skills (renewable energy, power systems, control systems) command higher salaries.",
    context: 'year2',
    category: 'skill',
    location: 'all',
    career_cluster: 'renewable_energy'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 software superficially - MATLAB basics, Simulink basics, PSpice basics, AutoCAD basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master one analysis tool deeply > knowing 10 software superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all',
    career_cluster: 'electrical_design'
  },
  {
    story: "There's this student who got their internship through a college senior working at a power company. How? They engaged with the senior's LinkedIn posts, contributed to their power system project, built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first - contribute to design projects, engage meaningfully.",
    context: 'year2',
    category: 'career_path',
    location: 'all',
    career_cluster: 'power_systems'
  },
  {
    story: "I know someone who pivoted from power systems to control systems in Year 2. How? They did one automation project, loved it, then focused on PLC programming, SCADA systems, and industrial automation. Now they're a control systems engineer earning ₹8LPA. It's okay to pivot if you find your interest.",
    lesson: "It's normal to pivot in Year 2. Try different domains (power systems, control systems, renewable energy), find what excites you, then go deep.",
    context: 'year2',
    category: 'pivot',
    location: 'all',
    career_cluster: 'control_systems'
  },
  // ECE (Electronics & Communication Engineering) Year 2 Examples
  {
    story: "I know someone who built a portfolio in Year 2 - 3 projects: one embedded system (Arduino/Raspberry Pi), one VLSI design project (Verilog), one signal processing application (MATLAB). Nothing fancy, but real work. They got a ₹8LPA job right after graduation. The portfolio showed skills, not just grades.",
    lesson: "Portfolio > Grades for getting hired. Show what you can design and build, not just what you know.",
    context: 'year2',
    category: 'success',
    location: 'all',
    career_cluster: 'embedded_systems'
  },
  {
    story: "There's a student from Pune who was average academically (65% marks) but got into a top M.Tech program because of their projects - they designed a complete embedded system, contributed to open source hardware projects, and had strong circuit design portfolio. Grades matter, but projects matter more.",
    lesson: "M.Tech admissions look at the whole profile. Design projects, circuit skills, and practical experience matter as much as grades.",
    context: 'year2',
    category: 'success',
    location: 'tier2',
    career_cluster: 'vlsi'
  },
  {
    story: "Let me tell you about someone who focused on embedded systems in Year 2 - learned Arduino, Raspberry Pi, C/C++, did PCB design, did 2 internships at electronics companies. Now works at a top embedded systems company earning ₹10LPA. Specialization beats being a generalist.",
    lesson: "Pick one domain, go deep. Specialized skills (embedded systems, VLSI, signal processing) command higher salaries.",
    context: 'year2',
    category: 'skill',
    location: 'all',
    career_cluster: 'embedded_systems'
  },
  {
    story: "I know someone who wasted Year 2 learning 10 tools superficially - MATLAB basics, Simulink basics, Verilog basics, PCB basics. When job interviews came, they couldn't demonstrate expertise in anything. Companies want depth, not breadth.",
    lesson: "Master one tool/domain deeply > knowing 10 tools superficially. Depth wins interviews.",
    context: 'year2',
    category: 'learning',
    location: 'all',
    career_cluster: 'vlsi'
  },
  {
    story: "There's this student who got their internship through a college senior working at a semiconductor company. How? They engaged with the senior's LinkedIn posts, contributed to their VLSI project, built a relationship over 6 months. When the senior's company had an opening, they recommended this student.",
    lesson: "Networking isn't asking for favors. It's building relationships by adding value first - contribute to design projects, engage meaningfully.",
    context: 'year2',
    category: 'career_path',
    location: 'all',
    career_cluster: 'vlsi'
  },
  {
    story: "I know someone who pivoted from embedded systems to VLSI in Year 2. How? They did one chip design project, loved it, then focused on Verilog, VLSI design tools, and semiconductor fundamentals. Now they're a VLSI engineer earning ₹9LPA. It's okay to pivot if you find your interest.",
    lesson: "It's normal to pivot in Year 2. Try different domains (embedded, VLSI, signal processing), find what excites you, then go deep.",
    context: 'year2',
    category: 'pivot',
    location: 'all',
    career_cluster: 'vlsi'
  }
];

/**
 * Year 3 Examples - Specialization & Placement Prep
 */
export const ENGINEERING_Y3_EXAMPLES: EngineeringExample[] = [
  {
    story: "I know someone from a tier-3 college who got into IIT M.Tech. How? Strong projects (5 GitHub repos), good GATE score (95 percentile), and compelling SOP about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with strong projects, GATE score, and a compelling story.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'ml_engineering'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹8LPA job at a startup vs ₹15L M.Tech cost. They took the job, worked 2 years, saved money, then did M.Tech part-time. Now they're earning ₹20LPA with no debt. Sometimes the unconventional path works.",
    lesson: "M.Tech isn't the only path. Sometimes work experience + part-time M.Tech beats full-time M.Tech with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all',
    career_cluster: 'software_engineering'
  },
  {
    story: "I know someone who pivoted from software engineering to ML engineering - took online courses, built 3 ML projects, did an ML internship. Salary stayed same initially (₹10LPA), but 2 years later, they're at ₹25LPA. The ML specialization paid off.",
    lesson: "Specialization pays off. ML, cloud, security - these specialized roles command higher salaries.",
    context: 'year3',
    category: 'pivot',
    location: 'all',
    career_cluster: 'ml_engineering'
  },
  {
    story: "There's a student who thought M.Tech was the only path. Got a job instead, worked as a backend engineer for 2 years, and now they're doing better than their M.Tech friends - no debt, 2 years of experience, and a ₹15LPA salary. M.Tech isn't mandatory.",
    lesson: "M.Tech is an option, not a requirement. Work experience can be equally valuable, especially in software engineering.",
    context: 'year3',
    category: 'learning',
    location: 'all',
    career_cluster: 'backend'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top MNC. How? They built a strong portfolio (10+ projects), did 3 internships, contributed to open source, and aced the interview. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, projects, and skills.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'software_engineering'
  },
  {
    story: "Let me tell you about someone who focused on system design in Year 3 - learned distributed systems, built scalable projects, studied system design patterns. When placement interviews came, they aced the system design rounds. That one focus area got them a ₹20LPA offer.",
    lesson: "System design is crucial for senior roles. Start learning it in Year 3, not after graduation.",
    context: 'year3',
    category: 'skill',
    location: 'all',
    career_cluster: 'systems'
  },
  // ME (Mechanical Engineering) Year 3 Examples
  {
    story: "I know someone from a tier-3 college who got into IIT M.Tech in Mechanical Engineering. How? Strong projects (5 CAD designs, 2 thermal analysis projects), good GATE score (92 percentile), and compelling SOP about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with strong design projects, GATE score, and a compelling story.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'design_engineering'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹6LPA job at a manufacturing company vs ₹12L M.Tech cost. They took the job, worked 2 years, saved money, then did M.Tech part-time. Now they're earning ₹14LPA with no debt. Sometimes the unconventional path works.",
    lesson: "M.Tech isn't the only path. Sometimes work experience + part-time M.Tech beats full-time M.Tech with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all',
    career_cluster: 'production_engineering'
  },
  {
    story: "I know someone who pivoted from design engineering to automotive engineering in Year 3 - took online courses, built 3 automotive design projects, did an automotive internship. Salary stayed same initially (₹7LPA), but 2 years later, they're at ₹12LPA. The automotive specialization paid off.",
    lesson: "Specialization pays off. Automotive design, thermal systems, manufacturing - these specialized roles command higher salaries.",
    context: 'year3',
    category: 'pivot',
    location: 'all',
    career_cluster: 'automotive'
  },
  {
    story: "There's a student who thought M.Tech was the only path. Got a job instead, worked as a design engineer for 2 years, and now they're doing better than their M.Tech friends - no debt, 2 years of experience, and a ₹10LPA salary. M.Tech isn't mandatory.",
    lesson: "M.Tech is an option, not a requirement. Work experience can be equally valuable, especially in design and manufacturing.",
    context: 'year3',
    category: 'learning',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top automotive company. How? They built a strong portfolio (10+ CAD designs), did 3 internships, contributed to design projects, and aced the interview. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, design projects, and CAD skills.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'automotive'
  },
  {
    story: "Let me tell you about someone who focused on FEA and thermal analysis in Year 3 - learned ANSYS, built analysis projects, studied heat transfer deeply. When placement interviews came, they aced the technical rounds. That one focus area got them a ₹11LPA offer.",
    lesson: "FEA and thermal analysis are crucial for design roles. Start learning them in Year 3, not after graduation.",
    context: 'year3',
    category: 'skill',
    location: 'all',
    career_cluster: 'thermal_engineering'
  },
  // EE (Electrical Engineering) Year 3 Examples
  {
    story: "I know someone from a tier-3 college who got into IIT M.Tech in Electrical Engineering. How? Strong projects (5 power system designs, 2 control system projects), good GATE score (91 percentile), and compelling SOP about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with strong design projects, GATE score, and a compelling story.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'power_systems'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹6LPA job at a power company vs ₹12L M.Tech cost. They took the job, worked 2 years, saved money, then did M.Tech part-time. Now they're earning ₹13LPA with no debt. Sometimes the unconventional path works.",
    lesson: "M.Tech isn't the only path. Sometimes work experience + part-time M.Tech beats full-time M.Tech with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all',
    career_cluster: 'manufacturing'
  },
  {
    story: "I know someone who pivoted from power systems to renewable energy in Year 3 - took online courses, built 3 solar system projects, did a renewable energy internship. Salary stayed same initially (₹7LPA), but 2 years later, they're at ₹11LPA. The renewable energy specialization paid off.",
    lesson: "Specialization pays off. Renewable energy, control systems, power systems - these specialized roles command higher salaries.",
    context: 'year3',
    category: 'pivot',
    location: 'all',
    career_cluster: 'renewable_energy'
  },
  {
    story: "There's a student who thought M.Tech was the only path. Got a job instead, worked as a power systems engineer for 2 years, and now they're doing better than their M.Tech friends - no debt, 2 years of experience, and a ₹9LPA salary. M.Tech isn't mandatory.",
    lesson: "M.Tech is an option, not a requirement. Work experience can be equally valuable, especially in power systems and control systems.",
    context: 'year3',
    category: 'learning',
    location: 'all',
    career_cluster: 'power_systems'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top power company. How? They built a strong portfolio (10+ power system designs), did 3 internships, contributed to design projects, and aced the interview. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, design projects, and analysis skills.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'electrical_design'
  },
  {
    story: "Let me tell you about someone who focused on industrial automation and PLC programming in Year 3 - learned SCADA systems, built automation projects, studied control systems deeply. When placement interviews came, they aced the technical rounds. That one focus area got them a ₹10LPA offer.",
    lesson: "Industrial automation and PLC programming are crucial for control systems roles. Start learning them in Year 3, not after graduation.",
    context: 'year3',
    category: 'skill',
    location: 'all',
    career_cluster: 'control_systems'
  },
  // ECE (Electronics & Communication Engineering) Year 3 Examples
  {
    story: "I know someone from a tier-3 college who got into IIT M.Tech in Electronics & Communication Engineering. How? Strong projects (5 embedded system designs, 2 VLSI projects), good GATE score (90 percentile), and compelling SOP about their journey. College tier matters, but it's not everything.",
    lesson: "If you're from a lower-tier college, compensate with strong design projects, GATE score, and a compelling story.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'embedded_systems'
  },
  {
    story: "Here's a reality check - a student I know had to choose: ₹7LPA job at an electronics company vs ₹12L M.Tech cost. They took the job, worked 2 years, saved money, then did M.Tech part-time. Now they're earning ₹13LPA with no debt. Sometimes the unconventional path works.",
    lesson: "M.Tech isn't the only path. Sometimes work experience + part-time M.Tech beats full-time M.Tech with debt.",
    context: 'year3',
    category: 'financial',
    location: 'all',
    career_cluster: 'consumer_electronics'
  },
  {
    story: "I know someone who pivoted from embedded systems to VLSI in Year 3 - took online courses, built 3 chip design projects, did a VLSI internship. Salary stayed same initially (₹8LPA), but 2 years later, they're at ₹12LPA. The VLSI specialization paid off.",
    lesson: "Specialization pays off. VLSI, embedded systems, signal processing - these specialized roles command higher salaries.",
    context: 'year3',
    category: 'pivot',
    location: 'all',
    career_cluster: 'vlsi'
  },
  {
    story: "There's a student who thought M.Tech was the only path. Got a job instead, worked as an embedded systems engineer for 2 years, and now they're doing better than their M.Tech friends - no debt, 2 years of experience, and a ₹9LPA salary. M.Tech isn't mandatory.",
    lesson: "M.Tech is an option, not a requirement. Work experience can be equally valuable, especially in embedded systems and VLSI.",
    context: 'year3',
    category: 'learning',
    location: 'all',
    career_cluster: 'embedded_systems'
  },
  {
    story: "I know someone who was in a tier-3 college but got a job at a top semiconductor company. How? They built a strong portfolio (10+ circuit designs), did 3 internships, contributed to open source hardware, and aced the interview. College tier affects opportunities, but doesn't determine your worth.",
    lesson: "If you're from a lower-tier college, you need to work harder on portfolio, design projects, and circuit skills.",
    context: 'year3',
    category: 'success',
    location: 'tier2',
    career_cluster: 'vlsi'
  },
  {
    story: "Let me tell you about someone who focused on signal processing and DSP in Year 3 - learned MATLAB, built signal processing projects, studied communication systems deeply. When placement interviews came, they aced the technical rounds. That one focus area got them a ₹10LPA offer.",
    lesson: "Signal processing and DSP are crucial for communication roles. Start learning them in Year 3, not after graduation.",
    context: 'year3',
    category: 'skill',
    location: 'all',
    career_cluster: 'signal_processing'
  }
];

/**
 * Year 4 Examples - Placement & Career Launch
 */
export const ENGINEERING_Y4_EXAMPLES: EngineeringExample[] = [
  {
    story: "I know someone who got multiple offers - ₹12LPA at a startup, ₹15LPA at an MNC, ₹18LPA at a product company. They chose the product company because of learning opportunities, not just salary. 2 years later, they're at ₹30LPA. Sometimes the best offer isn't the highest.",
    lesson: "Don't just chase the highest salary. Consider learning opportunities, growth potential, and company culture.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'product'
  },
  {
    story: "There's a student who prepared for placements from Year 3 - solved 500 LeetCode problems, studied system design, did mock interviews. When placement season came, they got 5 offers, highest being ₹25LPA. Preparation beats talent.",
    lesson: "Start preparing for placements early. LeetCode, system design, mock interviews - these take time to master.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'software_engineering'
  },
  {
    story: "I know someone who chose a startup over an MNC - salary was ₹10LPA vs ₹15LPA. But at the startup, they got to work on cutting-edge tech, had more responsibility, and learned faster. 3 years later, they're at ₹35LPA as a senior engineer. Risk paid off.",
    lesson: "Startup vs MNC is a risk-reward trade-off. Lower initial salary, but higher learning and growth potential.",
    context: 'year4',
    category: 'pivot',
    location: 'all',
    career_cluster: 'software_engineering'
  },
  {
    story: "Here's someone who did M.Tech from IIT - cost ₹15L, 2 years. After M.Tech, they got a ₹20LPA job. Their friend who took a job after B.Tech is now earning ₹18LPA with 2 years experience. M.Tech ROI depends on your goals.",
    lesson: "M.Tech ROI varies. If you want research or specific roles, M.Tech helps. If you want to code, work experience might be better.",
    context: 'year4',
    category: 'higher_studies',
    location: 'all',
    career_cluster: 'ml_engineering'
  },
  {
    story: "I know someone who specialized in cloud/DevOps in Year 4 - learned AWS, Kubernetes, Docker, CI/CD. Got a ₹22LPA offer as a DevOps engineer. Cloud skills are in high demand right now.",
    lesson: "Cloud and DevOps are hot skills. AWS, Azure, Kubernetes - these command premium salaries.",
    context: 'year4',
    category: 'skill',
    location: 'all',
    career_cluster: 'cloud_devops'
  },
  {
    story: "There's a student who built a side project in Year 4 - a SaaS product. It didn't make money, but it showed initiative and product thinking. They got a ₹20LPA offer at a product company. Side projects demonstrate passion.",
    lesson: "Side projects show initiative. Even if they don't make money, they demonstrate passion and product thinking.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'product'
  },
  // ME (Mechanical Engineering) Year 4 Examples
  {
    story: "I know someone who got multiple offers - ₹7LPA at a startup, ₹9LPA at an MNC, ₹11LPA at an automotive company. They chose the automotive company because of learning opportunities, not just salary. 2 years later, they're at ₹16LPA. Sometimes the best offer isn't the highest.",
    lesson: "Don't just chase the highest salary. Consider learning opportunities, growth potential, and company culture.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'automotive'
  },
  {
    story: "There's a student who prepared for placements from Year 3 - built 10 CAD designs, studied FEA analysis, did mock interviews. When placement season came, they got 5 offers, highest being ₹10LPA. Preparation beats talent.",
    lesson: "Start preparing for placements early. CAD skills, FEA analysis, mock interviews - these take time to master.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  {
    story: "I know someone who chose a startup over an MNC - salary was ₹6LPA vs ₹9LPA. But at the startup, they got to work on cutting-edge design projects, had more responsibility, and learned faster. 3 years later, they're at ₹14LPA as a senior design engineer. Risk paid off.",
    lesson: "Startup vs MNC is a risk-reward trade-off. Lower initial salary, but higher learning and growth potential.",
    context: 'year4',
    category: 'pivot',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  {
    story: "Here's someone who did M.Tech from IIT in Mechanical Engineering - cost ₹12L, 2 years. After M.Tech, they got a ₹13LPA job. Their friend who took a job after B.Tech is now earning ₹11LPA with 2 years experience. M.Tech ROI depends on your goals.",
    lesson: "M.Tech ROI varies. If you want research or specific roles, M.Tech helps. If you want to design/manufacture, work experience might be better.",
    context: 'year4',
    category: 'higher_studies',
    location: 'all',
    career_cluster: 'research_development'
  },
  {
    story: "I know someone who specialized in thermal systems and HVAC in Year 4 - learned ANSYS Fluent, energy analysis, HVAC design. Got a ₹10LPA offer as a thermal engineer. Thermal and HVAC skills are in high demand right now.",
    lesson: "Thermal systems and HVAC are hot skills. ANSYS, energy analysis, HVAC design - these command premium salaries.",
    context: 'year4',
    category: 'skill',
    location: 'all',
    career_cluster: 'thermal_engineering'
  },
  {
    story: "There's a student who built a side project in Year 4 - a complete gearbox design. It didn't make money, but it showed initiative and design thinking. They got a ₹9LPA offer at a design company. Side projects demonstrate passion.",
    lesson: "Side projects show initiative. Even if they don't make money, they demonstrate passion and design thinking.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'design_engineering'
  },
  // EE (Electrical Engineering) Year 4 Examples
  {
    story: "I know someone who got multiple offers - ₹7LPA at a startup, ₹9LPA at an MNC, ₹10LPA at a power company. They chose the power company because of learning opportunities, not just salary. 2 years later, they're at ₹14LPA. Sometimes the best offer isn't the highest.",
    lesson: "Don't just chase the highest salary. Consider learning opportunities, growth potential, and company culture.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'power_systems'
  },
  {
    story: "There's a student who prepared for placements from Year 3 - built 10 power system designs, studied control systems, did mock interviews. When placement season came, they got 5 offers, highest being ₹9LPA. Preparation beats talent.",
    lesson: "Start preparing for placements early. Power system design, control systems, mock interviews - these take time to master.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'electrical_design'
  },
  {
    story: "I know someone who chose a startup over an MNC - salary was ₹6LPA vs ₹9LPA. But at the startup, they got to work on cutting-edge renewable energy projects, had more responsibility, and learned faster. 3 years later, they're at ₹13LPA as a senior engineer. Risk paid off.",
    lesson: "Startup vs MNC is a risk-reward trade-off. Lower initial salary, but higher learning and growth potential.",
    context: 'year4',
    category: 'pivot',
    location: 'all',
    career_cluster: 'renewable_energy'
  },
  {
    story: "Here's someone who did M.Tech from IIT in Electrical Engineering - cost ₹12L, 2 years. After M.Tech, they got a ₹12LPA job. Their friend who took a job after B.Tech is now earning ₹10LPA with 2 years experience. M.Tech ROI depends on your goals.",
    lesson: "M.Tech ROI varies. If you want research or specific roles, M.Tech helps. If you want to work in power/control systems, work experience might be better.",
    context: 'year4',
    category: 'higher_studies',
    location: 'all',
    career_cluster: 'research_development'
  },
  {
    story: "I know someone who specialized in industrial automation and SCADA systems in Year 4 - learned PLC programming, SCADA design, industrial control systems. Got a ₹9LPA offer as a control systems engineer. Automation skills are in high demand right now.",
    lesson: "Industrial automation and SCADA are hot skills. PLC programming, SCADA design, control systems - these command premium salaries.",
    context: 'year4',
    category: 'skill',
    location: 'all',
    career_cluster: 'control_systems'
  },
  {
    story: "There's a student who built a side project in Year 4 - a complete solar power system design. It didn't make money, but it showed initiative and design thinking. They got a ₹8LPA offer at a renewable energy company. Side projects demonstrate passion.",
    lesson: "Side projects show initiative. Even if they don't make money, they demonstrate passion and design thinking.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'renewable_energy'
  },
  // ECE (Electronics & Communication Engineering) Year 4 Examples
  {
    story: "I know someone who got multiple offers - ₹8LPA at a startup, ₹10LPA at an MNC, ₹11LPA at a semiconductor company. They chose the semiconductor company because of learning opportunities, not just salary. 2 years later, they're at ₹15LPA. Sometimes the best offer isn't the highest.",
    lesson: "Don't just chase the highest salary. Consider learning opportunities, growth potential, and company culture.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'vlsi'
  },
  {
    story: "There's a student who prepared for placements from Year 3 - built 10 embedded system designs, studied VLSI design, did mock interviews. When placement season came, they got 5 offers, highest being ₹10LPA. Preparation beats talent.",
    lesson: "Start preparing for placements early. Circuit design, VLSI skills, mock interviews - these take time to master.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'embedded_systems'
  },
  {
    story: "I know someone who chose a startup over an MNC - salary was ₹7LPA vs ₹10LPA. But at the startup, they got to work on cutting-edge embedded systems, had more responsibility, and learned faster. 3 years later, they're at ₹14LPA as a senior engineer. Risk paid off.",
    lesson: "Startup vs MNC is a risk-reward trade-off. Lower initial salary, but higher learning and growth potential.",
    context: 'year4',
    category: 'pivot',
    location: 'all',
    career_cluster: 'embedded_systems'
  },
  {
    story: "Here's someone who did M.Tech from IIT in Electronics & Communication Engineering - cost ₹12L, 2 years. After M.Tech, they got a ₹12LPA job. Their friend who took a job after B.Tech is now earning ₹10LPA with 2 years experience. M.Tech ROI depends on your goals.",
    lesson: "M.Tech ROI varies. If you want research or specific roles, M.Tech helps. If you want to work in embedded/VLSI, work experience might be better.",
    context: 'year4',
    category: 'higher_studies',
    location: 'all',
    career_cluster: 'research_development'
  },
  {
    story: "I know someone who specialized in VLSI and chip design in Year 4 - learned Verilog, VLSI design tools, chip verification. Got a ₹11LPA offer as a VLSI engineer. VLSI skills are in high demand right now.",
    lesson: "VLSI and chip design are hot skills. Verilog, VLSI tools, chip verification - these command premium salaries.",
    context: 'year4',
    category: 'skill',
    location: 'all',
    career_cluster: 'vlsi'
  },
  {
    story: "There's a student who built a side project in Year 4 - a complete IoT device with sensors and connectivity. It didn't make money, but it showed initiative and design thinking. They got a ₹9LPA offer at an IoT company. Side projects demonstrate passion.",
    lesson: "Side projects show initiative. Even if they don't make money, they demonstrate passion and design thinking.",
    context: 'year4',
    category: 'success',
    location: 'all',
    career_cluster: 'embedded_systems'
  }
];

/**
 * Get relevant example based on context
 */
export function getRelevantEngineeringExample(
  year: 1 | 2 | 3 | 4,
  category?: EngineeringExample['category'],
  location?: EngineeringExample['location'],
  careerCluster?: EngineeringExample['career_cluster']
): EngineeringExample | null {
  const examples = 
    year === 1 ? ENGINEERING_Y1_EXAMPLES : 
    year === 2 ? ENGINEERING_Y2_EXAMPLES : 
    year === 3 ? ENGINEERING_Y3_EXAMPLES : 
    ENGINEERING_Y4_EXAMPLES;
  
  // Filter by category if provided
  let filtered = category 
    ? examples.filter(e => e.category === category)
    : examples;
  
  // Filter by location if provided
  if (location) {
    filtered = filtered.filter(e => e.location === location || e.location === 'all');
  }

  // Filter by career cluster if provided
  if (careerCluster) {
    filtered = filtered.filter(e => e.career_cluster === careerCluster || !e.career_cluster);
  }
  
  // Return random example from filtered list
  if (filtered.length === 0) {
    // Fallback to any example from the year
    if (examples.length === 0) return null;
    return examples[Math.floor(Math.random() * examples.length)];
  }
  
  return filtered[Math.floor(Math.random() * filtered.length)];
}

/**
 * Get multiple examples for variety
 */
export function getEngineeringExamples(
  year: 1 | 2 | 3 | 4,
  count: number = 2,
  categories?: EngineeringExample['category'][],
  careerClusters?: EngineeringExample['career_cluster'][],
  branch: EngineeringBranch = 'CSE'
): EngineeringExample[] {
  const examples = 
    year === 1 ? ENGINEERING_Y1_EXAMPLES : 
    year === 2 ? ENGINEERING_Y2_EXAMPLES : 
    year === 3 ? ENGINEERING_Y3_EXAMPLES : 
    ENGINEERING_Y4_EXAMPLES;
  
  let filtered = examples;
  if (categories && categories.length > 0) {
    filtered = examples.filter(e => categories.includes(e.category));
  }

  if (careerClusters && careerClusters.length > 0) {
    filtered = filtered.filter(e => !e.career_cluster || careerClusters.includes(e.career_cluster));
  }
  
  // Shuffle and return requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
