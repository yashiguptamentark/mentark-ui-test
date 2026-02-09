/**
 * Offline mode handling and retry mechanisms
 */

export interface OfflineQueueItem {
  id: string;
  url: string;
  method: string;
  body: any;
  retries: number;
  timestamp: number;
}

const OFFLINE_QUEUE_KEY = 'offline_api_queue';
const MAX_RETRIES = 3;
const RETRY_DELAY = 5000; // 5 seconds

export function addToOfflineQueue(item: Omit<OfflineQueueItem, 'id' | 'retries' | 'timestamp'>): void {
  const queue = getOfflineQueue();
  const newItem: OfflineQueueItem = {
    id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    ...item,
    retries: 0,
    timestamp: Date.now(),
  };
  
  queue.push(newItem);
  saveOfflineQueue(queue);
}

export function getOfflineQueue(): OfflineQueueItem[] {
  try {
    const stored = localStorage.getItem(OFFLINE_QUEUE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveOfflineQueue(queue: OfflineQueueItem[]): void {
  try {
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  } catch (error) {
    console.warn('Failed to save offline queue:', error);
  }
}

export async function processOfflineQueue(): Promise<void> {
  const queue = getOfflineQueue();
  if (queue.length === 0) return;
  
  const processed: string[] = [];
  
  for (const item of queue) {
    try {
      const response = await fetch(item.url, {
        method: item.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.body),
      });
      
      if (response.ok) {
        processed.push(item.id);
      } else if (item.retries < MAX_RETRIES) {
        // Retry later
        item.retries++;
        item.timestamp = Date.now();
      } else {
        // Max retries reached, remove from queue
        processed.push(item.id);
      }
    } catch (error) {
      if (item.retries < MAX_RETRIES) {
        // Retry later
        item.retries++;
        item.timestamp = Date.now();
      } else {
        // Max retries reached, remove from queue
        processed.push(item.id);
      }
    }
  }
  
  // Remove processed items
  const remaining = queue.filter(item => !processed.includes(item.id));
  saveOfflineQueue(remaining);
}

export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 1000
): Promise<T> {
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw lastError || new Error('Max retries exceeded');
}

export function isOnline(): boolean {
  if (typeof navigator !== 'undefined' && 'onLine' in navigator) {
    return navigator.onLine;
  }
  return true; // Assume online if we can't detect
}

// Listen for online/offline events
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    console.log('Back online - processing queued requests');
    processOfflineQueue();
  });
  
  window.addEventListener('offline', () => {
    console.log('Gone offline - requests will be queued');
  });
}




