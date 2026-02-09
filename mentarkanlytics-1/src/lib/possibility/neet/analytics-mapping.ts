/**
 * NEET POSSIBILITY LAYER - ANALYTICS MAPPING
 * 
 * Deterministic functions to derive detailed analytics dimensions from signals.
 * These provide rich, personalized insights beyond the 5 core domains.
 */

import type {
    NEETSignalId,
    MedicalLearningStyle,
    PreparationRhythm,
    PressureManagement,
    ExecutionPatterns,
    CareerMotivation,
    SubjectEngagement,
    AcademicReadiness,
    NEETAttemptType,
} from './types';

// =====================================================
// MEDICAL LEARNING STYLE
// =====================================================

export function deriveMedicalLearningStyle(
    signals: Record<NEETSignalId, number>,
    attemptType: NEETAttemptType
): MedicalLearningStyle {
    const visualScore = signals.learning_style_visual || 0;
    const conceptualScore = signals.learning_style_conceptual || 0;
    const memoryScore = signals.memory_vs_understanding || 0; // Lower = more memory-driven
    const biologyAffinity = signals.biology_concept_affinity || 0;

    // Determine learning style
    if (visualScore > 0.6 && conceptualScore > 0.6) {
        return {
            style: 'visual_conceptual',
            label: 'Visual-Conceptual Learner',
            description: 'You learn best when you can visualize concepts—diagrams, flowcharts, and mind maps help you connect ideas. Pure memorization feels draining; you need to understand "why" before "what."',
            strengths: [
                'Excellent at connecting concepts across topics',
                'Strong visual memory for diagrams and processes',
                'Can explain complex topics to others clearly',
                'Thrives with concept maps and visual study aids'
            ],
            challenges: [
                'May struggle with pure fact-based memorization',
                'Can overthink simple recall questions',
                'Needs more time to process new information initially',
                'May find rote learning methods frustrating'
            ],
            study_approach: 'Focus on creating visual summaries, flowcharts, and concept maps. Use YouTube animations for physiology and biology processes. Practice explaining concepts aloud to solidify understanding.'
        };
    } else if (memoryScore < 0.4) {
        return {
            style: 'memory_driven',
            label: 'Memory-Driven Learner',
            description: 'You excel at retaining facts and details. Flashcards, mnemonics, and repetition work well for you. Your challenge is connecting isolated facts into bigger conceptual frameworks.',
            strengths: [
                'Excellent recall of facts, formulas, and definitions',
                'Can memorize large volumes of information quickly',
                'Performs well on direct recall questions',
                'Benefits from spaced repetition and flashcards'
            ],
            challenges: [
                'May struggle with application-based questions',
                'Can miss the "big picture" by focusing on details',
                'Needs to actively work on connecting concepts',
                'May find conceptual questions challenging'
            ],
            study_approach: 'Use Anki flashcards, mnemonics, and spaced repetition. For Biology, create fact sheets for each chapter. Practice application questions to connect your strong memory to problem-solving.'
        };
    } else if (biologyAffinity > 0.7) {
        return {
            style: 'application_focused',
            label: 'Application-Focused Learner',
            description: 'You learn by solving problems and applying concepts. Theory alone doesn\'t stick—you need to see how it works in practice. Clinical scenarios and case studies resonate with you.',
            strengths: [
                'Excellent at application-based questions',
                'Can connect theory to real-world scenarios',
                'Thrives with problem-solving and case studies',
                'Strong at clinical reasoning questions'
            ],
            challenges: [
                'May skip foundational theory too quickly',
                'Can struggle with pure theory questions',
                'Needs to balance application with memorization',
                'May find rote learning boring and ineffective'
            ],
            study_approach: 'Focus on NCERT examples, previous year questions, and clinical case studies. Use problem-solving to reinforce theory. Practice explaining "why" behind each answer.'
        };
    } else {
        return {
            style: 'hands_on',
            label: 'Hands-On Learner',
            description: 'You learn best through active engagement—experiments, models, and practical demonstrations. Passive reading or lectures don\'t work well for you.',
            strengths: [
                'Strong practical understanding',
                'Remembers concepts through hands-on experience',
                'Excels in lab-based learning',
                'Can visualize processes through physical models'
            ],
            challenges: [
                'Limited hands-on opportunities in NEET prep',
                'May struggle with purely theoretical topics',
                'Needs to adapt to exam-focused learning',
                'Can find traditional study methods less effective'
            ],
            study_approach: 'Use YouTube lab demonstrations, 3D models, and interactive simulations. Create physical models for complex processes. Supplement with NCERT practical sections.'
        };
    }
}

// =====================================================
// PREPARATION RHYTHM
// =====================================================

export function derivePreparationRhythm(
    signals: Record<NEETSignalId, number>,
    attemptType: NEETAttemptType
): PreparationRhythm {
    const stamina = signals.long_term_stamina || 0;
    const burnout = signals.burnout_sensitivity || 0;
    const fatigue = signals.fatigue_accumulation || 0;
    const recovery = signals.recovery_speed || 0;
    const repetitionFatigue = attemptType === 'repeater' ? (signals.repetition_fatigue || 0) : 0;

    // For repeaters with high repetition fatigue
    if (attemptType === 'repeater' && repetitionFatigue > 0.6) {
        return {
            rhythm: 'recovering_burner',
            label: 'Recovering from Burnout',
            description: 'After last year\'s intense preparation, you\'re rebuilding your study stamina. You\'re not lazy—you\'re recovering. Start slow, build gradually, and prioritize sustainable habits over heroic efforts.',
            endurance_level: 'low',
            burnout_risk: 'high',
            recovery_speed: recovery > 0.5 ? 'moderate' : 'slow',
            optimal_schedule: 'Start with 3-4 hour focused study blocks. Gradually increase to 6-8 hours over 2-3 months. Prioritize quality over quantity. Take mandatory rest days.'
        };
    }

    // Marathon runner
    if (stamina > 0.7 && burnout < 0.3) {
        return {
            rhythm: 'marathon_runner',
            label: 'Marathon Runner',
            description: 'You can sustain long study hours over months. Your strength is consistency; your risk is neglecting rest and recovery. Remember: even marathoners need rest days.',
            endurance_level: 'high',
            burnout_risk: 'low',
            recovery_speed: recovery > 0.6 ? 'fast' : 'moderate',
            optimal_schedule: '8-10 hour study days with structured breaks. Take 1 full rest day per week. Focus on maintaining pace rather than sprinting.'
        };
    }

    // Inconsistent pacer
    if (fatigue > 0.6 && recovery < 0.4) {
        return {
            rhythm: 'inconsistent_pacer',
            label: 'Inconsistent Pacer',
            description: 'You study intensely for a few days, then crash. You need structured breaks and realistic daily targets. Consistency beats intensity for NEET.',
            endurance_level: 'low',
            burnout_risk: 'high',
            recovery_speed: 'slow',
            optimal_schedule: '4-6 hour study blocks with frequent breaks. Use Pomodoro technique (25 min study, 5 min break). Build consistency before increasing hours.'
        };
    }

    // Sprint specialist (default)
    return {
        rhythm: 'sprint_specialist',
        label: 'Sprint Specialist',
        description: 'You perform well in short, intense bursts. Long study marathons drain you. Use this to your advantage with focused, high-intensity sessions.',
        endurance_level: 'moderate',
        burnout_risk: 'moderate',
        recovery_speed: recovery > 0.5 ? 'fast' : 'moderate',
        optimal_schedule: '6-8 hours split into 2-hour focused blocks. Take 30-min breaks between blocks. Prioritize high-yield topics during peak energy hours.'
    };
}

// =====================================================
// PRESSURE MANAGEMENT
// =====================================================

export function derivePressureManagement(
    signals: Record<NEETSignalId, number>,
    attemptType: NEETAttemptType
): PressureManagement {
    const pressureTolerance = signals.pressure_tolerance || 0;
    const emotionalRecovery = signals.emotional_recovery || 0;
    const familyExpectation = signals.family_expectation_load || 0;
    const identityFusion = signals.identity_fusion || 0;
    const repeaterStigma = attemptType === 'repeater' ? (signals.repeater_identity_stigma || 0) : 0;
    const intrinsicMotivation = signals.intrinsic_motivation || 0;

    const triggers: string[] = [];
    const copingMechanisms: string[] = [];

    // Determine triggers
    if (familyExpectation > 0.6) triggers.push('Family expectations and pressure to succeed');
    if (repeaterStigma > 0.6) triggers.push('Repeater stigma and social comparison');
    if (identityFusion > 0.6) triggers.push('Self-worth tied to exam outcomes');
    if (pressureTolerance < 0.4) triggers.push('Time pressure and exam anxiety');

    // Determine coping mechanisms
    if (emotionalRecovery > 0.6) copingMechanisms.push('Talking to friends or family');
    if (intrinsicMotivation > 0.6) copingMechanisms.push('Reminding yourself of your "why"');
    copingMechanisms.push('Regular exercise and physical activity');
    copingMechanisms.push('Structured study breaks and rest days');

    // Pressure-resilient
    if (pressureTolerance > 0.7 && emotionalRecovery > 0.6) {
        return {
            pattern: 'pressure_resilient',
            label: 'Pressure-Resilient',
            description: 'You handle exam pressure well. Stress motivates you rather than paralyzes you. You bounce back quickly from setbacks. Your challenge is not becoming overconfident.',
            pressure_tolerance: 'high',
            triggers: triggers.length > 0 ? triggers : ['Unexpected setbacks', 'Last-minute changes'],
            coping_mechanisms: copingMechanisms,
            support_needs: 'Minimal external support needed. Occasional check-ins with mentors to stay grounded.'
        };
    }

    // Identity-fused
    if (identityFusion > 0.6 || (familyExpectation > 0.7 && intrinsicMotivation < 0.4)) {
        return {
            pattern: 'identity_fused',
            label: 'Identity-Fused with Exam',
            description: 'Your self-worth is deeply tied to NEET outcomes. This creates intense pressure but also strong motivation. You need to separate your identity from exam results.',
            pressure_tolerance: 'low',
            triggers: triggers.length > 0 ? triggers : ['Poor test scores', 'Peer comparisons', 'Family discussions about results'],
            coping_mechanisms: copingMechanisms,
            support_needs: 'Professional counseling or peer support to build identity beyond NEET. Regular validation that you are more than your exam score.'
        };
    }

    // Pressure-sensitive (default)
    return {
        pattern: 'pressure_sensitive',
        label: 'Pressure-Sensitive',
        description: 'Exam pressure affects you significantly. You need structured support and coping strategies. This doesn\'t mean you\'re weak—it means you\'re human.',
        pressure_tolerance: pressureTolerance > 0.4 ? 'moderate' : 'low',
        triggers: triggers.length > 0 ? triggers : ['Exam deadlines', 'Mock test results', 'Peer pressure'],
        coping_mechanisms: copingMechanisms,
        support_needs: 'Regular check-ins with mentors, peer support groups, and stress management techniques (meditation, exercise).'
    };
}

// =====================================================
// EXECUTION PATTERNS
// =====================================================

export function deriveExecutionPatterns(
    signals: Record<NEETSignalId, number>
): ExecutionPatterns {
    const executionStability = signals.study_duration_tolerance || 0;
    const consistency = signals.long_term_stamina || 0;

    // Self-directed
    if (executionStability > 0.7 && consistency > 0.6) {
        return {
            pattern: 'self_directed',
            label: 'Self-Directed Executor',
            description: 'You set plans and follow through. You don\'t need constant supervision. Your challenge is knowing when to ask for help.',
            consistency_level: 'high',
            planning_style: 'proactive',
            accountability_needs: 'low',
            optimization_tips: [
                'Set weekly goals and track progress',
                'Join peer study groups for motivation',
                'Schedule regular self-assessments',
                'Don\'t hesitate to seek help when stuck'
            ]
        };
    }

    // Structure-dependent
    if (executionStability < 0.5) {
        return {
            pattern: 'structure_dependent',
            label: 'Structure-Dependent',
            description: 'You perform best with clear schedules, deadlines, and external accountability. This isn\'t a weakness—it\'s knowing what works for you.',
            consistency_level: 'moderate',
            planning_style: 'reactive',
            accountability_needs: 'high',
            optimization_tips: [
                'Join coaching with strict schedules',
                'Use study apps with daily reminders',
                'Find an accountability partner',
                'Break large goals into daily tasks'
            ]
        };
    }

    // Inconsistent starter (default)
    return {
        pattern: 'inconsistent_starter',
        label: 'Inconsistent Starter',
        description: 'You start strong but struggle to maintain momentum. You need smaller, achievable goals and frequent wins to stay motivated.',
        consistency_level: 'low',
        planning_style: 'chaotic',
        accountability_needs: 'moderate',
        optimization_tips: [
            'Set daily micro-goals (1 chapter, 10 questions)',
            'Celebrate small wins to build momentum',
            'Use habit-tracking apps',
            'Find a study buddy for accountability'
        ]
    };
}

// =====================================================
// CAREER MOTIVATION
// =====================================================

export function deriveCareerMotivation(
    signals: Record<NEETSignalId, number>
): CareerMotivation {
    const altruistic = signals.altruistic_motivation || 0;
    const intrinsic = signals.intrinsic_motivation || 0;
    const externalPressure = signals.external_pressure_motivation || 0;
    const biologyEngagement = signals.biology_engagement || 0;

    const intrinsicPercent = Math.round(intrinsic * 100);
    const extrinsicPercent = 100 - intrinsicPercent;

    // Altruistic service
    if (altruistic > 0.7 && intrinsic > 0.6) {
        return {
            primary_driver: 'altruistic_service',
            label: 'Altruistic Service',
            description: 'You\'re genuinely driven by the idea of helping people. Medicine aligns with your core values, not just your career goals. This is your strongest asset.',
            alignment_with_medicine: 'strong',
            intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
            alternative_paths: [], // No alternatives needed
            values_clarity: 'clear'
        };
    }

    // Family expectation
    if (externalPressure > 0.7 && intrinsic < 0.4) {
        return {
            primary_driver: 'family_expectation',
            label: 'Family Expectation',
            description: 'You\'re pursuing medicine largely due to family pressure. This isn\'t inherently bad, but you need to find your own reasons to sustain motivation over 5+ years of medical education.',
            alignment_with_medicine: 'weak',
            intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
            alternative_paths: ['Allied Health Sciences', 'Public Health', 'Biotech', 'Pharmacy'],
            values_clarity: 'confused'
        };
    }

    // Technical curiosity (biology-driven)
    if (biologyEngagement > 0.7 && intrinsic > 0.5) {
        return {
            primary_driver: 'technical_curiosity',
            label: 'Scientific Curiosity',
            description: 'You\'re fascinated by how the human body works. Your love for biology drives you. Research and academic medicine might appeal to you.',
            alignment_with_medicine: 'strong',
            intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
            alternative_paths: ['Medical Research', 'Biomedical Sciences'],
            values_clarity: 'clear'
        };
    }

    // Default: Mixed motivation
    return {
        primary_driver: 'status_prestige',
        label: 'Status & Security',
        description: 'You\'re motivated by the respect, stability, and financial security that medicine offers. This is valid, but you\'ll need to develop deeper connections to the work itself.',
        alignment_with_medicine: 'moderate',
        intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
        alternative_paths: [],
        values_clarity: 'emerging'
    };
}

// =====================================================
// SUBJECT ENGAGEMENT
// =====================================================

export function deriveSubjectEngagement(
    signals: Record<NEETSignalId, number>
): SubjectEngagement {
    // Biology
    const biologyScore = Math.round(
        ((signals.biology_engagement || 0) * 0.3 +
            (signals.biology_concept_affinity || 0) * 0.3 +
            (signals.physiology_interest || 0) * 0.2 +
            (signals.genetics_interest || 0) * 0.2) *
        100
    );

    // Chemistry
    const chemistryScore = Math.round(
        ((signals.chemistry_role || 0) * 0.6 +
            (signals.memory_vs_understanding || 0) * 0.4) *
        100
    );

    // Physics
    const physicsScore = Math.round(
        ((signals.physics_role || 0) * 0.7 +
            (signals.problem_solving_pattern || 0) * 0.3) *
        100
    );

    // Determine balance
    const scores = [biologyScore, chemistryScore, physicsScore];
    const maxScore = Math.max(...scores);
    const minScore = Math.min(...scores);
    const gap = maxScore - minScore;

    let balance: SubjectEngagement['overall_balance'];
    let priorityFocus: string;

    if (gap < 15) {
        balance = 'balanced';
        priorityFocus = 'Maintain balance across all subjects. Focus on weak topics within each subject.';
    } else if (biologyScore === maxScore) {
        balance = 'biology_heavy';
        priorityFocus = `Chemistry and Physics need attention. Biology is your strength (${biologyScore}%), but NEET requires balance.`;
    } else if (chemistryScore === maxScore) {
        balance = 'chemistry_heavy';
        priorityFocus = `Biology needs urgent focus. It's 50% of NEET. Chemistry is strong (${chemistryScore}%), but don't neglect Biology.`;
    } else {
        balance = 'physics_heavy';
        priorityFocus = `Biology is critical—it's 50% of NEET. Physics is strong (${physicsScore}%), but prioritize Biology.`;
    }

    return {
        biology: {
            score: biologyScore,
            interest_level: biologyScore > 70 ? 'high' : biologyScore > 50 ? 'moderate' : 'low',
            strength_areas: ['Physiology', 'Genetics'],
            weak_areas: biologyScore < 60 ? ['Plant Biology', 'Ecology'] : []
        },
        chemistry: {
            score: chemistryScore,
            interest_level: chemistryScore > 70 ? 'high' : chemistryScore > 50 ? 'moderate' : 'low',
            strength_areas: ['Organic Chemistry'],
            weak_areas: chemistryScore < 60 ? ['Physical Chemistry', 'Inorganic Chemistry'] : []
        },
        physics: {
            score: physicsScore,
            interest_level: physicsScore > 70 ? 'high' : physicsScore > 50 ? 'moderate' : 'low',
            strength_areas: ['Mechanics'],
            weak_areas: physicsScore < 60 ? ['Modern Physics', 'Optics'] : []
        },
        overall_balance: balance,
        priority_focus: priorityFocus
    };
}

// =====================================================
// ACADEMIC READINESS
// =====================================================

export function deriveAcademicReadiness(
    signals: Record<NEETSignalId, number>,
    subjectEngagement: SubjectEngagement
): AcademicReadiness {
    const biologyScore = subjectEngagement.biology.score;
    const chemistryScore = subjectEngagement.chemistry.score;
    const physicsScore = subjectEngagement.physics.score;

    // Overall readiness (Biology is 50% of NEET)
    const overallScore = Math.round(
        biologyScore * 0.5 + chemistryScore * 0.25 + physicsScore * 0.25
    );

    let band: AcademicReadiness['band'];
    let timelineEstimate: string;

    if (overallScore >= 75) {
        band = 'ready_for_exam';
        timelineEstimate = 'You\'re exam-ready. Focus on revision and mock tests for the next 2-3 months.';
    } else if (overallScore >= 60) {
        band = 'building_momentum';
        timelineEstimate = 'With focused effort, you can reach "Ready" band in 3-4 months.';
    } else if (overallScore >= 40) {
        band = 'needs_focused_effort';
        timelineEstimate = 'You need 4-6 months of structured preparation to reach exam readiness.';
    } else {
        band = 'requires_intervention';
        timelineEstimate = 'Consider coaching support or structured guidance. You need 6-9 months of intensive preparation.';
    }

    return {
        overall_score: overallScore,
        band,
        subject_breakdown: {
            biology: {
                score: biologyScore,
                band: biologyScore >= 75 ? 'Strong' : biologyScore >= 60 ? 'Moderate' : 'Needs Work',
                priority_actions:
                    biologyScore < 60
                        ? ['Complete NCERT thoroughly', 'Focus on diagrams and processes', 'Practice previous year questions']
                        : ['Revise NCERT regularly', 'Solve mock tests', 'Focus on weak topics']
            },
            chemistry: {
                score: chemistryScore,
                band: chemistryScore >= 75 ? 'Strong' : chemistryScore >= 60 ? 'Moderate' : 'Needs Work',
                priority_actions:
                    chemistryScore < 60
                        ? ['Master Organic Chemistry reactions', 'Practice numerical problems', 'Memorize important formulas']
                        : ['Revise reaction mechanisms', 'Solve previous year questions', 'Focus on Physical Chemistry']
            },
            physics: {
                score: physicsScore,
                band: physicsScore >= 75 ? 'Strong' : physicsScore >= 60 ? 'Moderate' : 'Needs Work',
                priority_actions:
                    physicsScore < 60
                        ? ['Strengthen conceptual understanding', 'Practice numerical problems daily', 'Focus on high-yield topics']
                        : ['Solve mock tests', 'Revise formulas', 'Practice time management']
            }
        },
        overall_priority_actions: [
            'Complete NCERT for all subjects (Biology is priority)',
            'Solve previous year questions topic-wise',
            'Take weekly mock tests to track progress',
            'Identify and work on weak topics systematically',
            'Maintain error log for repeated mistakes'
        ],
        timeline_estimate: timelineEstimate
    };
}
