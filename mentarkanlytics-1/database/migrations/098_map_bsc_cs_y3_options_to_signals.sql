-- =====================================================
-- MIGRATION 098: Map B.Sc. Computer Science Year 3 Enhanced Options to Signals
-- Maps all 50 enhanced questions' options to CS Year 3-specific signals
-- =====================================================
-- 
-- This migration maps the 50 Year 3 questions (from migration 096) to the 58 signals (from migration 097)
-- Uses the option_signal_map table with signal_id as UUID reference
-- =====================================================

-- =====================================================
-- SECTION 1: PLACEMENT READINESS (Q1-Q7)
-- =====================================================

-- Q1: Which interview preparation activities are you actively doing? (Multi-select, max 3)
-- Option A: Solving LeetCode/HackerRank problems daily
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Practicing system design problems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Mock interviews with peers/seniors
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Reviewing data structures and algorithms
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Building projects for portfolio
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_E', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Preparing behavioral interview answers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_F', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_F', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option G: Not actively preparing yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_G', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_prep_activities'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q1_G', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q2: How many coding problems have you solved on platforms like LeetCode?
-- Option A: 500+ problems solved
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: 200-499 problems solved
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: 100-199 problems solved
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: 50-99 problems solved
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_D', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_D', id, 0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Less than 50 problems solved
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_E', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_E', id, 0.1, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_leetcode_activity_level'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Haven't started yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_F', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_problems_solved'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q2_F', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q3: How comfortable are you with system design questions?
-- Option A: Very comfortable - can design complex systems
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat comfortable - can handle basic designs
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Learning - still building understanding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not comfortable - need significant preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q3_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q4: How would you rate your coding interview readiness?
-- Option A: Ready - confident I can handle most interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Getting ready - need a few more months
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Needs preparation - significant work needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_C', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not ready - just starting preparation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q4_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q5: What are your biggest concerns about placement interviews? (Multi-select, max 2)
-- Option A: Not solving problems fast enough
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_A', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: System design questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_B', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_system_design_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Behavioral/HR rounds
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Competition from other candidates
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_D', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Lack of projects/portfolio
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_E', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_E', id, -0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Not having enough time to prepare
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_concerns'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q5_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q6: How many mock interviews have you done?
-- Option A: 20+ mock interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: 10-19 mock interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: 5-9 mock interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: 1-4 mock interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: None yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q6_E', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mock_interview_count'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q7: How strong is your project portfolio/GitHub profile?
-- Option A: Very strong - multiple impressive projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Good - have some solid projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate - a few basic projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - need to build more projects
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q7_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 2: JOB SEARCH STRATEGY (Q8-Q13)
-- =====================================================

-- Q8: Which types of companies are you targeting? (Multi-select, max 2)
-- Option A: FAANG/MAANG (Meta, Amazon, Apple, Netflix, Google, Microsoft)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Product companies (Flipkart, Swiggy, Razorpay, Zomato)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Mid-tier tech companies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Startups (early-stage, high growth)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_D', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Service companies (TCS, Infosys, Wipro)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_E', id, 0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Open to all types
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q8_F', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_company_targeting_tier'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q9: How many companies have you applied to so far?
-- Option A: 50+ applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: 20-49 applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: 10-19 applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: 5-9 applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_D', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Less than 5 applications
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_E', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Haven't started applying yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q9_F', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_application_volume'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q10: How active are you in networking for placements?
-- Option A: Very active - regularly reaching out and building connections
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately active - some networking efforts
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Occasionally - minimal networking
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not active - relying on campus placements only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q10_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_off_campus_vs_campus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q11: How would you rate your resume quality?
-- Option A: Excellent - reviewed by multiple people, optimized
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Good - reviewed and improved
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Average - needs some improvements
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Needs significant work
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q11_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_resume_quality'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q12: What is your primary job search strategy? (Multi-select, max 2)
-- Option A: Campus placements (primary focus)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_off_campus_vs_campus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Off-campus applications (LinkedIn, job portals)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_B', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_off_campus_vs_campus'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Referrals from seniors/alumni
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_networking_activity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Internship conversion (convert current internship)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Competitive programming (contests, rankings)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_E', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Open source contributions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_F', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_search_strategy'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q12_F', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_portfolio_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q13: How confident are you about getting a job offer?
-- Option A: Very confident - expecting multiple offers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Confident - expecting at least one offer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately confident - hopeful but uncertain
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not very confident - worried about placement
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q13_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 3: INTERVIEW PERFORMANCE (Q14-Q19)
-- =====================================================

-- Q14: How have your coding interview rounds gone so far? (Multi-select, max 2)
-- Option A: Cleared most coding rounds successfully
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Mixed results - some cleared, some failed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_B', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Struggling - not clearing coding rounds
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't had coding interviews yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Time management issues during interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_E', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_E', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Nervousness affecting performance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q14_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q15: How comfortable are you with behavioral/HR interview rounds?
-- Option A: Very comfortable - well prepared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat comfortable - need more practice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncomfortable - struggle with behavioral questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't had behavioral rounds yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q15_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_behavioral_interview_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q16: What is your biggest weakness in interviews? (Multi-select, max 2)
-- Option A: Not solving problems fast enough
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_A', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_round_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Communication and explaining approach
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Nervousness and anxiety
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Lack of confidence in solutions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not asking clarifying questions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_E', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Time management during interviews
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q16_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_weaknesses'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q17: How many interview rounds have you cleared so far?
-- Option A: 5+ complete processes cleared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: 3-4 complete processes cleared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: 1-2 complete processes cleared
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Cleared some rounds but not complete process
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Haven't cleared any rounds yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q17_E', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_interview_rounds_cleared'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q18: How do you handle rejection from companies?
-- Option A: Learn from it and improve - very resilient
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Feel disappointed but move on quickly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: It affects my confidence significantly
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't faced rejection yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q18_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_rejection_resilience'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q19: How would you rate your overall interview performance?
-- Option A: Excellent - performing very well
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Good - performing reasonably well
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Average - need to improve
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Below average - significant improvement needed
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Haven't had enough interviews to assess
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q19_E', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_overall_interview_performance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 4: OFFER EVALUATION (Q20-Q25)
-- =====================================================

-- Q20: What is your minimum acceptable salary expectation?
-- Option A: ₹20+ LPA
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: ₹15-19 LPA
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: ₹10-14 LPA
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: ₹6-9 LPA
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_D', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: ₹3-5 LPA (any job is fine)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_E', id, 0.2, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Flexible - depends on company and role
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q20_F', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_minimum'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q21: What factors matter most to you in a job offer? (Multi-select, max 3)
-- Option A: Salary and compensation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Company brand and reputation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Location (city preference)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Role and work type (backend, frontend, full-stack)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Learning and growth opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_E', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Work-life balance
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_F', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option G: Job security and stability
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q21_G', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_factors_priority'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q22: How comfortable are you with salary negotiation?
-- Option A: Very comfortable - will negotiate confidently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat comfortable - will try to negotiate
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncomfortable - prefer to accept what's offered
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Haven't thought about it yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q22_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_negotiation_comfort'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q23: Have you received any job offers so far?
-- Option A: Yes, multiple offers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, one offer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: No offers yet, but in process
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No offers yet, haven't reached offer stage
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q23_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_job_offers_received'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q24: If you have offers, what is your decision-making process? (Multi-select, max 2)
-- Option A: Compare salary and compensation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Compare company brand and reputation
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Compare role and growth opportunities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Seek advice from seniors/family
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_D', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Accept the first reasonable offer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_E', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_E', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Wait for better offers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q24_F', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_offer_decision_process'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q25: How important is company location to you?
-- Option A: Very important - have specific city preferences
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat important - prefer certain cities
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not very important - flexible on location
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Open to any location
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q25_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_location_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 5: FINANCIAL DECISIONS (Q26-Q31)
-- =====================================================

-- Q26: How much financial pressure are you under to get a job?
-- Option A: Very high - urgent need to start earning
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_A', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: High - need to start earning soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate - some financial pressure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low - can wait for right opportunity
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q26_D', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q27: Do you have education loans to repay?
-- Option A: Yes, significant loan burden
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, moderate loan amount
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Yes, small loan amount
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_C', id, 0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: No education loans
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q27_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_education_loan_burden'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q28: What are your family's expectations regarding your job? (Multi-select, max 2)
-- Option A: High salary expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_A', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Get a job quickly (any job)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Join a reputed company
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Supportive - whatever makes me happy
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: No specific expectations
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q28_E', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_family_job_expectations'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q29: How urgent is your need for financial independence?
-- Option A: Very urgent - need to support family
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_A', id, 0.9, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_pressure_placement'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Urgent - want to be independent soon
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate - can wait a bit
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not urgent - family can support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q29_D', id, 0.1, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_financial_independence_urgency'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q30: How realistic are your salary expectations?
-- Option A: Very realistic - based on research and market data
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat realistic - may need adjustment
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Unrealistic - expectations too high
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Unrealistic - expectations too low
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_D', id, -0.5, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not sure - haven't researched much
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q30_E', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_expectation_realism'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q31: Would you accept a lower salary for a better company/role?
-- Option A: Yes, definitely - brand matters more
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Maybe - depends on the difference
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_B', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: No - salary is most important
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not sure - need to evaluate case by case
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q31_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_salary_vs_brand_tradeoff'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 6: CAREER COMMITMENT (Q32-Q37)
-- =====================================================

-- Q32: How committed are you to a career in software engineering/tech?
-- Option A: Very committed - this is my career path
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_A', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Committed - but open to other options
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderately committed - exploring alternatives
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_C', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not very committed - considering other fields
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q32_D', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q33: Are you still considering M.Tech/PhD instead of a job? (Multi-select, max 2)
-- Option A: Yes, actively preparing for GATE/M.Tech
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Yes, considering but not decided
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: No, focused on job only
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Will decide based on placement results
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_D', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Considering both - job first, M.Tech later
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q33_E', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q34: How clear are you about your final specialization choice?
-- Option A: Very clear - know exactly what I want
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear - narrowed to 2-3 areas
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Uncertain - still exploring
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Open to any specialization
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q34_D', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q35: Are you considering pivoting to a different field?
-- Option A: Yes, actively considering other fields
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_A', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Maybe - if tech doesn't work out
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_B', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: No - committed to tech
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_C', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q35_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q36: How satisfied are you with your B.Sc CS journey so far?
-- Option A: Very satisfied - made the right choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Satisfied - mostly happy with the choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Neutral - mixed feelings
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_C', id, 0, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Unsatisfied - wish I had chosen differently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_bsc_cs_satisfaction'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q36_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_pivot_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q37: What is your long-term career vision? (Multi-select, max 2)
-- Option A: Senior engineer/tech lead in product companies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_tech_career_commitment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Startup founder/entrepreneur
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Research scientist/PhD in CS
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_C', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_mtech_consideration'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Manager/leadership roles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Freelancer/consultant
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_E', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Not sure yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q37_F', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_long_term_career_vision'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 7: SPECIALIZATION FINALIZATION (Q38-Q43)
-- =====================================================

-- Q38: Which specialization area are you most likely to pursue? (Multi-select, max 2)
-- Option A: Systems & Software Engineering (Backend, Distributed Systems)
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: AI/ML & Data Science
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_B', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Web & Mobile Development
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_C', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Cybersecurity & Security Engineering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_D', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: DevOps & Cloud Engineering
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_E', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Not decided yet
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_F', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q38_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q39: How confident are you in your specialization choice?
-- Option A: Very confident - sure about my choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Confident - but open to adjustments
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat confident - may change
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not confident - still deciding
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q39_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_clarity_final'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q40: What influenced your specialization choice? (Multi-select, max 2)
-- Option A: Personal interest and passion
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_A', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Job market demand and salary
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Academic performance in that area
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Projects and hands-on experience
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_D', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_D', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Advice from seniors/mentors
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_E', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Trending technology
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q40_F', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_choice_factors'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q41: How well do your skills align with your specialization choice?
-- Option A: Very well aligned - strong skills in that area
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately aligned - decent skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Somewhat aligned - need to build more skills
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not well aligned - significant skill gap
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_skills_specialization_alignment'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q41_D', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q42: Are you open to changing your specialization after starting work?
-- Option A: Yes, very open to switching
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Maybe - if opportunity arises
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: No - committed to my choice
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_C', id, -0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_C', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_confidence'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not sure
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q42_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_flexibility'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q43: How important is specialization alignment in your job search?
-- Option A: Very important - will only apply to matching roles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Important - prefer matching roles
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not very important - open to any tech role
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_C', id, 0.3, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not important - any job is fine
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q43_D', id, 0, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_specialization_job_alignment_importance'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- SECTION 8: DECISION ANXIETY (Q44-Q50)
-- =====================================================

-- Q44: How anxious are you about placement season?
-- Option A: Very anxious - constantly worried
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Moderately anxious - some worry
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Mildly anxious - occasional concern
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not very anxious - confident
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q44_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q45: How much do you compare yourself with peers during placements? (Multi-select, max 2)
-- Option A: Constantly comparing - affects my confidence
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_A', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Sometimes comparing - some impact
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Rarely comparing - focus on my own journey
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Not comparing at all
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Comparison motivates me to do better
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_E', id, -0.3, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Comparison makes me feel demotivated
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q45_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q46: How much time pressure do you feel for placements?
-- Option A: Very high pressure - running out of time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_A', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: High pressure - need to prepare faster
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_B', id, 0.8, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate pressure - manageable timeline
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_C', id, 0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Low pressure - have enough time
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q46_D', id, 0.2, 0.8, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_time_pressure'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q47: What is your biggest worry about placements? (Multi-select, max 2)
-- Option A: Not getting any job offer
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_A', id, 0.9, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_A', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Getting low salary offers
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_B', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Not getting offers from desired companies
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_C', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Competition from other candidates
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_D', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_D', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_peer_comparison_impact'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option E: Not being prepared enough
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_E', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_E', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_coding_interview_readiness'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option F: Making wrong career decisions
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_F', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_worries'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q47_F', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q48: How strong is your support system during placements?
-- Option A: Very strong - excellent support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_A', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Strong - good support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_B', id, 0.7, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Moderate - some support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_C', id, 0.4, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Weak - limited support
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_D', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_support_system_strength'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q48_D', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q49: How clear are you about your placement goals?
-- Option A: Very clear - have specific goals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_A', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Somewhat clear - general goals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Unclear - still figuring out
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_C', id, -0.5, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_C', id, 0.6, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Very unclear - no specific goals
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_goals_clarity'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q49_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Q50: How do you handle decision paralysis when choosing between offers?
-- Option A: Make decisions quickly and confidently
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_A', id, 1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option B: Take time but eventually decide
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_B', id, 0.6, 0.9, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option C: Struggle with decisions - need help
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_C', id, -0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_C', id, 0.7, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- Option D: Avoid making decisions - procrastinate
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_D', id, -1, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_decision_paralysis_handling'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;
INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)
SELECT 'BSC_CS_Y3_Q50_D', id, 0.8, 1.0, 1 FROM signal_definitions WHERE signal_name = 'bsc_cs_y3_placement_anxiety'
ON CONFLICT (option_id, signal_id, version) DO NOTHING;

-- =====================================================
-- MIGRATION COMPLETE
-- Total: 50 questions (Q1-Q50) mapped to 58 signals
-- All sections completed: Placement Readiness, Job Search Strategy, Interview Performance, Offer Evaluation, Financial Decisions, Career Commitment, Specialization Finalization, Decision Anxiety
-- =====================================================

