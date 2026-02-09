/**
 * JEE POSSIBILITY LAYER - ANALYTICS MAPPING
 * 
 * Deterministic functions to derive detailed analytics dimensions from signals.
 * These provide rich, personalized insights beyond the 5 core domains.
 */

import type {
    JEESignalId,
    EngineeringLearningStyle,
    PreparationRhythm,
    PressureManagement,
    ExecutionPatterns,
    CareerMotivation,
    SubjectEngagement,
    AcademicReadiness,
    JEEAttemptType,
} from './types';

// =====================================================
// ENGINEERING LEARNING STYLE
// =====================================================

export function deriveEngineeringLearningStyle(
    signals: Record<JEESignalId, number>,
    attemptType: JEEAttemptType
): EngineeringLearningStyle {
    const problemSolvingScore = signals.problem_solving_pattern || 0;
    const conceptualScore = signals.learning_style_conceptual || 0;
    const handsOnScore = signals.hands_on_preference || 0;
    const theoreticalScore = signals.theoretical_vs_applied_preference || 0; // Higher = more theoretical

    // Determine learning style
    if (problemSolvingScore > 0.6 && conceptualScore < 0.4) {
        return {
            style: 'problem_solver',
            label: 'Problem Solver',
            description: 'You learn best by solving problems. Theory becomes clear when you apply it to numerical problems and real-world scenarios. Practice questions are your primary learning tool.',
            strengths: [
                'Excellent at application-based JEE questions',
                'Strong problem-solving speed and accuracy',
                'Can tackle complex multi-step problems',
                'Thrives with previous year questions and mock tests'
            ],
            challenges: [
                'May skip foundational theory too quickly',
                'Can struggle with pure conceptual questions',
                'Needs to balance problem-solving with theory',
                'May find rote derivations less engaging'
            ],
            study_approach: 'Start with theory basics, then immediately jump to problems. Use HC Verma, Cengage, and previous year questions extensively. Practice is your strength—leverage it.'
        };
    } else if (conceptualScore > 0.6 && theoreticalScore > 0.5) {
        return {
            style: 'concept_builder',
            label: 'Concept Builder',
            description: 'You need to understand the "why" before the "how." Derivations, proofs, and conceptual clarity are essential. You connect ideas across topics naturally.',
            strengths: [
                'Excellent at conceptual and reasoning questions',
                'Strong understanding of fundamental principles',
                'Can derive formulas and understand proofs',
                'Connects concepts across Physics, Chemistry, Mathematics'
            ],
            challenges: [
                'May overthink simple numerical problems',
                'Can take longer to solve routine questions',
                'Needs to practice speed for JEE time constraints',
                'May find memorization-heavy topics challenging'
            ],
            study_approach: 'Focus on NCERT and concept-building books like Resnick Halliday for Physics. Create concept maps. Practice derivations. Then solve problems to reinforce understanding.'
        };
    } else if (handsOnScore > 0.7) {
        return {
            style: 'hands_on_maker',
            label: 'Hands-On Maker',
            description: 'You learn best through experiments, simulations, and building things. Abstract theory doesn\'t stick unless you can see or do it practically.',
            strengths: [
                'Strong practical understanding',
                'Remembers concepts through experiments',
                'Excels in lab-based learning',
                'Can visualize physical processes clearly'
            ],
            challenges: [
                'JEE is largely theoretical with limited hands-on opportunities',
                'May struggle with purely abstract topics',
                'Need to adapt hands-on preference to exam format',
                'Traditional study methods may feel less effective'
            ],
            study_approach: 'Use YouTube demonstrations, PhET simulations, and virtual labs. Build simple circuits or models when possible. Supplement with NCERT practicals.'
        };
    } else {
        return {
            style: 'theoretical_thinker',
            label: 'Theoretical Thinker',
            description: 'You prefer understanding theory deeply before applying it. Mathematical rigor and logical derivations appeal to you more than hands-on experimentation.',
            strengths: [
                'Strong theoretical foundation',
                'Excellent at derivation-based questions',
                'Can handle abstract mathematical concepts',
                'Thrives with proof-based learning'
            ],
            challenges: [
                'May need more practice with numerical problem-solving',
                'Can struggle with time-bound problem-solving',
                'Needs to balance theory with application',
                'May find practical/experimental questions less intuitive'
            ],
            study_approach: 'Use theory-heavy books for foundation, then practice numericals systematically. Focus on understanding derivations, then apply to problems.'
        };
    }
}

// =====================================================
// PREPARATION RHYTHM (Same as NEET)
// =====================================================

export function derivePreparationRhythm(
    signals: Record<JEESignalId, number>,
    attemptType: JEEAttemptType
): PreparationRhythm {
    const stamina = signals.long_term_stamina || 0;
    const burnout = signals.burnout_sensitivity || 0;
    const fatigue = signals.fatigue_accumulation || 0;
    const recovery = signals.recovery_speed || 0;
    const repetitionFatigue = attemptType === 'repeater' ? (signals.repetition_fatigue || 0) : 0;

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

    if (fatigue > 0.6 && recovery < 0.4) {
        return {
            rhythm: 'inconsistent_pacer',
            label: 'Inconsistent Pacer',
            description: 'You study intensely for a few days, then crash. You need structured breaks and realistic daily targets. Consistency beats intensity for JEE.',
            endurance_level: 'low',
            burnout_risk: 'high',
            recovery_speed: 'slow',
            optimal_schedule: '4-6 hour study blocks with frequent breaks. Use Pomodoro technique (25 min study, 5 min break). Build consistency before increasing hours.'
        };
    }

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
// PRESSURE MANAGEMENT (Same logic as NEET)
// =====================================================

export function derivePressureManagement(
    signals: Record<JEESignalId, number>,
    attemptType: JEEAttemptType
): PressureManagement {
    const pressureTolerance = signals.pressure_tolerance || 0;
    const emotionalRecovery = signals.emotional_recovery || 0;
    const familyExpectation = signals.family_expectation_load || 0;
    const identityFusion = signals.identity_fusion || 0;
    const repeaterStigma = attemptType === 'repeater' ? (signals.repeater_identity_stigma || 0) : 0;
    const intrinsicMotivation = signals.intrinsic_motivation || 0;

    const triggers: string[] = [];
    const copingMechanisms: string[] = [];

    if (familyExpectation > 0.6) triggers.push('Family expectations and pressure to succeed');
    if (repeaterStigma > 0.6) triggers.push('Repeater stigma and social comparison');
    if (identityFusion > 0.6) triggers.push('Self-worth tied to exam outcomes');
    if (pressureTolerance < 0.4) triggers.push('Time pressure and exam anxiety');

    if (emotionalRecovery > 0.6) copingMechanisms.push('Talking to friends or family');
    if (intrinsicMotivation > 0.6) copingMechanisms.push('Reminding yourself of your "why"');
    copingMechanisms.push('Regular exercise and physical activity');
    copingMechanisms.push('Structured study breaks and rest days');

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

    if (identityFusion > 0.6 || (familyExpectation > 0.7 && intrinsicMotivation < 0.4)) {
        return {
            pattern: 'identity_fused',
            label: 'Identity-Fused with Exam',
            description: 'Your self-worth is deeply tied to JEE outcomes. This creates intense pressure but also strong motivation. You need to separate your identity from exam results.',
            pressure_tolerance: 'low',
            triggers: triggers.length > 0 ? triggers : ['Poor test scores', 'Peer comparisons', 'Family discussions about results'],
            coping_mechanisms: copingMechanisms,
            support_needs: 'Professional counseling or peer support to build identity beyond JEE. Regular validation that you are more than your exam score.'
        };
    }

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
// EXECUTION PATTERNS (Same as NEET)
// =====================================================

export function deriveExecutionPatterns(
    signals: Record<JEESignalId, number>
): ExecutionPatterns {
    const executionStability = signals.study_duration_tolerance || 0;
    const consistency = signals.long_term_stamina || 0;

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
// CAREER MOTIVATION (Adapted for Engineering)
// =====================================================

export function deriveCareerMotivation(
    signals: Record<JEESignalId, number>
): CareerMotivation {
    const innovationInterest = signals.innovation_interest || 0;
    const intrinsic = signals.intrinsic_motivation || 0;
    const externalPressure = signals.external_pressure_motivation || 0;
    const handsOnPreference = signals.hands_on_preference || 0;
    const entrepreneurship = signals.entrepreneurship_interest || 0;

    const intrinsicPercent = Math.round(intrinsic * 100);
    const extrinsicPercent = 100 - intrinsicPercent;

    // Innovation & Building
    if ((innovationInterest > 0.7 || entrepreneurship > 0.6) && intrinsic > 0.6) {
        return {
            primary_driver: 'innovation_building',
            label: 'Innovation & Building',
            description: 'You\'re driven by the idea of creating and building new things. Engineering aligns with your desire to innovate and solve real-world problems. This is your strongest asset.',
            alignment_with_engineering: 'strong',
            intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
            alternative_paths: [],
            values_clarity: 'clear'
        };
    }

    // Family expectation
    if (externalPressure > 0.7 && intrinsic < 0.4) {
        return {
            primary_driver: 'family_expectation',
            label: 'Family Expectation',
            description: 'You\'re pursuing engineering largely due to family pressure. This isn\'t inherently bad, but you need to find your own reasons to sustain motivation over 4+ years of engineering education.',
            alignment_with_engineering: 'weak',
            intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
            alternative_paths: ['Applied Sciences', 'Design', 'Management', 'Skilled Trades'],
            values_clarity: 'confused'
        };
    }

    // Technical Mastery
    if (handsOnPreference > 0.7 && intrinsic > 0.5) {
        return {
            primary_driver: 'technical_mastery',
            label: 'Technical Mastery',
            description: 'You\'re fascinated by how things work and love diving deep into technical details. Your passion for understanding systems drives you.',
            alignment_with_engineering: 'strong',
            intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
            alternative_paths: ['Research & Development', 'Technical Consulting'],
            values_clarity: 'clear'
        };
    }

    return {
        primary_driver: 'status_prestige',
        label: 'Status & Security',
        description: 'You\'re motivated by the respect, stability, and financial security that engineering offers. This is valid, but you\'ll need to develop deeper connections to the work itself.',
        alignment_with_engineering: 'moderate',
        intrinsic_vs_extrinsic: { intrinsic: intrinsicPercent, extrinsic: extrinsicPercent },
        alternative_paths: [],
        values_clarity: 'emerging'
    };
}

// =====================================================
// SUBJECT ENGAGEMENT (PCM instead of PCB)
// =====================================================

export function deriveSubjectEngagement(
    signals: Record<JEESignalId, number>
): SubjectEngagement {
    // Physics
    const physicsScore = Math.round(
        ((signals.physics_engagement || 0) * 0.5 +
            (signals.problem_solving_pattern || 0) * 0.3 +
            (signals.systems_thinking || 0) * 0.2) *
        100
    );

    // Chemistry
    const chemistryScore = Math.round(
        ((signals.chemistry_engagement || 0) * 0.7 +
            (signals.theoretical_vs_applied_preference || 0) * 0.3) *
        100
    );

    // Mathematics
    const mathematicsScore = Math.round(
        ((signals.mathematics_engagement || 0) * 0.6 +
            (signals.problem_solving_pattern || 0) * 0.4) *
        100
    );

    const scores = [physicsScore, chemistryScore, mathematicsScore];
    const maxScore = Math.max(...scores);
    const minScore = Math.min(...scores);
    const gap = maxScore - minScore;

    let balance: SubjectEngagement['overall_balance'];
    let priorityFocus: string;

    if (gap < 15) {
        balance = 'balanced';
        priorityFocus = 'Maintain balance across all subjects. Focus on weak topics within each subject.';
    } else if (physicsScore === maxScore) {
        balance = 'physics_heavy';
        priorityFocus = `Mathematics and Chemistry need attention. Physics is your strength (${physicsScore}%), but JEE requires balance.`;
    } else if (chemistryScore === maxScore) {
        balance = 'chemistry_heavy';
        priorityFocus = `Physics and Mathematics need focus. Chemistry is strong (${chemistryScore}%), but don't neglect other subjects.`;
    } else {
        balance = 'mathematics_heavy';
        priorityFocus = `Physics needs attention. Mathematics is strong (${mathematicsScore}%), but Physics is equally weighted in JEE.`;
    }

    return {
        physics: {
            score: physicsScore,
            interest_level: physicsScore > 70 ? 'high' : physicsScore > 50 ? 'moderate' : 'low',
            strength_areas: ['Mechanics', 'Electromagnetism'],
            weak_areas: physicsScore < 60 ? ['Modern Physics', 'Optics'] : []
        },
        chemistry: {
            score: chemistryScore,
            interest_level: chemistryScore > 70 ? 'high' : chemistryScore > 50 ? 'moderate' : 'low',
            strength_areas: ['Organic Chemistry'],
            weak_areas: chemistryScore < 60 ? ['Physical Chemistry', 'Inorganic Chemistry'] : []
        },
        mathematics: {
            score: mathematicsScore,
            interest_level: mathematicsScore > 70 ? 'high' : mathematicsScore > 50 ? 'moderate' : 'low',
            strength_areas: ['Calculus', 'Algebra'],
            weak_areas: mathematicsScore < 60 ? ['Coordinate Geometry', 'Trigonometry'] : []
        },
        overall_balance: balance,
        priority_focus: priorityFocus
    };
}

// =====================================================
// ACADEMIC READINESS (PCM instead of PCB)
// =====================================================

export function deriveAcademicReadiness(
    signals: Record<JEESignalId, number>,
    subjectEngagement: SubjectEngagement
): AcademicReadiness {
    const physicsScore = subjectEngagement.physics.score;
    const chemistryScore = subjectEngagement.chemistry.score;
    const mathematicsScore = subjectEngagement.mathematics.score;

    // Overall readiness (equal weightage for JEE)
    const overallScore = Math.round(
        (physicsScore + chemistryScore + mathematicsScore) / 3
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
            physics: {
                score: physicsScore,
                band: physicsScore >= 75 ? 'Strong' : physicsScore >= 60 ? 'Moderate' : 'Needs Work',
                priority_actions:
                    physicsScore < 60
                        ? ['Complete NCERT thoroughly', 'Practice HC Verma problems', 'Focus on Mechanics and Electromagnetism']
                        : ['Solve advanced problems', 'Take topic-wise tests', 'Focus on weak areas']
            },
            chemistry: {
                score: chemistryScore,
                band: chemistryScore >= 75 ? 'Strong' : chemistryScore >= 60 ? 'Moderate' : 'Needs Work',
                priority_actions:
                    chemistryScore < 60
                        ? ['Master Organic Chemistry reactions', 'Practice Physical Chemistry numericals', 'Memorize Inorganic Chemistry']
                        : ['Revise reaction mechanisms', 'Solve previous year questions', 'Focus on Physical Chemistry']
            },
            mathematics: {
                score: mathematicsScore,
                band: mathematicsScore >= 75 ? 'Strong' : mathematicsScore >= 60 ? 'Moderate' : 'Needs Work',
                priority_actions:
                    mathematicsScore < 60
                        ? ['Strengthen Calculus foundation', 'Practice Algebra problems daily', 'Focus on Coordinate Geometry']
                        : ['Solve advanced problems', 'Practice time management', 'Revise formulas and theorems']
            }
        },
        overall_priority_actions: [
            'Complete NCERT for all subjects',
            'Solve previous year JEE questions topic-wise',
            'Take weekly mock tests to track progress',
            'Identify and work on weak topics systematically',
            'Maintain error log for repeated mistakes'
        ],
        timeline_estimate: timelineEstimate
    };
}
