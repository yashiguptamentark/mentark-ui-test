/**
 * Branch-Specific Subject and Concept Definitions
 * 
 * Defines subjects and concepts for each engineering branch by year.
 * Used for academic analysis and dashboard generation.
 */

export type Branch = 'CSE' | 'ME' | 'ECE' | 'EE';

export interface Concept {
  conceptId: string;
  conceptName: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[]; // Concept IDs
  description?: string;
}

export interface Subject {
  subjectId: string;
  subjectName: string;
  year: 1 | 2 | 3 | 4;
  branch: Branch;
  description?: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  concepts: Concept[];
}

// CSE (Computer Science & Engineering) Subjects
export const CSE_SUBJECTS: Subject[] = [
  // Year 1
  {
    subjectId: 'CSE_Y1_MATHS',
    subjectName: 'Mathematics',
    year: 1,
    branch: 'CSE',
    description: 'Calculus, Linear Algebra, Discrete Mathematics',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'CSE_Y1_MATHS_CALCULUS',
        conceptName: 'Calculus',
        difficultyLevel: 'beginner',
        description: 'Differential and integral calculus fundamentals'
      },
      {
        conceptId: 'CSE_Y1_MATHS_LINEAR_ALGEBRA',
        conceptName: 'Linear Algebra',
        difficultyLevel: 'beginner',
        description: 'Vectors, matrices, linear transformations'
      },
      {
        conceptId: 'CSE_Y1_MATHS_DISCRETE',
        conceptName: 'Discrete Mathematics',
        difficultyLevel: 'beginner',
        description: 'Set theory, logic, graph theory basics'
      }
    ]
  },
  {
    subjectId: 'CSE_Y1_PHYSICS',
    subjectName: 'Physics',
    year: 1,
    branch: 'CSE',
    description: 'Mechanics, Waves, Thermodynamics',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'CSE_Y1_PHYSICS_MECHANICS',
        conceptName: 'Mechanics',
        difficultyLevel: 'beginner',
        description: 'Classical mechanics and motion'
      },
      {
        conceptId: 'CSE_Y1_PHYSICS_WAVES',
        conceptName: 'Waves',
        difficultyLevel: 'beginner',
        description: 'Wave motion and properties'
      },
      {
        conceptId: 'CSE_Y1_PHYSICS_THERMO',
        conceptName: 'Thermodynamics',
        difficultyLevel: 'beginner',
        description: 'Heat, energy, and thermodynamic laws'
      }
    ]
  },
  {
    subjectId: 'CSE_Y1_PROGRAMMING',
    subjectName: 'Programming Fundamentals',
    year: 1,
    branch: 'CSE',
    description: 'C/C++, Python Basics',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'CSE_Y1_PROG_BASICS',
        conceptName: 'Programming Basics',
        difficultyLevel: 'beginner',
        description: 'Variables, data types, control structures'
      },
      {
        conceptId: 'CSE_Y1_PROG_FUNCTIONS',
        conceptName: 'Functions & Procedures',
        difficultyLevel: 'beginner',
        description: 'Function definition, parameters, recursion'
      },
      {
        conceptId: 'CSE_Y1_PROG_ARRAYS',
        conceptName: 'Arrays & Strings',
        difficultyLevel: 'beginner',
        description: 'Array manipulation, string processing'
      }
    ]
  },
  {
    subjectId: 'CSE_Y1_DRAWING',
    subjectName: 'Engineering Drawing',
    year: 1,
    branch: 'CSE',
    description: 'CAD Basics, Technical Drawing',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'CSE_Y1_DRAWING_CAD',
        conceptName: 'CAD Basics',
        difficultyLevel: 'beginner',
        description: 'Computer-aided design fundamentals'
      },
      {
        conceptId: 'CSE_Y1_DRAWING_TECH',
        conceptName: 'Technical Drawing',
        difficultyLevel: 'beginner',
        description: 'Orthographic and isometric projections'
      }
    ]
  },
  
  // Year 2
  {
    subjectId: 'CSE_Y2_DSA',
    subjectName: 'Data Structures & Algorithms',
    year: 2,
    branch: 'CSE',
    description: 'Fundamental data structures and algorithm design',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'CSE_Y2_DSA_ARRAYS',
        conceptName: 'Arrays & Linked Lists',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y1_PROG_ARRAYS'],
        description: 'Linear data structures and their implementations'
      },
      {
        conceptId: 'CSE_Y2_DSA_STACKS',
        conceptName: 'Stacks & Queues',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DSA_ARRAYS'],
        description: 'LIFO and FIFO data structures'
      },
      {
        conceptId: 'CSE_Y2_DSA_TREES',
        conceptName: 'Trees & Binary Trees',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DSA_STACKS'],
        description: 'Tree structures and traversals'
      },
      {
        conceptId: 'CSE_Y2_DSA_GRAPHS',
        conceptName: 'Graphs',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DSA_TREES'],
        description: 'Graph representation and algorithms'
      },
      {
        conceptId: 'CSE_Y2_DSA_SORTING',
        conceptName: 'Sorting & Searching',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DSA_ARRAYS'],
        description: 'Sorting algorithms and search techniques'
      },
      {
        conceptId: 'CSE_Y2_DSA_DP',
        conceptName: 'Dynamic Programming',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y2_DSA_GRAPHS'],
        description: 'DP techniques and optimization'
      },
      {
        conceptId: 'CSE_Y2_DSA_GREEDY',
        conceptName: 'Greedy Algorithms',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DSA_SORTING'],
        description: 'Greedy approach to problem solving'
      }
    ]
  },
  {
    subjectId: 'CSE_Y2_OOP',
    subjectName: 'Object-Oriented Programming',
    year: 2,
    branch: 'CSE',
    description: 'OOP principles and design patterns',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'CSE_Y2_OOP_CLASSES',
        conceptName: 'Classes & Objects',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y1_PROG_FUNCTIONS'],
        description: 'Encapsulation and class design'
      },
      {
        conceptId: 'CSE_Y2_OOP_INHERITANCE',
        conceptName: 'Inheritance',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_OOP_CLASSES'],
        description: 'Code reuse and polymorphism'
      },
      {
        conceptId: 'CSE_Y2_OOP_POLYMORPHISM',
        conceptName: 'Polymorphism',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_OOP_INHERITANCE'],
        description: 'Runtime and compile-time polymorphism'
      }
    ]
  },
  {
    subjectId: 'CSE_Y2_DBMS',
    subjectName: 'Database Management Systems',
    year: 2,
    branch: 'CSE',
    description: 'Relational databases and SQL',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'CSE_Y2_DBMS_RELATIONAL',
        conceptName: 'Relational Model',
        difficultyLevel: 'intermediate',
        description: 'Tables, keys, and relationships'
      },
      {
        conceptId: 'CSE_Y2_DBMS_SQL',
        conceptName: 'SQL Queries',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DBMS_RELATIONAL'],
        description: 'Querying and data manipulation'
      },
      {
        conceptId: 'CSE_Y2_DBMS_NORMALIZATION',
        conceptName: 'Normalization',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DBMS_RELATIONAL'],
        description: 'Database design and normalization forms'
      },
      {
        conceptId: 'CSE_Y2_DBMS_TRANSACTIONS',
        conceptName: 'Transactions',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_DBMS_SQL'],
        description: 'ACID properties and concurrency'
      }
    ]
  },
  {
    subjectId: 'CSE_Y2_WEB',
    subjectName: 'Web Development Basics',
    year: 2,
    branch: 'CSE',
    description: 'HTML, CSS, JavaScript fundamentals',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'CSE_Y2_WEB_HTML',
        conceptName: 'HTML & CSS',
        difficultyLevel: 'beginner',
        description: 'Markup and styling'
      },
      {
        conceptId: 'CSE_Y2_WEB_JS',
        conceptName: 'JavaScript Basics',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y1_PROG_BASICS'],
        description: 'Client-side scripting'
      }
    ]
  },
  
  // Year 3
  {
    subjectId: 'CSE_Y3_OS',
    subjectName: 'Operating Systems',
    year: 3,
    branch: 'CSE',
    description: 'OS concepts and processes',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'CSE_Y3_OS_PROCESSES',
        conceptName: 'Process Management',
        difficultyLevel: 'advanced',
        description: 'Process scheduling and synchronization'
      },
      {
        conceptId: 'CSE_Y3_OS_MEMORY',
        conceptName: 'Memory Management',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_OS_PROCESSES'],
        description: 'Virtual memory and paging'
      },
      {
        conceptId: 'CSE_Y3_OS_FILES',
        conceptName: 'File Systems',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y3_OS_MEMORY'],
        description: 'File organization and storage'
      }
    ]
  },
  {
    subjectId: 'CSE_Y3_CN',
    subjectName: 'Computer Networks',
    year: 3,
    branch: 'CSE',
    description: 'Network protocols and architecture',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'CSE_Y3_CN_OSI',
        conceptName: 'OSI & TCP/IP Models',
        difficultyLevel: 'intermediate',
        description: 'Network layer architecture'
      },
      {
        conceptId: 'CSE_Y3_CN_ROUTING',
        conceptName: 'Routing Algorithms',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_CN_OSI'],
        description: 'Packet routing and switching'
      },
      {
        conceptId: 'CSE_Y3_CN_PROTOCOLS',
        conceptName: 'Network Protocols',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_CN_ROUTING'],
        description: 'HTTP, TCP, UDP, and application protocols'
      }
    ]
  },
  {
    subjectId: 'CSE_Y3_ML',
    subjectName: 'Machine Learning Basics',
    year: 3,
    branch: 'CSE',
    description: 'Introduction to ML algorithms',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'CSE_Y3_ML_SUPERVISED',
        conceptName: 'Supervised Learning',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y2_DSA_TREES'],
        description: 'Classification and regression'
      },
      {
        conceptId: 'CSE_Y3_ML_UNSUPERVISED',
        conceptName: 'Unsupervised Learning',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_ML_SUPERVISED'],
        description: 'Clustering and dimensionality reduction'
      }
    ]
  },
  {
    subjectId: 'CSE_Y3_SE',
    subjectName: 'Software Engineering',
    year: 3,
    branch: 'CSE',
    description: 'Software development processes, methodologies, and project management',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'CSE_Y3_SE_PROCESS_MODELS',
        conceptName: 'Software Process Models',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y2_OOP_CLASSES'],
        description: 'Waterfall, Incremental, Agile, and other development methodologies'
      },
      {
        conceptId: 'CSE_Y3_SE_REQUIREMENTS',
        conceptName: 'Requirements Engineering',
        difficultyLevel: 'intermediate',
        prerequisites: ['CSE_Y3_SE_PROCESS_MODELS'],
        description: 'Requirements elicitation, analysis, and Software Requirements Specification (SRS)'
      },
      {
        conceptId: 'CSE_Y3_SE_DESIGN',
        conceptName: 'Design Engineering',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_SE_REQUIREMENTS'],
        description: 'Software design principles, architectural design, and component-level design'
      },
      {
        conceptId: 'CSE_Y3_SE_TESTING',
        conceptName: 'Software Testing',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_SE_DESIGN'],
        description: 'Testing strategies, unit testing, integration testing, and system testing'
      },
      {
        conceptId: 'CSE_Y3_SE_PROJECT_MGMT',
        conceptName: 'Project Management',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_SE_PROCESS_MODELS'],
        description: 'Planning, scheduling, risk management, quality assurance, and configuration management'
      }
    ]
  },
  
  // Year 4
  {
    subjectId: 'CSE_Y4_SYSTEM_DESIGN',
    subjectName: 'System Design',
    year: 4,
    branch: 'CSE',
    description: 'Large-scale system architecture',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'CSE_Y4_SD_SCALABILITY',
        conceptName: 'Scalability',
        difficultyLevel: 'advanced',
        description: 'Horizontal and vertical scaling'
      },
      {
        conceptId: 'CSE_Y4_SD_DISTRIBUTED',
        conceptName: 'Distributed Systems',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_CN_PROTOCOLS'],
        description: 'Distributed computing principles'
      }
    ]
  },
  {
    subjectId: 'CSE_Y4_CYBERSECURITY',
    subjectName: 'Cybersecurity',
    year: 4,
    branch: 'CSE',
    description: 'Security principles and practices',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'CSE_Y4_SEC_ENCRYPTION',
        conceptName: 'Cryptography',
        difficultyLevel: 'advanced',
        description: 'Encryption and security protocols'
      },
      {
        conceptId: 'CSE_Y4_SEC_NETWORK',
        conceptName: 'Network Security',
        difficultyLevel: 'advanced',
        prerequisites: ['CSE_Y3_CN_PROTOCOLS'],
        description: 'Security threats and defenses'
      }
    ]
  }
];

// ME (Mechanical Engineering) Subjects
export const ME_SUBJECTS: Subject[] = [
  // Year 1
  {
    subjectId: 'ME_Y1_MATHS',
    subjectName: 'Engineering Mathematics',
    year: 1,
    branch: 'ME',
    description: 'Calculus, Differential Equations',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'ME_Y1_MATHS_CALCULUS',
        conceptName: 'Calculus',
        difficultyLevel: 'beginner',
        description: 'Differential and integral calculus'
      },
      {
        conceptId: 'ME_Y1_MATHS_DE',
        conceptName: 'Differential Equations',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y1_MATHS_CALCULUS'],
        description: 'ODEs and PDEs fundamentals'
      }
    ]
  },
  {
    subjectId: 'ME_Y1_PHYSICS',
    subjectName: 'Engineering Physics',
    year: 1,
    branch: 'ME',
    description: 'Mechanics, Thermodynamics basics',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'ME_Y1_PHYSICS_MECHANICS',
        conceptName: 'Mechanics',
        difficultyLevel: 'beginner',
        description: 'Statics and dynamics'
      },
      {
        conceptId: 'ME_Y1_PHYSICS_THERMO_BASIC',
        conceptName: 'Thermodynamics Basics',
        difficultyLevel: 'beginner',
        description: 'Heat, temperature, energy basics'
      }
    ]
  },
  {
    subjectId: 'ME_Y1_DRAWING',
    subjectName: 'Engineering Drawing & CAD',
    year: 1,
    branch: 'ME',
    description: 'Technical drawing and CAD software',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'ME_Y1_DRAWING_ORTHO',
        conceptName: 'Orthographic Projections',
        difficultyLevel: 'beginner',
        description: 'Multi-view drawings'
      },
      {
        conceptId: 'ME_Y1_DRAWING_CAD',
        conceptName: 'CAD Software',
        difficultyLevel: 'beginner',
        description: 'SolidWorks, AutoCAD basics'
      }
    ]
  },
  
  // Year 2
  {
    subjectId: 'ME_Y2_THERMO',
    subjectName: 'Thermodynamics',
    year: 2,
    branch: 'ME',
    description: 'Laws of thermodynamics and heat transfer',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'ME_Y2_THERMO_LAWS',
        conceptName: 'Laws of Thermodynamics',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y1_PHYSICS_THERMO_BASIC'],
        description: 'First, second, third laws'
      },
      {
        conceptId: 'ME_Y2_THERMO_ENTROPY',
        conceptName: 'Entropy',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y2_THERMO_LAWS'],
        description: 'Entropy and reversibility'
      },
      {
        conceptId: 'ME_Y2_THERMO_CYCLES',
        conceptName: 'Thermodynamic Cycles',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y2_THERMO_ENTROPY'],
        description: 'Carnot, Rankine, Brayton cycles'
      }
    ]
  },
  {
    subjectId: 'ME_Y2_SOM',
    subjectName: 'Strength of Materials',
    year: 2,
    branch: 'ME',
    description: 'Stress, strain, and material behavior',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'ME_Y2_SOM_STRESS',
        conceptName: 'Stress & Strain',
        difficultyLevel: 'intermediate',
        description: 'Normal and shear stress'
      },
      {
        conceptId: 'ME_Y2_SOM_BENDING',
        conceptName: 'Bending Moments',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y2_SOM_STRESS'],
        description: 'Beam bending and deflection'
      },
      {
        conceptId: 'ME_Y2_SOM_TORSION',
        conceptName: 'Torsion',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y2_SOM_BENDING'],
        description: 'Torsional stress and deformation'
      },
      {
        conceptId: 'ME_Y2_SOM_BUCKLING',
        conceptName: 'Buckling',
        difficultyLevel: 'advanced',
        prerequisites: ['ME_Y2_SOM_BENDING'],
        description: 'Column buckling analysis'
      }
    ]
  },
  {
    subjectId: 'ME_Y2_MANUFACTURING',
    subjectName: 'Manufacturing Processes',
    year: 2,
    branch: 'ME',
    description: 'Casting, machining, forming processes',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'ME_Y2_MFG_CASTING',
        conceptName: 'Casting',
        difficultyLevel: 'intermediate',
        description: 'Sand casting, investment casting'
      },
      {
        conceptId: 'ME_Y2_MFG_MACHINING',
        conceptName: 'Machining',
        difficultyLevel: 'intermediate',
        description: 'Turning, milling, drilling'
      }
    ]
  },
  
  // Year 3
  {
    subjectId: 'ME_Y3_MACHINE_DESIGN',
    subjectName: 'Machine Design',
    year: 3,
    branch: 'ME',
    description: 'Design of machine components',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'ME_Y3_MD_GEARS',
        conceptName: 'Gears & Gear Trains',
        difficultyLevel: 'advanced',
        prerequisites: ['ME_Y2_SOM_BENDING'],
        description: 'Gear design and analysis'
      },
      {
        conceptId: 'ME_Y3_MD_BEARINGS',
        conceptName: 'Bearings',
        difficultyLevel: 'intermediate',
        prerequisites: ['ME_Y2_SOM_TORSION'],
        description: 'Bearing selection and design'
      }
    ]
  },
  {
    subjectId: 'ME_Y3_ROBOTICS',
    subjectName: 'Robotics',
    year: 3,
    branch: 'ME',
    description: 'Robot kinematics and control',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'ME_Y3_ROB_KINEMATICS',
        conceptName: 'Kinematics',
        difficultyLevel: 'advanced',
        description: 'Forward and inverse kinematics'
      },
      {
        conceptId: 'ME_Y3_ROB_CONTROL',
        conceptName: 'Robot Control',
        difficultyLevel: 'advanced',
        prerequisites: ['ME_Y3_ROB_KINEMATICS'],
        description: 'Control systems for robots'
      }
    ]
  },
  
  // Year 4
  {
    subjectId: 'ME_Y4_ADV_MFG',
    subjectName: 'Advanced Manufacturing',
    year: 4,
    branch: 'ME',
    description: 'CNC, additive manufacturing',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'ME_Y4_MFG_CNC',
        conceptName: 'CNC Machining',
        difficultyLevel: 'advanced',
        prerequisites: ['ME_Y2_MFG_MACHINING'],
        description: 'Computer numerical control'
      },
      {
        conceptId: 'ME_Y4_MFG_ADDITIVE',
        conceptName: 'Additive Manufacturing',
        difficultyLevel: 'advanced',
        description: '3D printing and rapid prototyping'
      }
    ]
  }
];

// ECE (Electronics & Communication Engineering) Subjects
export const ECE_SUBJECTS: Subject[] = [
  // Year 1
  {
    subjectId: 'ECE_Y1_MATHS',
    subjectName: 'Engineering Mathematics',
    year: 1,
    branch: 'ECE',
    description: 'Calculus, Complex Analysis',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'ECE_Y1_MATHS_CALCULUS',
        conceptName: 'Calculus',
        difficultyLevel: 'beginner',
        description: 'Differential and integral calculus'
      },
      {
        conceptId: 'ECE_Y1_MATHS_COMPLEX',
        conceptName: 'Complex Analysis',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y1_MATHS_CALCULUS'],
        description: 'Complex numbers and functions'
      }
    ]
  },
  {
    subjectId: 'ECE_Y1_CIRCUITS',
    subjectName: 'Basic Circuits',
    year: 1,
    branch: 'ECE',
    description: 'DC and AC circuit analysis',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'ECE_Y1_CIRC_DC',
        conceptName: 'DC Circuits',
        difficultyLevel: 'beginner',
        description: 'Ohm\'s law, KCL, KVL'
      },
      {
        conceptId: 'ECE_Y1_CIRC_AC',
        conceptName: 'AC Circuits',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y1_CIRC_DC'],
        description: 'AC analysis and phasors'
      }
    ]
  },
  {
    subjectId: 'ECE_Y1_DIGITAL',
    subjectName: 'Digital Logic',
    year: 1,
    branch: 'ECE',
    description: 'Boolean algebra and logic gates',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'ECE_Y1_DIG_BOOLEAN',
        conceptName: 'Boolean Algebra',
        difficultyLevel: 'beginner',
        description: 'Logic operations and simplification'
      },
      {
        conceptId: 'ECE_Y1_DIG_GATES',
        conceptName: 'Logic Gates',
        difficultyLevel: 'beginner',
        prerequisites: ['ECE_Y1_DIG_BOOLEAN'],
        description: 'AND, OR, NOT, XOR gates'
      }
    ]
  },
  
  // Year 2
  {
    subjectId: 'ECE_Y2_ANALOG',
    subjectName: 'Analog Electronics',
    year: 2,
    branch: 'ECE',
    description: 'Diodes, transistors, amplifiers',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'ECE_Y2_ANALOG_DIODES',
        conceptName: 'Diodes & Transistors',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y1_CIRC_AC'],
        description: 'Semiconductor devices'
      },
      {
        conceptId: 'ECE_Y2_ANALOG_AMPLIFIERS',
        conceptName: 'Amplifiers',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y2_ANALOG_DIODES'],
        description: 'Op-amps and amplifier circuits'
      },
      {
        conceptId: 'ECE_Y2_ANALOG_OSCILLATORS',
        conceptName: 'Oscillators',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y2_ANALOG_AMPLIFIERS'],
        description: 'Oscillator circuits and feedback'
      }
    ]
  },
  {
    subjectId: 'ECE_Y2_DIGITAL',
    subjectName: 'Digital Electronics',
    year: 2,
    branch: 'ECE',
    description: 'Combinational and sequential circuits',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'ECE_Y2_DIG_COMBINATIONAL',
        conceptName: 'Combinational Circuits',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y1_DIG_GATES'],
        description: 'Multiplexers, decoders, adders'
      },
      {
        conceptId: 'ECE_Y2_DIG_SEQUENTIAL',
        conceptName: 'Sequential Circuits',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y2_DIG_COMBINATIONAL'],
        description: 'Flip-flops, counters, registers'
      }
    ]
  },
  {
    subjectId: 'ECE_Y2_SIGNALS',
    subjectName: 'Signals & Systems',
    year: 2,
    branch: 'ECE',
    description: 'Signal processing fundamentals',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'ECE_Y2_SIG_FOURIER',
        conceptName: 'Fourier Transform',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y1_MATHS_COMPLEX'],
        description: 'Time and frequency domain analysis'
      },
      {
        conceptId: 'ECE_Y2_SIG_LTI',
        conceptName: 'LTI Systems',
        difficultyLevel: 'intermediate',
        prerequisites: ['ECE_Y2_SIG_FOURIER'],
        description: 'Linear time-invariant systems'
      }
    ]
  },
  
  // Year 3
  {
    subjectId: 'ECE_Y3_COMM',
    subjectName: 'Communication Systems',
    year: 3,
    branch: 'ECE',
    description: 'Analog and digital communications',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'ECE_Y3_COMM_MODULATION',
        conceptName: 'Modulation Techniques',
        difficultyLevel: 'advanced',
        prerequisites: ['ECE_Y2_SIG_FOURIER'],
        description: 'AM, FM, PM modulation'
      },
      {
        conceptId: 'ECE_Y3_COMM_DIGITAL',
        conceptName: 'Digital Communication',
        difficultyLevel: 'advanced',
        prerequisites: ['ECE_Y3_COMM_MODULATION'],
        description: 'Digital modulation and coding'
      }
    ]
  },
  {
    subjectId: 'ECE_Y3_VLSI',
    subjectName: 'VLSI Design',
    year: 3,
    branch: 'ECE',
    description: 'Very Large Scale Integration',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'ECE_Y3_VLSI_CMOS',
        conceptName: 'CMOS Technology',
        difficultyLevel: 'advanced',
        prerequisites: ['ECE_Y2_DIG_SEQUENTIAL'],
        description: 'CMOS circuits and layout'
      },
      {
        conceptId: 'ECE_Y3_VLSI_DESIGN',
        conceptName: 'VLSI Design Flow',
        difficultyLevel: 'advanced',
        prerequisites: ['ECE_Y3_VLSI_CMOS'],
        description: 'Design methodology and tools'
      }
    ]
  },
  
  // Year 4
  {
    subjectId: 'ECE_Y4_WIRELESS',
    subjectName: 'Wireless Communication',
    year: 4,
    branch: 'ECE',
    description: 'Wireless systems and protocols',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'ECE_Y4_WIRELESS_RADIO',
        conceptName: 'Radio Systems',
        difficultyLevel: 'advanced',
        prerequisites: ['ECE_Y3_COMM_DIGITAL'],
        description: 'RF systems and antennas'
      },
      {
        conceptId: 'ECE_Y4_WIRELESS_PROTOCOLS',
        conceptName: 'Wireless Protocols',
        difficultyLevel: 'advanced',
        prerequisites: ['ECE_Y4_WIRELESS_RADIO'],
        description: 'WiFi, Bluetooth, cellular protocols'
      }
    ]
  }
];

// EE (Electrical Engineering) Subjects
export const EE_SUBJECTS: Subject[] = [
  // Year 1
  {
    subjectId: 'EE_Y1_MATHS',
    subjectName: 'Engineering Mathematics',
    year: 1,
    branch: 'EE',
    description: 'Calculus, Linear Algebra',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'EE_Y1_MATHS_CALCULUS',
        conceptName: 'Calculus',
        difficultyLevel: 'beginner',
        description: 'Differential and integral calculus'
      },
      {
        conceptId: 'EE_Y1_MATHS_LINEAR',
        conceptName: 'Linear Algebra',
        difficultyLevel: 'beginner',
        description: 'Matrices and vector spaces'
      }
    ]
  },
  {
    subjectId: 'EE_Y1_CIRCUITS',
    subjectName: 'Basic Electrical Circuits',
    year: 1,
    branch: 'EE',
    description: 'DC and AC circuit fundamentals',
    difficultyLevel: 'beginner',
    concepts: [
      {
        conceptId: 'EE_Y1_CIRC_DC',
        conceptName: 'DC Circuit Analysis',
        difficultyLevel: 'beginner',
        description: 'Ohm\'s law, network theorems'
      },
      {
        conceptId: 'EE_Y1_CIRC_AC',
        conceptName: 'AC Circuit Analysis',
        difficultyLevel: 'intermediate',
        prerequisites: ['EE_Y1_CIRC_DC'],
        description: 'Phasor analysis, impedance'
      }
    ]
  },
  
  // Year 2
  {
    subjectId: 'EE_Y2_MACHINES',
    subjectName: 'Electrical Machines',
    year: 2,
    branch: 'EE',
    description: 'DC and AC machines',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'EE_Y2_MACH_DC',
        conceptName: 'DC Machines',
        difficultyLevel: 'intermediate',
        prerequisites: ['EE_Y1_CIRC_AC'],
        description: 'DC motors and generators'
      },
      {
        conceptId: 'EE_Y2_MACH_AC',
        conceptName: 'AC Machines',
        difficultyLevel: 'intermediate',
        prerequisites: ['EE_Y2_MACH_DC'],
        description: 'Induction and synchronous machines'
      },
      {
        conceptId: 'EE_Y2_MACH_TRANSFORMER',
        conceptName: 'Transformers',
        difficultyLevel: 'intermediate',
        prerequisites: ['EE_Y2_MACH_AC'],
        description: 'Transformer operation and design'
      }
    ]
  },
  {
    subjectId: 'EE_Y2_POWER',
    subjectName: 'Power Systems Basics',
    year: 2,
    branch: 'EE',
    description: 'Power generation and transmission',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'EE_Y2_POWER_GENERATION',
        conceptName: 'Power Generation',
        difficultyLevel: 'intermediate',
        prerequisites: ['EE_Y2_MACH_AC'],
        description: 'Thermal, hydro, nuclear power'
      },
      {
        conceptId: 'EE_Y2_POWER_TRANSMISSION',
        conceptName: 'Transmission Lines',
        difficultyLevel: 'intermediate',
        prerequisites: ['EE_Y2_POWER_GENERATION'],
        description: 'Transmission line parameters'
      }
    ]
  },
  {
    subjectId: 'EE_Y2_CONTROL',
    subjectName: 'Control Systems',
    year: 2,
    branch: 'EE',
    description: 'Feedback control fundamentals',
    difficultyLevel: 'intermediate',
    concepts: [
      {
        conceptId: 'EE_Y2_CTRL_BASICS',
        conceptName: 'Control System Basics',
        difficultyLevel: 'intermediate',
        description: 'Open-loop and closed-loop systems'
      },
      {
        conceptId: 'EE_Y2_CTRL_STABILITY',
        conceptName: 'Stability Analysis',
        difficultyLevel: 'advanced',
        prerequisites: ['EE_Y2_CTRL_BASICS'],
        description: 'Routh-Hurwitz, Nyquist criteria'
      }
    ]
  },
  
  // Year 3
  {
    subjectId: 'EE_Y3_POWER_ADV',
    subjectName: 'Advanced Power Systems',
    year: 3,
    branch: 'EE',
    description: 'Power system analysis and protection',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'EE_Y3_POWER_LOAD_FLOW',
        conceptName: 'Load Flow Analysis',
        difficultyLevel: 'advanced',
        prerequisites: ['EE_Y2_POWER_TRANSMISSION'],
        description: 'Power flow calculations'
      },
      {
        conceptId: 'EE_Y3_POWER_PROTECTION',
        conceptName: 'Protection Systems',
        difficultyLevel: 'advanced',
        prerequisites: ['EE_Y3_POWER_LOAD_FLOW'],
        description: 'Relays and protection schemes'
      }
    ]
  },
  {
    subjectId: 'EE_Y3_POWER_ELEC',
    subjectName: 'Power Electronics',
    year: 3,
    branch: 'EE',
    description: 'Power semiconductor devices and converters',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'EE_Y3_PE_DEVICES',
        conceptName: 'Power Devices',
        difficultyLevel: 'advanced',
        description: 'Thyristors, IGBTs, MOSFETs'
      },
      {
        conceptId: 'EE_Y3_PE_CONVERTERS',
        conceptName: 'Power Converters',
        difficultyLevel: 'advanced',
        prerequisites: ['EE_Y3_PE_DEVICES'],
        description: 'AC-DC, DC-DC, DC-AC converters'
      }
    ]
  },
  
  // Year 4
  {
    subjectId: 'EE_Y4_SMART_GRID',
    subjectName: 'Smart Grids',
    year: 4,
    branch: 'EE',
    description: 'Modern power grid systems',
    difficultyLevel: 'advanced',
    concepts: [
      {
        conceptId: 'EE_Y4_GRID_ARCHITECTURE',
        conceptName: 'Grid Architecture',
        difficultyLevel: 'advanced',
        prerequisites: ['EE_Y3_POWER_LOAD_FLOW'],
        description: 'Smart grid infrastructure'
      },
      {
        conceptId: 'EE_Y4_GRID_RENEWABLE',
        conceptName: 'Renewable Integration',
        difficultyLevel: 'advanced',
        prerequisites: ['EE_Y4_GRID_ARCHITECTURE'],
        description: 'Solar and wind integration'
      }
    ]
  }
];

/**
 * Get all subjects for a branch and year
 */
export function getSubjectsForBranchYear(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): Subject[] {
  let subjects: Subject[];
  
  switch (branch) {
    case 'CSE':
      subjects = CSE_SUBJECTS;
      break;
    case 'ME':
      subjects = ME_SUBJECTS;
      break;
    case 'ECE':
      subjects = ECE_SUBJECTS;
      break;
    case 'EE':
      subjects = EE_SUBJECTS;
      break;
    default:
      return [];
  }
  
  return subjects.filter(s => s.year === year);
}

/**
 * Get all subjects for a branch (all years)
 */
export function getSubjectsForBranch(branch: Branch): Subject[] {
  switch (branch) {
    case 'CSE':
      return CSE_SUBJECTS;
    case 'ME':
      return ME_SUBJECTS;
    case 'ECE':
      return ECE_SUBJECTS;
    case 'EE':
      return EE_SUBJECTS;
    default:
      return [];
  }
}

/**
 * Get a specific subject by ID
 */
export function getSubjectById(subjectId: string): Subject | null {
  const allSubjects = [...CSE_SUBJECTS, ...ME_SUBJECTS, ...ECE_SUBJECTS, ...EE_SUBJECTS];
  return allSubjects.find(s => s.subjectId === subjectId) || null;
}

/**
 * Get all concepts for a subject
 */
export function getConceptsForSubject(subjectId: string): Concept[] {
  const subject = getSubjectById(subjectId);
  return subject?.concepts || [];
}

/**
 * Map stream ID to branch
 */
export function mapStreamToBranch(streamId: string): Branch | null {
  const streamToBranch: Record<string, Branch> = {
    'cs_it': 'CSE',
    'mechanical': 'ME',
    'electronics': 'ECE',
    'electrical': 'EE',
  };
  
  return streamToBranch[streamId] || null;
}

