-- =====================================================
-- MIGRATION 095: Insert JEE Repeater Possibility Questions
-- Purpose: Insert all 50 JEE Repeater possibility questions and options
-- Generated: 2026-01-10T13:38:48.396Z
-- =====================================================

-- Total: 50 questions, 200 options

-- =====================================================
-- SECTION 1: INSERT QUESTIONS
-- =====================================================

-- Q1: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('1', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Compared to your first attempt, your current study hours feel:', false, 0, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q2: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('2', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Revisiting PCM material from your first attempt feels:', false, 1, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q3: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('3', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'The drop year break made you feel:', false, 2, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q4: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('4', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'On most days during your repeater preparation, you could study meaningfully for:', false, 3, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q5: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('5', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Over the past 6 months of repeater preparation, your energy levels have felt:', false, 4, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q6: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('6', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Your current routine compared to first attempt is:', false, 5, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q7: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('7', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Revising the same PCM chapters repeatedly feels:', false, 6, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q8: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('8', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Near your second attempt, your mental energy feels:', false, 7, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q9: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('9', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'On most days, you completed:', false, 8, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q10: Preparation Endurance & Fatigue
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('10', 'jee', 'repeater', 'Preparation Endurance & Fatigue', 'Overall, your repeater preparation feels:', false, 9, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q11: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('11', 'jee', 'repeater', 'Engineering Learning Alignment', 'Compared to your first attempt, your understanding of Physics concepts feels:', false, 0, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q12: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('12', 'jee', 'repeater', 'Engineering Learning Alignment', 'Compared to your first attempt, your Chemistry performance feels:', false, 1, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q13: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('13', 'jee', 'repeater', 'Engineering Learning Alignment', 'Compared to your first attempt, your Mathematics problem-solving feels:', false, 2, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q14: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('14', 'jee', 'repeater', 'Engineering Learning Alignment', 'Your preparation strategy in the repeat year has:', false, 3, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q15: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('15', 'jee', 'repeater', 'Engineering Learning Alignment', 'When solving complex PCM problems now, you:', false, 4, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q16: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('16', 'jee', 'repeater', 'Engineering Learning Alignment', 'Your approach to abstract concepts (vectors, fields, calculus) has:', false, 5, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q17: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('17', 'jee', 'repeater', 'Engineering Learning Alignment', 'You learn best by:', false, 6, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q18: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('18', 'jee', 'repeater', 'Engineering Learning Alignment', 'The balance between your PCM subjects feels:', false, 7, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q19: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('19', 'jee', 'repeater', 'Engineering Learning Alignment', 'When stuck on a hard PCM problem, you usually:', false, 8, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q20: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('20', 'jee', 'repeater', 'Engineering Learning Alignment', 'Visual learning aids (diagrams, graphs, simulations) help you:', false, 9, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q21: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('21', 'jee', 'repeater', 'Engineering Learning Alignment', 'Building or creating something technical (projects, models) interests you:', false, 10, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q22: Engineering Learning Alignment
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('22', 'jee', 'repeater', 'Engineering Learning Alignment', 'Understanding how complex systems work (circuits, mechanisms, algorithms) feels:', false, 11, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q23: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('23', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Being called a ''repeater'' makes you feel:', false, 0, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q24: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('24', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Your family''s reaction to taking a drop year was:', false, 1, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q25: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('25', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Seeing friends who cleared JEE in first attempt makes you feel:', false, 2, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q26: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('26', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'The pressure of your second attempt feels:', false, 3, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q27: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('27', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Your motivation comes mostly from:', false, 4, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q28: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('28', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'After a bad mock test or study day, you recover:', false, 5, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q29: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('29', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Your identity is tied to being an engineer/IIT student:', false, 6, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q30: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('30', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'The thought of not getting into IIT/NIT makes you feel:', false, 7, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q31: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('31', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Your family''s expectations for this attempt are:', false, 8, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q32: Pressure, Identity & Emotional Load
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('32', 'jee', 'repeater', 'Pressure, Identity & Emotional Load', 'Comparison with peers affects your preparation:', false, 9, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q33: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('33', 'jee', 'repeater', 'Execution & Life Stability', 'Your daily routine during repeater preparation is:', false, 0, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q34: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('34', 'jee', 'repeater', 'Execution & Life Stability', 'Your ability to stick to plans has:', false, 1, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q35: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('35', 'jee', 'repeater', 'Execution & Life Stability', 'Your study environment has:', false, 2, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q36: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('36', 'jee', 'repeater', 'Execution & Life Stability', 'Your self-directed learning capacity feels:', false, 3, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q37: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('37', 'jee', 'repeater', 'Execution & Life Stability', 'When your study plan fails, you:', false, 4, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q38: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('38', 'jee', 'repeater', 'Execution & Life Stability', 'Distractions affect your preparation:', false, 5, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q39: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('39', 'jee', 'repeater', 'Execution & Life Stability', 'Your consistency under stress has:', false, 6, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q40: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('40', 'jee', 'repeater', 'Execution & Life Stability', 'Your preparation feels more:', false, 7, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q41: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('41', 'jee', 'repeater', 'Execution & Life Stability', 'Your time management compared to first attempt is:', false, 8, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q42: Execution & Life Stability
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('42', 'jee', 'repeater', 'Execution & Life Stability', 'When you complete a challenging study session, you feel:', false, 9, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q43: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('43', 'jee', 'repeater', 'Career & Technical Orientation', 'Working with your hands (building, fixing, experimenting) appeals to you:', false, 0, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q44: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('44', 'jee', 'repeater', 'Career & Technical Orientation', 'Research and deep technical exploration interests you:', false, 1, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q45: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('45', 'jee', 'repeater', 'Career & Technical Orientation', 'Working in industry with practical projects appeals to you:', false, 2, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q46: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('46', 'jee', 'repeater', 'Career & Technical Orientation', 'Starting your own venture or building something independently interests you:', false, 3, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q47: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('47', 'jee', 'repeater', 'Career & Technical Orientation', 'Teaching or explaining technical concepts to others:', false, 4, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q48: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('48', 'jee', 'repeater', 'Career & Technical Orientation', 'You are open to alternative engineering or technical paths (not just IIT/NIT):', false, 5, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q49: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('49', 'jee', 'repeater', 'Career & Technical Orientation', 'You prefer growth that comes from:', false, 6, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- Q50: Career & Technical Orientation
INSERT INTO possibility_questions (question_id, exam_type, attempt_type, section, prompt, is_multi_select, display_order, version, is_active) VALUES
  ('50', 'jee', 'repeater', 'Career & Technical Orientation', 'Right now, you need more:', false, 7, 1, true)
ON CONFLICT (exam_type, attempt_type, question_id) DO UPDATE SET
  section = EXCLUDED.section,
  prompt = EXCLUDED.prompt,
  is_multi_select = EXCLUDED.is_multi_select,
  display_order = EXCLUDED.display_order,
  updated_at = NOW();

-- =====================================================
-- SECTION 2: INSERT OPTIONS
-- =====================================================

-- Q1 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '1', 'More manageable and sustainable', 0, '{"study_duration_tolerance":3,"endurance_base":3,"comparison_with_first_attempt":2,"repetition_fatigue":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q1 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '1', 'Similar to before', 1, '{"study_duration_tolerance":2,"endurance_base":2,"comparison_with_first_attempt":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q1 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '1', 'More draining than before', 2, '{"study_duration_tolerance":1,"endurance_base":1,"comparison_with_first_attempt":-1,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q1 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '1', 'Much more difficult to sustain', 3, '{"study_duration_tolerance":-2,"endurance_base":-2,"burnout_sensitivity":3,"comparison_with_first_attempt":-2,"repetition_fatigue":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q2 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '2', 'Easier now - I understand it better', 0, '{"endurance_base":2,"recovery_speed":1,"learning_depth_progression":2,"repetition_fatigue":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q2 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '2', 'Neutral - same material, same effort', 1, '{"endurance_base":1,"burnout_sensitivity":0,"learning_depth_progression":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q2 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '2', 'Tiring - I''ve seen this before and it''s draining', 2, '{"endurance_base":-1,"burnout_sensitivity":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q2 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '2', 'Almost unbearable - I can''t do this again', 3, '{"endurance_base":-2,"burnout_sensitivity":3,"fatigue_accumulation":2,"repetition_fatigue":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q3 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '3', 'Refreshed and re-energized', 0, '{"recovery_speed":3,"endurance_base":2,"drop_year_recovery":3,"repetition_fatigue":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q3 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '3', 'Neutral - just a pause', 1, '{"recovery_speed":1,"endurance_base":0,"drop_year_recovery":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q3 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '3', 'Restless - wanted to get back quickly', 2, '{"recovery_speed":-1,"endurance_base":1,"drop_year_recovery":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q3 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '3', 'More tired - the break didn''t help', 3, '{"recovery_speed":-2,"endurance_base":-1,"burnout_sensitivity":2,"drop_year_recovery":-2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q4 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '4', '7–9 hours consistently', 0, '{"study_duration_tolerance":3,"endurance_base":3,"long_term_stamina":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q4 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '4', '5–7 hours', 1, '{"study_duration_tolerance":2,"endurance_base":2,"long_term_stamina":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q4 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '4', '3–5 hours', 2, '{"study_duration_tolerance":1,"endurance_base":1,"fatigue_accumulation":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q4 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '4', 'Less than 3 hours', 3, '{"study_duration_tolerance":-2,"endurance_base":-2,"burnout_sensitivity":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q5 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '5', 'Mostly stable and consistent', 0, '{"endurance_base":3,"long_term_stamina":3,"repetition_fatigue":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q5 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '5', 'Fluctuating but manageable', 1, '{"endurance_base":1,"long_term_stamina":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q5 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '5', 'Gradually declining', 2, '{"endurance_base":-1,"fatigue_accumulation":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q5 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '5', 'Very inconsistent and heavy', 3, '{"endurance_base":-2,"fatigue_accumulation":3,"burnout_sensitivity":3,"repetition_fatigue":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q6 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '6', 'Much better structured and consistent', 0, '{"routine_improvement":3,"execution_base":2,"endurance_base":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q6 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '6', 'Similar structure', 1, '{"routine_improvement":0,"execution_base":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q6 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '6', 'Less structured than before', 2, '{"routine_improvement":-1,"execution_base":-1,"routine_reliability":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q6 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '6', 'Much more chaotic', 3, '{"routine_improvement":-2,"execution_base":-2,"routine_reliability":-2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q7 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '7', 'Comforting and necessary', 0, '{"endurance_base":2,"recovery_speed":1,"repetition_fatigue":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q7 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '7', 'Boring but manageable', 1, '{"endurance_base":1,"burnout_sensitivity":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q7 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '7', 'Draining and tedious', 2, '{"endurance_base":-1,"burnout_sensitivity":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q7 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '7', 'Almost unbearable', 3, '{"endurance_base":-2,"burnout_sensitivity":3,"fatigue_accumulation":2,"repetition_fatigue":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q8 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '8', 'Stable and confident', 0, '{"pressure_tolerance":3,"emotional_recovery":2,"second_attempt_pressure":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q8 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '8', 'Slightly drained but okay', 1, '{"pressure_tolerance":1,"emotional_recovery":0,"second_attempt_pressure":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q8 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '8', 'Heavily drained', 2, '{"pressure_tolerance":-1,"emotional_recovery":-1,"second_attempt_pressure":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q8 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '8', 'Exhausted and overwhelmed', 3, '{"pressure_tolerance":-2,"emotional_recovery":-2,"second_attempt_pressure":3,"burnout_sensitivity":3,"repetition_fatigue":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q9 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '9', 'Almost all planned work consistently', 0, '{"execution_base":3,"routine_reliability":3,"consistency_under_stress":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q9 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '9', 'Most planned work', 1, '{"execution_base":2,"routine_reliability":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q9 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '9', 'Some planned work', 2, '{"execution_base":1,"routine_reliability":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q9 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '9', 'Very little - plans rarely work', 3, '{"execution_base":-2,"routine_reliability":-2,"consistency_under_stress":-2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q10 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '10', 'Sustainable and manageable', 0, '{"endurance_base":3,"repetition_fatigue":-2,"long_term_stamina":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q10 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '10', 'Heavy but manageable', 1, '{"endurance_base":1,"long_term_stamina":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q10 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '10', 'Stressful and draining', 2, '{"endurance_base":-1,"burnout_sensitivity":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q10 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '10', 'Overwhelming and unsustainable', 3, '{"endurance_base":-2,"burnout_sensitivity":3,"fatigue_accumulation":3,"repetition_fatigue":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q11 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '11', 'Much deeper and clearer', 0, '{"physics_engagement":3,"learning_depth_progression":3,"subject_mastery_growth":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q11 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '11', 'Somewhat better', 1, '{"physics_engagement":2,"learning_depth_progression":1,"subject_mastery_growth":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q11 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '11', 'Similar - no real change', 2, '{"physics_engagement":1,"learning_depth_progression":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q11 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '11', 'Worse - I''m more confused', 3, '{"physics_engagement":-2,"learning_depth_progression":-2,"preparation_strategy_change":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q12 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '12', 'Much stronger', 0, '{"chemistry_engagement":3,"subject_mastery_growth":3,"learning_depth_progression":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q12 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '12', 'Somewhat better', 1, '{"chemistry_engagement":2,"subject_mastery_growth":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q12 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '12', 'Similar', 2, '{"chemistry_engagement":1,"subject_mastery_growth":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q12 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '12', 'Weaker', 3, '{"chemistry_engagement":-2,"subject_mastery_growth":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q13 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '13', 'Much more confident and faster', 0, '{"mathematics_engagement":3,"problem_solving_pattern":3,"subject_mastery_growth":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q13 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '13', 'Somewhat improved', 1, '{"mathematics_engagement":2,"problem_solving_pattern":2,"subject_mastery_growth":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q13 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '13', 'Similar level', 2, '{"mathematics_engagement":1,"problem_solving_pattern":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q13 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '13', 'Still struggling', 3, '{"mathematics_engagement":-2,"problem_solving_pattern":-2,"subject_mastery_growth":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q14 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '14', 'Changed significantly - new approach', 0, '{"preparation_strategy_change":3,"adaptability":2,"self_direction_change":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q14 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '14', 'Adjusted slightly', 1, '{"preparation_strategy_change":1,"adaptability":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q14 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '14', 'Stayed mostly the same', 2, '{"preparation_strategy_change":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q14 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '14', 'Become more rigid', 3, '{"preparation_strategy_change":-2,"adaptability":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q15 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '15', 'Focus on understanding why the approach works', 0, '{"concept_vs_problem_solving":3,"learning_style_conceptual":3,"learning_depth_progression":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q15 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '15', 'Balance understanding with pattern recognition', 1, '{"concept_vs_problem_solving":1,"problem_solving_pattern":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q15 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '15', 'Rely more on memorized problem patterns', 2, '{"concept_vs_problem_solving":-1,"problem_solving_pattern":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q15 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '15', 'Try to match to similar problems seen before', 3, '{"concept_vs_problem_solving":-2,"problem_solving_pattern":-1,"learning_depth_progression":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q16 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '16', 'Become more comfortable and intuitive', 0, '{"learning_style_conceptual":3,"theoretical_vs_applied_preference":2,"learning_depth_progression":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q16 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '16', 'Stayed the same', 1, '{"learning_style_conceptual":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q16 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '16', 'Become more confusing', 2, '{"learning_style_conceptual":-1,"theoretical_vs_applied_preference":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q16 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '16', 'Become much more difficult', 3, '{"learning_style_conceptual":-2,"theoretical_vs_applied_preference":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q17 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '17', 'Understanding theory deeply first', 0, '{"theoretical_vs_applied_preference":3,"learning_style_conceptual":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q17 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '17', 'Solving problems while learning', 1, '{"theoretical_vs_applied_preference":0,"problem_solving_pattern":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q17 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '17', 'Applying concepts practically', 2, '{"theoretical_vs_applied_preference":-2,"practical_application_interest":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q17 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '17', 'Repeating solved examples', 3, '{"theoretical_vs_applied_preference":-1,"problem_solving_pattern":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q18 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '18', 'Well-balanced - all three feel strong', 0, '{"pcm_balance":3,"physics_engagement":2,"chemistry_engagement":2,"mathematics_engagement":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q18 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '18', 'Mostly balanced with one stronger', 1, '{"pcm_balance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q18 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '18', 'Unbalanced - one subject much weaker', 2, '{"pcm_balance":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q18 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '18', 'Very unbalanced - multiple weak areas', 3, '{"pcm_balance":-2,"learning_depth_progression":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q19 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '19', 'Stay until clarity - analyze deeply', 0, '{"problem_solving_pattern":3,"concept_vs_problem_solving":2,"learning_depth_progression":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q19 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '19', 'Take help and understand the approach', 1, '{"problem_solving_pattern":2,"adaptability":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q19 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '19', 'Skip and move on', 2, '{"problem_solving_pattern":-1,"consistency_under_stress":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q19 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '19', 'Avoid it entirely', 3, '{"problem_solving_pattern":-2,"consistency_under_stress":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q20 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '20', 'A lot - essential for my understanding', 0, '{"learning_style_visual":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q20 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '20', 'Somewhat', 1, '{"learning_style_visual":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q20 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '20', 'A little', 2, '{"learning_style_visual":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q20 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '20', 'Not much', 3, '{"learning_style_visual":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q21 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '21', 'A lot', 0, '{"innovation_interest":3,"practical_application_interest":3,"hands_on_preference":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q21 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '21', 'Somewhat', 1, '{"innovation_interest":1,"practical_application_interest":1,"hands_on_preference":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q21 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '21', 'A little', 2, '{"innovation_interest":-1,"practical_application_interest":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q21 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '21', 'Not much', 3, '{"innovation_interest":-2,"practical_application_interest":-2,"hands_on_preference":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q22 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '22', 'Very engaging and interesting', 0, '{"systems_thinking":3,"technical_depth_preference":3,"innovation_interest":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q22 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '22', 'Interesting when clear', 1, '{"systems_thinking":1,"technical_depth_preference":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q22 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '22', 'Confusing', 2, '{"systems_thinking":-1,"technical_depth_preference":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q22 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '22', 'Overwhelming', 3, '{"systems_thinking":-2,"technical_depth_preference":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q23 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '23', 'Comfortable - it''s just a label', 0, '{"repeater_identity_stigma":-3,"acceptance_of_alternatives":3,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q23 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '23', 'Slightly uncomfortable but manageable', 1, '{"repeater_identity_stigma":-1,"pressure_tolerance":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q23 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '23', 'Uncomfortable and heavy', 2, '{"repeater_identity_stigma":2,"pressure_sensitivity":2,"social_comparison_sensitivity":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q23 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '23', 'Very painful and shameful', 3, '{"repeater_identity_stigma":3,"pressure_sensitivity":3,"social_comparison_sensitivity":3,"identity_fusion":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q24 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '24', 'Supportive and understanding', 0, '{"family_drop_reaction":-2,"family_expectation_load":-2,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q24 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '24', 'Accepting but concerned', 1, '{"family_drop_reaction":0,"family_expectation_load":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q24 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '24', 'Disappointed and worried', 2, '{"family_drop_reaction":2,"family_expectation_load":2,"second_attempt_pressure":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q24 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '24', 'Very critical and pressuring', 3, '{"family_drop_reaction":3,"family_expectation_load":3,"second_attempt_pressure":3,"pressure_sensitivity":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q25 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '25', 'Happy for them - it doesn''t affect me', 0, '{"social_comparison_sensitivity":-2,"acceptance_of_alternatives":2,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q25 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '25', 'Slightly affected but motivated', 1, '{"social_comparison_sensitivity":0,"pressure_sensitivity":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q25 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '25', 'Uncomfortable and pressured', 2, '{"social_comparison_sensitivity":2,"pressure_sensitivity":2,"second_attempt_pressure":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q25 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '25', 'Very stressed and demotivated', 3, '{"social_comparison_sensitivity":3,"pressure_sensitivity":3,"second_attempt_pressure":3,"emotional_recovery":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q26 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '26', 'Manageable and motivating', 0, '{"second_attempt_pressure":-2,"pressure_tolerance":3,"intrinsic_motivation":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q26 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '26', 'Moderate but okay', 1, '{"second_attempt_pressure":0,"pressure_tolerance":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q26 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '26', 'Heavy and stressful', 2, '{"second_attempt_pressure":2,"pressure_sensitivity":2,"pressure_tolerance":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q26 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '26', 'Overwhelming and crushing', 3, '{"second_attempt_pressure":3,"pressure_sensitivity":3,"pressure_tolerance":-2,"emotional_recovery":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q27 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '27', 'Intrinsic interest in engineering', 0, '{"intrinsic_motivation":3,"external_pressure_motivation":-2,"fear_driven_motivation":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q27 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '27', 'Balanced - both internal and external', 1, '{"intrinsic_motivation":1,"external_pressure_motivation":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q27 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '27', 'Family expectations and pressure', 2, '{"external_pressure_motivation":2,"family_expectation_load":2,"intrinsic_motivation":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q27 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '27', 'Fear of failure and consequences', 3, '{"fear_driven_motivation":3,"external_pressure_motivation":2,"pressure_sensitivity":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q28 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '28', 'Quickly - within hours', 0, '{"emotional_recovery":3,"consistency_under_stress":2,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q28 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '28', 'Within a day', 1, '{"emotional_recovery":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q28 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '28', 'Takes a few days', 2, '{"emotional_recovery":0,"pressure_sensitivity":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q28 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '28', 'Takes a week or more', 3, '{"emotional_recovery":-2,"pressure_sensitivity":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q29 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '29', 'Not at all - it''s just one path', 0, '{"identity_fusion":-3,"acceptance_of_alternatives":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q29 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '29', 'Somewhat - but flexible', 1, '{"identity_fusion":0,"acceptance_of_alternatives":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q29 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '29', 'Significantly - it matters to me', 2, '{"identity_fusion":2,"acceptance_of_alternatives":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q29 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '29', 'Completely - I can''t imagine anything else', 3, '{"identity_fusion":3,"acceptance_of_alternatives":-2,"pressure_sensitivity":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q30 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '30', 'Disappointed but open to alternatives', 0, '{"acceptance_of_alternatives":3,"pressure_sensitivity":-2,"fear_driven_motivation":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q30 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '30', 'Worried but manageable', 1, '{"acceptance_of_alternatives":1,"pressure_sensitivity":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q30 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '30', 'Very anxious', 2, '{"acceptance_of_alternatives":-1,"pressure_sensitivity":2,"fear_driven_motivation":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q30 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '30', 'Devastated - it would feel like failure', 3, '{"acceptance_of_alternatives":-3,"pressure_sensitivity":3,"fear_driven_motivation":3,"identity_fusion":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q31 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '31', 'Realistic and supportive', 0, '{"family_expectation_load":-2,"second_attempt_pressure":-1,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q31 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '31', 'Moderate', 1, '{"family_expectation_load":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q31 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '31', 'High and pressuring', 2, '{"family_expectation_load":2,"second_attempt_pressure":2,"pressure_sensitivity":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q31 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '31', 'Very high and unrealistic', 3, '{"family_expectation_load":3,"second_attempt_pressure":3,"pressure_sensitivity":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q32 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '32', 'Not at all - I focus on myself', 0, '{"comparison_sensitivity":-2,"social_comparison_sensitivity":-2,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q32 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '32', 'Slightly - sometimes motivating', 1, '{"comparison_sensitivity":0,"social_comparison_sensitivity":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q32 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '32', 'Often - makes me stressed', 2, '{"comparison_sensitivity":2,"social_comparison_sensitivity":2,"pressure_sensitivity":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q32 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '32', 'Constantly - it''s overwhelming', 3, '{"comparison_sensitivity":3,"social_comparison_sensitivity":3,"pressure_sensitivity":3,"emotional_recovery":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q33 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '33', 'Very structured and consistent', 0, '{"routine_reliability":3,"execution_base":3,"routine_improvement":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q33 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '33', 'Mostly structured', 1, '{"routine_reliability":2,"execution_base":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q33 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '33', 'Loose and inconsistent', 2, '{"routine_reliability":-1,"execution_base":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q33 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '33', 'Chaotic and unpredictable', 3, '{"routine_reliability":-2,"execution_base":-2,"consistency_under_stress":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q34 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '34', 'Improved significantly', 0, '{"routine_improvement":3,"execution_base":3,"self_direction_change":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q34 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '34', 'Stayed similar', 1, '{"routine_improvement":0,"execution_base":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q34 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '34', 'Worsened', 2, '{"routine_improvement":-2,"execution_base":-1,"consistency_under_stress":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q34 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '34', 'Become much worse', 3, '{"routine_improvement":-3,"execution_base":-2,"consistency_under_stress":-3,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q35 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '35', 'Improved significantly - better setup', 0, '{"environment_adaptation":3,"self_direction_change":2,"execution_base":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q35 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '35', 'Stayed similar', 1, '{"environment_adaptation":0}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q35 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '35', 'Remained challenging', 2, '{"environment_adaptation":-1,"distraction_control":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q35 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '35', 'Become worse', 3, '{"environment_adaptation":-2,"distraction_control":-2,"execution_base":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q36 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '36', 'Much stronger now', 0, '{"self_driven_capacity":3,"self_direction_change":3,"execution_base":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q36 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '36', 'Somewhat better', 1, '{"self_driven_capacity":2,"self_direction_change":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q36 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '36', 'Similar to before', 2, '{"self_driven_capacity":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q36 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '36', 'Weaker', 3, '{"self_driven_capacity":-2,"self_direction_change":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q37 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '37', 'Adapt quickly and find alternatives', 0, '{"adaptability":3,"consistency_under_stress":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q37 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '37', 'Adjust gradually', 1, '{"adaptability":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q37 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '37', 'Stick to original plan even if failing', 2, '{"adaptability":-1,"consistency_under_stress":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q37 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '37', 'Give up on planning', 3, '{"adaptability":-2,"consistency_under_stress":-2,"execution_base":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q38 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '38', 'Minimally - I control them well', 0, '{"distraction_control":3,"execution_base":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q38 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '38', 'Moderately - manageable', 1, '{"distraction_control":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q38 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '38', 'Significantly - often disrupt focus', 2, '{"distraction_control":-1,"execution_base":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q38 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '38', 'Very much - constant struggle', 3, '{"distraction_control":-2,"execution_base":-2,"consistency_under_stress":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q39 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '39', 'Improved significantly', 0, '{"consistency_under_stress":3,"pressure_tolerance":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q39 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '39', 'Stayed similar', 1, '{"consistency_under_stress":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q39 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '39', 'Worsened', 2, '{"consistency_under_stress":-1,"pressure_sensitivity":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q39 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '39', 'Become much worse', 3, '{"consistency_under_stress":-2,"pressure_sensitivity":2,"repetition_fatigue":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q40 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '40', 'Self-driven and independent', 0, '{"self_driven_capacity":3,"self_direction_change":2,"execution_base":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q40 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '40', 'Balanced - self and coaching', 1, '{"self_driven_capacity":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q40 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '40', 'Coaching-dependent', 2, '{"self_driven_capacity":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q40 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '40', 'Forced and external', 3, '{"self_driven_capacity":-2,"execution_base":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q41 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '41', 'Much better', 0, '{"execution_base":3,"routine_improvement":2,"self_direction_change":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q41 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '41', 'Somewhat better', 1, '{"execution_base":2,"routine_improvement":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q41 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '41', 'Similar', 2, '{"execution_base":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q41 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '41', 'Worse', 3, '{"execution_base":-2,"routine_reliability":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q42 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '42', 'Accomplished and energized', 0, '{"execution_base":2,"intrinsic_motivation":2,"endurance_base":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q42 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '42', 'Satisfied', 1, '{"execution_base":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q42 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '42', 'Relieved but tired', 2, '{"execution_base":0,"fatigue_accumulation":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q42 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '42', 'Exhausted and drained', 3, '{"execution_base":-1,"fatigue_accumulation":2,"burnout_sensitivity":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q43 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '43', 'A lot', 0, '{"hands_on_preference":3,"practical_application_interest":3,"industry_orientation":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q43 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '43', 'Somewhat', 1, '{"hands_on_preference":1,"practical_application_interest":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q43 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '43', 'A little', 2, '{"hands_on_preference":-1,"practical_application_interest":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q43 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '43', 'Not much', 3, '{"hands_on_preference":-2,"practical_application_interest":-2,"research_academic_preference":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q44 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '44', 'A lot', 0, '{"research_academic_preference":3,"technical_depth_preference":3,"theoretical_vs_applied_preference":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q44 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '44', 'Somewhat', 1, '{"research_academic_preference":1,"technical_depth_preference":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q44 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '44', 'A little', 2, '{"research_academic_preference":-1,"technical_depth_preference":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q44 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '44', 'Not much', 3, '{"research_academic_preference":-2,"technical_depth_preference":-2,"industry_orientation":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q45 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '45', 'A lot', 0, '{"industry_orientation":3,"practical_application_interest":3,"hands_on_preference":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q45 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '45', 'Somewhat', 1, '{"industry_orientation":1,"practical_application_interest":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q45 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '45', 'A little', 2, '{"industry_orientation":-1,"practical_application_interest":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q45 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '45', 'Not much', 3, '{"industry_orientation":-2,"practical_application_interest":-2,"research_academic_preference":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q46 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '46', 'A lot', 0, '{"entrepreneurship_interest":3,"innovation_building_preference":3,"alternative_path_readiness":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q46 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '46', 'Somewhat', 1, '{"entrepreneurship_interest":1,"innovation_building_preference":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q46 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '46', 'A little', 2, '{"entrepreneurship_interest":-1,"innovation_building_preference":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q46 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '46', 'Not much', 3, '{"entrepreneurship_interest":-2,"innovation_building_preference":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q47 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '47', 'Feels natural and enjoyable', 0, '{"teaching_helping_inclination":3}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q47 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '47', 'Is okay', 1, '{"teaching_helping_inclination":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q47 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '47', 'Is not my thing', 2, '{"teaching_helping_inclination":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q47 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '47', 'Feels difficult', 3, '{"teaching_helping_inclination":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q48 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '48', 'Very open', 0, '{"alternative_path_readiness":3,"acceptance_of_alternatives":3,"pressure_sensitivity":-2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q48 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '48', 'Somewhat open', 1, '{"alternative_path_readiness":1,"acceptance_of_alternatives":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q48 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '48', 'Slightly open', 2, '{"alternative_path_readiness":-1,"acceptance_of_alternatives":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q48 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '48', 'Not open - only IIT/NIT', 3, '{"alternative_path_readiness":-3,"acceptance_of_alternatives":-3,"identity_fusion":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q49 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '49', 'Deep technical specialization', 0, '{"technical_depth_preference":3,"research_academic_preference":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q49 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '49', 'Practical application and building', 1, '{"practical_application_interest":3,"innovation_building_preference":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q49 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '49', 'Balanced - both depth and application', 2, '{"technical_depth_preference":1,"practical_application_interest":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q49 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '49', 'Flexibility and exploration', 3, '{"alternative_path_readiness":2,"adaptability":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q50 Option A
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('A', 'jee', 'repeater', '50', 'Clarity on what fits you', 0, '{"alternative_path_readiness":2,"acceptance_of_alternatives":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q50 Option B
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('B', 'jee', 'repeater', '50', 'Direction and purpose', 1, '{"intrinsic_motivation":1,"alternative_path_readiness":1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q50 Option C
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('C', 'jee', 'repeater', '50', 'Stability and security', 2, '{"pressure_sensitivity":-1,"alternative_path_readiness":-1}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Q50 Option D
INSERT INTO possibility_question_options (option_id, exam_type, attempt_type, question_id, label, display_order, signal_impacts) VALUES
  ('D', 'jee', 'repeater', '50', 'Time and space to recover', 3, '{"repetition_fatigue":2,"burnout_sensitivity":2,"emotional_recovery":2}'::jsonb)
ON CONFLICT (exam_type, attempt_type, question_id, option_id) DO UPDATE SET
  label = EXCLUDED.label,
  display_order = EXCLUDED.display_order,
  signal_impacts = EXCLUDED.signal_impacts;

-- Migration complete
