-- =====================================================
-- MIGRATION 095: Map B.Sc. Computer Science Year 2 Enhanced Options to Signals
-- Maps all 42 enhanced questions' options to CS Year 2-specific signals
-- =====================================================
-- 
-- This migration maps the 42 Year 2 questions (from migration 093) to the 47 signals (from migration 094)
-- Uses the option_signal_map table with signal_id as UUID reference
-- =====================================================

-- =====================================================
-- SECTION 1: SPECIALIZATION DISCOVERY (Q1-Q7)
-- =====================================================

-- Q1: Which CS courses make you lose track of time? (Multi-select, max 2)
-- Option A: Operating Systems & Computer Architecture
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Data Structures & Algorithms
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Machine Learning / Artificial Intelligence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Web Development / Databases
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Computer Networks / Cybersecurity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_E', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Theory of Computation / Discrete Math
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_F', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_F', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option G: None really - I'm just getting through them
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_G', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q1_G', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: Systems Software vs AI/ML preference
-- Option A: Systems Software - I love understanding how systems work
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: AI/ML - I'm fascinated by intelligent systems and data
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_B', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Both equally - I enjoy both domains
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_ai_ml_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Neither - I prefer other areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q2_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: Web/Mobile vs Data Science preference
-- Option A: Web/Mobile Development - I like building visible products
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Data Science - I enjoy extracting insights from data
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_B', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Both - depending on the project
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_web_mobile_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_science_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Neither is my primary interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q3_D', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: Security vs Theory preference
-- Option A: Security/Cybersecurity - protecting systems excites me
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Theory/Research - I love deep algorithmic thinking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_B', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Both areas seem interesting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_security_cybersecurity_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Neither - I prefer applied/practical areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q4_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: Specialization clarity
-- Option A: Very clear - I know exactly what I want to focus on
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear - narrowed down to 2-3 areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain - still exploring different areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not clear at all - everything seems equally interesting or uninteresting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q5_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: Depth vs Breadth preference
-- Option A: Deep dive into specific areas - master one domain thoroughly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Broad overview - explore multiple areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_B', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Balance of depth and breadth
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Whatever is required for exams
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_depth_vs_breadth_preference'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q6_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: Industry application vs Academic research
-- Option A: Industry-focused - I want to build products and solve real problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_A', id, -0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Research-focused - I want to explore new algorithms and theories
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Applied research - combining both industry and research
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_theory_research_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Uncertain - still figuring it out
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q7_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_specialization_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: ADVANCED FOUNDATIONS (Q8-Q13)
-- =====================================================

-- Q8: Advanced algorithms comfort
-- Option A: Very comfortable - I can solve complex problems independently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately comfortable - I can solve with some help/reference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat comfortable - I understand concepts but struggle with implementation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not comfortable - I find advanced algorithms very challenging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q8_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_advanced_algorithm_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: Data structures depth
-- Option A: Strong - I understand when and how to use each structure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Good - I understand most but need to review some
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Basic - I understand simpler structures well
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - I struggle with advanced structures
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q9_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_data_structure_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: System design understanding
-- Option A: Strong - I can design scalable systems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate - I understand basic concepts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Basic - I've heard of these but not deeply
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - I haven't explored system design yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q10_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_system_design_understanding'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: Mathematical foundations
-- Option A: Strong - math helps me understand CS concepts deeply
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Adequate - I can handle most CS math requirements
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Basic - I struggle with some mathematical concepts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - math is a major challenge for me
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q11_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_mathematical_foundation_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: Database design understanding
-- Option A: Strong - I can design efficient database schemas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate - I understand basics of database design
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Basic - I know SQL but not deep design principles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - databases are challenging for me
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q12_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_database_design_mastery'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: OS and Architecture depth
-- Option A: Strong - I understand how systems work at a low level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_systems_software_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate - I understand key concepts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Basic - I know some concepts but struggle with details
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - systems concepts are very challenging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q13_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_os_architecture_depth'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: RESEARCH & ACADEMIC PATH (Q14-Q19)
-- =====================================================

-- Q14: Open source contribution
-- Option A: Yes, I have made contributions (PRs, issues, documentation)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: I have explored open source but not contributed yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_B', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: I plan to but haven't started
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_C', id, 0.1, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested in open source
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q14_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_open_source_contribution'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: Academic paper reading frequency
-- Option A: Regularly - weekly or more
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally - monthly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely - only when required
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Never - I don't read research papers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q15_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_paper_reading'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: GitHub activity level
-- Option A: Very active - regular commits, multiple projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately active - some projects, occasional commits
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Minimal - only for assignments/coursework
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No GitHub activity - I don't use it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q16_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_github_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: Interest in M.Tech/PhD
-- Option A: Very interested - definitely planning for higher studies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat interested - considering it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not very interested - prefer industry/job
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_C', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_applied_industry_affinity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested at all - want to start working after B.Sc
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q17_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: Technical writing comfort
-- Option A: Very comfortable - I enjoy writing technical content
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately comfortable - I can write when needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat uncomfortable - I find writing challenging
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very uncomfortable - I avoid technical writing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q18_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_technical_writing_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: Research project experience
-- Option A: Yes, I have worked on research projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: I am interested and plan to start
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_B', id, 0.5, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: I am somewhat interested but uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_C', id, 0.2, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not interested in research projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q19_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_research_project_experience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: SKILL BUILDING MOMENTUM (Q20-Q26)
-- =====================================================

-- Q20: Framework/library learning activity
-- Option A: Very actively - regularly learning new technologies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately - learning when needed for projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Occasionally - only for coursework/assignments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not actively - focus on core concepts only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q20_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_framework_library_learning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: Competitive programming participation (Multi-select, max 2)
-- Option A: LeetCode / HackerRank regularly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_leetcode_hackerrank_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: CodeChef / CodeForces contests
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: College coding competitions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: I practice occasionally but not regularly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: I don't do competitive programming
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q21_E', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: Personal project/portfolio building
-- Option A: Regularly - multiple projects ongoing
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally - a few projects per semester
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely - only when required
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not building personal projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q22_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_portfolio_project_building'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Internship pursuit activity
-- Option A: Very actively - applying to multiple companies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately - applying to some opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Planning to but haven't started yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_C', id, 0.2, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not pursuing internships currently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q23_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_internship_tech_company_pursuit'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: Self-learning outside coursework
-- Option A: Significant time - 10+ hours per week
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate time - 5-10 hours per week
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Minimal time - 1-5 hours per week
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very little - only coursework
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q24_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_self_learning_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: Skill investment level
-- Option A: High investment - buying courses, spending significant time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate investment - some free resources, regular practice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low investment - occasional free resources
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Minimal investment - only free resources when needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q25_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_skill_investment_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q26: Collaboration on tech projects
-- Option A: Regularly - actively participate in collaborative projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally - join projects when opportunity arises
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely - mostly work individually
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Never - I prefer working alone
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q26_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_collaboration_tech_projects'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: TRAJECTORY & COMMITMENT (Q27-Q32)
-- =====================================================

-- Q27: Academic performance satisfaction
-- Option A: Very satisfied - performing well
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately satisfied - doing okay
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat dissatisfied - could be better
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very dissatisfied - struggling
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_performance_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q27_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: CS commitment level
-- Option A: Very committed - CS is definitely my path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Committed - but open to exploring related fields
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain - questioning if CS is right for me
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_C', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not committed - considering switching fields
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q28_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: Pivot consideration
-- Option A: No, never considered it - CS is right for me
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Briefly considered but decided against it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Sometimes think about it but haven't acted
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Actively considering pivoting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_pivot_consideration_cs'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q29_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_cs_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: Imposter syndrome impact
-- Option A: Not at all - I feel confident in my abilities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Occasionally - but I manage it well
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_B', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Frequently - it affects my confidence and learning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Constantly - it's a major challenge
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q30_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_imposter_syndrome_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Career uncertainty level
-- Option A: Very clear - I know what I want to do
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear - have a general direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain - exploring options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very uncertain - no clear direction
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q31_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_career_uncertainty'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q32: Academic engagement trend
-- Option A: More engaged - increased interest and effort
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Similar - maintained same level
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_B', id, 0, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Less engaged - decreased interest
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Much less engaged - significant drop
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q32_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_academic_disengagement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: COMPETITIVE POSITIONING (Q33-Q38)
-- =====================================================

-- Q33: GPA/competitive standing
-- Option A: Top 10% - among the best
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Top 25% - above average
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Top 50% - average
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Below 50% - below average
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q33_D', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_gpa_competitive_standing'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: Competitive programming ranking
-- Option A: Strong - consistently rank well
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate - average performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Improving - getting better over time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_C', id, 0.4, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not participating / Just starting
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q34_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_competitive_programming_ranking'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Coding interview readiness
-- Option A: Very ready - confident in my preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately ready - need some more practice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not very ready - need significant preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not ready at all - haven't prepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q35_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: Target company tier
-- Option A: FAANG / Top tech companies (Google, Microsoft, Amazon, etc.)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Mid-size tech companies / startups
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Any tech company - just want to get experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't thought about it yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q36_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: Strategic planning for placements
-- Option A: Very strategic - clear plan and timeline
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately strategic - some planning done
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Basic planning - thinking about it
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No strategic planning yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q37_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_strategic_planning'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q38: Stress resilience in competitive environments
-- Option A: Very well - I thrive under pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_A', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately well - manageable stress
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Struggle - stress affects my performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Poorly - high stress, very anxious
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q38_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_stress_resilience_competitive'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: FINANCIAL & CAREER DECISION (Q39-Q42)
-- =====================================================

-- Q39: Financial pressure level
-- Option A: High pressure - need to earn soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderate pressure - want financial independence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Low pressure - family supportive
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No pressure - can focus on studies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q39_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: Family expectations
-- Option A: Get a job immediately - start earning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_A', id, -0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Do M.Tech - support higher education
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_B', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_interest'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: My choice - they'll support whatever I decide
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_C', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Unclear - they haven't said specifically
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q40_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_family_job_expectation'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: Higher studies financial feasibility
-- Option A: Very feasible - family can support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Feasible with loan/scholarship
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Challenging - would need significant financial planning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not feasible - need to start earning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_higher_studies_financial_feasibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q41_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Tech salary expectations
-- Option A: ₹15-25 LPA or more (FAANG/top companies)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_A', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_top_tier_company_targeting'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: ₹8-15 LPA (mid-size companies)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: ₹4-8 LPA (any tech job to start)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't thought about salary expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y2_Q42_D', id, 0, 0.7, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y2_tech_salary_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- Total: 42 questions (Q1-Q42) mapped to 47 signals
-- All sections completed: Specialization, Advanced Foundations, Research, Skills, Trajectory, Competitive, Financial
-- =====================================================

