/**
 * Get B.Sc Chemistry Path Templates
 * 
 * Returns templates for the specified year
 */

import { PathTemplate } from '../bscChemistryPathGenerator';
import { bscChemistryYear1Templates } from './bscChemistryYear1Templates';
import { bscChemistryYear2Templates } from './bscChemistryYear2Templates';
import { bscChemistryYear3Templates } from './bscChemistryYear3Templates';

export function getBScChemistryTemplates(year: 1 | 2 | 3): PathTemplate[] {
  if (year === 1) {
    return bscChemistryYear1Templates;
  } else if (year === 2) {
    return bscChemistryYear2Templates;
  } else if (year === 3) {
    return bscChemistryYear3Templates;
  }
  return [];
}



