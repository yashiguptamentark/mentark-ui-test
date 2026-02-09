/**
 * Lazy loading utilities for possibility questions
 * Loads questions in batches for better performance
 */

export interface QuestionBatch {
  startIndex: number;
  endIndex: number;
  questions: any[];
  isLoaded: boolean;
}

const BATCH_SIZE = 10; // Load 10 questions at a time
const PRELOAD_AHEAD = 1; // Preload 1 batch ahead

export class LazyQuestionLoader {
  private allQuestions: any[];
  private batches: Map<number, QuestionBatch> = new Map();
  private loadedBatches: Set<number> = new Set();
  
  constructor(allQuestions: any[], batchSize: number = BATCH_SIZE) {
    this.allQuestions = allQuestions;
    this.initializeBatches(batchSize);
  }
  
  private initializeBatches(batchSize: number): void {
    const totalBatches = Math.ceil(this.allQuestions.length / batchSize);
    
    for (let i = 0; i < totalBatches; i++) {
      const startIndex = i * batchSize;
      const endIndex = Math.min(startIndex + batchSize, this.allQuestions.length);
      
      this.batches.set(i, {
        startIndex,
        endIndex,
        questions: [],
        isLoaded: false,
      });
    }
  }
  
  /**
   * Load a specific batch
   */
  loadBatch(batchIndex: number): QuestionBatch {
    const batch = this.batches.get(batchIndex);
    if (!batch) {
      throw new Error(`Batch ${batchIndex} does not exist`);
    }
    
    if (batch.isLoaded) {
      return batch;
    }
    
    // Load questions for this batch
    batch.questions = this.allQuestions.slice(batch.startIndex, batch.endIndex);
    batch.isLoaded = true;
    this.loadedBatches.add(batchIndex);
    
    return batch;
  }
  
  /**
   * Get question at index with lazy loading
   * Automatically loads the batch containing the question
   */
  getQuestion(index: number): any | null {
    if (index < 0 || index >= this.allQuestions.length) {
      return null;
    }
    
    const batchIndex = Math.floor(index / BATCH_SIZE);
    const batch = this.loadBatch(batchIndex);
    
    const localIndex = index - batch.startIndex;
    return batch.questions[localIndex] || null;
  }
  
  /**
   * Preload batches around current index
   * Loads current batch + batches ahead
   */
  preloadAroundIndex(currentIndex: number): void {
    const currentBatch = Math.floor(currentIndex / BATCH_SIZE);
    const totalBatches = this.batches.size;
    
    // Load current batch
    this.loadBatch(currentBatch);
    
    // Preload ahead batches
    for (let i = 1; i <= PRELOAD_AHEAD; i++) {
      const nextBatch = currentBatch + i;
      if (nextBatch < totalBatches) {
        this.loadBatch(nextBatch);
      }
    }
    
    // Optionally: Unload batches that are far behind (memory management)
    this.unloadDistantBatches(currentBatch);
  }
  
  /**
   * Unload batches that are far from current position
   * Keeps only current + nearby batches in memory
   */
  private unloadDistantBatches(currentBatch: number): void {
    const KEEP_DISTANCE = 2; // Keep batches within 2 of current
    
    this.loadedBatches.forEach(batchIndex => {
      if (Math.abs(batchIndex - currentBatch) > KEEP_DISTANCE) {
        const batch = this.batches.get(batchIndex);
        if (batch) {
          batch.questions = [];
          batch.isLoaded = false;
          this.loadedBatches.delete(batchIndex);
        }
      }
    });
  }
  
  /**
   * Get total number of questions
   */
  getTotalQuestions(): number {
    return this.allQuestions.length;
  }
  
  /**
   * Check if a question is loaded
   */
  isQuestionLoaded(index: number): boolean {
    const batchIndex = Math.floor(index / BATCH_SIZE);
    const batch = this.batches.get(batchIndex);
    return batch?.isLoaded || false;
  }
  
  /**
   * Get all loaded questions (for final processing)
   */
  getAllLoadedQuestions(): any[] {
    // When needed (e.g., for final processing), load all remaining batches
    for (let i = 0; i < this.batches.size; i++) {
      if (!this.loadedBatches.has(i)) {
        this.loadBatch(i);
      }
    }
    
    return this.allQuestions;
  }
}




