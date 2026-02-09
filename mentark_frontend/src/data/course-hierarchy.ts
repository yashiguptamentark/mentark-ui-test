import { CourseContent, COURSE_CONTENT } from './course-content';

export type CourseType = 'hub' | 'stream' | 'course' | 'year';

export interface CourseNode {
    id: string; // URL segment
    title: string;
    type: CourseType;
    description?: string;
    children?: CourseNode[];
    contentKey?: string; // Key in COURSE_CONTENT
    startAnalysisRoute?: string; // Target for "Start Analysis" button
    theme?: {
        accent: string;
        icon?: string;
    };
}

export const COURSE_HIERARCHY: CourseNode[] = [
    {
        id: 'jee',
        title: 'JEE Main & Advanced',
        type: 'stream',
        description: 'Joint Entrance Examination for Engineering',
        theme: { accent: 'sky' },
        children: [
            {
                id: '11th',
                title: 'Class 11th',
                type: 'year',
                contentKey: 'jee-fresher',
                startAnalysisRoute: '/diagnostic/jee-11th',
                description: 'Foundation year preparation'
            },
            {
                id: '12th',
                title: 'Class 12th',
                type: 'year',
                contentKey: 'jee-fresher',
                startAnalysisRoute: '/diagnostic/jee-12th',
                description: 'Board + JEE preparation'
            },
            {
                id: 'repeater',
                title: 'Repeater',
                type: 'year',
                contentKey: 'jee-repeater',
                startAnalysisRoute: '/diagnostic/jee-repeater',
                description: 'Dedicated gap year preparation'
            }
        ]
    },
    {
        id: 'neet',
        title: 'NEET UG',
        type: 'stream',
        description: 'National Eligibility cum Entrance Test for Medical',
        theme: { accent: 'emerald' },
        children: [
            {
                id: '11th',
                title: 'Class 11th',
                type: 'year',
                contentKey: 'neet-fresher',
                startAnalysisRoute: '/diagnostic/neet-11th',
                description: 'Foundation year preparation'
            },
            {
                id: '12th',
                title: 'Class 12th',
                type: 'year',
                contentKey: 'neet-fresher',
                startAnalysisRoute: '/diagnostic/neet-12th',
                description: 'Board + NEET preparation'
            },
            {
                id: 'repeater',
                title: 'Repeater',
                type: 'year',
                contentKey: 'neet-repeater',
                startAnalysisRoute: '/diagnostic/neet-repeater',
                description: 'Dedicated gap year preparation'
            }
        ]
    },
    {
        id: 'science',
        title: 'Science Streams',
        type: 'stream',
        description: 'BSc and Scientific Research Paths',
        theme: { accent: 'indigo' },
        children: [
            {
                id: 'bsc-mathematics',
                title: 'BSc Mathematics',
                type: 'course',
                description: 'Understanding Abstraction, Confidence, and Isolation',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'bsc-mathematics', startAnalysisRoute: '/graduate-analytics/bsc-math-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'bsc-mathematics', startAnalysisRoute: '/graduate-analytics/bsc-math-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'bsc-mathematics', startAnalysisRoute: '/graduate-analytics/bsc-math-y3' }
                ]
            },
            {
                id: 'bsc-computer-science',
                title: 'BSc Computer Science',
                type: 'course',
                description: 'Understanding Logic, Execution, and Comparison',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'bsc-computer-science', startAnalysisRoute: '/graduate-analytics/bsc-cs-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'bsc-computer-science', startAnalysisRoute: '/graduate-analytics/bsc-cs-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'bsc-computer-science', startAnalysisRoute: '/graduate-analytics/bsc-cs-y3' }
                ]
            },
            {
                id: 'bsc-biology',
                title: 'BSc Biology',
                type: 'course',
                description: 'Understanding Volume, Integration, and Endurance',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'bsc-biology', startAnalysisRoute: '/graduate-analytics/bsc-biology-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'bsc-biology', startAnalysisRoute: '/graduate-analytics/bsc-biology-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'bsc-biology', startAnalysisRoute: '/graduate-analytics/bsc-biology-y3' }
                ]
            }
        ]
    },
    {
        id: 'arts',
        title: 'Arts & Humanities',
        type: 'stream',
        description: 'Liberal Arts, Social Sciences and Media',
        theme: { accent: 'rose' },
        children: [
            {
                id: 'ba-general',
                title: 'BA General',
                type: 'course',
                description: 'Thinking Broadly, Deciding Slowly',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'ba-general', startAnalysisRoute: '/graduate-analytics/ba-general-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'ba-general', startAnalysisRoute: '/graduate-analytics/ba-general-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'ba-general', startAnalysisRoute: '/graduate-analytics/ba-general-y3' }
                ]
            },
            {
                id: 'ba-political-science',
                title: 'BA Political Science',
                type: 'course',
                description: 'Understanding Power, Perspective, and Responsibility',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'ba-political-science', startAnalysisRoute: '/graduate-analytics/ba-political-science-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'ba-political-science', startAnalysisRoute: '/graduate-analytics/ba-political-science-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'ba-political-science', startAnalysisRoute: '/graduate-analytics/ba-political-science-y3' }
                ]
            },
            {
                id: 'ba-sociology',
                title: 'BA Sociology',
                type: 'course',
                description: 'Seeing Society Clearly, Carrying It Quietly',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'ba-sociology', startAnalysisRoute: '/graduate-analytics/ba-sociology-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'ba-sociology', startAnalysisRoute: '/graduate-analytics/ba-sociology-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'ba-sociology', startAnalysisRoute: '/graduate-analytics/ba-sociology-y3' }
                ]
            },
            {
                id: 'ba-psychology',
                title: 'BA Psychology',
                type: 'course',
                description: 'Understanding Behaviour, Direction, and Application',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'ba-psychology', startAnalysisRoute: '/graduate-analytics/ba-psychology-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'ba-psychology', startAnalysisRoute: '/graduate-analytics/ba-psychology-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'ba-psychology', startAnalysisRoute: '/graduate-analytics/ba-psychology-y3' }
                ]
            },
            {
                id: 'ba-mass-communication',
                title: 'BA Mass Communication',
                type: 'course',
                description: 'Understanding Visibility, Voice, and Viability',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'ba-mass-communication', startAnalysisRoute: '/graduate-analytics/jmc-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'ba-mass-communication', startAnalysisRoute: '/graduate-analytics/jmc-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'ba-mass-communication', startAnalysisRoute: '/graduate-analytics/jmc-y3' }
                ]
            }
        ]
    },
    {
        id: 'commerce',
        title: 'Commerce',
        type: 'stream',
        description: 'Business, Accounts, and Management',
        theme: { accent: 'cyan' },
        children: [
            {
                id: 'bcom',
                title: 'B.Com',
                type: 'course',
                description: 'Understanding Numbers, Value, and Responsibility',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'bcom', startAnalysisRoute: '/graduate-analytics/commerce-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'bcom', startAnalysisRoute: '/graduate-analytics/commerce-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'bcom', startAnalysisRoute: '/graduate-analytics/commerce-y3' }
                ]
            },
            {
                id: 'bba',
                title: 'BBA',
                type: 'course',
                description: 'Learning to Decide Before Learning to Manage',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'bba', startAnalysisRoute: '/graduate-analytics/bba-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'bba', startAnalysisRoute: '/graduate-analytics/bba-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'bba', startAnalysisRoute: '/graduate-analytics/bba-y3' }
                ]
            }
        ]
    },
    {
        id: 'specialized',
        title: 'Specialized Degrees',
        type: 'stream',
        description: 'Professional and Niche Courses',
        theme: { accent: 'emerald' },
        children: [
            {
                id: 'bpharm',
                title: 'B.Pharm',
                type: 'course',
                description: 'Learning Precision, Responsibility, and Confidence',
                children: [
                    { id: 'year-1', title: 'Year 1', type: 'year', contentKey: 'bpharm', startAnalysisRoute: '/graduate-analytics/bpharm-y1' },
                    { id: 'year-2', title: 'Year 2', type: 'year', contentKey: 'bpharm', startAnalysisRoute: '/graduate-analytics/bpharm-y2' },
                    { id: 'year-3', title: 'Year 3', type: 'year', contentKey: 'bpharm', startAnalysisRoute: '/graduate-analytics/bpharm-y3' }
                ]
            }
        ]
    }
];
