/**
 * Branch Path Registry
 * 
 * Hardcoded, branch-safe career path definitions.
 * Each path is pre-validated for industry standards.
 */

import { BranchCode, Year, Alignment } from './types';

/**
 * Domain definition (Year 1)
 */
export interface DomainDefinition {
  domain_id: string;
  domain_name: string;
  domain_description: string;
  corporate_roles_examples: string[]; // 4-6 roles
  subjects_to_explore: string[];
  // Alignment eligibility
  strong_alignment_cognitive_signals: string[]; // Which cognitive signals match
  strong_alignment_academic_signals: string[]; // Which academic signals match
  moderate_alignment_requires_weak_academic: string[]; // Which weak academic areas this improves
  exploratory_alignment_requires_low_academic: boolean; // True if suitable for low academic signals
}

/**
 * Project type definition (Year 2)
 */
export interface ProjectTypeDefinition {
  project_id: string;
  project_category: string;
  project_description: string;
  tools_technologies: string[];
  // Alignment logic
  strong_alignment_academic_signals: string[]; // Projects matching strengths
  moderate_alignment_improves_weak_academic: string[]; // Projects improving weak areas
  exploratory_alignment_broad_beginner: boolean; // True if broad beginner project
}

/**
 * Internship category definition (Year 3)
 */
export interface InternshipCategoryDefinition {
  category_id: string;
  role_category: string;
  role_description: string;
  skill_areas: string[]; // For readiness checklist
  prepares_for_role_titles: string[]; // Generic future roles (entry-level)
  // Alignment logic
  strong_alignment_cognitive_signals: string[];
  strong_alignment_academic_signals: string[];
  moderate_alignment_stretch_skills: string[]; // Skills that may be weak
  exploratory_alignment_exposure_focused: boolean;
}

/**
 * Job stage definition (Year 4 promotion ladder)
 */
export interface JobStageDefinition {
  stage: number; // 1, 2, 3, 4...
  role_title: string;
  role_description: string;
  typical_timeline: string;
  tools_technologies: string[];
  skills_required: string[];
}

/**
 * Job path definition (Year 4)
 */
export interface JobPathDefinition {
  path_id: string;
  career_path_name: string;
  work_life_context: string; // Industry-standard context (no salary)
  next_12_month_focus: string[];
  promotion_ladder: JobStageDefinition[]; // 4-5 stages
  // Alignment logic
  strong_alignment_cognitive_signals: string[];
  strong_alignment_academic_signals: string[];
  moderate_alignment_adjacent_skills: string[]; // Skills that may be weak
  exploratory_alignment_generalist_safe: boolean;
}

/**
 * Branch registry structure
 */
interface BranchPathRegistry {
  [branch: string]: {
    year1_domains: DomainDefinition[];
    year2_project_types: ProjectTypeDefinition[];
    year3_internship_categories: InternshipCategoryDefinition[];
    year4_job_paths: JobPathDefinition[];
  };
}

/**
 * Hardcoded registry data
 */
const REGISTRY: BranchPathRegistry = {
  CSE: {
    year1_domains: [
      {
        domain_id: 'ai_systems',
        domain_name: 'AI Systems',
        domain_description: 'Artificial intelligence and machine learning systems. This domain involves building intelligent systems that can learn, reason, and make decisions.',
        corporate_roles_examples: ['ML Engineer', 'Data Scientist', 'AI Engineer', 'NLP Engineer', 'Computer Vision Engineer', 'AI Platform Engineer'],
        subjects_to_explore: ['Machine Learning', 'Data Structures', 'Algorithms', 'Statistics', 'Linear Algebra', 'Python Programming'],
        strong_alignment_cognitive_signals: ['problem_solving', 'pattern_recognition', 'abstract_reasoning'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_requires_weak_academic: ['practical_application'],
        exploratory_alignment_requires_low_academic: true,
      },
      {
        domain_id: 'backend_systems',
        domain_name: 'Backend Systems',
        domain_description: 'Server-side systems, APIs, and data infrastructure. This domain focuses on building scalable, reliable systems that power applications.',
        corporate_roles_examples: ['Backend Engineer', 'API Developer', 'Systems Engineer', 'Platform Engineer', 'DevOps Engineer', 'Data Engineer'],
        subjects_to_explore: ['Data Structures', 'Algorithms', 'Database Systems', 'Network Protocols', 'Operating Systems', 'System Design'],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'practical_application'],
        moderate_alignment_requires_weak_academic: ['problem_solving_readiness'],
        exploratory_alignment_requires_low_academic: true,
      },
      {
        domain_id: 'data_systems',
        domain_name: 'Data Systems',
        domain_description: 'Data processing, analytics, and infrastructure. This domain involves working with large datasets and building systems to extract insights.',
        corporate_roles_examples: ['Data Engineer', 'Data Analyst', 'Business Intelligence Engineer', 'Data Architect', 'Analytics Engineer', 'ETL Developer'],
        subjects_to_explore: ['Database Systems', 'Data Structures', 'Statistics', 'SQL', 'Data Modeling', 'Data Warehousing'],
        strong_alignment_cognitive_signals: ['analytical_thinking', 'pattern_recognition'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_requires_weak_academic: ['practical_application'],
        exploratory_alignment_requires_low_academic: true,
      },
    ],
    year2_project_types: [
      {
        project_id: 'api_development',
        project_category: 'API Development Projects',
        project_description: 'Build RESTful or GraphQL APIs with authentication and database integration. Focus on designing clean interfaces and handling data flow.',
        tools_technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Git', 'Docker'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_improves_weak_academic: ['problem_solving_readiness'],
        exploratory_alignment_broad_beginner: true,
      },
      {
        project_id: 'data_analytics',
        project_category: 'Data Analytics Projects',
        project_description: 'Analyze datasets to extract insights and build visualizations. Work with real-world data to identify patterns and trends.',
        tools_technologies: ['Python', 'Pandas', 'SQL', 'Jupyter', 'Matplotlib', 'Excel'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_improves_weak_academic: ['practical_application'],
        exploratory_alignment_broad_beginner: true,
      },
      {
        project_id: 'fullstack_app',
        project_category: 'Full-Stack Application Projects',
        project_description: 'Build complete web applications with frontend and backend components. Integrate user interfaces with server-side logic.',
        tools_technologies: ['React', 'Node.js', 'PostgreSQL', 'Git', 'HTML/CSS', 'JavaScript'],
        strong_alignment_academic_signals: ['practical_application', 'problem_solving_readiness'],
        moderate_alignment_improves_weak_academic: ['conceptual_readiness'],
        exploratory_alignment_broad_beginner: true,
      },
    ],
    year3_internship_categories: [
      {
        category_id: 'software_engineering_intern',
        role_category: 'Software Engineering Internship',
        role_description: 'Work on real-world software projects, contributing to codebases, fixing bugs, and building features under mentorship.',
        skill_areas: ['API Development', 'Database Management', 'Version Control (Git)', 'Code Review', 'Testing', 'Documentation'],
        prepares_for_role_titles: ['Junior Software Engineer', 'Entry-level Backend Engineer', 'Associate Developer'],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_stretch_skills: ['problem_solving_readiness'],
        exploratory_alignment_exposure_focused: true,
      },
      {
        category_id: 'data_engineering_intern',
        role_category: 'Data Engineering Internship',
        role_description: 'Work with data pipelines, ETL processes, and data infrastructure. Learn to process and transform large datasets.',
        skill_areas: ['SQL', 'Python', 'Data Modeling', 'ETL Processes', 'Data Quality', 'Database Design'],
        prepares_for_role_titles: ['Junior Data Engineer', 'Entry-level Data Analyst', 'Associate Data Engineer'],
        strong_alignment_cognitive_signals: ['analytical_thinking', 'pattern_recognition'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_stretch_skills: ['practical_application'],
        exploratory_alignment_exposure_focused: true,
      },
    ],
    year4_job_paths: [
      {
        path_id: 'backend_engineering_path',
        career_path_name: 'Backend Engineering Career Path',
        work_life_context: 'Stable corporate demand with predictable growth opportunities. Generally balanced work-life expectations with structured career progression.',
        next_12_month_focus: [
          'Master a specific backend framework (e.g., Spring Boot, Express.js)',
          'Contribute to open-source projects',
          'Prepare for technical interviews',
          'Build a portfolio of backend projects',
        ],
        promotion_ladder: [
          {
            stage: 1,
            role_title: 'Junior Backend Engineer',
            role_description: 'Build and maintain backend services, write APIs, and work with databases. Focus on learning best practices and contributing to team codebases.',
            typical_timeline: 'Years 0-2',
            tools_technologies: ['Java', 'Python', 'PostgreSQL', 'Git', 'Docker', 'REST APIs'],
            skills_required: ['API Design', 'Database Management', 'Version Control', 'Basic System Design'],
          },
          {
            stage: 2,
            role_title: 'Backend Engineer',
            role_description: 'Design and implement scalable backend systems, lead feature development, and mentor junior engineers.',
            typical_timeline: 'Years 2-4',
            tools_technologies: ['Microservices', 'Cloud Platforms', 'Message Queues', 'Monitoring Tools', 'CI/CD'],
            skills_required: ['System Design', 'Architecture Patterns', 'Performance Optimization', 'Code Review'],
          },
          {
            stage: 3,
            role_title: 'Senior Backend Engineer',
            role_description: 'Architect large-scale systems, make technical decisions, and drive engineering best practices across teams.',
            typical_timeline: 'Years 4-7',
            tools_technologies: ['Distributed Systems', 'Kubernetes', 'Advanced Monitoring', 'Service Mesh'],
            skills_required: ['Distributed Systems Design', 'Technical Leadership', 'Mentoring', 'Strategic Thinking'],
          },
          {
            stage: 4,
            role_title: 'Staff/Principal Backend Engineer',
            role_description: 'Set technical direction for multiple teams, design organization-wide systems, and influence engineering culture.',
            typical_timeline: 'Years 7+',
            tools_technologies: ['Enterprise Architecture', 'Cross-team Systems', 'Technical Strategy'],
            skills_required: ['Technical Strategy', 'Cross-functional Leadership', 'System Architecture', 'Engineering Excellence'],
          },
        ],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_adjacent_skills: ['problem_solving_readiness'],
        exploratory_alignment_generalist_safe: false,
      },
      {
        path_id: 'data_engineering_path',
        career_path_name: 'Data Engineering Career Path',
        work_life_context: 'High demand in data-driven organizations with strong growth potential. Balanced work-life with project-based timelines and clear career progression.',
        next_12_month_focus: [
          'Master data pipeline tools (Apache Airflow, Spark)',
          'Learn cloud data platforms (AWS, GCP, Azure)',
          'Build portfolio of data engineering projects',
          'Gain experience with large-scale data processing',
        ],
        promotion_ladder: [
          {
            stage: 1,
            role_title: 'Junior Data Engineer',
            role_description: 'Build and maintain data pipelines, work with databases, and process datasets. Focus on learning ETL processes and data modeling.',
            typical_timeline: 'Years 0-2',
            tools_technologies: ['Python', 'SQL', 'ETL Tools', 'Data Warehouses', 'Git', 'Airflow'],
            skills_required: ['SQL', 'Data Modeling', 'ETL Processes', 'Database Management'],
          },
          {
            stage: 2,
            role_title: 'Data Engineer',
            role_description: 'Design scalable data pipelines, optimize data processing, and work with large datasets. Lead data infrastructure projects.',
            typical_timeline: 'Years 2-4',
            tools_technologies: ['Apache Spark', 'Cloud Platforms', 'Data Lakes', 'Streaming Technologies', 'Monitoring'],
            skills_required: ['Data Pipeline Design', 'Big Data Processing', 'Performance Optimization', 'Data Architecture'],
          },
          {
            stage: 3,
            role_title: 'Senior Data Engineer',
            role_description: 'Architect data infrastructure, make technical decisions on data platforms, and mentor junior engineers.',
            typical_timeline: 'Years 4-7',
            tools_technologies: ['Advanced Data Platforms', 'Distributed Systems', 'Data Governance', 'Architecture Design'],
            skills_required: ['Data Architecture', 'Technical Leadership', 'Mentoring', 'Strategic Data Planning'],
          },
          {
            stage: 4,
            role_title: 'Staff/Principal Data Engineer',
            role_description: 'Set data strategy for organizations, design enterprise data architectures, and influence data engineering practices.',
            typical_timeline: 'Years 7+',
            tools_technologies: ['Enterprise Data Platforms', 'Data Strategy', 'Cross-team Systems'],
            skills_required: ['Data Strategy', 'Enterprise Architecture', 'Cross-functional Leadership', 'Data Engineering Excellence'],
          },
        ],
        strong_alignment_cognitive_signals: ['analytical_thinking', 'pattern_recognition'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_adjacent_skills: ['practical_application'],
        exploratory_alignment_generalist_safe: false,
      },
      {
        path_id: 'ai_ml_engineering_path',
        career_path_name: 'AI/ML Engineering Career Path',
        work_life_context: 'Growing field with high demand in tech companies. Exciting opportunities in research and product development. Varied work-life balance depending on organization.',
        next_12_month_focus: [
          'Specialize in a ML framework (TensorFlow, PyTorch)',
          'Build ML portfolio projects',
          'Learn MLOps and model deployment',
          'Contribute to open-source ML projects',
        ],
        promotion_ladder: [
          {
            stage: 1,
            role_title: 'Junior ML Engineer',
            role_description: 'Build and deploy ML models, work with data scientists, and maintain ML pipelines. Focus on learning ML frameworks and best practices.',
            typical_timeline: 'Years 0-2',
            tools_technologies: ['Python', 'TensorFlow', 'PyTorch', 'Jupyter', 'MLOps Tools', 'Git'],
            skills_required: ['Machine Learning', 'Model Development', 'Data Preprocessing', 'Basic MLOps'],
          },
          {
            stage: 2,
            role_title: 'ML Engineer',
            role_description: 'Design and implement ML systems, optimize models for production, and lead ML projects. Work on end-to-end ML pipelines.',
            typical_timeline: 'Years 2-4',
            tools_technologies: ['Advanced ML Frameworks', 'Cloud ML Platforms', 'Model Serving', 'MLOps Infrastructure'],
            skills_required: ['ML System Design', 'Model Optimization', 'Production ML', 'MLOps'],
          },
          {
            stage: 3,
            role_title: 'Senior ML Engineer',
            role_description: 'Architect ML systems, make technical decisions on ML infrastructure, and mentor junior engineers.',
            typical_timeline: 'Years 4-7',
            tools_technologies: ['ML Architecture', 'Advanced MLOps', 'ML Platform Design', 'Strategic ML Tools'],
            skills_required: ['ML Architecture', 'Technical Leadership', 'Mentoring', 'Strategic ML Planning'],
          },
          {
            stage: 4,
            role_title: 'Staff/Principal ML Engineer',
            role_description: 'Set ML strategy for organizations, design enterprise ML platforms, and influence ML engineering practices.',
            typical_timeline: 'Years 7+',
            tools_technologies: ['Enterprise ML Platforms', 'ML Strategy', 'Cross-team ML Systems'],
            skills_required: ['ML Strategy', 'Enterprise ML Architecture', 'Cross-functional Leadership', 'ML Engineering Excellence'],
          },
        ],
        strong_alignment_cognitive_signals: ['problem_solving', 'pattern_recognition', 'abstract_reasoning'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_adjacent_skills: ['practical_application'],
        exploratory_alignment_generalist_safe: true,
      },
    ],
  },
  // Add other branches (Electronics, Mechanical, Commerce) with similar structure
  Electronics: {
    year1_domains: [
      {
        domain_id: 'embedded_systems',
        domain_name: 'Embedded Systems',
        domain_description: 'Systems that integrate hardware and software for specific functions. This domain involves programming microcontrollers and designing electronic systems.',
        corporate_roles_examples: ['Embedded Systems Engineer', 'Firmware Engineer', 'Hardware Engineer', 'IoT Engineer', 'Control Systems Engineer', 'Test Engineer'],
        subjects_to_explore: ['Microcontrollers', 'Digital Logic Design', 'C/C++ Programming', 'Circuit Theory', 'Signal Processing'],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'practical_application'],
        moderate_alignment_requires_weak_academic: ['problem_solving_readiness'],
        exploratory_alignment_requires_low_academic: true,
      },
    ],
    year2_project_types: [
      {
        project_id: 'iot_device',
        project_category: 'IoT Device Development',
        project_description: 'Build Internet of Things devices with sensors and connectivity. Integrate hardware components with software logic.',
        tools_technologies: ['Arduino', 'Raspberry Pi', 'C/C++', 'Sensors', 'WiFi/Bluetooth Modules'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_improves_weak_academic: ['problem_solving_readiness'],
        exploratory_alignment_broad_beginner: true,
      },
    ],
    year3_internship_categories: [
      {
        category_id: 'embedded_intern',
        role_category: 'Embedded Systems Internship',
        role_description: 'Work on firmware development, hardware testing, and embedded system design under mentorship.',
        skill_areas: ['Microcontroller Programming', 'Circuit Debugging', 'Basic PCB Design', 'C/C++', 'Hardware Testing'],
        prepares_for_role_titles: ['Junior Embedded Engineer', 'Entry-level Firmware Engineer', 'Associate Hardware Engineer'],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_stretch_skills: ['problem_solving_readiness'],
        exploratory_alignment_exposure_focused: true,
      },
    ],
    year4_job_paths: [
      {
        path_id: 'embedded_engineering_path',
        career_path_name: 'Embedded Systems Engineering Career Path',
        work_life_context: 'Stable roles with opportunities in diverse industries, often involving R&D. Generally balanced work-life with project-based timelines.',
        next_12_month_focus: [
          'Specialize in an RTOS (Real-Time Operating System)',
          'Advanced circuit simulation',
          'Contributing to hardware projects',
        ],
        promotion_ladder: [
          {
            stage: 1,
            role_title: 'Junior Embedded Engineer',
            role_description: 'Develop firmware, test hardware, and debug embedded systems. Learn industry-standard practices and tools.',
            typical_timeline: 'Years 0-2',
            tools_technologies: ['C/C++', 'Microcontrollers', 'Oscilloscopes', 'Debuggers', 'RTOS'],
            skills_required: ['Firmware Development', 'Hardware Debugging', 'Circuit Analysis', 'Basic PCB Design'],
          },
          {
            stage: 2,
            role_title: 'Embedded Engineer',
            role_description: 'Design embedded systems, lead firmware development, and work on complex hardware-software integration.',
            typical_timeline: 'Years 2-4',
            tools_technologies: ['Advanced RTOS', 'System-on-Chip (SoC)', 'Hardware Design Tools', 'Protocols (I2C, SPI)'],
            skills_required: ['System Design', 'Hardware-Software Integration', 'Performance Optimization', 'Technical Leadership'],
          },
          {
            stage: 3,
            role_title: 'Senior Embedded Engineer',
            role_description: 'Architect embedded systems, make technical decisions, and mentor junior engineers.',
            typical_timeline: 'Years 4-7',
            tools_technologies: ['Complex SoC Design', 'Advanced Protocols', 'System Architecture'],
            skills_required: ['System Architecture', 'Technical Leadership', 'Mentoring', 'Strategic Thinking'],
          },
        ],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_adjacent_skills: ['problem_solving_readiness'],
        exploratory_alignment_generalist_safe: true,
      },
    ],
  },
  Mechanical: {
    year1_domains: [
      {
        domain_id: 'product_design',
        domain_name: 'Product Design & Development',
        domain_description: 'Designing mechanical products and systems. This domain involves CAD modeling, prototyping, and bringing products to market.',
        corporate_roles_examples: ['Design Engineer', 'Product Engineer', 'CAD Engineer', 'R&D Engineer', 'Manufacturing Engineer', 'Quality Engineer'],
        subjects_to_explore: ['Engineering Graphics', 'Solid Mechanics', 'Material Science', 'CAD Software', 'Manufacturing Processes'],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'practical_application'],
        moderate_alignment_requires_weak_academic: ['problem_solving_readiness'],
        exploratory_alignment_requires_low_academic: true,
      },
    ],
    year2_project_types: [
      {
        project_id: 'cad_design',
        project_category: 'CAD & Product Design Projects',
        project_description: 'Design mechanical components using CAD software. Create 3D models, perform stress analysis, and prepare manufacturing drawings.',
        tools_technologies: ['SolidWorks', 'AutoCAD', 'CATIA', 'ANSYS', '3D Printing'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_improves_weak_academic: ['problem_solving_readiness'],
        exploratory_alignment_broad_beginner: true,
      },
    ],
    year3_internship_categories: [
      {
        category_id: 'design_intern',
        role_category: 'Mechanical Design Internship',
        role_description: 'Work on product design, CAD modeling, and engineering analysis under mentorship.',
        skill_areas: ['CAD Proficiency', 'FEA Basics', 'Project Planning', 'Material Selection', 'Manufacturing Processes'],
        prepares_for_role_titles: ['Junior Design Engineer', 'Entry-level Product Engineer', 'Associate CAD Engineer'],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_stretch_skills: ['problem_solving_readiness'],
        exploratory_alignment_exposure_focused: true,
      },
    ],
    year4_job_paths: [
      {
        path_id: 'design_engineering_path',
        career_path_name: 'Mechanical Design Engineering Career Path',
        work_life_context: 'Steady demand in core industries, often project-based with varied work environments. Generally stable career paths with growth opportunities.',
        next_12_month_focus: [
          'Advanced CAD/CAE tools',
          'Project management certifications',
          'Specializing in a niche (e.g., HVAC, structural)',
        ],
        promotion_ladder: [
          {
            stage: 1,
            role_title: 'Junior Design Engineer',
            role_description: 'Create CAD models, perform basic analysis, and support product development projects.',
            typical_timeline: 'Years 0-2',
            tools_technologies: ['SolidWorks', 'AutoCAD', 'ANSYS', 'Excel', 'Project Management Tools'],
            skills_required: ['CAD Design', 'Basic FEA', 'Technical Drawing', 'Material Selection'],
          },
          {
            stage: 2,
            role_title: 'Design Engineer',
            role_description: 'Lead design projects, perform advanced analysis, and work with cross-functional teams.',
            typical_timeline: 'Years 2-4',
            tools_technologies: ['Advanced CAD', 'FEA Software', 'PLM Systems', 'Simulation Tools'],
            skills_required: ['Advanced Design', 'Project Management', 'Technical Leadership', 'Cross-functional Collaboration'],
          },
          {
            stage: 3,
            role_title: 'Senior Design Engineer',
            role_description: 'Architect complex systems, make technical decisions, and mentor junior engineers.',
            typical_timeline: 'Years 4-7',
            tools_technologies: ['Enterprise CAD Systems', 'Advanced Simulation', 'Technical Strategy'],
            skills_required: ['System Architecture', 'Technical Leadership', 'Mentoring', 'Strategic Thinking'],
          },
        ],
        strong_alignment_cognitive_signals: ['problem_solving', 'analytical_thinking'],
        strong_alignment_academic_signals: ['practical_application', 'conceptual_readiness'],
        moderate_alignment_adjacent_skills: ['problem_solving_readiness'],
        exploratory_alignment_generalist_safe: true,
      },
    ],
  },
  Commerce: {
    year1_domains: [
      {
        domain_id: 'business_analysis',
        domain_name: 'Business Analysis & Operations',
        domain_description: 'Analyzing business processes, data, and operations to drive decisions. This domain involves understanding markets, finance, and organizational dynamics.',
        corporate_roles_examples: ['Business Analyst', 'Operations Analyst', 'Financial Analyst', 'Market Research Analyst', 'Data Analyst', 'Process Analyst'],
        subjects_to_explore: ['Business Fundamentals', 'Economics', 'Statistics', 'Data Analysis', 'Financial Accounting'],
        strong_alignment_cognitive_signals: ['analytical_thinking', 'problem_solving'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_requires_weak_academic: ['practical_application'],
        exploratory_alignment_requires_low_academic: true,
      },
    ],
    year2_project_types: [
      {
        project_id: 'market_analysis',
        project_category: 'Market Research & Analysis Projects',
        project_description: 'Analyze market trends, conduct research, and build business cases. Work with data to identify opportunities and insights.',
        tools_technologies: ['Excel', 'PowerPoint', 'SQL', 'Google Analytics', 'Survey Tools'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_improves_weak_academic: ['practical_application'],
        exploratory_alignment_broad_beginner: true,
      },
    ],
    year3_internship_categories: [
      {
        category_id: 'business_analyst_intern',
        role_category: 'Business Analyst Internship',
        role_description: 'Work on business analysis projects, data interpretation, and process improvement under mentorship.',
        skill_areas: ['Data Interpretation', 'Presentation Skills', 'Business Process Mapping', 'Client Communication', 'Excel Analysis'],
        prepares_for_role_titles: ['Junior Business Analyst', 'Entry-level Operations Analyst', 'Associate Analyst'],
        strong_alignment_cognitive_signals: ['analytical_thinking', 'problem_solving'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_stretch_skills: ['practical_application'],
        exploratory_alignment_exposure_focused: true,
      },
    ],
    year4_job_paths: [
      {
        path_id: 'business_analyst_path',
        career_path_name: 'Business Analyst Career Path',
        work_life_context: 'Dynamic roles with strong growth potential, often client-facing and project-driven. Generally balanced work-life with opportunities for advancement.',
        next_12_month_focus: [
          'Advanced data visualization tools (Tableau/Power BI)',
          'Project management methodologies (Agile)',
          'Networking in target industries',
        ],
        promotion_ladder: [
          {
            stage: 1,
            role_title: 'Junior Business Analyst',
            role_description: 'Analyze business processes, gather requirements, and support project teams. Learn industry-standard analysis techniques.',
            typical_timeline: 'Years 0-2',
            tools_technologies: ['Excel', 'PowerPoint', 'SQL', 'Project Management Tools', 'Documentation Tools'],
            skills_required: ['Data Analysis', 'Requirements Gathering', 'Process Mapping', 'Communication'],
          },
          {
            stage: 2,
            role_title: 'Business Analyst',
            role_description: 'Lead analysis projects, work with stakeholders, and drive process improvements.',
            typical_timeline: 'Years 2-4',
            tools_technologies: ['Advanced Analytics Tools', 'BI Tools', 'Process Automation', 'Stakeholder Management'],
            skills_required: ['Advanced Analysis', 'Stakeholder Management', 'Project Leadership', 'Strategic Thinking'],
          },
          {
            stage: 3,
            role_title: 'Senior Business Analyst',
            role_description: 'Architect business solutions, make strategic recommendations, and mentor junior analysts.',
            typical_timeline: 'Years 4-7',
            tools_technologies: ['Enterprise Analytics', 'Strategic Planning Tools', 'Cross-functional Systems'],
            skills_required: ['Strategic Analysis', 'Technical Leadership', 'Mentoring', 'Business Strategy'],
          },
        ],
        strong_alignment_cognitive_signals: ['analytical_thinking', 'problem_solving'],
        strong_alignment_academic_signals: ['conceptual_readiness', 'problem_solving_readiness'],
        moderate_alignment_adjacent_skills: ['practical_application'],
        exploratory_alignment_generalist_safe: true,
      },
    ],
  },
};

/**
 * Get branch registry
 */
export function getBranchRegistry(branch: BranchCode): BranchPathRegistry[string] {
  const registry = REGISTRY[branch];
  if (!registry) {
    throw new Error(`No registry found for branch: ${branch}`);
  }
  return registry;
}

/**
 * Get path definition by ID and year
 */
export function getPathDefinition(
  branch: BranchCode,
  year: Year,
  pathId: string
): DomainDefinition | ProjectTypeDefinition | InternshipCategoryDefinition | JobPathDefinition {
  const registry = getBranchRegistry(branch);
  
  switch (year) {
    case 1:
      const domain = registry.year1_domains.find(d => d.domain_id === pathId);
      if (!domain) throw new Error(`Domain not found: ${pathId}`);
      return domain;
    case 2:
      const project = registry.year2_project_types.find(p => p.project_id === pathId);
      if (!project) throw new Error(`Project type not found: ${pathId}`);
      return project;
    case 3:
      const internship = registry.year3_internship_categories.find(i => i.category_id === pathId);
      if (!internship) throw new Error(`Internship category not found: ${pathId}`);
      return internship;
    case 4:
      const jobPath = registry.year4_job_paths.find(j => j.path_id === pathId);
      if (!jobPath) throw new Error(`Job path not found: ${pathId}`);
      return jobPath;
    default:
      throw new Error(`Invalid year: ${year}`);
  }
}

/**
 * Get eligible paths for year + alignment
 */
export function getEligiblePaths(
  branch: BranchCode,
  year: Year,
  alignment: Alignment
): string[] {
  const registry = getBranchRegistry(branch);
  
  switch (year) {
    case 1:
      return registry.year1_domains.map(d => d.domain_id);
    case 2:
      return registry.year2_project_types.map(p => p.project_id);
    case 3:
      return registry.year3_internship_categories.map(i => i.category_id);
    case 4:
      return registry.year4_job_paths.map(j => j.path_id);
    default:
      return [];
  }
}

