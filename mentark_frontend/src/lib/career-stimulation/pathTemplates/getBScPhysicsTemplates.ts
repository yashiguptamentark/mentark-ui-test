/**
 * Get B.Sc Physics Path Templates
 * 
 * Returns templates for the specified year
 */

import { PathTemplate } from '../bscPhysicsPathGenerator';
import { bscPhysicsYear1Templates } from './bscPhysicsYear1Templates';
import { bscPhysicsYear2Templates } from './bscPhysicsYear2Templates';
import { bscPhysicsYear3Templates } from './bscPhysicsYear3Templates';

export function getBScPhysicsTemplates(year: 1 | 2 | 3): PathTemplate[] {
  if (year === 1) {
    return bscPhysicsYear1Templates;
  } else if (year === 2) {
    return bscPhysicsYear2Templates;
  } else if (year === 3) {
    return bscPhysicsYear3Templates;
  }
  return [];
}


