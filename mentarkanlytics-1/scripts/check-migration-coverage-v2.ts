/**
 * MIGRATION COVERAGE CHECKER V2
 * 
 * Checks migration files by parsing SQL content to identify missing degree/year/branch combinations.
 * Run with: npx tsx scripts/check-migration-coverage-v2.ts
 */

import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

interface CoverageEntry {
  branch: string;
  year: number;
  hasSignals: boolean;
  hasQuestions: boolean;
  hasMappings: boolean;
  signalFiles: string[];
  questionFiles: string[];
  mappingFiles: string[];
}

const coverage = new Map<string, CoverageEntry>();

// Expected branches
const expectedBranches = [
  { branch: 'CSE', years: [1, 2, 3, 4] },
  { branch: 'ECE', years: [1, 2, 3, 4] },
  { branch: 'ME', years: [1, 2, 3, 4] },
  { branch: 'EE', years: [1, 2, 3, 4] },
  { branch: 'Commerce', years: [1, 2, 3] },
  { branch: 'BBA', years: [1, 2, 3] },
  { branch: 'Sociology', years: [1, 2, 3] },
  { branch: 'Psychology', years: [1, 2, 3, 4] },
  { branch: 'Political Science', years: [1] },
  { branch: 'JMC', years: [1, 2, 3] },
  { branch: 'PHARMACY', years: [1, 2, 3, 4] },
  { branch: 'BCA', years: [1, 2, 3] },
  { branch: 'Computer Science', years: [1, 2, 3] },
  { branch: 'Physics', years: [1, 2, 3] },
  { branch: 'Biotechnology', years: [1, 2, 3] },
  { branch: 'Mathematics', years: [1, 2, 3] },
  { branch: 'Chemistry', years: [1, 2, 3] },
  { branch: 'Biology', years: [1, 2, 3] },
];

/**
 * Normalize branch name from SQL
 */
function normalizeBranch(branch: string): string {
  const normalized = branch.trim().toUpperCase();
  
  // Map variations
  if (normalized === 'B.COM' || normalized === 'BCOM' || normalized === 'COMMERCE') {
    return 'Commerce';
  }
  if (normalized === 'B.PHARM' || normalized === 'BPHARM') {
    return 'PHARMACY';
  }
  if (normalized === 'BSC_CS' || normalized === 'BSC_COMPUTER_SCIENCE' || normalized === 'COMPUTER SCIENCE') {
    return 'Computer Science';
  }
  if (normalized === 'BSC_PHYSICS' || normalized === 'PHYSICS') {
    return 'Physics';
  }
  if (normalized === 'BSC_BIOTECH' || normalized === 'BIOTECHNOLOGY') {
    return 'Biotechnology';
  }
  if (normalized === 'BSC_MATH' || normalized === 'MATHEMATICS') {
    return 'Mathematics';
  }
  if (normalized === 'BSC_CHEMISTRY' || normalized === 'CHEMISTRY') {
    return 'Chemistry';
  }
  if (normalized === 'BSC_BIOLOGY' || normalized === 'BIOLOGY') {
    return 'Biology';
  }
  
  return branch;
}

/**
 * Process a migration file
 */
async function processFile(filepath: string, filename: string) {
  try {
    const content = await readFile(filepath, 'utf-8');
    const lowerContent = content.toLowerCase();
    
    // Check if it's a signals file
    if (lowerContent.includes('signal_definitions') && lowerContent.includes('insert into')) {
      // Extract branch and year from SQL
      const branchMatch = content.match(/branch\s*=\s*['"]([^'"]+)['"]/i) || 
                         content.match(/signal_name\s*LIKE\s*['"]([^'"]+)['"]/i) ||
                         content.match(/(bpharm|bsc_|cse|ece|me|ee|bba|bcom|commerce|jmc|bca|sociology|psychology|political)/i);
      
      if (branchMatch) {
        let branch = normalizeBranch(branchMatch[1] || branchMatch[0]);
        
        // Extract year
        const yearMatch = content.match(/y([1-4])/i) || content.match(/year\s*=\s*([1-4])/i);
        const year = yearMatch ? parseInt(yearMatch[1], 10) : null;
        
        if (branch && year) {
          const key = `${branch}_Y${year}`;
          if (!coverage.has(key)) {
            coverage.set(key, {
              branch,
              year,
              hasSignals: false,
              hasQuestions: false,
              hasMappings: false,
              signalFiles: [],
              questionFiles: [],
              mappingFiles: [],
            });
          }
          coverage.get(key)!.hasSignals = true;
          coverage.get(key)!.signalFiles.push(filename);
        }
      }
    }
    
    // Check if it's a questions file
    if (lowerContent.includes('insert into questions') || lowerContent.includes('insert into question_options')) {
      // Extract branch from SQL INSERT statements
      const branchMatches = content.match(/branch\s*,\s*['"]([^'"]+)['"]/gi) || 
                           content.match(/['"](CSE|ECE|ME|EE|BBA|BCOM|Commerce|JMC|BCA|Sociology|Psychology|Political Science|PHARMACY|BSC_CS|BSC_PHYSICS|BSC_BIOTECH|BSC_MATH|BSC_CHEMISTRY|BSC_BIOLOGY)[^'"]*['"]/gi);
      
      const yearMatches = content.match(/year\s*,\s*([1-4])/gi) || 
                         content.match(/(Y1|Y2|Y3|Y4)[^A-Z]/gi);
      
      if (branchMatches && yearMatches) {
        // Process each branch/year combination found
        for (let i = 0; i < Math.min(branchMatches.length, yearMatches.length); i++) {
          const branchMatch = branchMatches[i].match(/['"]([^'"]+)['"]/);
          const yearMatch = yearMatches[i].match(/([1-4])/) || yearMatches[i].match(/Y([1-4])/i);
          
          if (branchMatch && yearMatch) {
            const branch = normalizeBranch(branchMatch[1]);
            const year = parseInt(yearMatch[1], 10);
            
            const key = `${branch}_Y${year}`;
            if (!coverage.has(key)) {
              coverage.set(key, {
                branch,
                year,
                hasSignals: false,
                hasQuestions: false,
                hasMappings: false,
                signalFiles: [],
                questionFiles: [],
                mappingFiles: [],
              });
            }
            coverage.get(key)!.hasQuestions = true;
            if (!coverage.get(key)!.questionFiles.includes(filename)) {
              coverage.get(key)!.questionFiles.push(filename);
            }
          }
        }
      }
    }
    
    // Check if it's a mappings file
    if (lowerContent.includes('option_signal_map') || lowerContent.includes('option_to_signal') || lowerContent.includes('map') && lowerContent.includes('option')) {
      // Extract branch and year from option IDs (e.g., CSE_Y2_Q1_A)
      const optionMatches = content.match(/(CSE|ECE|ME|EE|BBA|BCOM|Commerce|JMC|BCA|Sociology|Psychology|Political|PHARMACY|BSC_CS|BSC_PHYSICS|BSC_BIOTECH|BSC_MATH|BSC_CHEMISTRY|BSC_BIOLOGY)_Y([1-4])_/gi);
      
      if (optionMatches) {
        const seen = new Set<string>();
        for (const match of optionMatches) {
          const parts = match.match(/([A-Z_]+)_Y([1-4])_/i);
          if (parts) {
            const branchRaw = parts[1];
            const year = parseInt(parts[2], 10);
            const branch = normalizeBranch(branchRaw);
            
            const key = `${branch}_Y${year}`;
            if (!seen.has(key)) {
              seen.add(key);
              if (!coverage.has(key)) {
                coverage.set(key, {
                  branch,
                  year,
                  hasSignals: false,
                  hasQuestions: false,
                  hasMappings: false,
                  signalFiles: [],
                  questionFiles: [],
                  mappingFiles: [],
                });
              }
              coverage.get(key)!.hasMappings = true;
              if (!coverage.get(key)!.mappingFiles.includes(filename)) {
                coverage.get(key)!.mappingFiles.push(filename);
              }
            }
          }
        }
      }
    }
  } catch (error) {
    console.error(`Error processing ${filename}:`, error);
  }
}

/**
 * Main function
 */
async function main() {
  const migrationsDir = join(process.cwd(), 'database', 'migrations');
  const files = (await readdir(migrationsDir))
    .filter(f => f.endsWith('.sql') && !f.includes('COMPLETE') && !f.includes('INSERT_ALL'))
    .sort();
  
  console.log(`\n📂 Processing ${files.length} migration files...\n`);
  
  for (const file of files) {
    const filepath = join(migrationsDir, file);
    await processFile(filepath, file);
  }
  
  // Generate report
  console.log('\n📊 MIGRATION COVERAGE REPORT\n');
  console.log('='.repeat(100));
  
  const missing: Array<{ branch: string; year: number; missing: string[] }> = [];
  const incomplete: Array<{ branch: string; year: number; missing: string[] }> = [];
  
  // Check each expected branch
  for (const expected of expectedBranches) {
    for (const year of expected.years) {
      const key = `${expected.branch}_Y${year}`;
      const found = coverage.get(key);
      
      if (!found) {
        missing.push({
          branch: expected.branch,
          year,
          missing: ['signals', 'questions', 'mappings'],
        });
      } else {
        const missingParts: string[] = [];
        if (!found.hasSignals) missingParts.push('signals');
        if (!found.hasQuestions) missingParts.push('questions');
        if (!found.hasMappings) missingParts.push('mappings');
        
        if (missingParts.length > 0) {
          incomplete.push({
            branch: found.branch,
            year,
            missing: missingParts,
          });
        }
      }
    }
  }
  
  // Report missing
  if (missing.length > 0) {
    console.log('\n❌ COMPLETELY MISSING:\n');
    console.log('Branch'.padEnd(25) + ' | Year | Missing');
    console.log('-'.repeat(100));
    for (const item of missing) {
      console.log(`${item.branch.padEnd(25)} | ${item.year} | ${item.missing.join(', ')}`);
    }
  } else {
    console.log('\n✅ No completely missing migrations found!');
  }
  
  // Report incomplete
  if (incomplete.length > 0) {
    console.log('\n⚠️  INCOMPLETE (Missing Parts):\n');
    console.log('Branch'.padEnd(25) + ' | Year | Missing');
    console.log('-'.repeat(100));
    for (const item of incomplete) {
      const entry = coverage.get(`${item.branch}_Y${item.year}`);
      console.log(`${item.branch.padEnd(25)} | ${item.year} | ${item.missing.join(', ')}`);
      if (entry) {
        if (entry.hasQuestions && entry.questionFiles.length > 0) {
          console.log(`  └─ Questions: ${entry.questionFiles.join(', ')}`);
        }
        if (entry.hasMappings && entry.mappingFiles.length > 0) {
          console.log(`  └─ Mappings: ${entry.mappingFiles.join(', ')}`);
        }
        if (entry.hasSignals && entry.signalFiles.length > 0) {
          console.log(`  └─ Signals: ${entry.signalFiles.join(', ')}`);
        }
      }
    }
  } else {
    console.log('\n✅ No incomplete migrations found!');
  }
  
  // Summary
  console.log('\n📋 SUMMARY BY BRANCH:\n');
  console.log('Branch'.padEnd(25) + ' | Expected Years | Complete Years | Status');
  console.log('-'.repeat(100));
  
  for (const expected of expectedBranches) {
    const completeYears: number[] = [];
    for (const year of expected.years) {
      const key = `${expected.branch}_Y${year}`;
      const found = coverage.get(key);
      if (found && found.hasSignals && found.hasQuestions && found.hasMappings) {
        completeYears.push(year);
      }
    }
    
    const status = completeYears.length === expected.years.length ? '✅ Complete' : '⚠️  Incomplete';
    const completeStr = completeYears.length > 0 ? completeYears.join(', ') : 'None';
    const expectedStr = expected.years.join(', ');
    
    console.log(
      `${expected.branch.padEnd(25)} | ${expectedStr.padEnd(15)} | ${completeStr.padEnd(15)} | ${status}`
    );
  }
  
  console.log('\n' + '='.repeat(100));
  
  // Final stats
  const totalExpected = expectedBranches.reduce((sum, b) => sum + b.years.length, 0);
  const totalComplete = expectedBranches.reduce((sum, b) => {
    return sum + b.years.filter(year => {
      const key = `${b.branch}_Y${year}`;
      const found = coverage.get(key);
      return found && found.hasSignals && found.hasQuestions && found.hasMappings;
    }).length;
  }, 0);
  
  console.log(`\n📊 Coverage: ${totalComplete}/${totalExpected} (${((totalComplete / totalExpected) * 100).toFixed(1)}%)`);
  console.log(`❌ Missing: ${missing.length} year/branch combinations`);
  console.log(`⚠️  Incomplete: ${incomplete.length} year/branch combinations\n`);
}

main().catch(console.error);

