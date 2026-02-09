import { LucideIcon, BookOpen, Microscope, Calculator, Briefcase, Paintbrush, FlaskConical } from "lucide-react";

export interface CourseNode {
    id: string;
    title: string;
    description: string;
    icon?: any; // Lucide icon component name
    accentColor: string;
    path: string;
    children?: CourseNode[];
    isLeaf?: boolean;
}

export const COURSE_STRUCTURE: CourseNode[] = [
    {
        id: "exams",
        title: "Exam Analysis",
        description: "Deep diagnostic analysis for competitive entrance exams.",
        accentColor: "indigo-600",
        path: "/courses",
        children: [
            {
                id: "jee",
                title: "Engineering (JEE)",
                description: "Joint Entrance Examination for top engineering institutes.",
                accentColor: "blue-600",
                path: "/courses/jee",
                children: [
                    {
                        id: "11th",
                        title: "Class 11th",
                        description: "Foundation building and concept strengthening.",
                        accentColor: "blue-500",
                        path: "/courses/jee/11th",
                        isLeaf: true
                    },
                    {
                        id: "12th",
                        title: "Class 12th",
                        description: "Advanced concepts and board synchronization.",
                        accentColor: "blue-600",
                        path: "/courses/jee/12th",
                        isLeaf: true
                    },
                    {
                        id: "repeater",
                        title: "Repeater / Dropper",
                        description: "Intensive focus on rank improvement and speed.",
                        accentColor: "blue-700",
                        path: "/courses/jee/repeater",
                        isLeaf: true
                    }
                ]
            },
            {
                id: "neet",
                title: "Medical (NEET)",
                description: "National Eligibility cum Entrance Test for medical aspirants.",
                accentColor: "emerald-600",
                path: "/courses/neet",
                children: [
                    {
                        id: "11th",
                        title: "Class 11th",
                        description: "Biological foundations and fundamental physics/chemistry.",
                        accentColor: "emerald-500",
                        path: "/courses/neet/11th",
                        isLeaf: true
                    },
                    {
                        id: "12th",
                        title: "Class 12th",
                        description: "Clinical concepts and entrance simulation.",
                        accentColor: "emerald-600",
                        path: "/courses/neet/12th",
                        isLeaf: true
                    },
                    {
                        id: "repeater",
                        title: "Repeater / Dropper",
                        description: "Deep revision and accuracy enhancement.",
                        accentColor: "emerald-700",
                        path: "/courses/neet/repeater",
                        isLeaf: true
                    }
                ]
            }
        ]
    },
    {
        id: "degrees",
        title: "Degree Analysis",
        description: "Academic and professional guidance for graduate streams.",
        accentColor: "violet-600",
        path: "/courses",
        children: [
            {
                id: "science",
                title: "Science Streams",
                description: "BSc pathways including Mathematics, CS, and Biology.",
                accentColor: "cyan-600",
                path: "/courses/science",
                children: [
                    {
                        id: "bsc-mathematics",
                        title: "BSc Mathematics",
                        description: "Pure and applied mathematical foundations.",
                        accentColor: "cyan-500",
                        path: "/courses/science/bsc-mathematics",
                    },
                    {
                        id: "bsc-computer-science",
                        title: "BSc Computer Science",
                        description: "Software engineering and computational theory.",
                        accentColor: "blue-500",
                        path: "/courses/science/bsc-computer-science",
                    },
                    {
                        id: "bsc-biology",
                        title: "BSc Biology",
                        description: "Life sciences and biological research.",
                        accentColor: "emerald-500",
                        path: "/courses/science/bsc-biology",
                    }
                ]
            },
            {
                id: "arts",
                title: "Arts & Humanities",
                description: "Psychology, Political Science, Sociology, and Mass Communication.",
                accentColor: "rose-600",
                path: "/courses/arts",
                children: [
                    {
                        id: "ba-general",
                        title: "BA General",
                        description: "Broad-based humanities education.",
                        accentColor: "slate-500",
                        path: "/courses/arts/ba-general",
                    },
                    {
                        id: "ba-political-science",
                        title: "BA Political Science",
                        description: "Governance, policy, and international relations.",
                        accentColor: "orange-500",
                        path: "/courses/arts/ba-political-science",
                    },
                    {
                        id: "ba-psychology",
                        title: "BA Psychology",
                        description: "Human behavior and cognitive processes.",
                        accentColor: "rose-500",
                        path: "/courses/arts/ba-psychology",
                    },
                    {
                        id: "ba-sociology",
                        title: "BA Sociology",
                        description: "Social structures and community dynamics.",
                        accentColor: "amber-500",
                        path: "/courses/arts/ba-sociology",
                    },
                    {
                        id: "ba-mass-communication",
                        title: "BA Mass Communication",
                        description: "Media, journalism, and public relations.",
                        accentColor: "red-500",
                        path: "/courses/arts/ba-mass-communication",
                    }
                ]
            },
            {
                id: "commerce",
                title: "Commerce & Management",
                description: "Finance, Business Administration, and Accountancy.",
                accentColor: "amber-600",
                path: "/courses/commerce",
                children: [
                    {
                        id: "bcom",
                        title: "B.Com",
                        description: "Commerce, accounting, and trade.",
                        accentColor: "yellow-600",
                        path: "/courses/commerce/bcom",
                    },
                    {
                        id: "bba",
                        title: "BBA",
                        description: "Business administration and management principles.",
                        accentColor: "amber-500",
                        path: "/courses/commerce/bba",
                    }
                ]
            },
            {
                id: "specialized",
                title: "Specialized Degrees",
                description: "Pharmacy, Law, and technical certifications.",
                accentColor: "teal-600",
                path: "/courses/specialized",
                children: [
                    {
                        id: "bpharm",
                        title: "B.Pharm",
                        description: "Pharmaceutical sciences and healthcare.",
                        accentColor: "teal-500",
                        path: "/courses/specialized/bpharm",
                    }
                ]
            }
        ]
    }
];
