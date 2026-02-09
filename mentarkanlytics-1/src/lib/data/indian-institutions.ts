/**
 * Indian Institutions Data (Colleges, Schools, Junior Colleges)
 * 
 * Uses indian-colleges npm package for college data.
 * Supports manual entry fallback.
 */

// Import using namespace import to handle different module systems
import * as indianCollegesModule from 'indian-colleges';

export interface InstitutionData {
  id?: string; // ID from library dataset if available
  name: string;
  city: string;
  state: string;
  type: 'College' | 'School' | 'JuniorCollege';
  source: 'UGC' | 'AICTE' | 'Library' | 'Manual';
}

// Cache for colleges data (loaded once)
let collegesCache: InstitutionData[] | null = null;

/**
 * Parse college string from library format: "College Name (Id: C-12345)"
 */
function parseCollegeString(collegeString: string): InstitutionData | null {
  // Format: "College Name (Id: C-12345)" or just "College Name"
  const idMatch = collegeString.match(/\(Id:\s*([^)]+)\)/);
  const id = idMatch ? idMatch[1] : undefined;
  const name = collegeString.replace(/\s*\(Id:\s*[^)]+\)\s*$/, '').trim();
  
  if (!name) return null;
  
  // Note: The library doesn't provide city/state in the string format
  // So we'll return name and let manual entry handle city/state
  // Or users can search by name and manually enter city/state if needed
  return {
    id,
    name,
    city: '', // Will be filled by user selection or manual entry
    state: '', // Will be filled by user selection or manual entry
    type: 'College',
    source: 'Library',
  };
}

/**
 * Get all colleges from library
 */
function getAllCollegesFromLibrary(): InstitutionData[] {
  if (collegesCache) return collegesCache;
  
  try {
    let collegeStrings: string[];
    
    // Call getAllColleges function (it's always a function according to type definition)
    const result = indianCollegesModule.getAllColleges();
    
    // Handle case where function might return an object instead of array
    // (can happen with different module bundlers in browser environment)
    if (!Array.isArray(result)) {
      console.warn('getAllColleges returned non-array. Type:', typeof result);
      // If it's an object, try to extract array from common properties
      if (result && typeof result === 'object') {
        if ('getAllColleges' in result && typeof (result as any).getAllColleges === 'function') {
          collegeStrings = (result as any).getAllColleges();
        } else if (Array.isArray((result as any).default)) {
          collegeStrings = (result as any).default;
        } else if (Array.isArray((result as any).data)) {
          collegeStrings = (result as any).data;
        } else {
          console.error('Could not extract array from getAllColleges result. Keys:', Object.keys(result));
          return [];
        }
      } else {
        console.error('getAllColleges returned unexpected type:', typeof result);
        return [];
      }
    } else {
      collegeStrings = result;
    }
    
    // Ensure we have an array before processing
    if (!Array.isArray(collegeStrings)) {
      console.error('collegeStrings is not an array after processing');
      return [];
    }
    
    const colleges = collegeStrings
      .map((collegeString: string) => parseCollegeString(collegeString))
      .filter((college): college is InstitutionData => college !== null);
    
    collegesCache = colleges;
    return colleges;
  } catch (error) {
    console.error('Error loading colleges from library:', error);
    return [];
  }
}

/**
 * Get all institutions (from library)
 * Note: For School/JuniorCollege, we'll rely on manual entry since library only has colleges
 */
export function getAllInstitutions(): InstitutionData[] {
  return getAllCollegesFromLibrary();
}

/**
 * Get institutions by type
 */
export function getInstitutionsByType(type: InstitutionData['type']): InstitutionData[] {
  if (type === 'School' || type === 'JuniorCollege') {
    // Library only has colleges, so return empty for schools/junior colleges
    return [];
  }
  return getAllInstitutions();
}

/**
 * Search institutions by name (case-insensitive)
 * Note: Library format only has names, not city/state, so we search by name only
 */
export function searchInstitutions(
  query: string,
  type?: InstitutionData['type'],
  institutions?: InstitutionData[]
): InstitutionData[] {
  // For School/JuniorCollege, return empty (use manual entry)
  if (type === 'School' || type === 'JuniorCollege') {
    return [];
  }
  
  const instList = institutions || getAllInstitutions();
  const filteredByType = type ? instList.filter(inst => inst.type === type) : instList;
  
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return filteredByType.slice(0, 100); // Limit initial results
  
  return filteredByType
    .filter(inst => inst.name.toLowerCase().includes(lowerQuery))
    .slice(0, 100); // Limit search results
}

/**
 * Create manual institution entry
 */
export function createManualInstitution(
  name: string,
  city: string,
  state: string,
  type: InstitutionData['type']
): InstitutionData {
  return {
    name: name.trim(),
    city: city.trim(),
    state: state.trim(),
    type,
    source: 'Manual',
  };
}

/**
 * Check if institution exists in dataset
 */
export function findInstitutionByName(
  name: string,
  type?: InstitutionData['type']
): InstitutionData | null {
  // For School/JuniorCollege, always return null (use manual entry)
  if (type === 'School' || type === 'JuniorCollege') {
    return null;
  }
  
  const instList = type ? getInstitutionsByType(type) : getAllInstitutions();
  const lowerName = name.toLowerCase().trim();
  
  return instList.find(inst => inst.name.toLowerCase() === lowerName) || null;
}
