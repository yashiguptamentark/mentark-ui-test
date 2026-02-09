-- Migration: Insert B.Sc Physics Year 2 Questions
-- Description: Inserts 40 questions for B.Sc Physics Year 2 diagnostic
-- Focus: Specialization, Skills, Competitive Positioning, Career Decision
-- Date: 2025-01-06

-- =============================================================================
-- SECTION 1: SPECIALIZATION DISCOVERY (8 questions)
-- Focus: Which path within physics?
-- =============================================================================

-- Q1: Course Preference Reality Check
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q01',
  'Among the courses you''re studying this year, which one makes you lose track of time?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Course Engagement',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q01_opt1', 'bsc_physics_y2_q01', 'Quantum Mechanics - I love the math and concepts', 1),
  ('bsc_physics_y2_q01_opt2', 'bsc_physics_y2_q01', 'Electronics - I enjoy building circuits and practical work', 2),
  ('bsc_physics_y2_q01_opt3', 'bsc_physics_y2_q01', 'Mathematical Methods - Solving complex equations feels satisfying', 3),
  ('bsc_physics_y2_q01_opt4', 'bsc_physics_y2_q01', 'Statistical Mechanics - Understanding patterns excites me', 4),
  ('bsc_physics_y2_q01_opt5', 'bsc_physics_y2_q01', 'None really - I''m just getting through them', 5);

-- Q2: Lab vs Theory Preference
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q02',
  'Your professor gives you a choice: Either work on a theoretical problem set OR do a hands-on lab experiment. What do you pick?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Learning Preference',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q02_opt1', 'bsc_physics_y2_q02', 'Problem set, definitely - I prefer working with equations', 1),
  ('bsc_physics_y2_q02_opt2', 'bsc_physics_y2_q02', 'Lab experiment - I like seeing physics in action', 2),
  ('bsc_physics_y2_q02_opt3', 'bsc_physics_y2_q02', 'Depends on the topic, both are interesting', 3),
  ('bsc_physics_y2_q02_opt4', 'bsc_physics_y2_q02', 'Whichever is easier to finish quickly', 4),
  ('bsc_physics_y2_q02_opt5', 'bsc_physics_y2_q02', 'Neither sounds exciting to me', 5);

-- Q3: Quantum Mechanics Reality
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q03',
  'Be honest - how''s Quantum Mechanics going for you?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'QM Performance',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q03_opt1', 'bsc_physics_y2_q03', 'Love it! The math makes sense and concepts are fascinating', 1),
  ('bsc_physics_y2_q03_opt2', 'bsc_physics_y2_q03', 'It''s okay - I can do the problems but don''t really "get" it', 2),
  ('bsc_physics_y2_q03_opt3', 'bsc_physics_y2_q03', 'Struggling - the math is too abstract for me', 3),
  ('bsc_physics_y2_q03_opt4', 'bsc_physics_y2_q03', 'I''m just memorizing formulas to pass the exam', 4),
  ('bsc_physics_y2_q03_opt5', 'bsc_physics_y2_q03', 'Hate it - considering if physics is right for me', 5);

-- Q4: Coding vs Circuits
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q04',
  'If you had to pick one skill to develop - writing code (Python/MATLAB) OR building electronic circuits - which would you choose?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Skill Preference',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q04_opt1', 'bsc_physics_y2_q04', 'Coding - I want to do simulations and data analysis', 1),
  ('bsc_physics_y2_q04_opt2', 'bsc_physics_y2_q04', 'Circuits - I prefer working with physical components', 2),
  ('bsc_physics_y2_q04_opt3', 'bsc_physics_y2_q04', 'Both seem useful, I''d learn both', 3),
  ('bsc_physics_y2_q04_opt4', 'bsc_physics_y2_q04', 'Neither - I just want to focus on pure physics theory', 4),
  ('bsc_physics_y2_q04_opt5', 'bsc_physics_y2_q04', 'Whichever gets me a job faster', 5);

-- Q5: Interdisciplinary Interest
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q05',
  'If you could combine physics with one other field, what would excite you most?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Interdisciplinary Interest',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q05_opt1', 'bsc_physics_y2_q05', 'Physics + Computer Science (ML, AI, simulations)', 1),
  ('bsc_physics_y2_q05_opt2', 'bsc_physics_y2_q05', 'Physics + Biology (biophysics, medical physics)', 2),
  ('bsc_physics_y2_q05_opt3', 'bsc_physics_y2_q05', 'Physics + Chemistry (materials science, nanotechnology)', 3),
  ('bsc_physics_y2_q05_opt4', 'bsc_physics_y2_q05', 'Pure Physics only - I don''t want to mix fields', 4),
  ('bsc_physics_y2_q05_opt5', 'bsc_physics_y2_q05', 'Physics + Finance (quantitative analysis, data science)', 5);

-- Q6: Abstract Math Comfort
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q06',
  'When you see a problem involving tensors, operators, or complex integrals, what''s your first reaction?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Advanced Math Comfort',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q06_opt1', 'bsc_physics_y2_q06', 'Excited - I love challenging math problems', 1),
  ('bsc_physics_y2_q06_opt2', 'bsc_physics_y2_q06', 'Okay - I can work through it step by step', 2),
  ('bsc_physics_y2_q06_opt3', 'bsc_physics_y2_q06', 'Nervous - I need help from notes or classmates', 3),
  ('bsc_physics_y2_q06_opt4', 'bsc_physics_y2_q06', 'Overwhelmed - I usually skip these in exams', 4),
  ('bsc_physics_y2_q06_opt5', 'bsc_physics_y2_q06', 'Frustrated - this level of math feels unnecessary', 5);

-- Q7: Lab Experience Evolution
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q07',
  'Compared to Year 1, how do you feel about lab work now in Year 2?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Lab Engagement',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q07_opt1', 'bsc_physics_y2_q07', 'Like it more - I enjoy the hands-on experiments', 1),
  ('bsc_physics_y2_q07_opt2', 'bsc_physics_y2_q07', 'Like it less - I prefer solving problems on paper', 2),
  ('bsc_physics_y2_q07_opt3', 'bsc_physics_y2_q07', 'Same as before - it''s just part of the course', 3),
  ('bsc_physics_y2_q07_opt4', 'bsc_physics_y2_q07', 'Find it boring - just following instructions', 4),
  ('bsc_physics_y2_q07_opt5', 'bsc_physics_y2_q07', 'Actively avoid labs if I can', 5);

-- Q8: Specialization Clarity
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q08',
  'If someone asks "What kind of physicist do you want to be?" - can you answer clearly?',
  'single_choice',
  'Specialization Discovery',
  'B.Sc Physics Year 2',
  'Career Clarity',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q08_opt1', 'bsc_physics_y2_q08', 'Yes - I know exactly which field (quantum/optics/particle/etc.)', 1),
  ('bsc_physics_y2_q08_opt2', 'bsc_physics_y2_q08', 'Sort of - I have 2-3 options I''m considering', 2),
  ('bsc_physics_y2_q08_opt3', 'bsc_physics_y2_q08', 'Not really - I''m still exploring different areas', 3),
  ('bsc_physics_y2_q08_opt4', 'bsc_physics_y2_q08', 'No clue - everything feels confusing', 4),
  ('bsc_physics_y2_q08_opt5', 'bsc_physics_y2_q08', 'I''m not sure I want to be a physicist anymore', 5);

-- =============================================================================
-- SECTION 2: ADVANCED FOUNDATIONS (6 questions)
-- Focus: Math readiness for advanced courses
-- =============================================================================

-- Q9: Linear Algebra for QM
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q09',
  'Quantum Mechanics uses a lot of linear algebra (matrices, eigenvectors, operators). How comfortable are you with this?',
  'single_choice',
  'Advanced Foundations',
  'B.Sc Physics Year 2',
  'Linear Algebra',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q09_opt1', 'bsc_physics_y2_q09', 'Very comfortable - I can derive and apply these concepts', 1),
  ('bsc_physics_y2_q09_opt2', 'bsc_physics_y2_q09', 'Moderately comfortable - I can follow the derivations', 2),
  ('bsc_physics_y2_q09_opt3', 'bsc_physics_y2_q09', 'Uncomfortable - I just use given formulas', 3),
  ('bsc_physics_y2_q09_opt4', 'bsc_physics_y2_q09', 'Very uncomfortable - I get lost in the math', 4),
  ('bsc_physics_y2_q09_opt5', 'bsc_physics_y2_q09', 'I avoid problems that use heavy linear algebra', 5);

-- Q10: Differential Equations Reality
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q10',
  'Can you solve most differential equations problems without looking at notes or solutions?',
  'single_choice',
  'Advanced Foundations',
  'B.Sc Physics Year 2',
  'Differential Equations',
  2,
  'BSC_PHYSICS',
  'moderate',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q10_opt1', 'bsc_physics_y2_q10', 'Yes - I understand the methods and can solve independently', 1),
  ('bsc_physics_y2_q10_opt2', 'bsc_physics_y2_q10', 'Sometimes - depends on the complexity', 2),
  ('bsc_physics_y2_q10_opt3', 'bsc_physics_y2_q10', 'Rarely - I need to refer to solved examples', 3),
  ('bsc_physics_y2_q10_opt4', 'bsc_physics_y2_q10', 'No - I mostly copy steps from solutions', 4),
  ('bsc_physics_y2_q10_opt5', 'bsc_physics_y2_q10', 'I don''t even attempt DE problems anymore', 5);

-- Q11: Derivation vs Memorization
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q11',
  'When studying for exams, do you prefer to derive formulas OR memorize them?',
  'single_choice',
  'Advanced Foundations',
  'B.Sc Physics Year 2',
  'Learning Approach',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q11_opt1', 'bsc_physics_y2_q11', 'Derive - understanding the derivation helps me remember', 1),
  ('bsc_physics_y2_q11_opt2', 'bsc_physics_y2_q11', 'Derive important ones, memorize the rest', 2),
  ('bsc_physics_y2_q11_opt3', 'bsc_physics_y2_q11', 'Memorize most - derivations take too much time', 3),
  ('bsc_physics_y2_q11_opt4', 'bsc_physics_y2_q11', 'Memorize everything - derivations are too hard', 4),
  ('bsc_physics_y2_q11_opt5', 'bsc_physics_y2_q11', 'I don''t care either way, just want to pass', 5);

-- Q12: Mathematical Methods Course
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q12',
  'The Mathematical Methods course (special functions, Fourier series, etc.) - how''s it going?',
  'single_choice',
  'Advanced Foundations',
  'B.Sc Physics Year 2',
  'Mathematical Methods',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q12_opt1', 'bsc_physics_y2_q12', 'Going well - I enjoy learning new mathematical techniques', 1),
  ('bsc_physics_y2_q12_opt2', 'bsc_physics_y2_q12', 'It''s okay - I can manage with some effort', 2),
  ('bsc_physics_y2_q12_opt3', 'bsc_physics_y2_q12', 'Difficult - I''m struggling to keep up', 3),
  ('bsc_physics_y2_q12_opt4', 'bsc_physics_y2_q12', 'Very difficult - I barely understand the lectures', 4),
  ('bsc_physics_y2_q12_opt5', 'bsc_physics_y2_q12', 'I''ve basically given up on this course', 5);

-- Q13: Classical Mechanics Depth
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q13',
  'In Classical Mechanics (Lagrangian, Hamiltonian formalism) - do you understand WHY we use these methods or just HOW to apply them?',
  'single_choice',
  'Advanced Foundations',
  'B.Sc Physics Year 2',
  'Conceptual Understanding',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q13_opt1', 'bsc_physics_y2_q13', 'I understand both WHY and HOW - the concepts make sense', 1),
  ('bsc_physics_y2_q13_opt2', 'bsc_physics_y2_q13', 'Mostly HOW - I can solve problems but philosophy is unclear', 2),
  ('bsc_physics_y2_q13_opt3', 'bsc_physics_y2_q13', 'Just HOW - I follow the steps without deep understanding', 3),
  ('bsc_physics_y2_q13_opt4', 'bsc_physics_y2_q13', 'Neither - I''m just trying to pass', 4),
  ('bsc_physics_y2_q13_opt5', 'bsc_physics_y2_q13', 'I don''t even know what Lagrangian means', 5);

-- Q14: EM Theory Grasp
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q14',
  'Electromagnetic Theory (Maxwell''s equations, vector calculus) - how confident are you?',
  'single_choice',
  'Advanced Foundations',
  'B.Sc Physics Year 2',
  'EM Theory',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q14_opt1', 'bsc_physics_y2_q14', 'Very confident - I can derive and apply Maxwell''s equations', 1),
  ('bsc_physics_y2_q14_opt2', 'bsc_physics_y2_q14', 'Moderately confident - I understand the basics', 2),
  ('bsc_physics_y2_q14_opt3', 'bsc_physics_y2_q14', 'Low confidence - I struggle with the mathematics', 3),
  ('bsc_physics_y2_q14_opt4', 'bsc_physics_y2_q14', 'Very low - I barely follow the lectures', 4),
  ('bsc_physics_y2_q14_opt5', 'bsc_physics_y2_q14', 'Lost - I don''t understand this course at all', 5);

-- =============================================================================
-- SECTION 3: RESEARCH & ACADEMIC PATH (6 questions)
-- Focus: Research readiness and M.Sc preparation
-- =============================================================================

-- Q15: Research Paper Experience
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q15',
  'Have you ever read a full research paper (not textbook, actual journal paper) in physics?',
  'single_choice',
  'Research & Academic Path',
  'B.Sc Physics Year 2',
  'Research Exposure',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q15_opt1', 'bsc_physics_y2_q15', 'Yes, multiple papers - I find them interesting', 1),
  ('bsc_physics_y2_q15_opt2', 'bsc_physics_y2_q15', 'Yes, 1-2 papers - for project or curiosity', 2),
  ('bsc_physics_y2_q15_opt3', 'bsc_physics_y2_q15', 'Tried but couldn''t understand much', 3),
  ('bsc_physics_y2_q15_opt4', 'bsc_physics_y2_q15', 'Never tried - seems too advanced', 4),
  ('bsc_physics_y2_q15_opt5', 'bsc_physics_y2_q15', 'Not interested in reading research papers', 5);

-- Q16: Project/Thesis Engagement
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q16',
  'If you have any project/mini-thesis this year, how involved are you?',
  'single_choice',
  'Research & Academic Path',
  'B.Sc Physics Year 2',
  'Project Engagement',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q16_opt1', 'bsc_physics_y2_q16', 'Very involved - I''m excited and spending extra time on it', 1),
  ('bsc_physics_y2_q16_opt2', 'bsc_physics_y2_q16', 'Moderately involved - doing what''s required', 2),
  ('bsc_physics_y2_q16_opt3', 'bsc_physics_y2_q16', 'Minimally involved - just trying to complete it', 3),
  ('bsc_physics_y2_q16_opt4', 'bsc_physics_y2_q16', 'Not involved - copy-pasting from internet/friends', 4),
  ('bsc_physics_y2_q16_opt5', 'bsc_physics_y2_q16', 'No project yet OR I don''t have one', 5);

-- Q17: Professor Interaction
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q17',
  'How often do you approach professors with doubts or to discuss physics topics?',
  'single_choice',
  'Research & Academic Path',
  'B.Sc Physics Year 2',
  'Mentorship',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q17_opt1', 'bsc_physics_y2_q17', 'Regularly - I ask questions after class or visit their office', 1),
  ('bsc_physics_y2_q17_opt2', 'bsc_physics_y2_q17', 'Sometimes - only when really confused', 2),
  ('bsc_physics_y2_q17_opt3', 'bsc_physics_y2_q17', 'Rarely - I feel nervous approaching them', 3),
  ('bsc_physics_y2_q17_opt4', 'bsc_physics_y2_q17', 'Never - I manage with friends or internet', 4),
  ('bsc_physics_y2_q17_opt5', 'bsc_physics_y2_q17', 'Never thought of approaching professors', 5);

-- Q18: Research Question Formulation
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q18',
  'Can you think of a physics question/problem that interests you and hasn''t been solved yet?',
  'single_choice',
  'Research & Academic Path',
  'B.Sc Physics Year 2',
  'Research Thinking',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q18_opt1', 'bsc_physics_y2_q18', 'Yes - I have specific questions I''m curious about', 1),
  ('bsc_physics_y2_q18_opt2', 'bsc_physics_y2_q18', 'Sort of - I have vague ideas but not concrete questions', 2),
  ('bsc_physics_y2_q18_opt3', 'bsc_physics_y2_q18', 'No - I don''t know what''s unsolved vs solved', 3),
  ('bsc_physics_y2_q18_opt4', 'bsc_physics_y2_q18', 'Never thought about it', 4),
  ('bsc_physics_y2_q18_opt5', 'bsc_physics_y2_q18', 'I''m not interested in unsolved problems', 5);

-- Q19: Scientific Writing Interest
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q19',
  'Writing lab reports or project reports - how do you feel about it?',
  'single_choice',
  'Research & Academic Path',
  'B.Sc Physics Year 2',
  'Scientific Writing',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q19_opt1', 'bsc_physics_y2_q19', 'I enjoy it - organizing thoughts and presenting findings', 1),
  ('bsc_physics_y2_q19_opt2', 'bsc_physics_y2_q19', 'It''s okay - necessary part of the work', 2),
  ('bsc_physics_y2_q19_opt3', 'bsc_physics_y2_q19', 'Don''t enjoy it but I do it properly', 3),
  ('bsc_physics_y2_q19_opt4', 'bsc_physics_y2_q19', 'Hate it - I copy from others or write minimum', 4),
  ('bsc_physics_y2_q19_opt5', 'bsc_physics_y2_q19', 'I avoid writing as much as possible', 5);

-- Q20: M.Sc/PhD Intention Strength
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q20',
  'Are you planning to do M.Sc in Physics after B.Sc?',
  'single_choice',
  'Research & Academic Path',
  'B.Sc Physics Year 2',
  'Masters Intention',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q20_opt1', 'bsc_physics_y2_q20', 'Yes, definitely - already preparing for JAM/entrance exams', 1),
  ('bsc_physics_y2_q20_opt2', 'bsc_physics_y2_q20', 'Yes, probably - still deciding between M.Sc and M.Tech', 2),
  ('bsc_physics_y2_q20_opt3', 'bsc_physics_y2_q20', 'Maybe - not sure if research is for me', 3),
  ('bsc_physics_y2_q20_opt4', 'bsc_physics_y2_q20', 'Probably not - looking at jobs or other fields', 4),
  ('bsc_physics_y2_q20_opt5', 'bsc_physics_y2_q20', 'Definitely not - I''m done with pure physics', 5);

-- =============================================================================
-- SECTION 4: SKILLS & PIVOT READINESS (7 questions)
-- Focus: Tech skills and pivot potential
-- =============================================================================

-- Q21: Coding Skill Reality
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q21',
  'How would you rate your coding skills right now?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Coding Skills',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q21_opt1', 'bsc_physics_y2_q21', 'Good - I can write programs to solve physics problems (Python/MATLAB)', 1),
  ('bsc_physics_y2_q21_opt2', 'bsc_physics_y2_q21', 'Basic - I know syntax but struggle with complex problems', 2),
  ('bsc_physics_y2_q21_opt3', 'bsc_physics_y2_q21', 'Very basic - only ran example codes from internet', 3),
  ('bsc_physics_y2_q21_opt4', 'bsc_physics_y2_q21', 'None - I''ve never written code', 4),
  ('bsc_physics_y2_q21_opt5', 'bsc_physics_y2_q21', 'None and not interested in learning', 5);

-- Q22: Online Learning Activity
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q22',
  'Have you completed any online courses (Coursera, edX, NPTEL, YouTube series) in the last 6 months?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Self Learning',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q22_opt1', 'bsc_physics_y2_q22', 'Yes, 3 or more courses - I actively learn online', 1),
  ('bsc_physics_y2_q22_opt2', 'bsc_physics_y2_q22', 'Yes, 1-2 courses - tried to upskill', 2),
  ('bsc_physics_y2_q22_opt3', 'bsc_physics_y2_q22', 'Started but didn''t complete any', 3),
  ('bsc_physics_y2_q22_opt4', 'bsc_physics_y2_q22', 'No - don''t have time for online courses', 4),
  ('bsc_physics_y2_q22_opt5', 'bsc_physics_y2_q22', 'No - not interested in online learning', 5);

-- Q23: Project Portfolio Status
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q23',
  'Apart from college assignments, have you built any personal projects (coding, electronics, simulations)?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Portfolio Building',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q23_opt1', 'bsc_physics_y2_q23', 'Yes, 3+ projects - I have a portfolio to show', 1),
  ('bsc_physics_y2_q23_opt2', 'bsc_physics_y2_q23', 'Yes, 1-2 projects - small things I tried', 2),
  ('bsc_physics_y2_q23_opt3', 'bsc_physics_y2_q23', 'Started one but never finished', 3),
  ('bsc_physics_y2_q23_opt4', 'bsc_physics_y2_q23', 'No - don''t know what projects to build', 4),
  ('bsc_physics_y2_q23_opt5', 'bsc_physics_y2_q23', 'No - not interested in building projects', 5);

-- Q24: Internship Pursuit
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q24',
  'Have you applied for any internships (research or industry) this year?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Internship',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q24_opt1', 'bsc_physics_y2_q24', 'Yes, applied to many - got at least one offer', 1),
  ('bsc_physics_y2_q24_opt2', 'bsc_physics_y2_q24', 'Yes, applied to a few - waiting for responses', 2),
  ('bsc_physics_y2_q24_opt3', 'bsc_physics_y2_q24', 'Applied but got rejected everywhere', 3),
  ('bsc_physics_y2_q24_opt4', 'bsc_physics_y2_q24', 'Haven''t applied yet - planning to apply soon', 4),
  ('bsc_physics_y2_q24_opt5', 'bsc_physics_y2_q24', 'No plans to apply for internships', 5);

-- Q25: Skill Building Time Investment
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q25',
  'In the last month, how much time did you spend learning skills outside your syllabus (coding, software, career prep)?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Skill Investment',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q25_opt1', 'bsc_physics_y2_q25', '10+ hours per week - I''m serious about building skills', 1),
  ('bsc_physics_y2_q25_opt2', 'bsc_physics_y2_q25', '5-10 hours per week - making some effort', 2),
  ('bsc_physics_y2_q25_opt3', 'bsc_physics_y2_q25', '1-5 hours per week - very little time', 3),
  ('bsc_physics_y2_q25_opt4', 'bsc_physics_y2_q25', 'Less than 1 hour per week - almost nothing', 4),
  ('bsc_physics_y2_q25_opt5', 'bsc_physics_y2_q25', 'Zero - I only focus on college syllabus', 5);

-- Q26: Pivot Consideration Seriousness
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q26',
  'Have you seriously considered switching from pure physics to tech/data science/other fields?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Pivot Consideration',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q26_opt1', 'bsc_physics_y2_q26', 'Yes, actively planning to pivot - already learning new skills', 1),
  ('bsc_physics_y2_q26_opt2', 'bsc_physics_y2_q26', 'Yes, thinking about it - exploring options', 2),
  ('bsc_physics_y2_q26_opt3', 'bsc_physics_y2_q26', 'Thought about it but still want to give physics a chance', 3),
  ('bsc_physics_y2_q26_opt4', 'bsc_physics_y2_q26', 'No, I''m committed to physics for now', 4),
  ('bsc_physics_y2_q26_opt5', 'bsc_physics_y2_q26', 'No, I haven''t thought about pivoting at all', 5);

-- Q27: Time Availability Assessment
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q27',
  'Honestly, if you wanted to learn a new skill (like coding or data science) seriously, how much time could you dedicate?',
  'single_choice',
  'Skills & Pivot Readiness',
  'B.Sc Physics Year 2',
  'Time Availability',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q27_opt1', 'bsc_physics_y2_q27', '15+ hours per week - I can make time', 1),
  ('bsc_physics_y2_q27_opt2', 'bsc_physics_y2_q27', '10-15 hours per week - manageable with effort', 2),
  ('bsc_physics_y2_q27_opt3', 'bsc_physics_y2_q27', '5-10 hours per week - limited but possible', 3),
  ('bsc_physics_y2_q27_opt4', 'bsc_physics_y2_q27', 'Less than 5 hours per week - very tight schedule', 4),
  ('bsc_physics_y2_q27_opt5', 'bsc_physics_y2_q27', 'Zero - I''m too busy with college work', 5);

-- =============================================================================
-- SECTION 5: COMPETITIVE POSITIONING (6 questions)
-- Focus: JAM/GATE preparation and competitive standing
-- =============================================================================

-- Q28: JAM/GATE/JEST Preparation Status
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q28',
  'These entrance exams are coming in 4-6 months. Where are you with preparation?',
  'single_choice',
  'Competitive Positioning',
  'B.Sc Physics Year 2',
  'Exam Preparation',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q28_opt1', 'bsc_physics_y2_q28', 'Preparing seriously - studying daily, taking mock tests', 1),
  ('bsc_physics_y2_q28_opt2', 'bsc_physics_y2_q28', 'Started preparation - still building momentum', 2),
  ('bsc_physics_y2_q28_opt3', 'bsc_physics_y2_q28', 'Planning to start soon - haven''t begun yet', 3),
  ('bsc_physics_y2_q28_opt4', 'bsc_physics_y2_q28', 'Not preparing - will study in last 1-2 months', 4),
  ('bsc_physics_y2_q28_opt5', 'bsc_physics_y2_q28', 'Not planning to appear for these exams', 5);

-- Q29: Mock Test Experience
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q29',
  'Have you taken any mock tests for JAM/GATE? If yes, how did you perform?',
  'single_choice',
  'Competitive Positioning',
  'B.Sc Physics Year 2',
  'Mock Test Performance',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q29_opt1', 'bsc_physics_y2_q29', 'Yes, scoring above 70% - feeling confident', 1),
  ('bsc_physics_y2_q29_opt2', 'bsc_physics_y2_q29', 'Yes, scoring 50-70% - need more practice', 2),
  ('bsc_physics_y2_q29_opt3', 'bsc_physics_y2_q29', 'Yes, scoring below 50% - struggling', 3),
  ('bsc_physics_y2_q29_opt4', 'bsc_physics_y2_q29', 'Took one but scored very low, feeling demotivated', 4),
  ('bsc_physics_y2_q29_opt5', 'bsc_physics_y2_q29', 'Haven''t taken any mock tests yet', 5);

-- Q30: Peer Comparison Comfort
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q30',
  'When you compare yourself with classmates who are performing better, how do you feel?',
  'single_choice',
  'Competitive Positioning',
  'B.Sc Physics Year 2',
  'Peer Comparison',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q30_opt1', 'bsc_physics_y2_q30', 'Motivated - it pushes me to work harder', 1),
  ('bsc_physics_y2_q30_opt2', 'bsc_physics_y2_q30', 'Okay - everyone has their own pace', 2),
  ('bsc_physics_y2_q30_opt3', 'bsc_physics_y2_q30', 'Little anxious - I worry I''m falling behind', 3),
  ('bsc_physics_y2_q30_opt4', 'bsc_physics_y2_q30', 'Very anxious - constant stress about performance', 4),
  ('bsc_physics_y2_q30_opt5', 'bsc_physics_y2_q30', 'I avoid comparing - it makes me feel bad', 5);

-- Q31: IIT/IISER Confidence Level
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q31',
  'Realistically, do you think you can get into IIT or IISER for M.Sc through JAM?',
  'single_choice',
  'Competitive Positioning',
  'B.Sc Physics Year 2',
  'Competitive Confidence',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q31_opt1', 'bsc_physics_y2_q31', 'Yes, I''m confident - my preparation is on track', 1),
  ('bsc_physics_y2_q31_opt2', 'bsc_physics_y2_q31', 'Maybe - if I work hard in next few months', 2),
  ('bsc_physics_y2_q31_opt3', 'bsc_physics_y2_q31', 'Unlikely - I''m not at that level', 3),
  ('bsc_physics_y2_q31_opt4', 'bsc_physics_y2_q31', 'No - I''ll try for other good colleges', 4),
  ('bsc_physics_y2_q31_opt5', 'bsc_physics_y2_q31', 'Not aiming for IIT/IISER - have different plans', 5);

-- Q32: Backup Plan Existence
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q32',
  'If you don''t get your first choice college for M.Sc, what''s your backup plan?',
  'single_choice',
  'Competitive Positioning',
  'B.Sc Physics Year 2',
  'Backup Planning',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q32_opt1', 'bsc_physics_y2_q32', 'Have clear backup - other good colleges or M.Tech options', 1),
  ('bsc_physics_y2_q32_opt2', 'bsc_physics_y2_q32', 'Sort of - will apply to multiple places and see', 2),
  ('bsc_physics_y2_q32_opt3', 'bsc_physics_y2_q32', 'Not really - hoping first choice works out', 3),
  ('bsc_physics_y2_q32_opt4', 'bsc_physics_y2_q32', 'No backup plan - will figure out later', 4),
  ('bsc_physics_y2_q32_opt5', 'bsc_physics_y2_q32', 'I have job/other options as backup', 5);

-- Q33: Competition-Induced Stress
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q33',
  'The competitive environment (exam pressure, peer comparison) - how much stress does it cause you?',
  'single_choice',
  'Competitive Positioning',
  'B.Sc Physics Year 2',
  'Competition Stress',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q33_opt1', 'bsc_physics_y2_q33', 'Very low stress - I thrive in competitive environments', 1),
  ('bsc_physics_y2_q33_opt2', 'bsc_physics_y2_q33', 'Moderate stress - manageable, keeps me motivated', 2),
  ('bsc_physics_y2_q33_opt3', 'bsc_physics_y2_q33', 'High stress - affects my sleep/health sometimes', 3),
  ('bsc_physics_y2_q33_opt4', 'bsc_physics_y2_q33', 'Very high stress - constant anxiety, overwhelming', 4),
  ('bsc_physics_y2_q33_opt5', 'bsc_physics_y2_q33', 'No stress - I''m not in the competitive race', 5);

-- =============================================================================
-- SECTION 6: FINANCIAL & CAREER TIMELINE (7 questions)
-- Focus: Financial reality and career decisions
-- =============================================================================

-- Q34: Earning Urgency
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q34',
  'How urgent is it for you to start earning money after graduation?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Financial Urgency',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q34_opt1', 'bsc_physics_y2_q34', 'Very urgent - family needs financial support', 1),
  ('bsc_physics_y2_q34_opt2', 'bsc_physics_y2_q34', 'Somewhat urgent - want to be financially independent', 2),
  ('bsc_physics_y2_q34_opt3', 'bsc_physics_y2_q34', 'Not urgent - family is supportive of higher studies', 3),
  ('bsc_physics_y2_q34_opt4', 'bsc_physics_y2_q34', 'No urgency - can focus on studies for few more years', 4),
  ('bsc_physics_y2_q34_opt5', 'bsc_physics_y2_q34', 'Flexible - depends on opportunities', 5);

-- Q35: Family Expectation Reality
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q35',
  'What does your family expect you to do after B.Sc?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Family Expectations',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q35_opt1', 'bsc_physics_y2_q35', 'Get a job immediately - they want me to start earning', 1),
  ('bsc_physics_y2_q35_opt2', 'bsc_physics_y2_q35', 'Do M.Sc/M.Tech - they support higher education', 2),
  ('bsc_physics_y2_q35_opt3', 'bsc_physics_y2_q35', 'It''s my choice - they''ll support whatever I decide', 3),
  ('bsc_physics_y2_q35_opt4', 'bsc_physics_y2_q35', 'Not sure - they haven''t said clearly', 4),
  ('bsc_physics_y2_q35_opt5', 'bsc_physics_y2_q35', 'They expect job but I want to study more', 5);

-- Q36: Stipend Tolerance
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q36',
  'M.Sc and PhD students get ₹30,000-40,000 per month as stipend. Are you okay with living on that for 5-7 years?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Stipend Acceptance',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q36_opt1', 'bsc_physics_y2_q36', 'Yes, absolutely - research is more important than money', 1),
  ('bsc_physics_y2_q36_opt2', 'bsc_physics_y2_q36', 'Yes, manageable - I can adjust my lifestyle', 2),
  ('bsc_physics_y2_q36_opt3', 'bsc_physics_y2_q36', 'Not sure - seems very low compared to job salaries', 3),
  ('bsc_physics_y2_q36_opt4', 'bsc_physics_y2_q36', 'Probably not - I''d rather earn more sooner', 4),
  ('bsc_physics_y2_q36_opt5', 'bsc_physics_y2_q36', 'Definitely not - I need higher income', 5);

-- Q37: Education Loan Burden
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q37',
  'Do you have any education loan that needs to be repaid?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Loan Burden',
  2,
  'BSC_PHYSICS',
  'easy',
  20
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q37_opt1', 'bsc_physics_y2_q37', 'Yes, large loan (₹5+ lakhs) - need to repay soon', 1),
  ('bsc_physics_y2_q37_opt2', 'bsc_physics_y2_q37', 'Yes, moderate loan (₹2-5 lakhs) - manageable pressure', 2),
  ('bsc_physics_y2_q37_opt3', 'bsc_physics_y2_q37', 'Yes, small loan (< ₹2 lakhs) - low pressure', 3),
  ('bsc_physics_y2_q37_opt4', 'bsc_physics_y2_q37', 'No loan - family is funding education', 4),
  ('bsc_physics_y2_q37_opt5', 'bsc_physics_y2_q37', 'Have scholarship/free education', 5);

-- Q38: Masters vs Job Preference
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q38',
  'If you had to choose RIGHT NOW between a job offer (₹6 LPA) vs M.Sc admission (IIT), what would you pick?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Career Choice',
  2,
  'BSC_PHYSICS',
  'moderate',
  30
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q38_opt1', 'bsc_physics_y2_q38', 'M.Sc definitely - research/academics is my goal', 1),
  ('bsc_physics_y2_q38_opt2', 'bsc_physics_y2_q38', 'M.Sc probably - unless it''s a great job offer', 2),
  ('bsc_physics_y2_q38_opt3', 'bsc_physics_y2_q38', 'Hard to decide - both seem equally good', 3),
  ('bsc_physics_y2_q38_opt4', 'bsc_physics_y2_q38', 'Job probably - financial stability matters more', 4),
  ('bsc_physics_y2_q38_opt5', 'bsc_physics_y2_q38', 'Job definitely - done with academics', 5);

-- Q39: Ideal Career Timeline
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q39',
  'What''s your ideal timeline to get settled in a career?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Career Timeline',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q39_opt1', 'bsc_physics_y2_q39', 'By 25 years - want to start earning soon', 1),
  ('bsc_physics_y2_q39_opt2', 'bsc_physics_y2_q39', 'By 28 years - okay with M.Sc + 1-2 years work', 2),
  ('bsc_physics_y2_q39_opt3', 'bsc_physics_y2_q39', 'By 30 years - fine with PhD and then career', 3),
  ('bsc_physics_y2_q39_opt4', 'bsc_physics_y2_q39', 'By 32+ years - willing to invest time in research', 4),
  ('bsc_physics_y2_q39_opt5', 'bsc_physics_y2_q39', 'Haven''t thought about timeline', 5);

-- Q40: Financial Independence Importance
INSERT INTO questions (
  question_id, question_text, question_type, section, category, 
  subcategory, academic_year, branch, difficulty_level, time_estimate_seconds
) VALUES (
  'bsc_physics_y2_q40',
  'How important is it for you to become financially independent soon?',
  'single_choice',
  'Financial & Career Timeline',
  'B.Sc Physics Year 2',
  'Financial Independence',
  2,
  'BSC_PHYSICS',
  'easy',
  25
);

INSERT INTO question_options (option_id, question_id, option_text, option_order)
VALUES 
  ('bsc_physics_y2_q40_opt1', 'bsc_physics_y2_q40', 'Extremely important - it''s my top priority', 1),
  ('bsc_physics_y2_q40_opt2', 'bsc_physics_y2_q40', 'Very important - but not at cost of career goals', 2),
  ('bsc_physics_y2_q40_opt3', 'bsc_physics_y2_q40', 'Moderately important - I can wait few years', 3),
  ('bsc_physics_y2_q40_opt4', 'bsc_physics_y2_q40', 'Not very important - passion matters more than money', 4),
  ('bsc_physics_y2_q40_opt5', 'bsc_physics_y2_q40', 'Not important - family is financially stable', 5);

-- =============================================================================
-- MIGRATION COMPLETE
-- Total: 40 questions with 5 options each = 200 options
-- =============================================================================

