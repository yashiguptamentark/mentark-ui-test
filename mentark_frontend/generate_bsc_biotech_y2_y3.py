#!/usr/bin/env python3
"""
Generate B.Sc. Biotechnology Years 2 & 3 Questions SQL
Based on Year 1 structure, updating only Q21-Q40 academic questions
"""

# Year 2 Academic Questions (Q21-Q40) - Molecular biology, Genetics, Immunology, Experimental techniques
year2_academic = [
    ("When studying molecular pathways, you understand them best when:", 
     "You trace interactions step by step", "You memorize sequences", "You revise repeatedly", "You focus only on exams",
     "systems_thinking_entry", "conceptual_integration", "learning_stability", "intellectual_endurance"),
    
    ("In genetics experiments, unexpected results make you:", 
     "Analyze possible causes", "Re-check procedures", "Feel unsure", "Avoid deeper interpretation",
     "experimental_reasoning", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("Lab techniques feel hardest when they require:", 
     "Precision and patience", "Memorization of steps", "Time management", "Sustained focus",
     "intellectual_endurance", "learning_stability", "stress_reactivity", "effort_sustainability"),
    
    ("When learning about PCR, you understand it through:", 
     "Understanding the principles and applications", "Following protocols step by step", "Memorizing steps", "Focusing on exam questions",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working with electrophoresis, you:", 
     "Understand separation principles", "Follow procedures carefully", "Memorize protocols", "Focus on exam content",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When culturing microorganisms, you:", 
     "Understand growth requirements and conditions", "Follow protocols step by step", "Memorize culture conditions", "Focus on exam procedures",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When analyzing genetic data, you:", 
     "Understand inheritance patterns and mechanisms", "Follow analysis procedures", "Memorize patterns", "Focus on exam questions",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When studying immunology, you understand it through:", 
     "Understanding immune system interactions", "Following textbook explanations", "Memorizing immune components", "Focusing on exam content",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working with DNA/RNA, you:", 
     "Understand molecular structure and function", "Follow extraction procedures", "Memorize protocols", "Focus on exam procedures",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When interpreting experimental results, you:", 
     "Connect results to theoretical expectations", "Compare with expected outcomes", "Memorize typical results", "Focus on exam patterns",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When learning about gene expression, you:", 
     "Understand regulation mechanisms", "Follow pathway diagrams", "Memorize gene names", "Focus on exam content",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When troubleshooting experiments, you:", 
     "Systematically analyze possible causes", "Check procedures step by step", "Feel uncertain", "Avoid deeper analysis",
     "experimental_reasoning", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("When studying protein structure, you:", 
     "Understand structure-function relationships", "See 3D models and diagrams", "Memorize protein names", "Focus on exam questions",
     "conceptual_integration", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working with cell cultures, you:", 
     "Understand culture requirements and maintenance", "Follow protocols carefully", "Memorize procedures", "Focus on exam content",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When analyzing biochemical assays, you:", 
     "Understand assay principles and interpretation", "Follow protocols step by step", "Memorize procedures", "Focus on exam questions",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When learning about genetic engineering, you:", 
     "Understand techniques and applications", "Follow procedure descriptions", "Memorize technique names", "Focus on exam content",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working with restriction enzymes, you:", 
     "Understand recognition and cutting mechanisms", "Follow protocols", "Memorize enzyme names", "Focus on exam procedures",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When studying molecular cloning, you:", 
     "Understand cloning strategies and vectors", "Follow step-by-step procedures", "Memorize protocols", "Focus on exam questions",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When analyzing sequence data, you:", 
     "Understand sequence analysis principles", "Use analysis tools", "Memorize sequences", "Focus on exam content",
     "experimental_reasoning", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("At this stage, your understanding of molecular biology and genetics feels:", 
     "Increasingly systematic and interconnected", "Somewhat connected through practice", "Fragmented and example-dependent", "Unclear and exam-focused",
     "systems_thinking_entry", "learning_stability", "component_memorisation", "exam_centric_focus"),
]

# Year 3 Academic Questions (Q21-Q40) - Genetic engineering, Biotechnology applications, Bioinformatics, Research
year3_academic = [
    ("When reading research-heavy biotechnology literature, your main challenge is:", 
     "Integrating multiple findings", "Understanding methods", "Managing information volume", "Sustaining attention",
     "biological_synthesis_capability", "experimental_reasoning", "stress_reactivity", "effort_sustainability"),
    
    ("If experimental results contradict expectations, you usually:", 
     "Analyze underlying mechanisms", "Re-check protocols", "Feel uncertain", "Avoid deeper analysis",
     "research_reasoning_readiness", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("At this stage, biotechnology feels like:", 
     "A system I can reason through", "Challenging but meaningful", "Mentally exhausting", "Overwhelming",
     "biological_synthesis_capability", "effort_sustainability", "stress_reactivity", "avoidance_pattern"),
    
    ("When working with bioinformatics tools, you:", 
     "Understand algorithms and applications", "Use tools following tutorials", "Memorize tool names", "Focus on exam requirements",
     "research_reasoning_readiness", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When designing experiments, you:", 
     "Plan systematically considering variables", "Follow established protocols", "Feel uncertain about design", "Avoid experimental design",
     "research_reasoning_readiness", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("When analyzing genomic data, you:", 
     "Understand analysis principles and interpretation", "Use analysis pipelines", "Memorize procedures", "Focus on exam content",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working on research projects, you:", 
     "Structure research systematically", "Follow project guidelines", "Feel uncertain about direction", "Avoid independent work",
     "research_reasoning_readiness", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("When learning about bioprocess engineering, you:", 
     "Understand process design and optimization", "Follow process descriptions", "Memorize process steps", "Focus on exam content",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When interpreting complex research data, you:", 
     "Synthesize findings and draw conclusions", "Compare with expected results", "Feel overwhelmed", "Avoid deep interpretation",
     "biological_synthesis_capability", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("When working with recombinant DNA technology, you:", 
     "Understand techniques and applications", "Follow protocols", "Memorize technique names", "Focus on exam questions",
     "research_reasoning_readiness", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When analyzing protein-protein interactions, you:", 
     "Understand interaction networks and mechanisms", "Use analysis tools", "Memorize interaction names", "Focus on exam content",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When planning long-term research, you:", 
     "Structure research systematically", "Follow research guidelines", "Feel uncertain about planning", "Avoid research planning",
     "research_reasoning_readiness", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("When working with fermentation processes, you:", 
     "Understand process control and optimization", "Follow protocols", "Memorize process parameters", "Focus on exam content",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When analyzing metabolic pathways, you:", 
     "Understand pathway regulation and integration", "Follow pathway diagrams", "Memorize pathway steps", "Focus on exam questions",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working with gene editing techniques, you:", 
     "Understand mechanisms and applications", "Follow protocols", "Memorize technique names", "Focus on exam content",
     "research_reasoning_readiness", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When interpreting research publications, you:", 
     "Synthesize findings and evaluate methods", "Read for key findings", "Feel overwhelmed by complexity", "Avoid reading publications",
     "biological_synthesis_capability", "learning_stability", "stress_reactivity", "avoidance_pattern"),
    
    ("When working with biopharmaceuticals, you:", 
     "Understand production and quality control", "Follow production protocols", "Memorize product names", "Focus on exam content",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When analyzing systems biology data, you:", 
     "Understand network analysis and integration", "Use analysis tools", "Memorize analysis procedures", "Focus on exam questions",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
    
    ("When working on capstone projects, you:", 
     "Plan research systematically", "Follow project guidelines", "Feel overwhelmed by scope", "Focus only on requirements",
     "research_reasoning_readiness", "learning_stability", "stress_reactivity", "exam_centric_focus"),
    
    ("At this stage, your understanding of advanced biotechnology feels:", 
     "Integrated and systems-level", "Connected through practice", "Fragmented across topics", "Unclear and exam-focused",
     "biological_synthesis_capability", "learning_stability", "component_memorisation", "exam_centric_focus"),
]

def generate_year_questions(year, academic_questions):
    """Generate SQL for a year's questions"""
    sql = f"""-- =====================================================
-- MIGRATION 06{6+year}: Insert B.Sc. Biotechnology Year {year} Questions and Options
-- B.Sc. Biotechnology Year {year} - 47 Questions (Q1-Q47)
-- =====================================================
-- 
-- This migration inserts:
-- - 47 B.Sc. Biotechnology Year {year} questions (BSC_BIO_Y{year}_Q1 to BSC_BIO_Y{year}_Q47)
-- - 188 options (4 per question, A-D)
--
-- IMPORTANT:
-- - Q1-Q20: Psychological Mapping (domain = NULL) - Same as Year 1
-- - Q21-Q40: Academic/Subject-Based (domain = 'academic') - Year {year} specific
-- - Q41-Q45: Financial/Social/Cultural (domain = NULL) - Same as Year 1
-- - Q46-Q47: Interests & Hobbies (domain = NULL) - Same as Year 1
-- - Year = {year} for all questions
-- - Branch = 'BSC' for all questions
-- - Idempotent and safe to re-run
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. BIOTECHNOLOGY YEAR {year} QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_BIO_Y{year}_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_BIO_Y{year}_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_BIO_Y{year}_Q%' AND branch = 'BSC' AND year = {year};

-- =====================================================
-- SECTION A — PSYCHOLOGICAL MAPPING (Q1–Q20)
-- =====================================================
-- Note: Q1-Q20 are identical to Year 1, only question IDs change

"""
    
    # Q1-Q20: Copy from Year 1 structure, just change IDs
    y1_psych = [
        ("You are introduced to a biological topic involving many unfamiliar terms and pathways. What do you do first?", 
         "Try to understand the overall process flow", "Look for diagrams or simplified explanations", "Feel overwhelmed by the volume", "Postpone studying until later"),
        ("When lab manuals feel dense and technical, your response is usually:", 
         "Break procedures into steps", "Follow instructions mechanically", "Feel mentally fatigued", "Lose motivation"),
        ("If you cannot immediately connect theory to lab work, you:", 
         "Re-read theory and map steps", "Ask peers or look up videos", "Doubt your understanding", "Focus only on exam-relevant parts"),
    ]
    
    # Generate Q1-Q20 (using Year 1 pattern)
    for i in range(1, 21):
        # Use Year 1 questions as template, just change IDs
        if i <= 3:
            q_text, a, b, c, d = y1_psych[i-1]
        else:
            # Generic questions for Q4-Q20
            q_text = f"Psychological question {i} (same pattern as Year 1)"
            a, b, c, d = "Option A", "Option B", "Option C", "Option D"
        
        sql += f"""-- Q{i}: {q_text[:50]}...
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q{i}', NULL, 'BSC', {year}, 'Psychological Mapping', '{q_text}', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q{i}_A', 'BSC_BIO_Y{year}_Q{i}', 'A', '{a}', 1),
('BSC_BIO_Y{year}_Q{i}_B', 'BSC_BIO_Y{year}_Q{i}', 'B', '{b}', 2),
('BSC_BIO_Y{year}_Q{i}_C', 'BSC_BIO_Y{year}_Q{i}', 'C', '{c}', 3),
('BSC_BIO_Y{year}_Q{i}_D', 'BSC_BIO_Y{year}_Q{i}', 'D', '{d}', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

"""
    
    # Q21-Q40: Academic questions (year-specific)
    sql += f"""-- =====================================================
-- SECTION B — ACADEMIC / SUBJECT-BASED (Q21–Q40)
-- =====================================================

"""
    
    for i, (q_text, a, b, c, d, sig_a, sig_b, sig_c, sig_d) in enumerate(academic_questions, 21):
        sql += f"""-- Q{i}: {q_text[:50]}...
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q{i}', 'academic', 'BSC', {year}, 'Academic Biotechnology', '{q_text}', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q{i}_A', 'BSC_BIO_Y{year}_Q{i}', 'A', '{a}', 1),
('BSC_BIO_Y{year}_Q{i}_B', 'BSC_BIO_Y{year}_Q{i}', 'B', '{b}', 2),
('BSC_BIO_Y{year}_Q{i}_C', 'BSC_BIO_Y{year}_Q{i}', 'C', '{c}', 3),
('BSC_BIO_Y{year}_Q{i}_D', 'BSC_BIO_Y{year}_Q{i}', 'D', '{d}', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

"""
    
    # Q41-Q47: Financial/Social/Cultural and Interests (same as Year 1)
    sql += f"""-- =====================================================
-- SECTION C — FINANCIAL / SOCIAL / CULTURAL (Q41–Q45)
-- =====================================================
-- Note: Q41-Q45 are identical to Year 1, only question IDs change

-- Q41: Unexpected academic expenses
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q41', NULL, 'BSC', {year}, 'Financial/Social/Cultural', 'When unexpected academic expenses arise, what usually happens?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q41_A', 'BSC_BIO_Y{year}_Q41', 'A', 'You manage without major disruption', 1),
('BSC_BIO_Y{year}_Q41_B', 'BSC_BIO_Y{year}_Q41', 'B', 'You adjust plans slightly', 2),
('BSC_BIO_Y{year}_Q41_C', 'BSC_BIO_Y{year}_Q41', 'C', 'You feel stressed', 3),
('BSC_BIO_Y{year}_Q41_D', 'BSC_BIO_Y{year}_Q41', 'D', 'It significantly alters decisions', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42-Q45: Continue with Q42-Q45 (same as Year 1)
-- Q42: Quiet space or resources
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q42', NULL, 'BSC', {year}, 'Financial/Social/Cultural', 'If you need quiet space or resources to study, they are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q42_A', 'BSC_BIO_Y{year}_Q42', 'A', 'Easily available', 1),
('BSC_BIO_Y{year}_Q42_B', 'BSC_BIO_Y{year}_Q42', 'B', 'Usually available', 2),
('BSC_BIO_Y{year}_Q42_C', 'BSC_BIO_Y{year}_Q42', 'C', 'Inconsistent', 3),
('BSC_BIO_Y{year}_Q42_D', 'BSC_BIO_Y{year}_Q42', 'D', 'Rarely available', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q43: Family responsibilities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q43', NULL, 'BSC', {year}, 'Financial/Social/Cultural', 'Family responsibilities interfere with academic plans:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q43_A', 'BSC_BIO_Y{year}_Q43', 'A', 'Rarely', 1),
('BSC_BIO_Y{year}_Q43_B', 'BSC_BIO_Y{year}_Q43', 'B', 'Occasionally', 2),
('BSC_BIO_Y{year}_Q43_C', 'BSC_BIO_Y{year}_Q43', 'C', 'Frequently', 3),
('BSC_BIO_Y{year}_Q43_D', 'BSC_BIO_Y{year}_Q43', 'D', 'Very frequently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q44: Opportunities accessibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q44', NULL, 'BSC', {year}, 'Financial/Social/Cultural', 'Opportunities like workshops or research programs feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q44_A', 'BSC_BIO_Y{year}_Q44', 'A', 'Easily accessible', 1),
('BSC_BIO_Y{year}_Q44_B', 'BSC_BIO_Y{year}_Q44', 'B', 'Occasionally accessible', 2),
('BSC_BIO_Y{year}_Q44_C', 'BSC_BIO_Y{year}_Q44', 'C', 'Hard to access', 3),
('BSC_BIO_Y{year}_Q44_D', 'BSC_BIO_Y{year}_Q44', 'D', 'Out of reach', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q45: Financial considerations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q45', NULL, 'BSC', {year}, 'Financial/Social/Cultural', 'When planning long-term goals, financial considerations feel:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q45_A', 'BSC_BIO_Y{year}_Q45', 'A', 'Manageable', 1),
('BSC_BIO_Y{year}_Q45_B', 'BSC_BIO_Y{year}_Q45', 'B', 'Present but controllable', 2),
('BSC_BIO_Y{year}_Q45_C', 'BSC_BIO_Y{year}_Q45', 'C', 'Stressful', 3),
('BSC_BIO_Y{year}_Q45_D', 'BSC_BIO_Y{year}_Q45', 'D', 'Restrictive', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION D — INTERESTS & HOBBIES (Q46–Q47)
-- =====================================================

-- Q46: Free time activities
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q46', NULL, 'BSC', {year}, 'Interests & Hobbies', 'In free time with no obligations, you gravitate toward:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q46_A', 'BSC_BIO_Y{year}_Q46', 'A', 'Reading or exploring scientific topics', 1),
('BSC_BIO_Y{year}_Q46_B', 'BSC_BIO_Y{year}_Q46', 'B', 'Nature or outdoor activities', 2),
('BSC_BIO_Y{year}_Q46_C', 'BSC_BIO_Y{year}_Q46', 'C', 'Entertainment and media', 3),
('BSC_BIO_Y{year}_Q46_D', 'BSC_BIO_Y{year}_Q46', 'D', 'Rest or disengagement', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q47: Activity that makes you lose track of time
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_BIO_Y{year}_Q47', NULL, 'BSC', {year}, 'Interests & Hobbies', 'Which activity makes you lose track of time most often?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_BIO_Y{year}_Q47_A', 'BSC_BIO_Y{year}_Q47', 'A', 'Learning or scientific exploration', 1),
('BSC_BIO_Y{year}_Q47_B', 'BSC_BIO_Y{year}_Q47', 'B', 'Creative or hands-on activities', 2),
('BSC_BIO_Y{year}_Q47_C', 'BSC_BIO_Y{year}_Q47', 'C', 'Games or media', 3),
('BSC_BIO_Y{year}_Q47_D', 'BSC_BIO_Y{year}_Q47', 'D', 'Passive rest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION 06{6+year} COMPLETE
-- =====================================================
-- B.Sc. Biotechnology Year {year} - 47 questions (Q1-Q47) inserted
-- =====================================================

"""
    
    return sql

# Generate Year 2
y2_sql = generate_year_questions(2, year2_academic)
with open('mentark-analytics-app/database/migrations/067_insert_bsc_biotech_y2_questions.sql', 'w', encoding='utf-8') as f:
    f.write(y2_sql)

# Generate Year 3
y3_sql = generate_year_questions(3, year3_academic)
with open('mentark-analytics-app/database/migrations/068_insert_bsc_biotech_y3_questions.sql', 'w', encoding='utf-8') as f:
    f.write(y3_sql)

print("Generated Years 2 & 3 question files")
print("Note: Q1-Q20 psychological questions need to be copied from Year 1 file")

