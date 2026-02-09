/**
 * STREAM TO BRANCH MAPPER
 * 
 * Maps graduate analytics stream IDs to Career Stimulation Engine branch names.
 */

import { Stream } from '../types/graduate';

/**
 * Map stream ID to Career Stimulation Engine branch name (for API)
 */
export function mapStreamToBranch(stream: Stream | null): string | null {
  if (!stream) return null;

  const mapping: Record<Stream, string> = {
    // Engineering streams
    'cs_it': 'CSE',
    'mechanical': 'Mechanical',
    'electrical': 'Electrical',
    'electronics': 'Electronics',
    // Commerce streams
    'bcom': 'Commerce',
    'bba': 'BBA',
    'ba_economics': 'Commerce',
    // Science streams
    'computer_science': 'BSC', // B.Sc. Computer Science uses 'BSC' branch code
    'biotechnology': 'BSC', // B.Sc. Biotechnology / Life Sciences uses 'BSC' branch code
    'mathematics': 'MATH', // B.Sc. Mathematics uses 'MATH' branch code
    'physics': 'BSC_PHYSICS', // B.Sc. Physics uses 'BSC_PHYSICS' branch code for API routes
    'chemistry': 'BSC_CHEM', // B.Sc. Chemistry uses 'BSC_CHEM' branch code for API routes
    'biology': 'BSC_BIO', // B.Sc. Biology uses 'BSC_BIO' branch code for API routes
    // Arts streams
    'psychology': 'BA', // BA Psychology uses 'BA' branch code in database and API
    'political_science': 'BA', // BA Political Science uses 'BA' branch code in database and API
    'sociology': 'BA', // BA Sociology uses 'BA' branch code in database and API
    'mass_communication': 'Arts',
    'ba_general': 'Arts',
    // Note: English, History, Philosophy removed - not yet supported
    // Pharmacy streams
    'bpharm': 'Pharmacy',
  };

  return mapping[stream] || null;
}

/**
 * Map stream ID to database branch code (for querying questions)
 */
export function mapStreamToBranchCode(stream: Stream | null): string | null {
  if (!stream) return null;

  const mapping: Record<Stream, string> = {
    // Engineering streams
    'cs_it': 'CSE',
    'mechanical': 'ME',
    'electrical': 'EE',
    'electronics': 'ECE',
    // Commerce streams
    'bcom': 'COMMERCE',
    'bba': 'BBA',
    'ba_economics': 'COMMERCE',
    // Science streams
    'computer_science': 'BSC', // B.Sc. Computer Science uses 'BSC' branch code
    'biotechnology': 'BSC', // B.Sc. Biotechnology / Life Sciences uses 'BSC' branch code
    'mathematics': 'MATH', // B.Sc. Mathematics uses 'MATH' branch code
    'physics': 'PHYSICS', // B.Sc. Physics uses 'PHYSICS' branch code for database queries
    'chemistry': 'BSC_CHEM', // B.Sc. Chemistry uses 'BSC_CHEM' branch code for database queries
    'biology': 'BSC_BIO', // B.Sc. Biology uses 'BSC_BIO' branch code for database queries
    // Arts streams
    'psychology': 'BA', // BA Psychology uses 'BA' branch code in database (same as BA Sociology)
    'political_science': 'BA', // BA Political Science uses 'BA' branch code in database (same as BA Sociology and BA Psychology)
    'sociology': 'BA', // BA Sociology uses 'BA' branch code in database
    'mass_communication': 'JMC', // JMC uses 'JMC' branch code in database
    'ba_general': 'BA_GENERAL', // BA General uses 'BA_GENERAL' branch code in database
    // Note: English removed from UI - not yet supported
    // Pharmacy streams
    'bpharm': 'PHARMACY',
  };

  return mapping[stream] || null;
}

/**
 * Check if stream is supported for Career Stimulation Engine
 */
export function isStreamSupported(stream: Stream | null): boolean {
  if (!stream) return false;
  
  const supportedStreams: Stream[] = [
    // Engineering streams
    'cs_it', 'mechanical', 'electrical', 'electronics',
    // Commerce streams (Year-3 supported)
    'bcom', 'bba', 'ba_economics',
    // Arts streams (BA Sociology, BA Psychology, BA Political Science, BA General, JMC - Year 1, 2, 3, 4 supported)
    'sociology', 'psychology', 'political_science', 'ba_general', 'mass_communication',
    // Pharmacy streams (B.Pharm - Year 1, 2, 3, 4 supported)
    'bpharm',
    // Science streams (B.Sc. Computer Science, B.Sc. Biotechnology, B.Sc. Mathematics, B.Sc. Physics, B.Sc. Chemistry, B.Sc. Biology - Year 1, 2, 3 supported)
    'computer_science', 'biotechnology', 'mathematics', 'physics', 'chemistry', 'biology',
  ];
  return supportedStreams.includes(stream);
}

/**
 * Get degree duration in years for a branch
 * @param branch - Career simulation branch code
 * @returns Number of years (3 or 4)
 */
export function getDegreeDurationForBranch(branch: string | null): number {
  if (!branch) return 4; // Default to 4 years if unknown
  
  // 4-year programs: Engineering and Pharmacy
  const fourYearBranches: string[] = [
    'CSE', 'Mechanical', 'Electrical', 'Electronics',
    'Pharmacy'
  ];
  
  // 3-year programs: Commerce, Science, Arts
  const threeYearBranches: string[] = [
    'Commerce', 'BBA',
    'BSC', 'MATH', // Science
    'BA', 'Arts', // Arts
  ];
  
  if (fourYearBranches.includes(branch)) {
    return 4;
  } else if (threeYearBranches.includes(branch)) {
    return 3;
  }
  
  // Default to 4 years if branch not recognized
  return 4;
}

/**
 * Validate year for a given branch
 * @param branch - Career simulation branch code
 * @param year - Academic year (1-4)
 * @returns Object with valid flag and error message if invalid
 */
export function validateYearForBranch(branch: string | null, year: number): { valid: boolean; error?: string } {
  if (!branch) {
    return { valid: false, error: 'Branch is required' };
  }
  
  const duration = getDegreeDurationForBranch(branch);
  
  if (typeof year !== 'number' || year < 1 || year > duration) {
    return {
      valid: false,
      error: `Invalid year: ${year}. ${branch} is a ${duration}-year program. Valid years: 1-${duration}`
    };
  }
  
  return { valid: true };
}

