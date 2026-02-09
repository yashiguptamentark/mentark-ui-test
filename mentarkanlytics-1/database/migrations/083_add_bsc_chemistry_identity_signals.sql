-- =====================================================
-- MIGRATION 083: Add Missing Identity and Chemistry-Specific Signals
-- Adds signals required for B.Sc Chemistry Y1 enhanced questions
-- =====================================================
--
-- This migration adds:
-- - Identity signals: choice_clarity, intrinsic_interest (domain: 'identity' or 'psychological')
-- - Chemistry Triangle signals: theoretical_chemistry_curiosity, quantitative_reasoning, experimental_lab_affinity
-- - Career signals: career_awareness_entry, research_interest, teaching_interest, industry_interest, tech_interest
-- - Other missing signals used in mappings
-- =====================================================

-- =====================================================
-- STEP 1: Add 'identity' domain if not in CHECK constraint
-- =====================================================
-- Note: If 'identity' domain doesn't exist, we'll use 'psychological' instead
-- Check constraint modification is handled in migration 048

-- =====================================================
-- STEP 2: Insert Identity Signals (use 'psychological' domain for compatibility)
-- =====================================================

-- choice_clarity: Clarity of choice/decision about pursuing chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('choice_clarity', 'psychological', 'Clarity and confidence in the decision to pursue chemistry as a field of study', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- intrinsic_interest: Genuine interest in chemistry vs external pressure
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('intrinsic_interest', 'psychological', 'Genuine internal interest and curiosity in chemistry, independent of external rewards or pressure', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- STEP 3: Insert Chemistry Triangle Signals
-- =====================================================

-- theoretical_chemistry_curiosity: Interest in understanding chemical concepts and mechanisms
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('theoretical_chemistry_curiosity', 'academic', 'Interest in understanding theoretical chemistry concepts, reaction mechanisms, and fundamental principles', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- quantitative_reasoning: Comfort with stoichiometry and calculations
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('quantitative_reasoning', 'academic', 'Ability to reason quantitatively in chemistry, including stoichiometry, equilibrium calculations, and thermodynamics', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- experimental_lab_affinity: Interest in lab work and hands-on chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('experimental_lab_affinity', 'academic', 'Interest and comfort with laboratory work, experimental chemistry, and hands-on synthesis', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = EXCLUDED.domain,
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- STEP 4: Insert Career Signals
-- =====================================================

-- career_awareness_entry: Awareness of career paths when entering chemistry
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('career_awareness_entry', 'psychological', 'Awareness and knowledge of career paths available to chemistry graduates at the time of entry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- research_interest: Interest in pursuing research career
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('research_interest', 'psychological', 'Interest in pursuing academic research, PhD, and research scientist careers', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- teaching_interest: Interest in teaching career
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('teaching_interest', 'psychological', 'Interest in pursuing teaching careers at schools, colleges, or universities', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- industry_interest: Interest in industry/pharma careers
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('industry_interest', 'psychological', 'Interest in pursuing careers in pharmaceutical industry, chemical industry, or applied chemistry', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- tech_interest: Interest in tech/data science careers
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('tech_interest', 'psychological', 'Interest in transitioning to technology, data science, or computational chemistry careers', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- STEP 5: Insert Other Missing Signals
-- =====================================================

-- theoretical_curiosity: General theoretical curiosity (used in triangle)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('theoretical_curiosity', 'psychological', 'General curiosity about theoretical concepts and understanding the "why" behind phenomena', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- orientation domain signals (for triangle)
INSERT INTO signal_definitions (signal_name, domain, definition, version, deprecated) VALUES
('orientation', 'psychological', 'General orientation toward learning and career preferences', 1, FALSE)
ON CONFLICT (signal_name) DO UPDATE SET 
  domain = COALESCE(EXCLUDED.domain, signal_definitions.domain),
  definition = EXCLUDED.definition,
  deprecated = FALSE;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these after migration to verify:
--
-- SELECT signal_name, domain FROM signal_definitions 
-- WHERE signal_name IN (
--   'choice_clarity', 'intrinsic_interest', 'theoretical_chemistry_curiosity',
--   'quantitative_reasoning', 'experimental_lab_affinity', 'career_awareness_entry',
--   'research_interest', 'teaching_interest', 'industry_interest', 'tech_interest'
-- )
-- ORDER BY signal_name;
-- =====================================================

-- =====================================================
-- MIGRATION 083 COMPLETE
-- =====================================================





