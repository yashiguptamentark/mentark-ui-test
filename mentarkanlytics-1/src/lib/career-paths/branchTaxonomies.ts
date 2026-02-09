/**
 * Branch-Specific Taxonomies
 * 
 * Defines domain names, project types, and role categories per branch.
 * Used by year-wise output generator to map career paths to branch-specific terminology.
 */

/**
 * Domain Definition for Year 1
 */
export interface DomainDefinition {
  domain_id: string;
  domain_name: string;
  domain_description: string;
  corporate_roles: string[]; // Role titles typically in this domain
  subjects: string[]; // Subjects typically explored in this domain
}

/**
 * Project Type Definition for Year 2
 */
export interface ProjectTypeDefinition {
  project_id: string;
  project_type: string;
  project_description: string;
  tools: string[]; // High-level tools/technologies
}

/**
 * Internship Category Definition for Year 3
 */
export interface InternshipCategoryDefinition {
  category_id: string;
  internship_role_category: string;
  company_type_context: string;
  skill_areas: string[]; // Typical skill areas for this internship
}

/**
 * Role Path Definition for Year 4
 */
export interface RolePathDefinition {
  path_id: string;
  final_role_path: string;
  typical_stages: string[]; // Typical role progression
}

/**
 * Branch Taxonomy
 */
export interface BranchTaxonomy {
  branch_code: string;
  year1_domains: DomainDefinition[];
  year2_project_types: ProjectTypeDefinition[];
  year3_internship_categories: InternshipCategoryDefinition[];
  year4_role_paths: RolePathDefinition[];
}

/**
 * CS/IT Branch Taxonomy
 */
export const CS_IT_TAXONOMY: BranchTaxonomy = {
  branch_code: 'cs_it',
  year1_domains: [
    {
      domain_id: 'ai_systems',
      domain_name: 'AI Systems',
      domain_description: 'Artificial intelligence and machine learning systems',
      corporate_roles: ['ML Engineer', 'Data Scientist', 'AI Engineer', 'NLP Engineer', 'Computer Vision Engineer', 'AI Platform Engineer'],
      subjects: ['Machine Learning', 'Data Structures', 'Algorithms', 'Statistics', 'Linear Algebra']
    },
    {
      domain_id: 'backend_systems',
      domain_name: 'Backend Systems',
      domain_description: 'Server-side systems, APIs, and data infrastructure',
      corporate_roles: ['Backend Engineer', 'API Developer', 'Systems Engineer', 'Platform Engineer', 'DevOps Engineer', 'Data Engineer'],
      subjects: ['Data Structures', 'Algorithms', 'Database Systems', 'Network Protocols', 'Operating Systems']
    },
    {
      domain_id: 'frontend_development',
      domain_name: 'Frontend Development',
      domain_description: 'User interfaces and client-side applications',
      corporate_roles: ['Frontend Engineer', 'UI Engineer', 'UX Engineer', 'Web Developer', 'Mobile Developer', 'Full-Stack Developer'],
      subjects: ['Web Technologies', 'UI/UX Design', 'JavaScript', 'React/Angular', 'CSS']
    },
    {
      domain_id: 'data_systems',
      domain_name: 'Data Systems',
      domain_description: 'Data processing, analytics, and infrastructure',
      corporate_roles: ['Data Engineer', 'Data Analyst', 'Business Intelligence Engineer', 'Data Architect', 'Analytics Engineer', 'ETL Developer'],
      subjects: ['Database Systems', 'Data Structures', 'Statistics', 'SQL', 'Data Modeling']
    }
  ],
  year2_project_types: [
    {
      project_id: 'api_development',
      project_type: 'API Development',
      project_description: 'Build RESTful or GraphQL APIs with authentication and database integration',
      tools: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Git']
    },
    {
      project_id: 'database_design',
      project_type: 'Database Design',
      project_description: 'Design and implement database schemas with relationships and queries',
      tools: ['PostgreSQL', 'MySQL', 'SQL', 'Database Design Tools']
    },
    {
      project_id: 'analytics_dashboard',
      project_type: 'Analytics Dashboard',
      project_description: 'Create data visualization dashboards with interactive charts',
      tools: ['Python', 'JavaScript', 'Data Visualization Libraries', 'SQL']
    },
    {
      project_id: 'algorithm_project',
      project_type: 'Algorithm Projects',
      project_description: 'Implement and optimize algorithms for problem-solving',
      tools: ['Python', 'Java', 'Algorithm Libraries', 'Code Testing Tools']
    }
  ],
  year3_internship_categories: [
    {
      category_id: 'software_engineering',
      internship_role_category: 'Software Engineering Internship',
      company_type_context: 'Technology companies building software products and services',
      skill_areas: ['API Development', 'Database Design', 'System Design', 'Code Review', 'Testing']
    },
    {
      category_id: 'data_engineering',
      internship_role_category: 'Data Engineering Internship',
      company_type_context: 'Companies with significant data processing needs',
      skill_areas: ['Data Pipeline Development', 'Database Management', 'ETL Processes', 'Data Quality']
    },
    {
      category_id: 'devops',
      internship_role_category: 'DevOps Internship',
      company_type_context: 'Companies focusing on infrastructure and deployment automation',
      skill_areas: ['CI/CD', 'Cloud Platforms', 'Containerization', 'Monitoring']
    }
  ],
  year4_role_paths: [
    {
      path_id: 'backend_engineering',
      final_role_path: 'Backend Engineering Career Path',
      typical_stages: ['Junior Backend Engineer', 'Backend Engineer', 'Senior Backend Engineer', 'Principal Engineer']
    },
    {
      path_id: 'fullstack_development',
      final_role_path: 'Full-Stack Development Career Path',
      typical_stages: ['Junior Full-Stack Developer', 'Full-Stack Developer', 'Senior Full-Stack Developer', 'Tech Lead']
    },
    {
      path_id: 'data_engineering',
      final_role_path: 'Data Engineering Career Path',
      typical_stages: ['Junior Data Engineer', 'Data Engineer', 'Senior Data Engineer', 'Principal Data Engineer']
    }
  ]
};

/**
 * Electronics Branch Taxonomy
 */
export const ELECTRONICS_TAXONOMY: BranchTaxonomy = {
  branch_code: 'electronics',
  year1_domains: [
    {
      domain_id: 'embedded_systems',
      domain_name: 'Embedded Systems',
      domain_description: 'Microcontroller-based systems and hardware-software integration',
      corporate_roles: ['Embedded Systems Engineer', 'Hardware Engineer', 'IoT Engineer', 'Firmware Engineer', 'Systems Integration Engineer', 'Electronic Design Engineer'],
      subjects: ['Microcontrollers', 'Digital Electronics', 'C/C++ Programming', 'Circuit Design', 'Signal Processing']
    },
    {
      domain_id: 'vlsi_design',
      domain_name: 'VLSI Design',
      domain_description: 'Very Large Scale Integration circuit design',
      corporate_roles: ['VLSI Design Engineer', 'Digital Design Engineer', 'Analog Design Engineer', 'Physical Design Engineer', 'Verification Engineer', 'CAD Engineer'],
      subjects: ['Digital Design', 'Analog Circuits', 'VLSI Design Tools', 'Verification', 'Semiconductor Physics']
    }
  ],
  year2_project_types: [
    {
      project_id: 'microcontroller_project',
      project_type: 'Microcontroller Project',
      project_description: 'Build systems using microcontrollers with sensors and actuators',
      tools: ['Arduino', 'Raspberry Pi', 'C/C++', 'Embedded IDEs']
    },
    {
      project_id: 'sensor_integration',
      project_type: 'Sensor Integration',
      project_description: 'Integrate various sensors and process sensor data',
      tools: ['Microcontrollers', 'Sensors', 'Signal Processing Tools']
    },
    {
      project_id: 'pcb_design',
      project_type: 'PCB Design',
      project_description: 'Design printed circuit boards for electronic systems',
      tools: ['PCB Design Software', 'Circuit Simulation Tools']
    },
    {
      project_id: 'control_system',
      project_type: 'Control System Simulation',
      project_description: 'Design and simulate control systems',
      tools: ['MATLAB', 'Simulink', 'Control Theory Tools']
    }
  ],
  year3_internship_categories: [
    {
      category_id: 'embedded_systems',
      internship_role_category: 'Embedded Systems Internship',
      company_type_context: 'Companies developing embedded products and IoT solutions',
      skill_areas: ['Circuit Design', 'Programming', 'System Integration', 'Hardware Testing']
    }
  ],
  year4_role_paths: [
    {
      path_id: 'embedded_engineering',
      final_role_path: 'Embedded Systems Engineering Career Path',
      typical_stages: ['Junior Embedded Engineer', 'Embedded Engineer', 'Senior Embedded Engineer', 'Principal Engineer']
    }
  ]
};

/**
 * Electrical Branch Taxonomy
 */
export const ELECTRICAL_TAXONOMY: BranchTaxonomy = {
  branch_code: 'electrical',
  year1_domains: [
    {
      domain_id: 'power_systems',
      domain_name: 'Power Systems',
      domain_description: 'Electrical power generation, transmission, and distribution',
      corporate_roles: ['Power Systems Engineer', 'Electrical Design Engineer', 'Grid Engineer', 'Renewable Energy Engineer', 'Protection Engineer', 'Electrical Systems Engineer'],
      subjects: ['Power Systems', 'Electrical Machines', 'Control Systems', 'Power Electronics', 'Renewable Energy']
    },
    {
      domain_id: 'control_systems',
      domain_name: 'Control Systems',
      domain_description: 'Automation and control of electrical systems',
      corporate_roles: ['Control Systems Engineer', 'Automation Engineer', 'Instrumentation Engineer', 'Systems Engineer', 'Process Control Engineer'],
      subjects: ['Control Theory', 'PLC Programming', 'Instrumentation', 'Automation']
    }
  ],
  year2_project_types: [
    {
      project_id: 'power_system_analysis',
      project_type: 'Power System Analysis',
      project_description: 'Analyze and design power system components',
      tools: ['Power System Analysis Software', 'Simulation Tools']
    },
    {
      project_id: 'control_design',
      project_type: 'Control System Design',
      project_description: 'Design controllers for electrical systems',
      tools: ['MATLAB', 'Simulink', 'Control Design Tools']
    }
  ],
  year3_internship_categories: [
    {
      category_id: 'power_systems',
      internship_role_category: 'Power Systems Internship',
      company_type_context: 'Power utilities and electrical equipment manufacturers',
      skill_areas: ['Power System Analysis', 'Electrical Design', 'Grid Operations']
    }
  ],
  year4_role_paths: [
    {
      path_id: 'power_engineering',
      final_role_path: 'Power Systems Engineering Career Path',
      typical_stages: ['Junior Power Engineer', 'Power Engineer', 'Senior Power Engineer', 'Principal Engineer']
    }
  ]
};

/**
 * Mechanical Branch Taxonomy
 */
export const MECHANICAL_TAXONOMY: BranchTaxonomy = {
  branch_code: 'mechanical',
  year1_domains: [
    {
      domain_id: 'mechanical_design',
      domain_name: 'Mechanical Design',
      domain_description: 'Design and development of mechanical systems and components',
      corporate_roles: ['Design Engineer', 'CAD Engineer', 'Manufacturing Engineer', 'Quality Engineer', 'Project Engineer', 'R&D Engineer'],
      subjects: ['Engineering Drawing', 'CAD/CAM', 'Materials Science', 'Manufacturing Processes', 'Machine Design']
    },
    {
      domain_id: 'thermal_systems',
      domain_name: 'Thermal Systems',
      domain_description: 'Heat transfer, thermodynamics, and energy systems',
      corporate_roles: ['Thermal Engineer', 'HVAC Engineer', 'Energy Engineer', 'Process Engineer'],
      subjects: ['Thermodynamics', 'Heat Transfer', 'Fluid Mechanics', 'Energy Systems']
    }
  ],
  year2_project_types: [
    {
      project_id: 'cad_modeling',
      project_type: 'CAD Modeling',
      project_description: 'Create 3D models and engineering drawings',
      tools: ['SolidWorks', 'AutoCAD', 'CATIA', '3D Modeling Software']
    },
    {
      project_id: 'stress_analysis',
      project_type: 'Stress Analysis',
      project_description: 'Analyze stress and strain in mechanical components',
      tools: ['FEA Software', 'Analysis Tools']
    },
    {
      project_id: 'manufacturing_process',
      project_type: 'Manufacturing Process Design',
      project_description: 'Design manufacturing processes and tooling',
      tools: ['Manufacturing Software', 'Process Planning Tools']
    },
    {
      project_id: 'material_selection',
      project_type: 'Material Selection',
      project_description: 'Select appropriate materials for applications',
      tools: ['Material Databases', 'Analysis Tools']
    }
  ],
  year3_internship_categories: [
    {
      category_id: 'mechanical_design',
      internship_role_category: 'Mechanical Design Internship',
      company_type_context: 'Manufacturing and product development companies',
      skill_areas: ['CAD Design', 'Analysis Tools', 'Manufacturing Knowledge', 'Engineering Calculations']
    }
  ],
  year4_role_paths: [
    {
      path_id: 'mechanical_design',
      final_role_path: 'Mechanical Design Engineering Career Path',
      typical_stages: ['Junior Design Engineer', 'Design Engineer', 'Senior Design Engineer', 'Principal Engineer']
    }
  ]
};

/**
 * Management/Business Branch Taxonomy (BBA)
 */
export const MANAGEMENT_TAXONOMY: BranchTaxonomy = {
  branch_code: 'bba',
  year1_domains: [
    {
      domain_id: 'business_operations',
      domain_name: 'Business Operations',
      domain_description: 'Operations, strategy, and business analysis',
      corporate_roles: ['Business Analyst', 'Operations Analyst', 'Financial Analyst', 'Marketing Analyst', 'Product Analyst', 'Strategy Analyst'],
      subjects: ['Business Statistics', 'Economics', 'Accounting', 'Operations Management', 'Marketing']
    }
  ],
  year2_project_types: [
    {
      project_id: 'market_research',
      project_type: 'Market Research',
      project_description: 'Conduct market research and analyze industry trends',
      tools: ['Excel', 'Survey Tools', 'Statistical Analysis Tools']
    },
    {
      project_id: 'financial_analysis',
      project_type: 'Financial Analysis Dashboard',
      project_description: 'Analyze financial data and create reporting dashboards',
      tools: ['Excel', 'Financial Analysis Tools', 'Data Visualization']
    },
    {
      project_id: 'process_optimization',
      project_type: 'Process Optimization',
      project_description: 'Analyze and optimize business processes',
      tools: ['Process Mapping Tools', 'Analysis Software']
    },
    {
      project_id: 'customer_segmentation',
      project_type: 'Customer Segmentation',
      project_description: 'Segment customers and analyze behavior',
      tools: ['Data Analysis Tools', 'Statistical Methods']
    }
  ],
  year3_internship_categories: [
    {
      category_id: 'business_analysis',
      internship_role_category: 'Business Analysis Internship',
      company_type_context: 'Companies across industries with business operations needs',
      skill_areas: ['Data Analysis', 'Business Modeling', 'Communication', 'Report Writing']
    }
  ],
  year4_role_paths: [
    {
      path_id: 'business_analysis',
      final_role_path: 'Business Analysis Career Path',
      typical_stages: ['Junior Business Analyst', 'Business Analyst', 'Senior Business Analyst', 'Principal Analyst']
    }
  ]
};

/**
 * Get branch taxonomy by branch code
 */
export function getBranchTaxonomy(branchCode: string): BranchTaxonomy | null {
  const taxonomies: Record<string, BranchTaxonomy> = {
    'cs_it': CS_IT_TAXONOMY,
    'electronics': ELECTRONICS_TAXONOMY,
    'electrical': ELECTRICAL_TAXONOMY,
    'mechanical': MECHANICAL_TAXONOMY,
    'bba': MANAGEMENT_TAXONOMY,
  };

  return taxonomies[branchCode.toLowerCase()] || null;
}


