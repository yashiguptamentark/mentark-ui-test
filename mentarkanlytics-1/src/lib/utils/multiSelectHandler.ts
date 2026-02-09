/**
 * Multi-Select Question Handler
 * 
 * Utilities for handling multi-select questions in the questions page.
 */

export interface MultiSelectResponse {
  question_id: string;
  selected_options: string[];
}

/**
 * Check if a question is multi-select based on its text or question_id
 */
export function isMultiSelectQuestion(question: {
  question_id: string;
  text: string;
}): boolean {
  // Comprehensive list of all multi-select questions across all degrees
  const multiSelectQuestionIds = [
    // BBA Year 1
    'BBA_Y1_Q31',
    'BBA_Y1_Q32',
    'BBA_Y1_Q33',
    'BBA_Y1_Q34',
    'BBA_Y1_Q35',
    // BBA Year 2
    'BBA_Y2_Q7',  // Career intention
    'BBA_Y2_Q32', // Current skills
    // BBA Year 3
    'BBA_Y3_Q45', // Subject interests
    'BBA_Y3_Q46', // Extracurricular activities
    // BA General Year 1
    'BA_Y1_Q2',   // Subject affinity (select up to 2)
    'BA_Y1_Q34',  // Activities energize (select up to 2)
    'BA_Y1_Q35',  // Skills to focus (select up to 2)
    // BA General Year 2
    'BA_Y2_Q1',   // Subject affinity (select up to 2)
    'BA_Y2_Q7',   // Topics explored (select up to 2)
    'BA_Y2_Q14',  // Active initiatives (select up to 2)
    'BA_Y2_Q36',  // Topics naturally explored (select up to 2)
    // BA General Year 3
    'BA_Y3_Q3',   // Subject affinity (select up to 2)
    'BA_Y3_Q26',  // Active initiatives (select up to 2)
    'BA_Y3_Q31',  // Topics explored (select up to 2)
    'BA_Y3_Q43',  // Outcome priorities (select up to 2)
    // BPharm Year 1
    'BPHARM_Y1_Q1',
    'BPHARM_Y1_Q4',
    'BPHARM_Y1_Q8',
    'BPHARM_Y1_Q13',
    'BPHARM_Y1_Q14',
    'BPHARM_Y1_Q16',
    'BPHARM_Y1_Q17',
    // BPharm Year 2
    'BPHARM_Y2_Q1',
    'BPHARM_Y2_Q2',
    'BPHARM_Y2_Q3',
    'BPHARM_Y2_Q5',
    'BPHARM_Y2_Q12',
    'BPHARM_Y2_Q23',
    'BPHARM_Y2_Q34', // Select up to 2
    'BPHARM_Y2_Q35',
    'BPHARM_Y2_Q37',
    // BPharm Year 3
    'BPHARM_Y3_Q1',
    'BPHARM_Y3_Q2',
    'BPHARM_Y3_Q3',
    'BPHARM_Y3_Q4',
    'BPHARM_Y3_Q5',
    'BPHARM_Y3_Q8',
    'BPHARM_Y3_Q16',
    'BPHARM_Y3_Q32', // Select up to 2
    'BPHARM_Y3_Q36',
    'BPHARM_Y3_Q38',
    'BPHARM_Y3_Q44',
    // BPharm Year 4
    'BPHARM_Y4_Q2',
    'BPHARM_Y4_Q14',
    'BPHARM_Y4_Q19',
    'BPHARM_Y4_Q20',
    'BPHARM_Y4_Q22',
    'BPHARM_Y4_Q23',
    'BPHARM_Y4_Q24',
    'BPHARM_Y4_Q28', // Select up to 2
    'BPHARM_Y4_Q41',
    'BPHARM_Y4_Q48',
    'BPHARM_Y4_Q49',
    // B.Sc Physics Year 3 (lowercase format with zero-padding)
    'bsc_physics_y3_q01', // Select up to 3
    'bsc_physics_y3_q20', // Select up to 3
    'bsc_physics_y3_q29', // Select up to 3
    'bsc_physics_y3_q39', // Select up to 3
    'bsc_physics_y3_q42', // Select up to 2
    'bsc_physics_y3_q48',
    // JMC Year 1
    'JMC_Y1_Q30', // Select up to 3
    // JMC Year 2
    'JMC_Y2_Q32', // Select up to 3
    'JMC_Y2_Q37', // Select up to 2
    'JMC_Y2_Q39', // Select up to 2
    'JMC_Y2_Q41', // Select up to 2
    // JMC Year 3
    'JMC_Y3_Q35', // Select up to 3
    'JMC_Y3_Q39', // Select up to 2
    'JMC_Y3_Q41', // Select up to 2
    'JMC_Y3_Q44', // Select up to 2
    'JMC_Y3_Q45', // Select up to 2
    'JMC_Y3_Q49', // Select up to 2
    'JMC_Y3_Q51', // Select up to 3
    'JMC_Y3_Q53', // Select up to 3
    'JMC_Y3_Q55', // Select up to 2
    // B.Sc Mathematics Year 2
    'BSC_MATH_Y2_Q22', // Select up to 3
    'BSC_MATH_Y2_Q23', // Select up to 2
    'BSC_MATH_Y2_Q24', // Select up to 2
    'BSC_MATH_Y2_Q31', // Select all that apply
    // B.Sc Mathematics Year 3
    'BSC_MATH_Y3_Q1', // Select up to 3
    'BSC_MATH_Y3_Q25', // Select up to 3
    'BSC_MATH_Y3_Q28', // Select all that apply
    'BSC_MATH_Y3_Q39', // Select up to 3
    // B.Sc Biotechnology Year 1 (bsc-bio)
    'BSC_BIO_Y1_Q1', // Select up to 2
    'BSC_BIO_Y1_Q4', // Select up to 2
    'BSC_BIO_Y1_Q19', // Select up to 2
    'BSC_BIO_Y1_Q28', // Select up to 2
    'BSC_BIO_Y1_Q41', // Select up to 2
    'BSC_BIO_Y1_Q43', // Select up to 3
    // B.Sc Biology Year 1 (bsc-biology) - Identity Questions
    'BSC_BIO_Y1_Q3', // Select all that apply - What excites you about biology
    'BSC_BIO_Y1_Q5', // Select all that apply - Influences on decision
    'BSC_BIO_Y1_Q7', // Select all that apply - Ideal work environment
    // B.Sc Biology Year 2 (bsc-biology) - Identity Questions
    'BSC_BIO_Y2_Q3', // Select all that apply - Competitive exam planning
    'BSC_BIO_Y2_Q4', // Select all that apply - Research vs industry preference
    'BSC_BIO_Y2_Q7', // Select all that apply - Tech pivot consideration
    // B.Sc Biotechnology Year 2 (bsc-bio - different stream)
    'BSC_BIO_Y2_Q1', // Select up to 2 (Biotechnology - already exists)
    'BSC_BIO_Y2_Q5', // Select up to 2 (Biotechnology - already exists)
    'BSC_BIO_Y2_Q15', // Select up to 2 (Biotechnology)
    'BSC_BIO_Y2_Q24', // Select up to 2 (Biotechnology)
    'BSC_BIO_Y2_Q37', // Select up to 2 (Biotechnology)
    // B.Sc Biotechnology Year 3
    'BSC_BIO_Y3_Q1', // Select up to 2
    'BSC_BIO_Y3_Q25', // Select up to 2
    'BSC_BIO_Y3_Q29', // Select up to 3
    'BSC_BIO_Y3_Q36', // Select up to 2
    'BSC_BIO_Y3_Q39', // Select up to 3
    'BSC_BIO_Y3_Q41', // Select up to 3
    'BSC_BIO_Y3_Q42', // Select up to 2
    // B.Sc Computer Science Year 1
    'BSC_CS_Y1_Q1', // Select up to 2
    'BSC_CS_Y1_Q3', // Select up to 2
    'BSC_CS_Y1_Q5', // Select up to 2
    'BSC_CS_Y1_Q10', // Select up to 2
    'BSC_CS_Y1_Q15', // Select up to 2
    'BSC_CS_Y1_Q22', // Select up to 2
    'BSC_CS_Y1_Q25', // Select up to 2
    'BSC_CS_Y1_Q28', // Select up to 2
    'BSC_CS_Y1_Q29', // Select up to 2
    'BSC_CS_Y1_Q35', // Select up to 2
    'BSC_CS_Y1_Q40', // Select up to 2
    // B.Sc Computer Science Year 2
    'BSC_CS_Y2_Q1', // Select up to 2
    'BSC_CS_Y2_Q21', // Select up to 2
    // B.Sc Chemistry Year 1
    'BSC_CHEM_Y1_Q3', // Select up to 3
    'BSC_CHEM_Y1_Q5', // Select up to 3
    'BSC_CHEM_Y1_Q7', // Select up to 3
    'BSC_CHEM_Y1_Q16', // Select up to 3
    'BSC_CHEM_Y1_Q24', // Select up to 3
    'BSC_CHEM_Y1_Q29', // Select up to 3
    'BSC_CHEM_Y1_Q30', // Select up to 3
    'BSC_CHEM_Y1_Q35', // Select up to 3
    'BSC_CHEM_Y1_Q40', // Select up to 3
    // B.Sc Chemistry Year 2
    'BSC_CHEM_Y2_Q2', // Select up to 2
    'BSC_CHEM_Y2_Q5', // Select up to 2
    'BSC_CHEM_Y2_Q11', // Select up to 2
    'BSC_CHEM_Y2_Q20', // Select up to 2
    'BSC_CHEM_Y2_Q28', // Select up to 2
    'BSC_CHEM_Y2_Q32', // Select up to 2
    'BSC_CHEM_Y2_Q37', // Select up to 2
    'BSC_CHEM_Y2_Q40', // Select up to 2
    // B.Sc Chemistry Year 3
    'BSC_CHEM_Y3_Q1', // Select up to 3
    'BSC_CHEM_Y3_Q20', // Select up to 3
    'BSC_CHEM_Y3_Q29', // Select up to 3
    'BSC_CHEM_Y3_Q40', // Select up to 3
    'BSC_CHEM_Y3_Q45', // Select up to 2
  ];
  
  if (multiSelectQuestionIds.includes(question.question_id)) {
    return true;
  }
  
  // Check if text contains "Select all that apply" or "Select up to"
  const lowerText = question.text.toLowerCase();
  if (lowerText.includes('select all that apply') || lowerText.includes('select up to')) {
    return true;
  }
  
  return false;
}

/**
 * Get maximum number of selections allowed for a multi-select question
 * Returns undefined if no limit is specified
 */
export function getMaxSelections(question: {
  question_id: string;
  text: string;
}): number | undefined {
  // Check question text for "Select up to X" pattern
  const match = question.text.match(/select up to (\d+)/i);
  if (match) {
    return parseInt(match[1], 10);
  }
  
  // Default max selections for specific questions
  const maxSelectionsMap: Record<string, number | undefined> = {
    // BPharm questions with "Select up to 2"
    'BPHARM_Y2_Q34': 2,
    'BPHARM_Y3_Q32': 2,
    'BPHARM_Y4_Q28': 2,
    // B.Sc Physics questions (lowercase format with zero-padding)
    'bsc_physics_y3_q01': 3,
    'bsc_physics_y3_q20': 3,
    'bsc_physics_y3_q29': 3,
    'bsc_physics_y3_q39': 3,
    'bsc_physics_y3_q42': 2,
    // JMC questions
    'JMC_Y1_Q30': 3,
    'JMC_Y2_Q32': 3,
    'JMC_Y2_Q37': 2,
    'JMC_Y2_Q39': 2,
    'JMC_Y2_Q41': 2,
    'JMC_Y3_Q35': 3,
    'JMC_Y3_Q39': 2,
    'JMC_Y3_Q41': 2,
    'JMC_Y3_Q44': 2,
    'JMC_Y3_Q45': 2,
    'JMC_Y3_Q49': 2,
    'JMC_Y3_Q51': 3,
    'JMC_Y3_Q53': 3,
    'JMC_Y3_Q55': 2,
    // BA General questions (all "Select up to 2")
    'BA_Y1_Q2': 2,
    'BA_Y1_Q34': 2,
    'BA_Y1_Q35': 2,
    'BA_Y2_Q1': 2,
    'BA_Y2_Q7': 2,
    'BA_Y2_Q14': 2,
    'BA_Y2_Q36': 2,
    'BA_Y3_Q3': 2,
    'BA_Y3_Q26': 2,
    'BA_Y3_Q31': 2,
    'BA_Y3_Q43': 2,
    // B.Sc Mathematics Year 2
    'BSC_MATH_Y2_Q22': 3, // Select up to 3
    'BSC_MATH_Y2_Q23': 2, // Select up to 2
    'BSC_MATH_Y2_Q24': 2, // Select up to 2
    'BSC_MATH_Y2_Q31': undefined, // Select all that apply (no limit)
    // B.Sc Mathematics Year 3
    'BSC_MATH_Y3_Q1': 3, // Select up to 3
    'BSC_MATH_Y3_Q25': 3, // Select up to 3
    'BSC_MATH_Y3_Q28': undefined, // Select all that apply (no limit)
    'BSC_MATH_Y3_Q39': 3, // Select up to 3
    // B.Sc Biotechnology Year 1
    'BSC_BIO_Y1_Q1': 2, // Select up to 2
    'BSC_BIO_Y1_Q4': 2, // Select up to 2
    'BSC_BIO_Y1_Q19': 2, // Select up to 2
    'BSC_BIO_Y1_Q28': 2, // Select up to 2
    'BSC_BIO_Y1_Q41': 2, // Select up to 2
    'BSC_BIO_Y1_Q43': 3, // Select up to 3
    // B.Sc Biotechnology Year 2
    'BSC_BIO_Y2_Q1': 2, // Select up to 2
    'BSC_BIO_Y2_Q5': 2, // Select up to 2
    'BSC_BIO_Y2_Q15': 2, // Select up to 2
    'BSC_BIO_Y2_Q24': 2, // Select up to 2
    'BSC_BIO_Y2_Q37': 2, // Select up to 2
    // B.Sc Biotechnology Year 3
    'BSC_BIO_Y3_Q1': 2, // Select up to 2
    'BSC_BIO_Y3_Q25': 2, // Select up to 2
    'BSC_BIO_Y3_Q29': 3, // Select up to 3
    'BSC_BIO_Y3_Q36': 2, // Select up to 2
    'BSC_BIO_Y3_Q39': 3, // Select up to 3
    'BSC_BIO_Y3_Q41': 3, // Select up to 3
    'BSC_BIO_Y3_Q42': 2, // Select up to 2
    // B.Sc Computer Science Year 1
    'BSC_CS_Y1_Q1': 2, // Select up to 2
    'BSC_CS_Y1_Q3': 2, // Select up to 2
    'BSC_CS_Y1_Q5': 2, // Select up to 2
    'BSC_CS_Y1_Q10': 2, // Select up to 2
    'BSC_CS_Y1_Q15': 2, // Select up to 2
    'BSC_CS_Y1_Q22': 2, // Select up to 2
    'BSC_CS_Y1_Q25': 2, // Select up to 2
    'BSC_CS_Y1_Q28': 2, // Select up to 2
    'BSC_CS_Y1_Q29': 2, // Select up to 2
    'BSC_CS_Y1_Q35': 2, // Select up to 2
    'BSC_CS_Y1_Q40': 2, // Select up to 2
    // B.Sc Computer Science Year 2
    'BSC_CS_Y2_Q1': 2, // Select up to 2
    'BSC_CS_Y2_Q21': 2, // Select up to 2
    // B.Sc Chemistry Year 1
    'BSC_CHEM_Y1_Q3': 3, // Select up to 3
    'BSC_CHEM_Y1_Q5': 3, // Select up to 3
    'BSC_CHEM_Y1_Q7': 3, // Select up to 3
    'BSC_CHEM_Y1_Q16': 3, // Select up to 3
    'BSC_CHEM_Y1_Q24': 3, // Select up to 3
    'BSC_CHEM_Y1_Q29': 3, // Select up to 3
    'BSC_CHEM_Y1_Q30': 3, // Select up to 3
    'BSC_CHEM_Y1_Q35': 3, // Select up to 3
    'BSC_CHEM_Y1_Q40': 3, // Select up to 3
    // B.Sc Chemistry Year 2
    'BSC_CHEM_Y2_Q2': 2, // Select up to 2
    'BSC_CHEM_Y2_Q5': 2, // Select up to 2
    'BSC_CHEM_Y2_Q11': 2, // Select up to 2
    'BSC_CHEM_Y2_Q20': 2, // Select up to 2
    'BSC_CHEM_Y2_Q28': 2, // Select up to 2
    'BSC_CHEM_Y2_Q32': 2, // Select up to 2
    'BSC_CHEM_Y2_Q37': 2, // Select up to 2
    'BSC_CHEM_Y2_Q40': 2, // Select up to 2
    // B.Sc Chemistry Year 3
    'BSC_CHEM_Y3_Q1': 3, // Select up to 3
    'BSC_CHEM_Y3_Q20': 3, // Select up to 3
    'BSC_CHEM_Y3_Q29': 3, // Select up to 3
    'BSC_CHEM_Y3_Q40': 3, // Select up to 3
    'BSC_CHEM_Y3_Q45': 2, // Select up to 2
  };
  
  return maxSelectionsMap[question.question_id];
}

/**
 * Toggle option selection for multi-select questions
 */
export function toggleMultiSelectOption(
  currentSelections: string[],
  optionId: string
): string[] {
  if (currentSelections.includes(optionId)) {
    return currentSelections.filter(id => id !== optionId);
  } else {
    return [...currentSelections, optionId];
  }
}

/**
 * Format multi-select response for API submission
 */
export function formatMultiSelectResponse(
  questionId: string,
  selectedOptions: string[]
): string {
  // Store as JSON array string
  return JSON.stringify(selectedOptions);
}

/**
 * Parse multi-select response from storage
 */
export function parseMultiSelectResponse(response: string): string[] {
  try {
    const parsed = JSON.parse(response);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch {
    // If not JSON, treat as single selection
    return response ? [response] : [];
  }
}

