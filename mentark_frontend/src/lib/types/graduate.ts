/**
 * GRADUATE ANALYTICS TYPES
 * 
 * Type definitions for graduate analytics context and flow
 */

export type DegreeType = 
  | 'engineering' 
  | 'commerce' 
  | 'science' 
  | 'arts'
  | 'bpharm';

export type EngineeringStream = 
  | 'cs_it' 
  | 'mechanical' 
  | 'electrical'
  | 'electronics';

export type CommerceStream = 
  | 'bcom' 
  | 'bba' 
  | 'ba_economics';

export type ScienceStream = 
  | 'computer_science'
  | 'biotechnology'
  | 'mathematics'
  | 'physics'
  | 'chemistry'
  | 'biology';

export type ArtsStream = 
  | 'psychology' 
  | 'political_science' 
  | 'sociology' 
  | 'mass_communication'
  | 'ba_general';
  // Note: 'english' removed - not yet supported

export type PharmacyStream = 'bpharm';

export type Stream = EngineeringStream | CommerceStream | ScienceStream | ArtsStream | PharmacyStream;

export type Year = 1 | 2 | 3 | 4;

export interface GraduateContext {
  level: 'undergraduate';
  degree_type: DegreeType | null;
  stream: Stream | null;
  specialization: string | null;
  year: Year | null;
}

export interface DegreeOption {
  id: DegreeType;
  label: string;
  icon: string;
  gradient: string;
  description: string;
}

export interface StreamOption {
  id: Stream;
  label: string;
  icon: string;
  applicable_degrees: DegreeType[];
  description?: string;
}








