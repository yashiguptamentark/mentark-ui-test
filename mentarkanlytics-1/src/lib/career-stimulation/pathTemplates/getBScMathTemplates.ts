/**
 * Get B.Sc Mathematics Path Templates
 * 
 * Returns templates for the specified year
 */

import { PathTemplate } from '../bscMathPathGenerator';
import { bscMathYear1Templates } from './bscMathYear1Templates';
import { bscMathYear2Templates } from './bscMathYear2Templates';
import { bscMathYear3Templates } from './bscMathYear3Templates';

export function getBScMathTemplates(year: 1 | 2 | 3): PathTemplate[] {
  if (year === 1) {
    return bscMathYear1Templates;
  } else if (year === 2) {
    return bscMathYear2Templates;
  } else if (year === 3) {
    return bscMathYear3Templates;
  }
  return [];
}


