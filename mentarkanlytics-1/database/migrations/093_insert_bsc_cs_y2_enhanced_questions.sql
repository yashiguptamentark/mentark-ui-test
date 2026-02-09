-- =====================================================
-- MIGRATION 093: Insert B.Sc. Computer Science Year 2 Enhanced Questions
-- B.Sc. CS Year 2 - 42 Questions (Q1-Q42)
-- =====================================================
-- 
-- This migration creates enhanced questions for Year 2
-- Focus: Specialization Discovery, Advanced Foundations, Research Readiness, Competitive Positioning
-- Date: 2026-01-27
-- Total Questions: 42 (with multi-select where appropriate)
-- Sections: 7 (Specialization, Advanced Foundations, Research, Skills, Trajectory, Competitive, Financial)
-- =====================================================

-- =====================================================
-- STEP 1: DELETE EXISTING B.Sc. CS YEAR 2 QUESTIONS (if any)
-- =====================================================

DELETE FROM option_signal_map WHERE option_id LIKE 'BSC_CS_Y2_Q%';
DELETE FROM question_options WHERE question_id LIKE 'BSC_CS_Y2_Q%';
DELETE FROM questions WHERE question_id LIKE 'BSC_CS_Y2_Q%' AND branch = 'BSC' AND year = 2;

-- =====================================================
-- SECTION 1: SPECIALIZATION DISCOVERY (Q1-Q7)
-- =====================================================

-- Q1: Which CS courses make you lose track of time? (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q1', 'academic', 'BSC', 2, 'Specialization Discovery', 'Among the courses you''re studying this year, which ones make you lose track of time? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q1_A', 'BSC_CS_Y2_Q1', 'A', 'Operating Systems & Computer Architecture', 1),
('BSC_CS_Y2_Q1_B', 'BSC_CS_Y2_Q1', 'B', 'Data Structures & Algorithms', 2),
('BSC_CS_Y2_Q1_C', 'BSC_CS_Y2_Q1', 'C', 'Machine Learning / Artificial Intelligence', 3),
('BSC_CS_Y2_Q1_D', 'BSC_CS_Y2_Q1', 'D', 'Web Development / Databases', 4),
('BSC_CS_Y2_Q1_E', 'BSC_CS_Y2_Q1', 'E', 'Computer Networks / Cybersecurity', 5),
('BSC_CS_Y2_Q1_F', 'BSC_CS_Y2_Q1', 'F', 'Theory of Computation / Discrete Math', 6),
('BSC_CS_Y2_Q1_G', 'BSC_CS_Y2_Q1', 'G', 'None really - I''m just getting through them', 7)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q2: Systems Software vs AI/ML preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q2', 'academic', 'BSC', 2, 'Specialization Discovery', 'If you had to choose between deep-diving into Systems Software (OS, Networks, Distributed Systems) OR AI/ML (Machine Learning, Neural Networks, Data Science), which excites you more?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q2_A', 'BSC_CS_Y2_Q2', 'A', 'Systems Software - I love understanding how systems work', 1),
('BSC_CS_Y2_Q2_B', 'BSC_CS_Y2_Q2', 'B', 'AI/ML - I''m fascinated by intelligent systems and data', 2),
('BSC_CS_Y2_Q2_C', 'BSC_CS_Y2_Q2', 'C', 'Both equally - I enjoy both domains', 3),
('BSC_CS_Y2_Q2_D', 'BSC_CS_Y2_Q2', 'D', 'Neither - I prefer other areas', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q3: Web/Mobile vs Data Science preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q3', 'academic', 'BSC', 2, 'Specialization Discovery', 'Web/Mobile Development (building apps, websites) vs Data Science (analyzing data, building models) - which draws you more?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q3_A', 'BSC_CS_Y2_Q3', 'A', 'Web/Mobile Development - I like building visible products', 1),
('BSC_CS_Y2_Q3_B', 'BSC_CS_Y2_Q3', 'B', 'Data Science - I enjoy extracting insights from data', 2),
('BSC_CS_Y2_Q3_C', 'BSC_CS_Y2_Q3', 'C', 'Both - depending on the project', 3),
('BSC_CS_Y2_Q3_D', 'BSC_CS_Y2_Q3', 'D', 'Neither is my primary interest', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q4: Security vs Theory preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q4', 'academic', 'BSC', 2, 'Specialization Discovery', 'Security/Cybersecurity (protecting systems, ethical hacking) vs Theory/Research (algorithms, complexity, formal methods) - which interests you more?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q4_A', 'BSC_CS_Y2_Q4', 'A', 'Security/Cybersecurity - protecting systems excites me', 1),
('BSC_CS_Y2_Q4_B', 'BSC_CS_Y2_Q4', 'B', 'Theory/Research - I love deep algorithmic thinking', 2),
('BSC_CS_Y2_Q4_C', 'BSC_CS_Y2_Q4', 'C', 'Both areas seem interesting', 3),
('BSC_CS_Y2_Q4_D', 'BSC_CS_Y2_Q4', 'D', 'Neither - I prefer applied/practical areas', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q5: Specialization clarity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q5', 'academic', 'BSC', 2, 'Specialization Discovery', 'How clear are you about which specific area of computer science you want to specialize in?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q5_A', 'BSC_CS_Y2_Q5', 'A', 'Very clear - I know exactly what I want to focus on', 1),
('BSC_CS_Y2_Q5_B', 'BSC_CS_Y2_Q5', 'B', 'Somewhat clear - narrowed down to 2-3 areas', 2),
('BSC_CS_Y2_Q5_C', 'BSC_CS_Y2_Q5', 'C', 'Uncertain - still exploring different areas', 3),
('BSC_CS_Y2_Q5_D', 'BSC_CS_Y2_Q5', 'D', 'Not clear at all - everything seems equally interesting or uninteresting', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q6: Depth vs Breadth preference
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q6', 'academic', 'BSC', 2, 'Specialization Discovery', 'When learning CS topics, you prefer:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q6_A', 'BSC_CS_Y2_Q6', 'A', 'Deep dive into specific areas - master one domain thoroughly', 1),
('BSC_CS_Y2_Q6_B', 'BSC_CS_Y2_Q6', 'B', 'Broad overview - explore multiple areas', 2),
('BSC_CS_Y2_Q6_C', 'BSC_CS_Y2_Q6', 'C', 'Balance of depth and breadth', 3),
('BSC_CS_Y2_Q6_D', 'BSC_CS_Y2_Q6', 'D', 'Whatever is required for exams', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q7: Industry application vs Academic research
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q7', 'academic', 'BSC', 2, 'Specialization Discovery', 'Your orientation toward computer science is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q7_A', 'BSC_CS_Y2_Q7', 'A', 'Industry-focused - I want to build products and solve real problems', 1),
('BSC_CS_Y2_Q7_B', 'BSC_CS_Y2_Q7', 'B', 'Research-focused - I want to explore new algorithms and theories', 2),
('BSC_CS_Y2_Q7_C', 'BSC_CS_Y2_Q7', 'C', 'Applied research - combining both industry and research', 3),
('BSC_CS_Y2_Q7_D', 'BSC_CS_Y2_Q7', 'D', 'Uncertain - still figuring it out', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 2: ADVANCED FOUNDATIONS (Q8-Q13)
-- =====================================================

-- Q8: Advanced algorithms comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q8', 'academic', 'BSC', 2, 'Advanced Foundations', 'How comfortable are you with advanced algorithms (dynamic programming, graph algorithms, greedy algorithms)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q8_A', 'BSC_CS_Y2_Q8', 'A', 'Very comfortable - I can solve complex problems independently', 1),
('BSC_CS_Y2_Q8_B', 'BSC_CS_Y2_Q8', 'B', 'Moderately comfortable - I can solve with some help/reference', 2),
('BSC_CS_Y2_Q8_C', 'BSC_CS_Y2_Q8', 'C', 'Somewhat comfortable - I understand concepts but struggle with implementation', 3),
('BSC_CS_Y2_Q8_D', 'BSC_CS_Y2_Q8', 'D', 'Not comfortable - I find advanced algorithms very challenging', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q9: Data structures depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q9', 'academic', 'BSC', 2, 'Advanced Foundations', 'Your understanding of advanced data structures (trees, graphs, hash tables, tries) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q9_A', 'BSC_CS_Y2_Q9', 'A', 'Strong - I understand when and how to use each structure', 1),
('BSC_CS_Y2_Q9_B', 'BSC_CS_Y2_Q9', 'B', 'Good - I understand most but need to review some', 2),
('BSC_CS_Y2_Q9_C', 'BSC_CS_Y2_Q9', 'C', 'Basic - I understand simpler structures well', 3),
('BSC_CS_Y2_Q9_D', 'BSC_CS_Y2_Q9', 'D', 'Weak - I struggle with advanced structures', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q10: System design understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q10', 'academic', 'BSC', 2, 'Advanced Foundations', 'Your understanding of system design concepts (scalability, distributed systems, load balancing) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q10_A', 'BSC_CS_Y2_Q10', 'A', 'Strong - I can design scalable systems', 1),
('BSC_CS_Y2_Q10_B', 'BSC_CS_Y2_Q10', 'B', 'Moderate - I understand basic concepts', 2),
('BSC_CS_Y2_Q10_C', 'BSC_CS_Y2_Q10', 'C', 'Basic - I''ve heard of these but not deeply', 3),
('BSC_CS_Y2_Q10_D', 'BSC_CS_Y2_Q10', 'D', 'Weak - I haven''t explored system design yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q11: Mathematical foundations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q11', 'academic', 'BSC', 2, 'Advanced Foundations', 'Your mathematical foundations for CS (discrete math, linear algebra, probability, statistics) are:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q11_A', 'BSC_CS_Y2_Q11', 'A', 'Strong - math helps me understand CS concepts deeply', 1),
('BSC_CS_Y2_Q11_B', 'BSC_CS_Y2_Q11', 'B', 'Adequate - I can handle most CS math requirements', 2),
('BSC_CS_Y2_Q11_C', 'BSC_CS_Y2_Q11', 'C', 'Basic - I struggle with some mathematical concepts', 3),
('BSC_CS_Y2_Q11_D', 'BSC_CS_Y2_Q11', 'D', 'Weak - math is a major challenge for me', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q12: Database design understanding
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q12', 'academic', 'BSC', 2, 'Advanced Foundations', 'Your understanding of database design and optimization (normalization, indexing, query optimization) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q12_A', 'BSC_CS_Y2_Q12', 'A', 'Strong - I can design efficient database schemas', 1),
('BSC_CS_Y2_Q12_B', 'BSC_CS_Y2_Q12', 'B', 'Moderate - I understand basics of database design', 2),
('BSC_CS_Y2_Q12_C', 'BSC_CS_Y2_Q12', 'C', 'Basic - I know SQL but not deep design principles', 3),
('BSC_CS_Y2_Q12_D', 'BSC_CS_Y2_Q12', 'D', 'Weak - databases are challenging for me', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q13: OS and Architecture depth
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q13', 'academic', 'BSC', 2, 'Advanced Foundations', 'Your understanding of operating systems and computer architecture (processes, memory management, CPU architecture) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q13_A', 'BSC_CS_Y2_Q13', 'A', 'Strong - I understand how systems work at a low level', 1),
('BSC_CS_Y2_Q13_B', 'BSC_CS_Y2_Q13', 'B', 'Moderate - I understand key concepts', 2),
('BSC_CS_Y2_Q13_C', 'BSC_CS_Y2_Q13', 'C', 'Basic - I know some concepts but struggle with details', 3),
('BSC_CS_Y2_Q13_D', 'BSC_CS_Y2_Q13', 'D', 'Weak - systems concepts are very challenging', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 3: RESEARCH & ACADEMIC PATH (Q14-Q19)
-- =====================================================

-- Q14: Open source contribution
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q14', 'academic', 'BSC', 2, 'Research & Academic Path', 'Have you contributed to open-source projects or plan to?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q14_A', 'BSC_CS_Y2_Q14', 'A', 'Yes, I have made contributions (PRs, issues, documentation)', 1),
('BSC_CS_Y2_Q14_B', 'BSC_CS_Y2_Q14', 'B', 'I have explored open source but not contributed yet', 2),
('BSC_CS_Y2_Q14_C', 'BSC_CS_Y2_Q14', 'C', 'I plan to but haven''t started', 3),
('BSC_CS_Y2_Q14_D', 'BSC_CS_Y2_Q14', 'D', 'Not interested in open source', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q15: Academic paper reading frequency
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q15', 'academic', 'BSC', 2, 'Research & Academic Path', 'How often do you read academic papers or technical blogs/research articles?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q15_A', 'BSC_CS_Y2_Q15', 'A', 'Regularly - weekly or more', 1),
('BSC_CS_Y2_Q15_B', 'BSC_CS_Y2_Q15', 'B', 'Occasionally - monthly', 2),
('BSC_CS_Y2_Q15_C', 'BSC_CS_Y2_Q15', 'C', 'Rarely - only when required', 3),
('BSC_CS_Y2_Q15_D', 'BSC_CS_Y2_Q15', 'D', 'Never - I don''t read research papers', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q16: GitHub activity level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q16', 'academic', 'BSC', 2, 'Research & Academic Path', 'Your GitHub activity level (commits, contributions, projects) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q16_A', 'BSC_CS_Y2_Q16', 'A', 'Very active - regular commits, multiple projects', 1),
('BSC_CS_Y2_Q16_B', 'BSC_CS_Y2_Q16', 'B', 'Moderately active - some projects, occasional commits', 2),
('BSC_CS_Y2_Q16_C', 'BSC_CS_Y2_Q16', 'C', 'Minimal - only for assignments/coursework', 3),
('BSC_CS_Y2_Q16_D', 'BSC_CS_Y2_Q16', 'D', 'No GitHub activity - I don''t use it', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q17: Interest in M.Tech/PhD
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q17', 'academic', 'BSC', 2, 'Research & Academic Path', 'How interested are you in pursuing M.Tech or PhD in Computer Science?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q17_A', 'BSC_CS_Y2_Q17', 'A', 'Very interested - definitely planning for higher studies', 1),
('BSC_CS_Y2_Q17_B', 'BSC_CS_Y2_Q17', 'B', 'Somewhat interested - considering it', 2),
('BSC_CS_Y2_Q17_C', 'BSC_CS_Y2_Q17', 'C', 'Not very interested - prefer industry/job', 3),
('BSC_CS_Y2_Q17_D', 'BSC_CS_Y2_Q17', 'D', 'Not interested at all - want to start working after B.Sc', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q18: Technical writing comfort
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q18', 'academic', 'BSC', 2, 'Research & Academic Path', 'Your comfort level with technical writing (documentation, blogs, research papers) is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q18_A', 'BSC_CS_Y2_Q18', 'A', 'Very comfortable - I enjoy writing technical content', 1),
('BSC_CS_Y2_Q18_B', 'BSC_CS_Y2_Q18', 'B', 'Moderately comfortable - I can write when needed', 2),
('BSC_CS_Y2_Q18_C', 'BSC_CS_Y2_Q18', 'C', 'Somewhat uncomfortable - I find writing challenging', 3),
('BSC_CS_Y2_Q18_D', 'BSC_CS_Y2_Q18', 'D', 'Very uncomfortable - I avoid technical writing', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q19: Research project experience
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q19', 'academic', 'BSC', 2, 'Research & Academic Path', 'Have you worked on or are interested in research projects?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q19_A', 'BSC_CS_Y2_Q19', 'A', 'Yes, I have worked on research projects', 1),
('BSC_CS_Y2_Q19_B', 'BSC_CS_Y2_Q19', 'B', 'I am interested and plan to start', 2),
('BSC_CS_Y2_Q19_C', 'BSC_CS_Y2_Q19', 'C', 'I am somewhat interested but uncertain', 3),
('BSC_CS_Y2_Q19_D', 'BSC_CS_Y2_Q19', 'D', 'Not interested in research projects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 4: SKILL BUILDING MOMENTUM (Q20-Q26)
-- =====================================================

-- Q20: Framework/library learning activity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q20', 'academic', 'BSC', 2, 'Skill Building Momentum', 'How actively are you learning new frameworks and libraries (React, Node.js, TensorFlow, etc.)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q20_A', 'BSC_CS_Y2_Q20', 'A', 'Very actively - regularly learning new technologies', 1),
('BSC_CS_Y2_Q20_B', 'BSC_CS_Y2_Q20', 'B', 'Moderately - learning when needed for projects', 2),
('BSC_CS_Y2_Q20_C', 'BSC_CS_Y2_Q20', 'C', 'Occasionally - only for coursework/assignments', 3),
('BSC_CS_Y2_Q20_D', 'BSC_CS_Y2_Q20', 'D', 'Not actively - focus on core concepts only', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q21: Competitive programming participation (Multi-select, max 2)
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q21', 'academic', 'BSC', 2, 'Skill Building Momentum', 'Which competitive programming activities do you participate in? (Select up to 2)', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q21_A', 'BSC_CS_Y2_Q21', 'A', 'LeetCode / HackerRank regularly', 1),
('BSC_CS_Y2_Q21_B', 'BSC_CS_Y2_Q21', 'B', 'CodeChef / CodeForces contests', 2),
('BSC_CS_Y2_Q21_C', 'BSC_CS_Y2_Q21', 'C', 'College coding competitions', 3),
('BSC_CS_Y2_Q21_D', 'BSC_CS_Y2_Q21', 'D', 'I practice occasionally but not regularly', 4),
('BSC_CS_Y2_Q21_E', 'BSC_CS_Y2_Q21', 'E', 'I don''t do competitive programming', 5)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q22: Personal project/portfolio building
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q22', 'academic', 'BSC', 2, 'Skill Building Momentum', 'How frequently do you build personal projects for your portfolio?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q22_A', 'BSC_CS_Y2_Q22', 'A', 'Regularly - multiple projects ongoing', 1),
('BSC_CS_Y2_Q22_B', 'BSC_CS_Y2_Q22', 'B', 'Occasionally - a few projects per semester', 2),
('BSC_CS_Y2_Q22_C', 'BSC_CS_Y2_Q22', 'C', 'Rarely - only when required', 3),
('BSC_CS_Y2_Q22_D', 'BSC_CS_Y2_Q22', 'D', 'Not building personal projects', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q23: Internship pursuit activity
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q23', 'academic', 'BSC', 2, 'Skill Building Momentum', 'How actively are you pursuing tech internships?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q23_A', 'BSC_CS_Y2_Q23', 'A', 'Very actively - applying to multiple companies', 1),
('BSC_CS_Y2_Q23_B', 'BSC_CS_Y2_Q23', 'B', 'Moderately - applying to some opportunities', 2),
('BSC_CS_Y2_Q23_C', 'BSC_CS_Y2_Q23', 'C', 'Planning to but haven''t started yet', 3),
('BSC_CS_Y2_Q23_D', 'BSC_CS_Y2_Q23', 'D', 'Not pursuing internships currently', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q24: Self-learning outside coursework
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q24', 'academic', 'BSC', 2, 'Skill Building Momentum', 'How much time do you spend on self-learning CS topics outside your coursework?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q24_A', 'BSC_CS_Y2_Q24', 'A', 'Significant time - 10+ hours per week', 1),
('BSC_CS_Y2_Q24_B', 'BSC_CS_Y2_Q24', 'B', 'Moderate time - 5-10 hours per week', 2),
('BSC_CS_Y2_Q24_C', 'BSC_CS_Y2_Q24', 'C', 'Minimal time - 1-5 hours per week', 3),
('BSC_CS_Y2_Q24_D', 'BSC_CS_Y2_Q24', 'D', 'Very little - only coursework', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q25: Skill investment level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q25', 'academic', 'BSC', 2, 'Skill Building Momentum', 'How much are you investing in skill development (time, money on courses, resources)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q25_A', 'BSC_CS_Y2_Q25', 'A', 'High investment - buying courses, spending significant time', 1),
('BSC_CS_Y2_Q25_B', 'BSC_CS_Y2_Q25', 'B', 'Moderate investment - some free resources, regular practice', 2),
('BSC_CS_Y2_Q25_C', 'BSC_CS_Y2_Q25', 'C', 'Low investment - occasional free resources', 3),
('BSC_CS_Y2_Q25_D', 'BSC_CS_Y2_Q25', 'D', 'Minimal investment - only free resources when needed', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q26: Collaboration on tech projects
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q26', 'academic', 'BSC', 2, 'Skill Building Momentum', 'How often do you collaborate on tech projects (team projects, hackathons, open source)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q26_A', 'BSC_CS_Y2_Q26', 'A', 'Regularly - actively participate in collaborative projects', 1),
('BSC_CS_Y2_Q26_B', 'BSC_CS_Y2_Q26', 'B', 'Occasionally - join projects when opportunity arises', 2),
('BSC_CS_Y2_Q26_C', 'BSC_CS_Y2_Q26', 'C', 'Rarely - mostly work individually', 3),
('BSC_CS_Y2_Q26_D', 'BSC_CS_Y2_Q26', 'D', 'Never - I prefer working alone', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 5: TRAJECTORY & COMMITMENT (Q27-Q32)
-- =====================================================

-- Q27: Academic performance satisfaction
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q27', 'academic', 'BSC', 2, 'Trajectory & Commitment', 'How satisfied are you with your academic performance this year?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q27_A', 'BSC_CS_Y2_Q27', 'A', 'Very satisfied - performing well', 1),
('BSC_CS_Y2_Q27_B', 'BSC_CS_Y2_Q27', 'B', 'Moderately satisfied - doing okay', 2),
('BSC_CS_Y2_Q27_C', 'BSC_CS_Y2_Q27', 'C', 'Somewhat dissatisfied - could be better', 3),
('BSC_CS_Y2_Q27_D', 'BSC_CS_Y2_Q27', 'D', 'Very dissatisfied - struggling', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q28: CS commitment level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q28', 'academic', 'BSC', 2, 'Trajectory & Commitment', 'Your commitment level to computer science as a career is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q28_A', 'BSC_CS_Y2_Q28', 'A', 'Very committed - CS is definitely my path', 1),
('BSC_CS_Y2_Q28_B', 'BSC_CS_Y2_Q28', 'B', 'Committed - but open to exploring related fields', 2),
('BSC_CS_Y2_Q28_C', 'BSC_CS_Y2_Q28', 'C', 'Uncertain - questioning if CS is right for me', 3),
('BSC_CS_Y2_Q28_D', 'BSC_CS_Y2_Q28', 'D', 'Not committed - considering switching fields', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q29: Pivot consideration
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q29', 'academic', 'BSC', 2, 'Trajectory & Commitment', 'Have you considered pivoting to a different field or stream?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q29_A', 'BSC_CS_Y2_Q29', 'A', 'No, never considered it - CS is right for me', 1),
('BSC_CS_Y2_Q29_B', 'BSC_CS_Y2_Q29', 'B', 'Briefly considered but decided against it', 2),
('BSC_CS_Y2_Q29_C', 'BSC_CS_Y2_Q29', 'C', 'Sometimes think about it but haven''t acted', 3),
('BSC_CS_Y2_Q29_D', 'BSC_CS_Y2_Q29', 'D', 'Actively considering pivoting', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q30: Imposter syndrome impact
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q30', 'psychological', 'BSC', 2, 'Trajectory & Commitment', 'How much does imposter syndrome (feeling like you don''t belong or aren''t good enough) affect your learning?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q30_A', 'BSC_CS_Y2_Q30', 'A', 'Not at all - I feel confident in my abilities', 1),
('BSC_CS_Y2_Q30_B', 'BSC_CS_Y2_Q30', 'B', 'Occasionally - but I manage it well', 2),
('BSC_CS_Y2_Q30_C', 'BSC_CS_Y2_Q30', 'C', 'Frequently - it affects my confidence and learning', 3),
('BSC_CS_Y2_Q30_D', 'BSC_CS_Y2_Q30', 'D', 'Constantly - it''s a major challenge', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q31: Career uncertainty level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q31', 'academic', 'BSC', 2, 'Trajectory & Commitment', 'How uncertain are you about your future career path in CS?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q31_A', 'BSC_CS_Y2_Q31', 'A', 'Very clear - I know what I want to do', 1),
('BSC_CS_Y2_Q31_B', 'BSC_CS_Y2_Q31', 'B', 'Somewhat clear - have a general direction', 2),
('BSC_CS_Y2_Q31_C', 'BSC_CS_Y2_Q31', 'C', 'Uncertain - exploring options', 3),
('BSC_CS_Y2_Q31_D', 'BSC_CS_Y2_Q31', 'D', 'Very uncertain - no clear direction', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q32: Academic engagement trend
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q32', 'academic', 'BSC', 2, 'Trajectory & Commitment', 'Compared to Year 1, your academic engagement this year is:', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q32_A', 'BSC_CS_Y2_Q32', 'A', 'More engaged - increased interest and effort', 1),
('BSC_CS_Y2_Q32_B', 'BSC_CS_Y2_Q32', 'B', 'Similar - maintained same level', 2),
('BSC_CS_Y2_Q32_C', 'BSC_CS_Y2_Q32', 'C', 'Less engaged - decreased interest', 3),
('BSC_CS_Y2_Q32_D', 'BSC_CS_Y2_Q32', 'D', 'Much less engaged - significant drop', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 6: COMPETITIVE POSITIONING (Q33-Q38)
-- =====================================================

-- Q33: GPA/competitive standing
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q33', 'academic', 'BSC', 2, 'Competitive Positioning', 'How would you assess your GPA/competitive standing in your batch?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q33_A', 'BSC_CS_Y2_Q33', 'A', 'Top 10% - among the best', 1),
('BSC_CS_Y2_Q33_B', 'BSC_CS_Y2_Q33', 'B', 'Top 25% - above average', 2),
('BSC_CS_Y2_Q33_C', 'BSC_CS_Y2_Q33', 'C', 'Top 50% - average', 3),
('BSC_CS_Y2_Q33_D', 'BSC_CS_Y2_Q33', 'D', 'Below 50% - below average', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q34: Competitive programming ranking
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q34', 'academic', 'BSC', 2, 'Competitive Positioning', 'If you participate in competitive programming, how would you rate your ranking/performance?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q34_A', 'BSC_CS_Y2_Q34', 'A', 'Strong - consistently rank well', 1),
('BSC_CS_Y2_Q34_B', 'BSC_CS_Y2_Q34', 'B', 'Moderate - average performance', 2),
('BSC_CS_Y2_Q34_C', 'BSC_CS_Y2_Q34', 'C', 'Improving - getting better over time', 3),
('BSC_CS_Y2_Q34_D', 'BSC_CS_Y2_Q34', 'D', 'Not participating / Just starting', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q35: Coding interview readiness
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q35', 'academic', 'BSC', 2, 'Competitive Positioning', 'How ready do you feel for coding interviews (data structures, algorithms, problem-solving)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q35_A', 'BSC_CS_Y2_Q35', 'A', 'Very ready - confident in my preparation', 1),
('BSC_CS_Y2_Q35_B', 'BSC_CS_Y2_Q35', 'B', 'Moderately ready - need some more practice', 2),
('BSC_CS_Y2_Q35_C', 'BSC_CS_Y2_Q35', 'C', 'Not very ready - need significant preparation', 3),
('BSC_CS_Y2_Q35_D', 'BSC_CS_Y2_Q35', 'D', 'Not ready at all - haven''t prepared', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q36: Target company tier
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q36', 'academic', 'BSC', 2, 'Competitive Positioning', 'Which type of companies are you targeting for internships/jobs?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q36_A', 'BSC_CS_Y2_Q36', 'A', 'FAANG / Top tech companies (Google, Microsoft, Amazon, etc.)', 1),
('BSC_CS_Y2_Q36_B', 'BSC_CS_Y2_Q36', 'B', 'Mid-size tech companies / startups', 2),
('BSC_CS_Y2_Q36_C', 'BSC_CS_Y2_Q36', 'C', 'Any tech company - just want to get experience', 3),
('BSC_CS_Y2_Q36_D', 'BSC_CS_Y2_Q36', 'D', 'Haven''t thought about it yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q37: Strategic planning for placements
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q37', 'academic', 'BSC', 2, 'Competitive Positioning', 'How strategically are you planning for placements/higher studies?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q37_A', 'BSC_CS_Y2_Q37', 'A', 'Very strategic - clear plan and timeline', 1),
('BSC_CS_Y2_Q37_B', 'BSC_CS_Y2_Q37', 'B', 'Moderately strategic - some planning done', 2),
('BSC_CS_Y2_Q37_C', 'BSC_CS_Y2_Q37', 'C', 'Basic planning - thinking about it', 3),
('BSC_CS_Y2_Q37_D', 'BSC_CS_Y2_Q37', 'D', 'No strategic planning yet', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q38: Stress resilience in competitive environments
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q38', 'psychological', 'BSC', 2, 'Competitive Positioning', 'How do you handle stress in competitive environments (coding contests, interviews, exams)?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q38_A', 'BSC_CS_Y2_Q38', 'A', 'Very well - I thrive under pressure', 1),
('BSC_CS_Y2_Q38_B', 'BSC_CS_Y2_Q38', 'B', 'Moderately well - manageable stress', 2),
('BSC_CS_Y2_Q38_C', 'BSC_CS_Y2_Q38', 'C', 'Struggle - stress affects my performance', 3),
('BSC_CS_Y2_Q38_D', 'BSC_CS_Y2_Q38', 'D', 'Poorly - high stress, very anxious', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- SECTION 7: FINANCIAL & CAREER DECISION (Q39-Q42)
-- =====================================================

-- Q39: Financial pressure level
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q39', 'financial', 'BSC', 2, 'Financial & Career Decision', 'How much financial pressure affects your career decisions?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q39_A', 'BSC_CS_Y2_Q39', 'A', 'High pressure - need to earn soon', 1),
('BSC_CS_Y2_Q39_B', 'BSC_CS_Y2_Q39', 'B', 'Moderate pressure - want financial independence', 2),
('BSC_CS_Y2_Q39_C', 'BSC_CS_Y2_Q39', 'C', 'Low pressure - family supportive', 3),
('BSC_CS_Y2_Q39_D', 'BSC_CS_Y2_Q39', 'D', 'No pressure - can focus on studies', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q40: Family expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q40', 'financial', 'BSC', 2, 'Financial & Career Decision', 'What do your family members expect you to do after B.Sc CS?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q40_A', 'BSC_CS_Y2_Q40', 'A', 'Get a job immediately - start earning', 1),
('BSC_CS_Y2_Q40_B', 'BSC_CS_Y2_Q40', 'B', 'Do M.Tech - support higher education', 2),
('BSC_CS_Y2_Q40_C', 'BSC_CS_Y2_Q40', 'C', 'My choice - they''ll support whatever I decide', 3),
('BSC_CS_Y2_Q40_D', 'BSC_CS_Y2_Q40', 'D', 'Unclear - they haven''t said specifically', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q41: Higher studies financial feasibility
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q41', 'financial', 'BSC', 2, 'Financial & Career Decision', 'If you consider M.Tech, how financially feasible is it for you?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q41_A', 'BSC_CS_Y2_Q41', 'A', 'Very feasible - family can support', 1),
('BSC_CS_Y2_Q41_B', 'BSC_CS_Y2_Q41', 'B', 'Feasible with loan/scholarship', 2),
('BSC_CS_Y2_Q41_C', 'BSC_CS_Y2_Q41', 'C', 'Challenging - would need significant financial planning', 3),
('BSC_CS_Y2_Q41_D', 'BSC_CS_Y2_Q41', 'D', 'Not feasible - need to start earning', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- Q42: Tech salary expectations
INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES
('BSC_CS_Y2_Q42', 'financial', 'BSC', 2, 'Financial & Career Decision', 'What are your expectations for starting salary in tech jobs?', 1)
ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;

INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES
('BSC_CS_Y2_Q42_A', 'BSC_CS_Y2_Q42', 'A', '₹15-25 LPA or more (FAANG/top companies)', 1),
('BSC_CS_Y2_Q42_B', 'BSC_CS_Y2_Q42', 'B', '₹8-15 LPA (mid-size companies)', 2),
('BSC_CS_Y2_Q42_C', 'BSC_CS_Y2_Q42', 'C', '₹4-8 LPA (any tech job to start)', 3),
('BSC_CS_Y2_Q42_D', 'BSC_CS_Y2_Q42', 'D', 'Haven''t thought about salary expectations', 4)
ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;

-- =====================================================
-- MIGRATION COMPLETE
-- Total: 42 questions (Q1-Q42)
-- Sections: 7 (Specialization, Advanced Foundations, Research, Skills, Trajectory, Competitive, Financial)
-- Multi-select questions: Q1 (max 2), Q21 (max 2)
-- =====================================================

