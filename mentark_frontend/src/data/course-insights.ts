export interface CourseInsight {
    slug: string;
    title: string;
    hero: {
        hookline: string;
        intro: string;
    };
    cards: {
        psychologicalReality: string;
        educationTeaches: string[];
        rarelyExplained: string[];
        yearWiseJourney: {
            title: string;
            content: string;
        }[];
    };
    theme: {
        accentColor: string;
        animationType: string;
    };
    navigation: {
        startAnalysisRoute: string;
    };
    sidebar: {
        title: string;
        items: string[];
        color: string; // Background/Border color theme
    };
}

export const courseInsights: CourseInsight[] = [
    {
        "slug": "bsc-mathematics",
        "title": "BSc Mathematics",
        "hero": {
            "hookline": "MATHEMATICS — Understanding Abstraction, Confidence, and Isolation",
            "intro": "You chose mathematics.\n\nNo one really tells you what this feels like from the inside. They talk about outcomes, careers, and scope. I just want to tell you that it’s okay if it feels heavier, slower, or quieter than you expected. Most of us only realize what this degree means after we’ve already been inside it for a while."
        },
        "cards": {
            "psychologicalReality": "Marks alone do not explain mathematics readiness.\nWhat matters instead:\nComfort with abstraction\nPatience with slow insight\nConfidence without comparison\nEndurance with invisible progress\nAbility to explain thinking clearly\nWhat a student pursuing a mathematics degree sees:\n“I understand better when I explain ideas in my own words.”\n“I lose confidence when I cannot see immediate proof of progress.”\n“I work best when I can focus without interruption.”\nThis is the hidden psychology of learning mathematics.",
            "educationTeaches": [],
            "rarelyExplained": [],
            "yearWiseJourney": [
                {
                    "title": "5.1 Year 1 — Orientation and Confidence Disruption",
                    "content": "Mental state:\nAbstraction feels overwhelming\nFeedback feels limited\nStudents feel:\nQuietly uncertain\nMentally stretched\nThey ask:"
                },
                {
                    "title": "5.2 Year 2 — Capability and Comparison",
                    "content": "Mental state:\nPeers move toward data, finance, or research\nSelf-doubt increases\nFocus areas:\nApplication versus theory preference\nEndurance with complexity\nCommunication of ideas"
                },
                {
                    "title": "5.3 Year 3 — Future Pressure and Direction",
                    "content": "Mental state:\nCareer timelines feel real\nFamily expectations increase\nStudents think:\n“Where does mathematics fit in the real world?”\n“What if I choose the wrong path?”\nFocus areas:"
                }
            ]
        },
        "theme": {
            "accentColor": "indigo",
            "animationType": "grid"
        },
        navigation: {
            startAnalysisRoute: "/graduate-analytics/bsc-math-y1"
        },
        sidebar: {
            title: "Career Pathways",
            items: [
                "Data Science & Analytics",
                "Financial Modeling & Risk",
                "Research & Cryptography",
                "Teaching & Academia",
                "Public Sector & Policy"
            ],
            color: "indigo"
        }
    },
    {
        "slug": "bsc-computer-science",
        "title": "Computer Science",
        "hero": {
            "hookline": "COMPUTER SCIENCE - Understanding Logic, Execution, and Comparison",
            "intro": "You chose computer science.\n\nMost people talk about where computer science can take you. Very few talk about what it feels like to grow inside it. The fast pace, the constant updates, the quiet pressure to keep up with what everyone else seems to be building. If it already feels overwhelming, it doesn’t mean you’re falling behind. It usually means you’re stepping into a field that moves faster than comfort."
        },
        "cards": {
            "psychologicalReality": "Marks alone do not explain computer science readiness.\nWhat matters instead:\nTolerance for rapid learning\nComfort with debugging and failure\nProject persistence\nComparison resilience\nExecution under pressure\nWhat a student pursuing a computer science degree sees:\n“I learn best when I build, not just when I watch.”\n“I lose confidence when I compare myself to others.”\n“I need time to turn ideas into working systems.”\nThis is the hidden psychology of learning computer science.",
            "educationTeaches": [
                "Logical thinking",
                "Problem decomposition",
                "Execution skills",
                "System building"
            ],
            "rarelyExplained": [],
            "yearWiseJourney": [
                {
                    "title": "5.1 Year 1 — Orientation and Execution Shock",
                    "content": "Mental state:\nLogic feels familiar\nBuilding feels difficult\nStudents feel:\nExcited\nOverwhelmed\nThey ask:"
                },
                {
                    "title": "5.2 Year 2 — Capability and Comparison",
                    "content": "Mental state:\nPeers build portfolios\nCompetition feels visible\nFocus areas:\nSystem thinking\nConsistency in projects\nStress under deadlines"
                },
                {
                    "title": "5.3 Year 3 — Future Pressure and Role Identity",
                    "content": "Mental state:\nPlacements feel competitive\nCareer labels feel permanent\nStudents think:\n“What kind of developer do I want to be?”\n“Can I sustain this pace long-term?”\nFocus areas:"
                }
            ]
        },
        "theme": {
            "accentColor": "blue",
            "animationType": "nodes"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/bsc-cs-y1"
        },
        sidebar: {
            title: "Future Roles",
            items: [
                "Software Engineering",
                "Product Management",
                "Data Engineering",
                "Systems Architecture",
                "Technical Research"
            ],
            color: "blue"
        }
    },
    {
        "slug": "ba-mass-communication",
        "title": "BA (Mass Com)",
        "hero": {
            "hookline": "B.A. Mass Communication / Media Studies — Understanding Visibility, Voice, and Viability",
            "intro": "Most people talk about where Mass Communication can take you. Very few talk about what it feels like to grow inside it. The constant exposure to new platforms, new formats, new trends, and the quiet pressure to keep creating while everyone else seems visible and ahead. If it already feels noisy or overwhelming, it doesn’t mean you’re falling behind. It usually means you’re stepping into a field that moves faster than stability.\n\nYou chose Mass Communication."
        },
        "cards": {
            "psychologicalReality": "Marks do not explain media readiness.\nWhat matters instead:\nability to handle rejection and invisibility\ntolerance for unpaid or underpaid early work\nconsistency in creative output\ncomfort with public feedback and criticism\nclarity between passion and practicality\nStudents begin noticing patterns like:\n“I’m doing internships but not gaining clarity.”\n“I know a little of everything, but nothing deeply.”\n“Everyone seems ahead, even when they’re not.”\nBeing visible is not the same as being viable.\nThis is media psychology, not academic failure.",
            "educationTeaches": [
                "awareness of media industries",
                "basic technical and creative skills",
                "understanding of narratives and audiences"
            ],
            "rarelyExplained": [
                "how to choose one direction among many",
                "how skill depth differs from surface exposure",
                "how unstable early media careers can be",
                "how to build sustainability without burning out"
            ],
            "yearWiseJourney": [
                {
                    "title": "Year 1 — Excitement and Identity Exploration",
                    "content": "Mental state:\nsubjects feel interesting\npractical work feels fun\nmedia identity feels attractive\nWhat actually happens:\nstudents enjoy variety\nseriousness about one path is low"
                },
                {
                    "title": "Year 2 — Exposure, Comparison, and Skill Anxiety",
                    "content": "Mental state:\ninternships begin\npeer comparison increases\nskill gaps become visible\nWhat actually happens:\nexposure increases faster than confidence\nstudents feel replaceable"
                },
                {
                    "title": "Year 3 — Reality, Rejection, and Positioning",
                    "content": "Mental state:\ngraduation approaches\nindustry realities hit\nstability becomes a concern\nWhat actually happens:\nglamour fades\nrejection feels personal"
                }
            ]
        },
        "theme": {
            "accentColor": "rose",
            "animationType": "flow"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/ba-mass-comm-y1"
        },
        sidebar: {
            title: "Career Avenues",
            items: [
                "Journalism & Editing",
                "Digital Strategy",
                "Corporate Communications",
                "Advertising & Branding",
                "Media Production"
            ],
            color: "rose"
        }
    },
    {
        "slug": "ba-sociology",
        "title": "B.A (Sociology)",
        "hero": {
            "hookline": "B.A. Sociology Graduates — Seeing Society Clearly, Carrying It Quietly",
            "intro": "You chose Sociology.\n\nNot because it sounded easy.\n\nBut because it felt real. You never knew about how it feels to grow inside the degree of sociology until you develop a ‘sharpness of gaze’ where inequality can no longer be unseen,  creating a quiet pressure to solve systems you didn't build. If it feels heavy, you aren’t failingy you’ve simply entered a field that demands emotional endurance over mere academic reading.\n\nYou were told:\n\n“This helps you understand society.”\n\n“This is useful for social work, research, and policy.”\n\n“This subject makes you socially aware.”\n\nOver time, that awareness starts to feel heavy.\n\nStudents begin wondering:\n\n“Why do I notice injustice everywhere but feel unsure what to do?”\n\n“Is understanding society enough if I’m not changing anything?”\n\n“Where do I place myself inside the problems I study?”\n\nThis is not confusion about ability.\n\nIt is confusion about role, limits, and responsibility."
        },
        "cards": {
            "psychologicalReality": "Marks do not explain sociological readiness.\nWhat matters instead:\nhow emotional sensitivity is managed\nhow criticism is handled without cynicism\nhow moral pressure affects confidence\nhow long-term social change sustains motivation\nhow ambiguity is tolerated without disengagement\nStudents begin noticing patterns like:\n“I understand issues deeply but feel emotionally drained.”\n“I care a lot, but I’m unsure where to act.”\n“I feel guilty choosing comfort over impact.”\nThis is sociological strain, not academic weakness.",
            "educationTeaches": [],
            "rarelyExplained": [
                "how much responsibility a student is actually expected to carry",
                "how to engage without absorbing everything emotionally",
                "how to move from awareness to realistic action",
                "how to choose a role without guilt"
            ],
            "yearWiseJourney": [
                {
                    "title": "Year 1 — Recognition and Emotional Opening",
                    "content": "Mental state:\nConcepts feel familiar\nSocial realities feel eye-opening\nLearning feels meaningful\nWhat students experience:\nstrong emotional reactions\nincreased sensitivity to injustice"
                },
                {
                    "title": "Year 2 — Weight, Confusion, and Moral Pressure",
                    "content": "Mental state:\nIssues feel heavier\nOpinions feel sharper\nComparison begins\nWhat students experience:\npressure to care constantly\nconfusion about practical paths"
                },
                {
                    "title": "Year 3 — Responsibility, Burnout Risk, and Direction",
                    "content": "Mental state:\nGraduation approaches\nExpectations rise\nTime feels limited\nWhat students experience:\npressure to “do something meaningful”\nfear of being ineffective"
                }
            ]
        },
        "theme": {
            "accentColor": "teal",
            "animationType": "flow"
        },
        navigation: {
            startAnalysisRoute: "/graduate-analytics/ba-sociology-y1"
        },
        sidebar: {
            title: "Career Sectors",
            items: [
                "Development & Social Work",
                "Policy & Governance",
                "Research & Academia",
                "HR & Organizational Culture",
                "Media Advocacy"
            ],
            color: "teal"
        }
    },
    {
        "slug": "ba-psychology",
        "title": "B.A (Psychology)",
        "hero": {
            "hookline": "Understanding Behaviour, Direction, and Application",
            "intro": "You came to psychology to understand behaviour.\n\nWhat surprises you is how much time goes into theories that feel distant from real people. That gap can feel strange at first, but it’s also the moment you realise psychology isn’t as simple or as direct as you imagined."
        },
        "cards": {
            "psychologicalReality": "Marks alone do not explain psychology readiness.\nWhat matters instead:\nhow analytical thinking develops\nhow ambiguity in career paths is handled\nhow self-reflection turns into self-doubt\nhow long preparation cycles affect motivation\nhow clarity is delayed despite strong understanding\nStudents begin noticing patterns like:\n“I analyse others easily, but hesitate deciding for myself.”\n“I understand theories, but not how to use them.”\n“I feel capable, but unpositioned.”\n“Understanding people doesn’t automatically translate into a clear profession.”\nThis is psychology education, not psychology failure.",
            "educationTeaches": [
                "observation",
                "analysis",
                "pattern recognition",
                "theoretical understanding"
            ],
            "rarelyExplained": [
                "how psychology turns into professional roles",
                "how careers differ between clinical, academic, and applied fields",
                "how much additional training is actually required",
                "what psychology alone is  and is not sufficient for"
            ],
            "yearWiseJourney": [
                {
                    "title": "Year 1 — Interest and Familiarity",
                    "content": "Mental state:\nconcepts feel relatable\nexamples feel familiar\nlearning feels validating\nWhat actually happens:\npsychology feels intuitive\ncareer questions feel distant"
                },
                {
                    "title": "Year 2 — Realisation and Uncertainty",
                    "content": "Mental state:\nsubjects become more technical\ncomparisons begin\nfuture questions appear\nWhat actually happens:\nawareness increases\nclarity does not"
                },
                {
                    "title": "Year 3 — Pressure and Positioning",
                    "content": "Mental state:\ngraduation approaches\nexpectations increase\npaths feel narrow\nWhat actually happens:\nstudents realise psychology alone is not enough\ndecisions feel delayed"
                }
            ]
        },
        "theme": {
            "accentColor": "violet",
            "animationType": "flow"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/ba-psychology-y1"
        },
        sidebar: {
            title: "Professional Paths",
            items: [
                "Clinical Psychology",
                "Organizational Behavior (HR)",
                "Research & Academia",
                "School Counseling",
                "User Experience (UX) Research"
            ],
            color: "violet"
        }
    },
    {
        "slug": "bpharm",
        "title": "B.Pharm",
        "hero": {
            "hookline": "B.Pharm Graduates — Learning Precision, Responsibility, and Professional Confidence",
            "intro": "You chose pharmacy. People around you might call it a stable profession but very few know pharmacy feels stressful, it’s often not the syllabus. It’s the awareness that small mistakes don’t stay small in real life."
        },
        "cards": {
            "psychologicalReality": "Marks alone do not reflect pharmacy readiness.\nWhat matters instead:\n1) how accuracy is maintained under pressure\n2) how errors are processed emotionally\n3) how repetition affects attention\n4) how responsibility changes confidence\n5) how recovery happens after mental fatigue\nStudents begin seeing reflections like:",
            "educationTeaches": [
                "1) precision",
                "2) compliance",
                "3) biological systems",
                "4) chemical accuracy"
            ],
            "rarelyExplained": [
                "1. fear of error"
            ],
            "yearWiseJourney": [
                {
                    "title": "5.1 Year 1 — Terminology and Adjustment Shock",
                    "content": "Mental state:\nTransition from school science to professional science.\nVolume increases rapidly.\nStudents feel:\n1. cognitively stretched\n2.  cautious about mistakes\n3.  unsure about expectations"
                },
                {
                    "title": "5.2 Year 2 — Application and Precision Pressure",
                    "content": "Mental state:\nLab work intensifies.\nMistakes feel more consequential.\nStudents feel:\n1. anxious about accuracy\n2. aware of scrutiny\n3. unsure of competence"
                },
                {
                    "title": "5.3 Year 3 — Clinical Awareness and Ethical Pressure",
                    "content": "Mental state:\nHuman impact becomes real.\nEthics enters decision-making.\nStudents feel:\n1. increased seriousness\n2.  pressure to be dependable\n3.  concern about judgment"
                },
                {
                    "title": "5.4 Year 4 — Transition and Professional Identity",
                    "content": "This is where pharmacy anxiety peaks.\nMental state:\nInternships.\nLicensing awareness.\nCareer expectations.\nStudents think:\n“I must be reliable now.”"
                }
            ]
        },
        "theme": {
            "accentColor": "emerald",
            "animationType": "molecular"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/bpharm-y1"
        },
        sidebar: {
            title: "Industry Roles",
            items: [
                "Clinical Pharmacy",
                "Pharmaceutical Manufacturing",
                "Regulatory Affairs",
                "R&D & Formulation",
                "Medical Liaison"
            ],
            color: "emerald"
        }
    },
    {
        "slug": "ba-political-science",
        "title": "B.A Political Science",
        "hero": {
            "hookline": "Understanding Power, Perspective, and Responsibility",
            "intro": "You chose Political Science.\n\nOften because it sounded meaningful.\n\nRelevant.\n\nSerious.\n\nBut no one really tells you what that feels like from the inside. People talk about power, governance, civil services, and big futures. What they don’t talk about is how quietly heavy it can feel to study systems that move slowly, decisions that affect millions, and debates that rarely have clean answers. If it feels more serious, more layered than you expected, you’re not overthinking it. You’re just beginning to see how complex the world actually is.\n\nYou were told:\n\n“This helps with civil services.”\n\n“This builds understanding of governance and policy.”\n\n“This subject makes you socially aware.”\n\nThree years later, the questions become quieter and heavier.\n\nStudents begin wondering:\n\n“Where do I actually fit in all this?”\n\n“Is understanding power the same as exercising it?”\n\n“Am I preparing for a role, or just studying systems?”\n\nThis is not confusion about effort.\n\nIt is confusion about responsibility and scale.\n\nWhen I was here, I thought these questions meant I was drifting or losing clarity. Looking back, they were actually signs that I was beginning to understand what studying power, governance, and systems really demands, not just academically, but personally. Political Science starts feeling heavy when you stop treating ideas as chapters and start seeing how deeply they shape real lives."
        },
        "cards": {
            "psychologicalReality": "Marks do not explain readiness for public-facing roles.\nIt’s easy to believe that B.A. Political Science students always have strong opinions and clear answers.\nIn reality, many of them are learning how to sit with complexity, resist easy conclusions, and decide when understanding a system matters more than taking a loud position.\nWhat matters instead:\nhow complexity is handled without paralysis\nhow opinions form without ideological rigidity\nhow responsibility feels when decisions affect others\nhow long preparation cycles impact motivation\nhow ambiguity is tolerated without disengagement\nStudents begin noticing patterns like:\n“I understand multiple viewpoints but hesitate to take one position.”\n“I analyse deeply but delay committing to a direction.”\n“I feel capable, but unsure where to apply myself.”\nThis is political psychology, not academic performance.",
            "educationTeaches": [
                "understand how power operates",
                "analyse institutions and policies",
                "question authority and legitimacy",
                "see long-term structural impact"
            ],
            "rarelyExplained": [
                "how analysis turns into responsibility",
                "how public roles differ from academic understanding",
                "how to choose between governance, law, research, or advocacy"
            ],
            "yearWiseJourney": [
                {
                    "title": "Year 1 — Ideological Curiosity and Distance from Consequence",
                    "content": "Mental state:\nsubjects feel intellectually powerful\ndebates feel abstract\ncompetition feels distant\nStudents with a plan think:\n“This supports my future exams or higher studies.”\nStudents without a plan think:"
                },
                {
                    "title": "Year 2 — Opinion Formation and Comparison Pressure",
                    "content": "Mental state:\npeers start naming goals\ncompetitive paths become visible\nself-comparison increases\nStudents with a plan feel:\npressure to stay consistent\nanxiety about timelines"
                },
                {
                    "title": "Year 3 — Responsibility, Justification, and Direction",
                    "content": "Mental state:\ngraduation approaches\nfamily expectations intensify\nstakes feel real\nStudents with a plan think:\n“My preparation needs to show results.”\nStudents without a plan think:"
                }
            ]
        },
        "theme": {
            "accentColor": "rose",
            "animationType": "constellation"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/ba-political-science-y1"
        },
        sidebar: {
            title: "Future Impact",
            items: [
                "Civil Services & Governance",
                "Policy Analysis",
                "Law & Advocacy",
                "International Relations",
                "Political Consulting"
            ],
            color: "rose"
        }
    },
    {
        "slug": "ba-general",
        "title": "B.A (General)",
        "hero": {
            "hookline": "B.A. (General) Graduates — Thinking Broadly, Deciding Slowly, Living With Uncertainty:",
            "intro": "You chose a bachelor's of Arts.\n\nMost people describe Arts as s“open.” Very few talk about what it feels like to carry that openness every day. Reading different perspectives, shifting between subjects, holding ideas that don’t always connect neatly. There’s a subtle pressure in having to make meaning on your own. If that feels confusing at times, it doesn’t mean you chose wrong. It usually means you’re learning how to think without a fixed script."
        },
        "cards": {
            "psychologicalReality": "Marks do not explain arts readiness.\nWhat matters instead:\nhow ambiguity is tolerated\nhow long decisions are postponed\nhow meaning is constructed before action\nhow confidence behaves without fixed outcomes\nhow motivation survives without clear milestones\nStudents begin seeing reflections like:\n1) “You think deeply but delay commitment.”\n2) “You need purpose before you act.”\n3) “You struggle when outcomes are unclear or undefined.”\nThis is arts psychology, not academic performance.",
            "educationTeaches": [
                "Critical thinking",
                "Interpretation",
                "Contextual understanding",
                "Argument building",
                "Writing and expression"
            ],
            "rarelyExplained": [],
            "yearWiseJourney": [
                {
                    "title": "Year 1 — Relief, Orientation, and Early Signals",
                    "content": "Mental state:\nTransition from school pressure\nSubjects feel readable\nFreedom feels new\nStudents split here.\nStudents with a plan already in mind think:\n“I’ll do law / civil services / teaching.”"
                },
                {
                    "title": "Year 2 — Divergence Becomes Visible",
                    "content": "Mental state:\nPeers start talking openly about goals\nComparison becomes unavoidable\nStudents with a plan feel:\npressure to stay consistent\nstress of preparation timelines\nfear of falling short"
                },
                {
                    "title": "Year 3 — Commitment vs Justification",
                    "content": "Mental state:\nGraduation approaches\nFamily expectations intensify\nB.A Students with a plan think:\n“My next step must work.”\n“There is no buffer left.”\nThey feel:"
                }
            ]
        },
        "theme": {
            "accentColor": "slate",
            "animationType": "blocks"
        },
        navigation: {
            startAnalysisRoute: "/graduate-analytics/ba-general-y1"
        },
        sidebar: {
            title: "Future Options",
            items: [
                "Law & Legal Studies",
                "Civil Services (UPSC)",
                "Teaching & Education",
                "Journalism & Media",
                "Corporate Roles (HR/Admin)"
            ],
            color: "slate"
        }
    },
    {
        "slug": "jee-repeater",
        "title": "JEE Repeater",
        "hero": {
            "hookline": "JEE REPEATER — Understanding 2026 Recovery, Weight of Memory, and Second Contact with Reality",
            "intro": "You chose to prepare for JEE again.\n\nCarrying a previous result can make every small mistake feel heavier than it needs to be. Remember, this year isn’t a replay of the last one. It’s a different chapter, even if the syllabus looks the same.\n\nMost people talk to you about:\n\nImproving your rank\n\nFixing past mistakes\n\nMaking this attempt count\n\nVery few talk about what it feels like to carry a previous result into a new year.\n\nThe memory of last performance\n\nThe quiet pressure to prove change\n\nThe fear of repeating the same outcome\n\nIf this year feels heavier than the first, it doesn’t mean you’re weaker. It usually means you’re carrying both effort and expectation at the same time."
        },
        "cards": {
            "psychologicalReality": "Syllabus familiarity alone does not explain readiness.\nWhat matters instead:\nWillingness to change habits\nPatience with slow improvement\nEmotional regulation under memory of failure\nConsistency after disappointment\nAbility to restart after bad weeks\nWhat a student pursuing JEE as a repeater begins to see:\n“I know more, but I doubt myself faster.”\n“I improve in practice, but panic in tests.”\n“I need a system, not just more effort.”\nThis is the hidden psychology of second-attempt JEE preparation.",
            "educationTeaches": [
                "Mistake correction",
                "Speed refinement",
                "Exam strategy"
            ],
            "rarelyExplained": [
                "How to rebuild trust in your own methods",
                "How to stay steady after setbacks",
                "How to separate past results from present effort"
            ],
            "yearWiseJourney": [
                {
                    "title": "Phase 1 — Restart and Overcorrection",
                    "content": "Mental state: Determination is high but tense. Fear of slowing down.\\nFocus areas: Identifying habits that helped vs hurt."
                },
                {
                    "title": "Phase 2 — Comparison and Emotional Fatigue",
                    "content": "Mental state: Progress feels uneven. Old doubts resurface.\\nFocus areas: Checking consistent study plan, avoiding burnout."
                },
                {
                    "title": "Phase 3 — Stability and Direction",
                    "content": "Mental state: Pressure stabilises. Acceptance grows.\\nFocus areas: Becoming steadier under pressure."
                }
            ]
        },
        "theme": {
            "accentColor": "amber",
            "animationType": "grid"
        },
        "navigation": {
            "startAnalysisRoute": "/diagnostic/jee-repeater"
        },
        sidebar: {
            title: "Success Factors",
            items: [
                "Habit Reconstruction",
                "Emotional Regulation",
                "Mistake Analysis",
                "Consistency > Intensity",
                "Exam Strategy"
            ],
            color: "amber"
        }
    },
    {
        "slug": "jee-fresher",
        "title": "JEE Fresher",
        "hero": {
            "hookline": "JEE FRESHER — Understanding 2026 Hope, Pressure, and First Contact with Reality",
            "intro": "You chose to prepare for JEE.\n\nMost people talk to you about:\n\nRanks\n\nCut-offs\n\nColleges\n\nLife after JEE\n\nVery few talk about what it feels like to enter this preparation for the first time.\n\nThe long study hours\n\nThe sudden seriousness\n\nThe quiet realisation that effort now has consequences\n\nIf it already feels heavier than you expected, it doesn’t mean you’re weak. It usually means you’re finally inside something that demands consistency, not just motivation."
        },
        "cards": {
            "psychologicalReality": "Scores alone do not explain readiness.\nWhat matters instead:\nAbility to sit with slow improvement\nConsistency without immediate reward\nEmotional regulation after setbacks\nTolerance for monotony\nTrust in long preparation cycles\nWhat a student pursuing JEE as a fresher begins to see:\n“I study more, but improvement feels uneven.”\n“I lose confidence after one bad test.”\n“I need structure more than motivation.”\nThis is the hidden psychology of first-time JEE preparation.",
            "educationTeaches": [
                "Recall and accuracy",
                "Speed under pressure",
                "Exam-oriented problem solving"
            ],
            "rarelyExplained": [
                "How to manage daily mental fatigue",
                "How to recover from low scores",
                "How to stay consistent without burning out"
            ],
            "yearWiseJourney": [
                {
                    "title": "Early Phase — Motivation and Overcommitment",
                    "content": "Mental state: High hope, high effort, low recovery.\\nStudents feel: Driven but tired."
                },
                {
                    "title": "Middle Phase — Reality and Self-Doubt",
                    "content": "Mental state: Mocks increase, comparison becomes real.\\nStudents feel: Anxious and self-critical."
                },
                {
                    "title": "Later Phase — Adjustment and Endurance",
                    "content": "Mental state: Acceptance grows, routine stabilises.\\nStudents understand: It is about how long you can stay steady."
                }
            ]
        },
        "theme": {
            "accentColor": "sky",
            "animationType": "waves"
        },
        "navigation": {
            "startAnalysisRoute": "/diagnostic/jee-12th"
        },
        sidebar: {
            title: "Core Focus",
            items: [
                "Patience with Improvement",
                "Consistency",
                "Handling Monotony",
                "Recovery from Setbacks",
                "Long-term Endurance"
            ],
            color: "sky"
        }
    },
    {
        "slug": "neet-fresher",
        "title": "NEET Fresher",
        "hero": {
            "hookline": "NEET FRESHER 2026 — Understanding Hope, Pressure, and First Contact with Reality",
            "intro": "You chose to prepare for NEET.\n\nMost people talk to you about ranks, cut-offs, and selections, life after NEET.\n\nVery few talk about what it feels like to enter this preparation for the first time.\n\nThe long days, the sudden seriousness, the quiet realisation that effort now has consequences.\n\nIf it already feels heavier than you expected, it doesn’t mean you’re weak.\n\nIt usually means you’re finally inside something that demands consistency, not just motivation."
        },
        "cards": {
            "psychologicalReality": "Scores alone do not explain readiness.\nWhat matters instead:\nAbility to sit with slow improvement\nConsistency without immediate reward\nEmotional regulation after setbacks\nTolerance for monotony\nTrust in long preparation cycles\nWhat a NEET fresher begins to see:\n“I study more, but improvement feels uneven.”\n“I lose confidence after one bad test.”\n“I need structure more than motivation.”\nThis is the hidden psychology of first-time NEET preparation.",
            "educationTeaches": [
                "Recall accuracy",
                "Speed under pressure",
                "Problem solving"
            ],
            "rarelyExplained": [
                "How to manage mental fatigue",
                "How to recover from low scores",
                "How to separate self-worth from performance"
            ],
            "yearWiseJourney": [
                {
                    "title": "Early Phase — Motivation",
                    "content": "Mental state: High hope, high effort.\\nStudents feel: Unsure why exhaustion comes so fast."
                },
                {
                    "title": "Middle Phase — Reality",
                    "content": "Mental state: Mock tests increase.\\nStudents ask: 'Why are others improving faster?'"
                },
                {
                    "title": "Later Phase — Endurance",
                    "content": "Mental state: Routine stabilises.\\nStudents understand: Slow progress is still progress."
                }
            ]
        },
        "theme": {
            "accentColor": "emerald",
            "animationType": "dna"
        },
        "navigation": {
            "startAnalysisRoute": "/diagnostic/neet-12th"
        },
        sidebar: {
            title: "Success Factors",
            items: [
                "Consistent Routine",
                "Recall Accuracy",
                "Managing Fatigue",
                "Emotional Resilience",
                "Trusting the Process"
            ],
            color: "emerald"
        }
    },
    {
        "slug": "neet-repeater",
        "title": "NEET Repeater",
        "hero": {
            "hookline": "NEET REPEATER 2026 — Understanding Memory, Pressure, and Second Contact with Reality",
            "intro": "You chose to prepare for NEET again.\n\nMaybe you decided it yourself, maybe your parents told you or people around you, about “one more try”, “this time it will work”, and “you already know the syllabus”.\n\nBut very few talk about what it feels like to re-enter preparation carrying last year’s scores, comparisons, and unfinished hope.\n\nThe pressure is quieter now, but heavier.\n\nIf it feels mentally tiring even before the day begins, it doesn’t mean you’ve lost strength.\n\nIt usually means you’re preparing with memory, not innocence."
        },
        "cards": {
            "psychologicalReality": "Scores alone explain very little.\nWhat matters instead:\nAbility to rebuild trust in oneself\nEmotional reaction to mock tests\nTendency to overanalyse mistakes\nCapacity to stay focused without panic\nRelationship with time pressure\nWhat a NEET repeater begins to notice:\n“I know the content, but my confidence fluctuates.”\n“One bad mock ruins the whole day.”\n“I waste time, then feel guilty, then panic-study.”\nThis is the hidden psychology of repeating NEET.",
            "educationTeaches": [
                "Recall and speed",
                "Exam pattern familiarity"
            ],
            "rarelyExplained": [
                "How to recover confidence after failure",
                "How to study without self-blame",
                "How to restart without panic"
            ],
            "yearWiseJourney": [
                {
                    "title": "Early Phase — Restart",
                    "content": "Mental state: Determination mixed with doubt.\\nStudents feel: Capable but easily distracted."
                },
                {
                    "title": "Middle Phase — Pressure",
                    "content": "Mental state: Mocks become serious. Time feels limited.\\nStudents feel: Anxious about repeating history."
                },
                {
                    "title": "Later Phase — Acceptance",
                    "content": "Mental state: Reality sets in. Steadiness matters more than intensity."
                }
            ]
        },
        "theme": {
            "accentColor": "green",
            "animationType": "dna"
        },
        "navigation": {
            "startAnalysisRoute": "/diagnostic/neet-repeater"
        },
        sidebar: {
            title: "Recovery Focus",
            items: [
                "Rebuilding Trust",
                "Overcoming Panic",
                "Managing Guilt",
                "Steady Focus",
                "Exam Strategy"
            ],
            color: "green"
        }
    },
    {
        "slug": "bcom",
        "title": "B.com.",
        "hero": {
            "hookline": "B.Com Graduates — Understanding Numbers, Value, and Responsibility",
            "intro": "You chose commerce expecting clarity.\n\nInstead, you’re met with subjects that feel useful but don’t immediately tell you who you’re becoming. That uncertainty is more common than people admit."
        },
        "cards": {
            "psychologicalReality": "Marks alone do not explain commerce readiness.\nWhat matters instead:\nHow responsibility is handled\nHow errors are perceived\nHow structure feels over time\nHow pressure affects accuracy\nHow confidence develops with accountability\nStudents begin seeing reflections like:\n“You are careful but hesitate to commit.”\n“You value stability over risk.”\n“You perform best when expectations are clear.”\nThis is the hidden psychology of commerce education.",
            "educationTeaches": [
                "Systems",
                "Rules",
                "Compliance",
                "Value measurement"
            ],
            "rarelyExplained": [
                "Decision pressure",
                "Error responsibility",
                "Financial anxiety",
                "Long-term professional endurance"
            ],
            "yearWiseJourney": [
                {
                    "title": "5.1 Year 1 — Structure and Expectation Shift",
                    "content": "Mental state:\nFresh from school commerce\nMistakes suddenly feel costlier\nStudents feel:\nAcademically comfortable\nMentally cautious\nUnsure about professional expectations"
                },
                {
                    "title": "5.2 Year 2 — Responsibility and Comparison",
                    "content": "Mental state:\nSpecializations begin\nPeers discuss CA, CFA, and MBA\nStudents feel:\nPressure to commit\nFear of choosing wrong\nComparison fatigue"
                },
                {
                    "title": "5.3 Year 3 — Accountability and Future Pressure",
                    "content": "This is where commerce anxiety peaks.\nMental state:\nPlacements\nFamily expectations\nFinancial reality\nStudents think:\n“I must be employable now.”"
                }
            ]
        },
        "theme": {
            "accentColor": "cyan",
            "animationType": "matrix"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/bcom-y1"
        },
        sidebar: {
            title: "Career Tracks",
            items: [
                "Chartered Accountancy (CA)",
                "Finance (CFA/MBA)",
                "Banking & Risk",
                "Corporate Law",
                "Business Analytics"
            ],
            color: "cyan"
        }
    },
    {
        "slug": "bba",
        "title": "BBA",
        "hero": {
            "hookline": "BBA Graduates — Learning to Decide Before Learning to Manage",
            "intro": "You chose BBA thinking you had clarity about entering the business world. Instead, you found yourself surrounded by options without knowing which one fits you yet and that's normal. BBA gives exposure before it gives confidence and that gap is where most students begin questioning themselves."
        },
        "cards": {
            "psychologicalReality": "Marks don’t explain business readiness.\nWhat matters instead:\n1) how decisions are made under ambiguity\n2) how risk is perceived\n3) how feedback is handled\n4) how authority and responsibility feel\n5) how motivation changes when incentives shift\nStudents begin seeing reflections like:\n“You think strategically but hesitate to commit.”\n“You prefer structure over ambiguity.”\n“You perform better with clarity than competition.”\nThis is business psychology, not textbook knowledge.\nOnce people hear “BBA,” they usually assume you’re headed toward a fixed business track. Or role, what often goes unnoticed is that this degree trains you to think in terms of structure, strategy, and trade-offs. That way of thinking shows up in far more places than one label can capture.",
            "educationTeaches": [
                "Marketing",
                "Finance",
                "HR",
                "Operations",
                "Strategy"
            ],
            "rarelyExplained": [
                "Premature comparison",
                "Confidence masking",
                "Decision anxiety"
            ],
            "yearWiseJourney": [
                {
                    "title": "5.1 Year 1: Exposure and Confidence Shock",
                    "content": "Mental State\nFresh from school.\nSuddenly expected to “speak up”.\nStudents feel:\ninterested but unsure\npressured to sound confident\nConfused by breadth"
                },
                {
                    "title": "5.2 Year 2 — Differentiation and Comparison",
                    "content": "Mental State\nPeers begin choosing tracks.\nInternships enter the picture.\nStudents feel:\n1.comparison pressure\n2. relevance anxiety\n3. fear of choosing wrong"
                },
                {
                    "title": "5.3 Year 3 — Decision Fatigue and Future Pressure",
                    "content": "This is where business anxiety peaks.\nMental State\nPlacements.\nFamily expectations.\nPeer success stories.\nStudents think:\n“Everyone expects me to know now.”"
                }
            ]
        },
        "theme": {
            "accentColor": "fuchsia",
            "animationType": "blocks"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/bba-y1"
        },
        sidebar: {
            title: "Management Roles",
            items: [
                "Marketing & Strategy",
                "Human Resources",
                "Financial Management",
                "Operations & Supply Chain",
                "Entrepreneurship"
            ],
            color: "fuchsia"
        }
    },
    {
        "slug": "bsc-biology",
        "title": "BSc Biology",
        "hero": {
            "hookline": "BIOLOGY — Understanding Volume, Integration, and Endurance",
            "intro": "You chose biology.\n\nMost people talk about where biology can take you. Very few talk about what it feels like to carry it every day. The long chapters, the constant connections, the quiet pressure to remember and understand at the same time. If it already feels heavier than you expected, you’re not doing it wrong. You’re just finally inside it."
        },
        "cards": {
            "psychologicalReality": "Marks alone do not explain biology readiness.\nIt’s easy to believe that the strongest biology students are the ones who remember everything. In reality, the ones who last are usually the ones who learn how to connect ideas and protect their energy, not just fill their notes.\nWhat matters instead:\nIntegration ability\nTolerance for high volume\nConcept connection skills\nRecovery from overload\nConsistency over long periods\nWhat a student pursuing a biology degree sees:\n“I remember better when I connect topics into systems.”\n“I feel drained when I memorize without understanding.”\n“I need breaks to stay consistent.”\nThis is the hidden psychology of learning biology.\nOnce people hear the word ‘biology,’ they often start imagining a single future for you. Try to remember that this degree teaches you how to understand systems, change, and life itself. That way of thinking fits into more places than most labels suggest.",
            "educationTeaches": [
                "Observation",
                "Classification",
                "Concept linking",
                "Process understanding"
            ],
            "rarelyExplained": [
                "How to manage learning volume",
                "How to integrate across topics",
                "How to sustain motivation under repetition"
            ],
            "yearWiseJourney": [
                {
                    "title": "5.1 Year 1 — Orientation and Volume Shock",
                    "content": "Mental state:\nSyllabus feels overwhelming\nPace feels fast\nStudents feel:\nMotivated but tired\nCurious but stretched\nThey ask:"
                },
                {
                    "title": "5.2 Year 2 — Capability and Comparison",
                    "content": "Mental state:\nPeers move toward medicine, research, or industry\nSelf-doubt grows\nFocus areas:\nApplication versus theory\nEndurance with repetition\nStress recovery"
                },
                {
                    "title": "5.3 Year 3 — Future Pressure and Sustainability",
                    "content": "Mental state:\nCareer stakes feel high\nFamily expectations increase\nStudents think:\n“Should I continue studying or start working?”\n“Can I sustain this long-term?”\nFocus areas:"
                }
            ]
        },
        "theme": {
            "accentColor": "lime",
            "animationType": "molecular"
        },
        "navigation": {
            "startAnalysisRoute": "/graduate-analytics/bsc-biology-y1"
        },
        sidebar: {
            title: "Field Opportunities",
            items: [
                "Research & Biotechnology",
                "Environmental Science",
                "Healthcare & Medicine",
                "Education & Academia",
                "Conservation & Policy"
            ],
            color: "lime"
        }
    }
];
