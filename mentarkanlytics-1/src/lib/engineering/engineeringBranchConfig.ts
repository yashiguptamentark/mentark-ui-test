/**
 * Engineering Branch Configuration
 * 
 * Provides branch-specific configuration for engineering analytics and market research
 */

export type EngineeringBranch = 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical';

export interface BranchConfig {
  display_name: string;
  market_keywords: string[];
  career_clusters: Array<{
    id: string;
    name: string;
    typical_roles: string[];
  }>;
  core_skills: string[];
  hiring_sectors: string[];
  gate_subjects: string[];
}

const branchConfigs: Record<EngineeringBranch, BranchConfig> = {
  CSE: {
    display_name: 'Computer Science Engineering',
    market_keywords: ['software engineering', 'programming', 'data science', 'machine learning', 'cloud computing'],
    career_clusters: [
      {
        id: 'software_engineering',
        name: 'Software Engineering',
        typical_roles: ['Software Engineer', 'Full Stack Developer', 'Backend Developer', 'Frontend Developer'],
      },
      {
        id: 'data_engineering',
        name: 'Data Engineering',
        typical_roles: ['Data Engineer', 'Data Scientist', 'ML Engineer', 'Analytics Engineer'],
      },
      {
        id: 'ml_engineering',
        name: 'Machine Learning Engineering',
        typical_roles: ['ML Engineer', 'AI Engineer', 'Deep Learning Engineer'],
      },
    ],
    core_skills: ['Programming', 'Data Structures', 'Algorithms', 'System Design', 'Database Design'],
    hiring_sectors: ['Tech Startups', 'MNCs', 'Product Companies', 'IT Services'],
    gate_subjects: ['Computer Science', 'Data Structures', 'Algorithms', 'Operating Systems'],
  },
  Electrical: {
    display_name: 'Electrical Engineering',
    market_keywords: ['power systems', 'electrical design', 'renewable energy', 'control systems'],
    career_clusters: [
      {
        id: 'power_systems',
        name: 'Power Systems',
        typical_roles: ['Power Systems Engineer', 'Electrical Design Engineer', 'Grid Engineer'],
      },
      {
        id: 'control_systems',
        name: 'Control Systems',
        typical_roles: ['Control Systems Engineer', 'Automation Engineer'],
      },
      {
        id: 'renewable_energy',
        name: 'Renewable Energy',
        typical_roles: ['Renewable Energy Engineer', 'Solar Engineer', 'Wind Energy Engineer'],
      },
    ],
    core_skills: ['Circuit Design', 'Power Systems', 'Control Systems', 'MATLAB', 'PLC Programming'],
    hiring_sectors: ['Power Companies', 'Manufacturing', 'Renewable Energy', 'Infrastructure'],
    gate_subjects: ['Electrical Circuits', 'Power Systems', 'Control Systems', 'Signals and Systems'],
  },
  Electronics: {
    display_name: 'Electronics Engineering',
    market_keywords: ['embedded systems', 'VLSI', 'signal processing', 'IoT', 'chip design'],
    career_clusters: [
      {
        id: 'embedded_systems',
        name: 'Embedded Systems',
        typical_roles: ['Embedded Systems Engineer', 'Firmware Engineer', 'IoT Engineer'],
      },
      {
        id: 'vlsi',
        name: 'VLSI Design',
        typical_roles: ['VLSI Engineer', 'Chip Design Engineer', 'ASIC Engineer'],
      },
      {
        id: 'signal_processing',
        name: 'Signal Processing',
        typical_roles: ['Signal Processing Engineer', 'DSP Engineer'],
      },
    ],
    core_skills: ['Digital Electronics', 'VLSI Design', 'Embedded Systems', 'Verilog', 'VHDL'],
    hiring_sectors: ['Semiconductor Companies', 'Electronics Manufacturing', 'IoT Companies', 'Telecom'],
    gate_subjects: ['Digital Electronics', 'VLSI', 'Signals and Systems', 'Communication Systems'],
  },
  Mechanical: {
    display_name: 'Mechanical Engineering',
    market_keywords: ['design engineering', 'manufacturing', 'automotive', 'thermal engineering', 'CAD'],
    career_clusters: [
      {
        id: 'design_engineering',
        name: 'Design Engineering',
        typical_roles: ['Design Engineer', 'CAD Engineer', 'Product Design Engineer'],
      },
      {
        id: 'automotive',
        name: 'Automotive Engineering',
        typical_roles: ['Automotive Engineer', 'Vehicle Design Engineer'],
      },
      {
        id: 'thermal_engineering',
        name: 'Thermal Engineering',
        typical_roles: ['Thermal Engineer', 'HVAC Engineer', 'Energy Systems Engineer'],
      },
    ],
    core_skills: ['CAD', 'Thermodynamics', 'Mechanics', 'Manufacturing', 'SolidWorks'],
    hiring_sectors: ['Automotive', 'Manufacturing', 'Aerospace', 'Energy', 'Infrastructure'],
    gate_subjects: ['Thermodynamics', 'Mechanics', 'Machine Design', 'Manufacturing'],
  },
};

export function getBranchConfig(branch: EngineeringBranch): BranchConfig {
  return branchConfigs[branch] || branchConfigs.CSE;
}
