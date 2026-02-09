import { ReactNode } from "react";

export type InfoCard = {
    title: string;
    items: string[];
};

export type AnalysisInfoContent = {
    hero: {
        title: string;
        subtitle: string[];
    };
    cards: InfoCard[];
    cta: string;
};

export const analysisInfoContent: Record<string, Record<string, AnalysisInfoContent>> = {
    jee: {
        "11th": {
            hero: {
                title: "You are entering the Order as an Initiate.",
                subtitle: [
                    "Structure replaces guesswork.",
                    "Discipline replaces panic.",
                    "This is the stabilization of your potential."
                ]
            },
            cards: [
                {
                    title: "Phase Reality",
                    items: [
                        "Concepts feel clear but application fluctuates.",
                        "The volume of syllabus creates focus drift.",
                        "Initial enthusiasm is fading into routine fatigue."
                    ]
                },
                {
                    title: "What This Analysis Measures",
                    items: [
                        "Self-regulation under time pressure.",
                        "Consistency of decision making.",
                        "Recovery speed after errors."
                    ]
                },
                {
                    title: "Strength Required",
                    items: [
                        "Absolute conceptual honesty.",
                        "Resistance to distraction.",
                        "Ability to sit with unsolved problems."
                    ]
                },
                {
                    title: "Strategic Blind Spots",
                    items: [
                        "Ignoring chemistry for physics thrill.",
                        "Confusing reading with solving.",
                        "Underestimating the compounding loss of backlogs."
                    ]
                }
            ],
            cta: "Initiate Analysis Sequence"
        },
        "12th": {
            hero: {
                title: "You are operating as a Commander.",
                subtitle: [
                    "Leading your own performance.",
                    "High-stakes execution is the norm.",
                    "Precision is the only metric that matters."
                ]
            },
            cards: [
                {
                    title: "Phase Reality",
                    items: [
                        "The pressure of the final timeline is constant.",
                        "Board exams and competitive prep are colliding.",
                        "Rank visibility is creating performance anxiety."
                    ]
                },
                {
                    title: "What This Analysis Measures",
                    items: [
                        "Execution speed vs accuracy trade-off.",
                        "Topic prioritization logic.",
                        "Exam temperament stability."
                    ]
                },
                {
                    title: "Strength Required",
                    items: [
                        "Ruthless prioritization.",
                        "Emotional detachment from mock scores.",
                        "Endurance for full-length simulation."
                    ]
                },
                {
                    title: "Strategic Blind Spots",
                    items: [
                        "Over-revising strong topics out of comfort.",
                        "Ignoring error patterns in mock tests.",
                        "Waiting for 'perfect' readiness to test."
                    ]
                }
            ],
            cta: "Execute Command Analysis"
        },
        "repeater": {
            hero: {
                title: "You return as a Veteran.",
                subtitle: [
                    "Experienced. Refined. Strategic.",
                    "Converting past experience into present advantage.",
                    "Silence the noise. Execute the plan."
                ]
            },
            cards: [
                {
                    title: "Phase Reality",
                    items: [
                        "You know the material, but the mind plays tricks.",
                        "The fear of repetition is the enemy.",
                        "Isolation is a tactical advantage if used well."
                    ]
                },
                {
                    title: "What This Analysis Measures",
                    items: [
                        "Unlearning of inefficient patterns.",
                        "Psychological resilience in known scenarios.",
                        "Precision in previously weak areas."
                    ]
                },
                {
                    title: "Strength Required",
                    items: [
                        "Humility to learn basics again.",
                        "Mental stamina to stay the course.",
                        "Trust in the re-engineered process."
                    ]
                },
                {
                    title: "Strategic Blind Spots",
                    items: [
                        "Skipping 'easy' topics leading to negative marks.",
                        "Over-analyzing simple questions.",
                        "Allowing past rank to define current potential."
                    ]
                }
            ],
            cta: "Reclaim Veteran Stability"
        }
    },
    neet: {
        "11th": {
            hero: {
                title: "Volume & Discipline Shock",
                subtitle: [
                    "The sheer scale of the syllabus hits hard.",
                    "Learning to manage energy, not just time.",
                    "Building the foundation of biological memory."
                ]
            },
            cards: [
                {
                    title: "Initial Hurdles",
                    items: [
                        "Pace management",
                        "Emotional fatigue",
                        "Test anxiety"
                    ]
                },
                {
                    title: "Building Blocks",
                    items: [
                        "Developing retention techniques",
                        "Balancing three subjects equally",
                        "Establishing a daily rhythm"
                    ]
                },
                {
                    title: "Long-term Goals",
                    items: [
                        "Subject endurance",
                        "Accuracy over speed (initially)",
                        "Concept integration"
                    ]
                }
            ],
            cta: "Start Your NEET 11th Analysis"
        },
        "12th": {
            hero: {
                title: "Endurance & Real Competition",
                subtitle: [
                    "Every mark counts, every mistake teaches.",
                    "Handling the weight of expectations.",
                    "Refining your accuracy when it matters most."
                ]
            },
            cards: [
                {
                    title: "Competitive Reality",
                    items: [
                        "Comparison pressure",
                        "Performance dips",
                        "Sustainability of effort"
                    ]
                },
                {
                    title: "Optimization Focus",
                    items: [
                        "Speed with precision",
                        "Error analysis and correction",
                        "Mock test strategy refinement"
                    ]
                },
                {
                    title: "Assessment Scope",
                    items: [
                        "Current preparedness level",
                        "Subject-wise strength/weakness map",
                        "Exam temperament check"
                    ]
                }
            ],
            cta: "Start Your NEET 12th Analysis"
        },
        "repeater": {
            hero: {
                title: "Studying with Memory",
                subtitle: [
                    "You know the material; now master the mind.",
                    "Overcoming the shadow of the previous attempt.",
                    " finding the difference between knowing and performing."
                ]
            },
            cards: [
                {
                    title: "Psychological Reset",
                    items: [
                        "Confidence rebuild",
                        "Mock anxiety management",
                        "Breaking the distraction loop"
                    ]
                },
                {
                    title: "Strategic Correction",
                    items: [
                        "Identifying hidden gaps",
                        "Advanced application practice",
                        "Consistent revision cycles"
                    ]
                },
                {
                    title: "Why This Attempt is Different",
                    items: [
                        "Experience as a tool, not a burden",
                        "Focused execution",
                        "Emotional maturity"
                    ]
                }
            ],
            cta: "Start Your NEET Repeater Analysis"
        }
    },
    degree: {
        // BSc Mathematics
        "bsc-math-y1": {
            hero: {
                title: "Abstraction Shock",
                subtitle: [
                    "Understanding feels invisible.",
                    "Confidence feels delayed.",
                    "Isolation feels normal."
                ]
            },
            cards: [
                {
                    title: "The Adjustment",
                    items: [
                        "Comfort with abstraction",
                        "Confidence without comparison"
                    ]
                },
                {
                    title: "Building Foundations",
                    items: [
                        "Study rhythm baseline",
                        "Concept explanation strength"
                    ]
                },
                {
                    title: "Mental Shift",
                    items: [
                        "From calculation to proof",
                        "Patience with invisible progress",
                        "Finding logic in solitude"
                    ]
                }
            ],
            cta: "Start Year 1 Mathematics Analysis"
        },
        "bsc-math-y2": {
            hero: {
                title: "Capability & Comparison",
                subtitle: [
                    "Peers move into applied paths.",
                    "Doubt increases.",
                    "The gap between theory and application widens."
                ]
            },
            cards: [
                {
                    title: "Mid-Degree Tension",
                    items: [
                        "Theory vs application preference",
                        "Endurance with complexity"
                    ]
                },
                {
                    title: "Skill Development",
                    items: [
                        "Communication clarity",
                        "Academic vs industry lean"
                    ]
                },
                {
                    title: "Self-Reflection",
                    items: [
                        "Questioning the utility of abstraction",
                        "Defining your own competence",
                        "Resilience in problem solving"
                    ]
                }
            ],
            cta: "Start Year 2 Mathematics Analysis"
        },
        "bsc-math-y3": {
            hero: {
                title: "Future & Sustainability",
                subtitle: [
                    "Direction pressure becomes real.",
                    "The question 'What next?' demands an answer.",
                    "Balancing intellectual love with practical viability."
                ]
            },
            cards: [
                {
                    title: "The Reality Check",
                    items: [
                        "Financial urgency tolerance",
                        "Research vs corporate alignment"
                    ]
                },
                {
                    title: "Long-Term View",
                    items: [
                        "Long-term cognitive endurance",
                        "Role sustainability"
                    ]
                },
                {
                    title: "Structuring the Future",
                    items: [
                        "Translating math skills to market value",
                        "Choosing specialized paths",
                        "Confidence in non-linear careers"
                    ]
                }
            ],
            cta: "Start Year 3 Mathematics Analysis"
        },
        // BSc Biology
        "bsc-biology-y1": {
            hero: {
                title: "Volume Shock & Integration Confusion",
                subtitle: [
                    "The shift from knowing facts to understanding systems.",
                    "Navigating the sheer amount of information.",
                    "Finding the connections between disparate topics."
                ]
            },
            cards: [
                {
                    title: "Academic Shift",
                    items: [
                        "Handling terminology overload",
                        "Moving beyond rote memorization",
                        "Visualizing complex systems"
                    ]
                },
                {
                    title: "Study Habits",
                    items: [
                        "Developing retention strategies",
                        "Consistent revision patterns",
                        "Active recall techniques"
                    ]
                },
                {
                    title: "Goals",
                    items: [
                        "Building a biological framework",
                        "Curiosity management",
                        "Foundational accuracy"
                    ]
                }
            ],
            cta: "Start Year 1 Biology Analysis"
        },
        "bsc-biology-y2": {
            hero: {
                title: "Application vs Memorization Maturity",
                subtitle: [
                    "Moving deeper into the mechanisms of life.",
                    "The realization that memory is not understanding.",
                    "Beginning to see the practical implications."
                ]
            },
            cards: [
                {
                    title: "Deepening Knowledge",
                    items: [
                        " connecting structure to function",
                        "Analytical thinking in labs",
                        "Reading scientific literature"
                    ]
                },
                {
                    title: "Career Awareness",
                    items: [
                        "Research vs Industry interest",
                        "Identifying specialization fields",
                        "Understanding interdisciplinary overlap"
                    ]
                },
                {
                    title: "Challenges",
                    items: [
                        "Detail orientation fatigue",
                        "Managing experimental failure",
                        "Conceptual synthesis"
                    ]
                }
            ],
            cta: "Start Year 2 Biology Analysis"
        },
        "bsc-biology-y3": {
            hero: {
                title: "Sustainability & Long Academic Path Pressure",
                subtitle: [
                    "The realization of the long road ahead.",
                    "Weighing passion against time investment.",
                    "Defining your contribution to the field."
                ]
            },
            cards: [
                {
                    title: "The Long Game",
                    items: [
                        "Evaluating Masters/PhD necessity",
                        "Financial timeline acceptance",
                        "Academic endurance check"
                    ]
                },
                {
                    title: "Professional Identity",
                    items: [
                        "Researcher, Educator, or Industry Professional?",
                        "Niche definition",
                        "Skill portability"
                    ]
                },
                {
                    title: "Final Year Focus",
                    items: [
                        "Project execution independence",
                        "Critical analysis of data",
                        "Networking and mentorship"
                    ]
                }
            ],
            cta: "Start Year 3 Biology Analysis"
        },
        // Computer Science
        "bsc-cs-y1": {
            hero: {
                title: "Logic vs Building Execution Shock",
                subtitle: [
                    "I understand the logic, but I can't build it.",
                    "The gap between theory and working code.",
                    "Learning to think like a machine."
                ]
            },
            cards: [
                {
                    title: "The Execution Gap",
                    items: [
                        "Syntax struggles vs Logic intuition",
                        "The frustration of debugging",
                        "Setting up the environment"
                    ]
                },
                {
                    title: "Mental Models",
                    items: [
                        "Algorithmic thinking",
                        "Abstraction layers",
                        "Problem decomposition"
                    ]
                },
                {
                    title: "First Steps",
                    items: [
                        "Learning by doing vs reading",
                        "Overcoming the fear of breaking things",
                        "Building small, working wins"
                    ]
                }
            ],
            cta: "Start Year 1 CS Analysis"
        },
        "bsc-cs-y2": {
            hero: {
                title: "Portfolio Comparison & System Thinking",
                subtitle: [
                    "Everyone else seems to be building cooler things.",
                    "Moving from writing scripts to designing systems.",
                    "The pressure to have a GitHub profile."
                ]
            },
            cards: [
                {
                    title: "The Social Pressure",
                    items: [
                        "Imposter syndrome kicks in",
                        "Hackathon anxiety",
                        "Tutorial hell realization"
                    ]
                },
                {
                    title: "Technical Growth",
                    items: [
                        "Data structures in practice",
                        "Full-stack conceptualization",
                        "Clean code discipline"
                    ]
                },
                {
                    title: "Identity Formation",
                    items: [
                        "Frontend, Backend, or Data?",
                        "Finding your 'stack'",
                        "Project commitment consistency"
                    ]
                }
            ],
            cta: "Start Year 2 CS Analysis"
        },
        "bsc-cs-y3": {
            hero: {
                title: "Placement Pressure & Role Identity",
                subtitle: [
                    "The interview grind begins.",
                    "Converting hobby projects into professional proof.",
                    "Deciding where you fit in the tech ecosystem."
                ]
            },
            cards: [
                {
                    title: "Career Crunch",
                    items: [
                        "LeetCode/DSA fatigue",
                        "Interview performance anxiety",
                        "Resume optimization"
                    ]
                },
                {
                    title: "Role Definition",
                    items: [
                        "Startups vs MNCs",
                        "Specialist vs Generalist",
                        "Product vs Service mindset"
                    ]
                },
                {
                    title: "Readiness Check",
                    items: [
                        "System design basics",
                        "Soft skills for engineering",
                        "Continuous learning habit"
                    ]
                }
            ],
            cta: "Start Year 3 CS Analysis"
        },
        // BCom
        "bcom-y1": {
            hero: {
                title: "Accuracy & Rule Comfort",
                subtitle: [
                    "Accounting isn't just math, it's rules.",
                    "Finding comfort in the balance sheet.",
                    "Precision becomes a habit."
                ]
            },
            cards: [
                {
                    title: "Foundation",
                    items: [
                        "Debit, Credit, and the logic of flow",
                        "Standardization compliance",
                        "Attention to detail"
                    ]
                },
                {
                    title: "Mental State",
                    items: [
                        "Satisfaction in balancing",
                        "Frustration with discrepancies",
                        "Developing a structured mind"
                    ]
                },
                {
                    title: "Focus",
                    items: [
                        "Conceptual clarity",
                        "Numerical speed",
                        "Systematic recording"
                    ]
                }
            ],
            cta: "Start Year 1 Commerce Analysis"
        },
        "bcom-y2": {
            hero: {
                title: "Certification Comparison & Risk Tolerance",
                subtitle: [
                    "CA, CS, CMA, MBA? The options loom large.",
                    "Weighing the risk of hard paths.",
                    "The pressure of parallel preparation."
                ]
            },
            cards: [
                {
                    title: "The Certification Race",
                    items: [
                        "Fear of missing out (FOMO)",
                        "Balancing college and coaching",
                        "Analyzing ROI of designations"
                    ]
                },
                {
                    title: "Deepening Understanding",
                    items: [
                        "Taxation and Law complexities",
                        "Financial management logic",
                        "Corporate awareness"
                    ]
                },
                {
                    title: "Self-Assessment",
                    items: [
                        "Can I handle five years of study?",
                        "Do I enjoy the grind?",
                        "Plan B readiness"
                    ]
                }
            ],
            cta: "Start Year 2 Commerce Analysis"
        },
        "bcom-y3": {
            hero: {
                title: "Employability & Responsibility Pressure",
                subtitle: [
                    "Graduation is here. Are you job-ready?",
                    "Moving from textbooks to tax returns.",
                    "The weight of financial responsibility."
                ]
            },
            cards: [
                {
                    title: "Market Reality",
                    items: [
                        "Entry-level salary expectations",
                        "Skill gap identification (Excel, Tally, SAP)",
                        "Networking for placements"
                    ]
                },
                {
                    title: "Professional Transition",
                    items: [
                        "Workplace etiquette",
                        "Client communication basics",
                        "Handling real money data"
                    ]
                },
                {
                    title: "Future Planning",
                    items: [
                        "Masters degree decisions",
                        "Specialization commitment",
                        "Long-term earnings trajectory"
                    ]
                }

            ],
            cta: "Start Year 3 Commerce Analysis"
        },
        // BBA
        "bba-y1": {
            hero: {
                title: "Exposure without Confidence",
                subtitle: [
                    "Everything looks interesting, nothing feels solid.",
                    "Learning the language of business.",
                    "Presentation vs Substance."
                ]
            },
            cards: [
                {
                    title: "The Generalist's Dilemma",
                    items: [
                        "Jack of all trades feeling",
                        "Public speaking anxiety",
                        "Team dynamics challenges"
                    ]
                },
                {
                    title: "Skill Building",
                    items: [
                        "Communication basics",
                        "Understanding organizational structures",
                        "Basic economic intuition"
                    ]
                },
                {
                    title: "Adjustment",
                    items: [
                        "From student to professional code",
                        "Networking initiation",
                        "Confidence posturing"
                    ]
                }
            ],
            cta: "Start Year 1 BBA Analysis"
        },
        "bba-y2": {
            hero: {
                title: "Specialization Anxiety",
                subtitle: [
                    "Marketing, HR, Finance, Operations?",
                    "The choice feels permanent.",
                    "Identifying your true professional personality."
                ]
            },
            cards: [
                {
                    title: "The Choice",
                    items: [
                        "Creative vs Analytical",
                        "People vs Numbers",
                        "Field vs Desk"
                    ]
                },
                {
                    title: "Internship Reality",
                    items: [
                        "Real-world disconnect",
                        "Sales pressure realization",
                        "Office politics introduction"
                    ]
                },
                {
                    title: "Growth",
                    items: [
                        "Leadership experimentation",
                        "Project management basics",
                        "Strategic thinking attempts"
                    ]
                }
            ],
            cta: "Start Year 2 BBA Analysis"
        },
        "bba-y3": {
            hero: {
                title: "Placement & Authority Readiness",
                subtitle: [
                    "Are you ready to manage?",
                    "Convincing someone to hire you to lead.",
                    "The imposter syndrome of early authority."
                ]
            },
            cards: [
                {
                    title: "Job Hunt",
                    items: [
                        "Resume differentiation",
                        "Case study interviews",
                        "Salary negotiation basics"
                    ]
                },
                {
                    title: "Management Maturity",
                    items: [
                        "Decision making under ambiguity",
                        "Conflict resolution readiness",
                        "Professional presence"
                    ]
                },
                {
                    title: "Next Steps",
                    items: [
                        "MBA timing (Now vs Later)",
                        "Startup vs Corporate path",
                        "Industry selection"
                    ]
                }
            ],
            cta: "Start Year 3 BBA Analysis"
        },
        // BA Psychology
        "ba-psychology-y1": {
            hero: {
                title: "Theory Familiarity",
                subtitle: [
                    "It feels relatable, but academic.",
                    "Starting to see myself in the textbooks.",
                    "The fascination with the human mind."
                ]
            },
            cards: [
                {
                    title: "The Honeymoon Phase",
                    items: [
                        "Everything explains my life",
                        "Over-diagnosing friends",
                        "Curiosity driven learning"
                    ]
                },
                {
                    title: "Academic Reality",
                    items: [
                        "Statistics and biological bases of behavior",
                        "Research methods introduction",
                        "Writing in APA style"
                    ]
                },
                {
                    title: "Self-Discovery",
                    items: [
                        "Introspection spike",
                        "Empathy expansion",
                        "Challenging personal biases"
                    ]
                }
            ],
            cta: "Start Year 1 Psychology Analysis"
        },
        "ba-psychology-y2": {
            hero: {
                title: "Application Uncertainty",
                subtitle: [
                    "I know the theories, but how do I help people?",
                    "The gap between knowledge and clinical skill.",
                    "Realizing the long road to licensure."
                ]
            },
            cards: [
                {
                    title: "The Middle Slump",
                    items: [
                        "Doubt about effectiveness",
                        "Imposter syndrome in listening",
                        "Complexity of human behavior"
                    ]
                },
                {
                    title: "Exploration",
                    items: [
                        "Clinical vs Industrial vs Research",
                        "volunteering experiences",
                        "Understanding scope of practice"
                    ]
                },
                {
                    title: "Deepening",
                    items: [
                        "Abnormal psychology focus",
                        "Understanding pathology nuances",
                        "Critical thinking in diagnosis"
                    ]
                }
            ],
            cta: "Start Year 2 Psychology Analysis"
        },
        "ba-psychology-y3": {
            hero: {
                title: "Professional Positioning",
                subtitle: [
                    "To treat or to study?",
                    "Defining your role in the mental health ecosystem.",
                    "The weight of ethical responsibility."
                ]
            },
            cards: [
                {
                    title: "Career Decisions",
                    items: [
                        "Masters specialization choice",
                        "Licensing requirements check",
                        "Alternative career paths (HR, UX)"
                    ]
                },
                {
                    title: "Professional Identity",
                    items: [
                        "Therapist persona development",
                        "Research aptitude check",
                        "Setting emotional boundaries"
                    ]
                },
                {
                    title: "Readiness",
                    items: [
                        "Emotional stability for the job",
                        "Ethical framework solidity",
                        "Commitment to lifelong learning"
                    ]
                }
            ],
            cta: "Start Year 3 Psychology Analysis"
        },
        // BA Sociology
        "ba-sociology-y1": {
            hero: {
                title: "Recognition & Emotional Opening",
                subtitle: [
                    "Seeing the invisible strings of society.",
                    "The shock of systemic awareness.",
                    "Questioning everything you thought was normal."
                ]
            },
            cards: [
                {
                    title: "The Awakening",
                    items: [
                        "Strong emotional reactions",
                        "Increased sensitivity to injustice",
                        "Urge to debate everything"
                    ]
                },
                {
                    title: "Academic Shift",
                    items: [
                        "Thinking structurally, not individually",
                        "Understanding social construction",
                        "Vocabulary expansion (Norms, Mores, Stratification)"
                    ]
                },
                {
                    title: "Challenge",
                    items: [
                        "Separating opinion from analysis",
                        "Handling cognitive dissonance",
                        "Overwhelmed by scope"
                    ]
                }
            ],
            cta: "Start Year 1 Sociology Analysis"
        },
        "ba-sociology-y2": {
            hero: {
                title: "Weight, Confusion & Moral Pressure",
                subtitle: [
                    "Issues feel heavier. Opinions feel sharper.",
                    "The pressure to care constantly.",
                    "Where do I fit in this broken system?"
                ]
            },
            cards: [
                {
                    title: "The Burden",
                    items: [
                        "Empathy fatigue",
                        "Confusion about practical action",
                        "Feeling powerless vs systemic issues"
                    ]
                },
                {
                    title: "Analysis Deepens",
                    items: [
                        "Research methodology focus",
                        "Critical theory engagement",
                        "Data interpretation"
                    ]
                },
                {
                    title: "Internal Conflict",
                    items: [
                        "Activism vs Academia",
                        "Objectivity vs Subjectivity",
                        "Cynicism management"
                    ]
                }
            ],
            cta: "Start Year 2 Sociology Analysis"
        },
        "ba-sociology-y3": {
            hero: {
                title: "Responsibility, Burnout Risk & Direction",
                subtitle: [
                    "The need to do something meaningful.",
                    "Structuring your impact.",
                    "Choosing a role without guilt."
                ]
            },
            cards: [
                {
                    title: "The Transition",
                    items: [
                        "Urgency replaces reflection",
                        "Fear of being ineffective",
                        "Defining 'success' in social work"
                    ]
                },
                {
                    title: "Career Paths",
                    items: [
                        "Policy, NGO, or CSR?",
                        "Research and Think Tanks",
                        "Journalism and Advocacy"
                    ]
                },
                {
                    title: "Sustainability",
                    items: [
                        "Setting professional boundaries",
                        "Realistic impact assessment",
                        "Long-term emotional health"
                    ]
                }
            ],
            cta: "Start Year 3 Sociology Analysis"
        },
        // Political Science
        "ba-political-science-y1": {
            hero: {
                title: "Ideological Curiosity",
                subtitle: [
                    "Discovering the spectrum of thought.",
                    "Everything is political.",
                    "Finding your voice in the debate."
                ]
            },
            cards: [
                {
                    title: "Exploration",
                    items: [
                        "Understanding ideologies",
                        "History of political thought",
                        "Constitution and structure"
                    ]
                },
                {
                    title: "Skill Set",
                    items: [
                        "Debating and argumentation",
                        "Critical reading of news",
                        "Formulating opinions"
                    ]
                },
                {
                    title: "Mindset",
                    items: [
                        "Idealism vs Realism",
                        "Passion for change",
                        "Identity and politics"
                    ]
                }
            ],
            cta: "Start Year 1 Pol. Science Analysis"
        },
        "ba-political-science-y2": {
            hero: {
                title: "Comparison & Exam Pressure",
                subtitle: [
                    "The UPSC shadow looms large.",
                    "Depth of theory vs Breadth of current affairs.",
                    "Measuring yourself against the competition."
                ]
            },
            cards: [
                {
                    title: "The Grind",
                    items: [
                        "Civil services preparation overlap",
                        "Comparison with 'serious' aspirants",
                        "Memorization fatigue"
                    ]
                },
                {
                    title: "Academic Depth",
                    items: [
                        "International relations complexity",
                        "Public administration mechanics",
                        "Comparative politics"
                    ]
                },
                {
                    title: "Doubt",
                    items: [
                        "Is this practical?",
                        "Plan B anxiety",
                        "Intellectual saturation"
                    ]
                }
            ],
            cta: "Start Year 2 Pol. Science Analysis"
        },
        "ba-political-science-y3": {
            hero: {
                title: "Responsibility & Positioning",
                subtitle: [
                    "Power, Policy, or Public Service?",
                    "Defining where you stand in the system.",
                    "The weight of informed citizenship."
                ]
            },
            cards: [
                {
                    title: "Decision Time",
                    items: [
                        "Commit to UPSC/State exams?",
                        "Masters in IR/PolSci?",
                        "Law or Journalism pivot?"
                    ]
                },
                {
                    title: "Professionalism",
                    items: [
                        "Neutrality vs Advocacy",
                        "Understanding bureaucracy",
                        "Strategic communication"
                    ]
                },
                {
                    title: "Outcome",
                    items: [
                        "Public service motivation",
                        "Analytical clarity",
                        "Role acceptance"
                    ]
                }
            ],
            cta: "Start Year 3 Pol. Science Analysis"
        },
        // Mass Communication
        "ba-mass-communication-y1": {
            hero: {
                title: "Exposure Excitement",
                subtitle: [
                    "Everything is new, fast, and flashy.",
                    "The thrill of the camera, the mic, and the edit.",
                    "Trying on different creative masks."
                ]
            },
            cards: [
                {
                    title: "The Playground",
                    items: [
                        "Photography, Writing, Video",
                        "Creative freedom",
                        "Media consumption analysis"
                    ]
                },
                {
                    title: "Illusion",
                    items: [
                        "Feeling like a professional early",
                        "Underestimating the grind",
                        "Focus on style over substance"
                    ]
                },
                {
                    title: "Learning",
                    items: [
                        "Basic tool proficiency",
                        "Storytelling fundamentals",
                        "Media history"
                    ]
                }
            ],
            cta: "Start Year 1 Mass Comm Analysis"
        },
        "ba-mass-communication-y2": {
            hero: {
                title: "Skill Anxiety",
                subtitle: [
                    "Jack of all trades, master of none?",
                    "The realization that ideas are cheap, execution is hard.",
                    "Everyone else seems more creative."
                ]
            },
            cards: [
                {
                    title: "Reality Check",
                    items: [
                        "Portfolio gap realization",
                        "Technical skill plateau",
                        "Internship pressure"
                    ]
                },
                {
                    title: "Comparison",
                    items: [
                        "Social media visibility of peers",
                        "Feeling behind the trends",
                        "Creative block struggles"
                    ]
                },
                {
                    title: "Focus",
                    items: [
                        "Finding a niche",
                        "Deepening one skill set",
                        "Networking anxiety"
                    ]
                }
            ],
            cta: "Start Year 2 Mass Comm Analysis"
        },
        "ba-mass-communication-y3": {
            hero: {
                title: "Industry Instability",
                subtitle: [
                    "The gig economy waits.",
                    "Freelance freedom or corporate stability?",
                    "Selling your voice without losing it."
                ]
            },
            cards: [
                {
                    title: "Market Entry",
                    items: [
                        "Navigating unpaid internships",
                        "Building a launchpad portfolio",
                        "Personal branding pressure"
                    ]
                },
                {
                    title: "Sustainability",
                    items: [
                        "Burnout management",
                        "Financial viability of creativity",
                        "Handling rejection"
                    ]
                },
                {
                    title: "Identity",
                    items: [
                        "Journalist, Creator, or Marketer?",
                        "Ethics in media",
                        "Long-term career vision"
                    ]
                }
            ],
            cta: "Start Year 3 Mass Comm Analysis"
        },
        // B.Pharm
        "bpharm-y1": {
            hero: {
                title: "Precision Adjustment",
                subtitle: [
                    "Transitioning from school science to professional accuracy.",
                    "The volume of terminology explodes.",
                    "Learning that 'close enough' is wrong."
                ]
            },
            cards: [
                {
                    title: "The Shift",
                    items: [
                        "Cognitive stretch",
                        "Caution about mistakes",
                        "Unsure about expectations"
                    ]
                },
                {
                    title: "Focus Areas",
                    items: [
                        "Terminology load handling",
                        "Attention consistency",
                        "Early precision response"
                    ]
                },
                {
                    title: "Goal",
                    items: [
                        "Stabilization",
                        "Confidence calibration",
                        "Routine building"
                    ]
                }
            ],
            cta: "Start Year 1 B.Pharm Analysis"
        },
        "bpharm-y2": {
            hero: {
                title: "Accuracy Pressure",
                subtitle: [
                    "The labs get harder, the margins get smaller.",
                    "Balancing speed with perfection.",
                    "The start of pharmacological thinking."
                ]
            },
            cards: [
                {
                    title: "Development",
                    items: [
                        "Mechanism of action understanding",
                        "Lab technique refinement",
                        "Handling chemical complexity"
                    ]
                },
                {
                    title: "Stressors",
                    items: [
                        "Repetition fatigue",
                        "Memory overload",
                        "Performance anxiety in practicals"
                    ]
                },
                {
                    title: "Growth",
                    items: [
                        "Pattern recognition in drugs",
                        "Scientific writing basics",
                        "Ethical awareness initialization"
                    ]
                }
            ],
            cta: "Start Year 2 B.Pharm Analysis"
        },
        "bpharm-y3": {
            hero: {
                title: "Ethical Load",
                subtitle: [
                    "Understanding the human cost of error.",
                    "Clinical implications become real.",
                    "The weight of potential consequences."
                ]
            },
            cards: [
                {
                    title: "Deepening",
                    items: [
                        "Clinical pharmacy nuances",
                        "Drug interaction vigilance",
                        "Regulatory framework basics"
                    ]
                },
                {
                    title: "Perspective",
                    items: [
                        "Patient safety focus",
                        "Industry vs Clinical path clarity",
                        "Research methodology"
                    ]
                },
                {
                    title: "Challenge",
                    items: [
                        "Information synthesis",
                        "Critical decision making",
                        "Sustaining attention"
                    ]
                }
            ],
            cta: "Start Year 3 B.Pharm Analysis"
        },
        "bpharm-y4": {
            hero: {
                title: "Professional Accountability",
                subtitle: [
                    "Ready to sign your name?",
                    " transitioning from student to custodian of health.",
                    "The final check before the real world."
                ]
            },
            cards: [
                {
                    title: "Transition",
                    items: [
                        "Licensing exam preparation (GPAT/NIPER)",
                        "Placement pressure",
                        "Real-world readiness"
                    ]
                },
                {
                    title: "Identity",
                    items: [
                        "Pharmacist persona",
                        "Ethical backbone",
                        "Lifelong learning commitment"
                    ]
                },
                {
                    title: "Reality",
                    items: [
                        "Handling workplace hierarchy",
                        "Regulatory compliance",
                        "Public trust management"
                    ]
                }
            ],
            cta: "Start Year 4 B.Pharm Analysis"
        }
    }
};
