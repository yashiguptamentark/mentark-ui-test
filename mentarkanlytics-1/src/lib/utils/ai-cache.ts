/**
 * AI discovery response caching to reduce API costs
 */

export interface CachedAIDiscovery {
  discovery: any;
  cachedAt: number;
  examType: 'neet' | 'jee';
  categoryId: string;
  contextHash: string;
}

const CACHE_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days
const CACHE_KEY_PREFIX = 'ai_discovery_cache_';

function getCacheKey(examType: 'neet' | 'jee', categoryId: string, contextHash: string): string {
  return `${CACHE_KEY_PREFIX}${examType}_${categoryId}_${contextHash}`;
}

function hashContext(context: any): string {
  // Simple hash function for context
  const str = JSON.stringify(context);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36);
}

export function getCachedDiscovery(
  examType: 'neet' | 'jee',
  categoryId: string,
  context: any
): any | null {
  const contextHash = hashContext(context);
  const key = getCacheKey(examType, categoryId, contextHash);
  
  try {
    const cached = sessionStorage.getItem(key);
    if (!cached) return null;
    
    const data: CachedAIDiscovery = JSON.parse(cached);
    
    // Check if cache is still valid
    if (Date.now() - data.cachedAt > CACHE_DURATION) {
      sessionStorage.removeItem(key);
      return null;
    }
    
    return data.discovery;
  } catch (error) {
    console.warn('Failed to read AI cache:', error);
    return null;
  }
}

export function setCachedDiscovery(
  examType: 'neet' | 'jee',
  categoryId: string,
  context: any,
  discovery: any
): void {
  const contextHash = hashContext(context);
  const key = getCacheKey(examType, categoryId, contextHash);
  
  const data: CachedAIDiscovery = {
    discovery,
    cachedAt: Date.now(),
    examType,
    categoryId,
    contextHash,
  };
  
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to cache AI discovery (storage full?):', error);
    // Clear old cache entries if storage is full
    clearOldCacheEntries();
    try {
      sessionStorage.setItem(key, JSON.stringify(data));
    } catch (retryError) {
      console.warn('Failed to cache after cleanup:', retryError);
    }
  }
}

function clearOldCacheEntries(): void {
  const keys: string[] = [];
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    if (key?.startsWith(CACHE_KEY_PREFIX)) {
      keys.push(key);
    }
  }
  
  // Remove oldest 50% of cache entries
  const entries = keys.map(key => {
    try {
      const data = JSON.parse(sessionStorage.getItem(key) || '{}');
      return { key, cachedAt: data.cachedAt || 0 };
    } catch {
      return { key, cachedAt: 0 };
    }
  }).sort((a, b) => a.cachedAt - b.cachedAt);
  
  const toRemove = entries.slice(0, Math.floor(entries.length / 2));
  toRemove.forEach(({ key }) => sessionStorage.removeItem(key));
}

export function clearAllCache(): void {
  const keys: string[] = [];
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    if (key?.startsWith(CACHE_KEY_PREFIX)) {
      keys.push(key);
    }
  }
  keys.forEach(key => sessionStorage.removeItem(key));
}




