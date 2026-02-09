/**
 * Get B.Sc Computer Science Path Templates
 * 
 * Returns templates for the specified year
 */

import { PathTemplate } from '../bscMathPathGenerator';
import { bscCsYear1Templates } from './bscCsYear1Templates';
import { bscCsYear2Templates } from './bscCsYear2Templates';
import { bscCsYear3Templates } from './bscCsYear3Templates';

export function getBScCsTemplates(year: 1 | 2 | 3): PathTemplate[] {
  if (year === 1) {
    return bscCsYear1Templates;
  } else if (year === 2) {
    return bscCsYear2Templates;
  } else if (year === 3) {
    return bscCsYear3Templates;
  }
  return [];
}



