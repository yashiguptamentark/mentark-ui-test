/**
 * College Lookup Service
 * 
 * Abstracted service layer for college name search and autocomplete.
 * Currently uses indian-colleges npm package, but can be swapped
 * for AISHE, Meilisearch, or API-based solutions without schema changes.
 * 
 * Design Principle: College names are soft entities, not rigid master data.
 */

import * as indianCollegesModule from 'indian-colleges';

export interface CollegeSearchResult {
  label: string; // Display name of the college
  source: 'external_dataset';
  metadata?: {
    state?: string;
    city?: string;
    type?: string;
  };
}

export interface CollegeLookupProvider {
  searchColleges(query: string, limit?: number): Promise<CollegeSearchResult[]>;
}

/**
 * Current implementation using indian-colleges package
 * This can be replaced with any other provider without changing the interface
 */
class IndianCollegesProvider implements CollegeLookupProvider {
  private collegesCache: string[] | null = null;

  /**
   * Load all colleges from the library (cached)
   */
  private getAllColleges(): string[] {
    if (this.collegesCache) return this.collegesCache;

    try {
      const result = indianCollegesModule.getAllColleges();
      
      // Handle different module formats
      let collegeStrings: string[] = [];
      
      if (Array.isArray(result)) {
        collegeStrings = result;
      } else if (result && typeof result === 'object') {
        if ('getAllColleges' in result && typeof (result as any).getAllColleges === 'function') {
          collegeStrings = (result as any).getAllColleges();
        } else if (Array.isArray((result as any).default)) {
          collegeStrings = (result as any).default;
        } else if (Array.isArray((result as any).data)) {
          collegeStrings = (result as any).data;
        }
      }

      // Clean and cache
      this.collegesCache = collegeStrings.filter(
        (name): name is string => typeof name === 'string' && name.trim().length > 0
      );
      
      return this.collegesCache;
    } catch (error) {
      console.error('[CollegeLookupService] Error loading colleges:', error);
      return [];
    }
  }

  /**
   * Extract college name from library format: "College Name (Id: C-12345)"
   */
  private extractCollegeName(collegeString: string): string {
    return collegeString.replace(/\s*\(Id:\s*[^)]+\)\s*$/, '').trim();
  }

  /**
   * Calculate similarity score between query and college name
   * Simple fuzzy matching: checks for query as substring, word boundaries, and character similarity
   */
  private calculateScore(query: string, collegeName: string): number {
    const queryLower = query.toLowerCase().trim();
    const collegeLower = collegeName.toLowerCase();

    // Exact match
    if (collegeLower === queryLower) return 100;

    // Starts with query
    if (collegeLower.startsWith(queryLower)) return 90;

    // Contains query as whole word
    const wordBoundaryRegex = new RegExp(`\\b${queryLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (wordBoundaryRegex.test(collegeLower)) return 80;

    // Contains query as substring
    if (collegeLower.includes(queryLower)) return 70;

    // Character-based similarity (simple Levenshtein-like)
    const queryChars = queryLower.split('');
    const collegeChars = collegeLower.split('');
    let matches = 0;
    let queryIndex = 0;

    for (let i = 0; i < collegeChars.length && queryIndex < queryChars.length; i++) {
      if (collegeChars[i] === queryChars[queryIndex]) {
        matches++;
        queryIndex++;
      }
    }

    // Percentage of query characters found in order
    const similarity = (matches / queryChars.length) * 100;
    return similarity > 50 ? similarity : 0;
  }

  /**
   * Search colleges with fuzzy matching and ranking
   */
  async searchColleges(query: string, limit: number = 10): Promise<CollegeSearchResult[]> {
    if (!query || query.trim().length === 0) {
      return [];
    }

    const colleges = this.getAllColleges();
    const queryTrimmed = query.trim();

    // Score and rank all colleges
    const scored = colleges
      .map(collegeString => {
        const collegeName = this.extractCollegeName(collegeString);
        const score = this.calculateScore(queryTrimmed, collegeName);
        return { collegeName, score, original: collegeString };
      })
      .filter(item => item.score > 0) // Only include matches
      .sort((a, b) => b.score - a.score) // Sort by score descending
      .slice(0, limit); // Take top N

    // Convert to result format
    return scored.map(item => ({
      label: item.collegeName,
      source: 'external_dataset' as const,
      metadata: {
        // Note: indian-colleges library doesn't provide state/city in the string format
        // This can be enhanced when switching to a richer data source
      },
    }));
  }
}

// Singleton instance
let providerInstance: CollegeLookupProvider | null = null;

/**
 * Get the current college lookup provider
 * This allows swapping providers without changing call sites
 */
export function getCollegeLookupProvider(): CollegeLookupProvider {
  if (!providerInstance) {
    providerInstance = new IndianCollegesProvider();
  }
  return providerInstance;
}

/**
 * Set a custom college lookup provider (for testing or future implementations)
 */
export function setCollegeLookupProvider(provider: CollegeLookupProvider): void {
  providerInstance = provider;
}

/**
 * Main search function - use this in API routes and services
 */
export async function searchColleges(
  query: string,
  limit: number = 10
): Promise<CollegeSearchResult[]> {
  const provider = getCollegeLookupProvider();
  return provider.searchColleges(query, limit);
}

