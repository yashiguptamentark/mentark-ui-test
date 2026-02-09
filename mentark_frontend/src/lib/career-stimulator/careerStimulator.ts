/**
 * Career Stimulator
 * 
 * Main entry point for career stimulation logic.
 */

import { CareerStimulatorRequest, CareerStimulatorResponse, CareerPath } from './types';
import { selectPathForAlignment } from './alignmentPathBuilder';
import { buildYear1Path, buildYear2Path, buildYear3Path, buildYear4Path, getToneForYear } from './yearWisePathFormatter';

/**
 * Generate career stimulation output
 */
export function generateCareerStimulation(
  request: CareerStimulatorRequest
): CareerStimulatorResponse {
  const { year, branch, alignment, academic_signals, cognitive_signals } = request;
  
  // Step 1: Select path based on alignment logic
  const selectedPathId = selectPathForAlignment(
    branch,
    year,
    alignment,
    academic_signals,
    cognitive_signals
  );
  
  // Step 2: Build year-specific path
  let careerPath: CareerPath;
  
  switch (year) {
    case 1:
      careerPath = buildYear1Path(branch, selectedPathId, academic_signals, cognitive_signals);
      break;
    case 2:
      careerPath = buildYear2Path(branch, selectedPathId, academic_signals, cognitive_signals, alignment);
      break;
    case 3:
      careerPath = buildYear3Path(branch, selectedPathId, academic_signals, cognitive_signals, alignment);
      break;
    case 4:
      careerPath = buildYear4Path(branch, selectedPathId, academic_signals, cognitive_signals, alignment);
      break;
    default:
      throw new Error(`Invalid year: ${year}`);
  }
  
  // Step 3: Determine tone
  const tone = getToneForYear(year);
  
  // Step 4: Return response (compatible with existing CareerPathsResponse structure)
  return {
    alignment,
    career_paths: [careerPath], // Single path in array for compatibility
    year,
    branch,
    tone,
  };
}


