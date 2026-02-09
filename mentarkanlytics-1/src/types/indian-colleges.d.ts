declare module 'indian-colleges' {
  export function getAllColleges(): string[];
  export function getCollegesByState(state: string): string[];
  export function getCollegesByDistrict(district: string): string[];
  export function getCollegesByStateAndDistrict(state: string, district: string): string[];
  export function getAllUniversities(): string[];
  export function getAllCollegesAndUniversities(): string[];
}






