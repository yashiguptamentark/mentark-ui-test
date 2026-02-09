/**
 * MIGRATION COVERAGE CHECKER
 * 
 * Checks migration files to identify missing degree/year/branch combinations.
 * Run with: npx tsx scripts/check-migration-coverage.ts
 */

import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

interface MigrationCoverage {
  degree: string;
  branch: string;
  years: number[];
  hasSignals: boolean;
  hasQuestions: boolean;
  hasMappings: boolean;
}

interface BranchInfo {
  degree: string;
  branch: string;
  expectedYears: number[];
}

// Expected branches from graduate-data.ts
const expectedBranches: BranchInfo[] = [
  // Engineering
  { degree: 'Engineering', branch: 'CSE', expectedYears: [1, 2, 3, 4] },
  { degree: 'Engineering', branch: 'ECE', expectedYears: [1, 2, 3, 4] },
  { degree: 'Engineering', branch: 'ME', expectedYears: [1, 2, 3, 4] },
  { degree: 'Engineering', branch: 'EE', expectedYears: [1, 2, 3, 4] },
  
  // Commerce
  { degree: 'Commerce', branch: 'Commerce', expectedYears: [1, 2, 3] },
  
  // BBA
  { degree: 'BBA', branch: 'BBA', expectedYears: [1, 2, 3] },
  
  // BA
  { degree: 'BA', branch: 'Sociology', expectedYears: [1, 2, 3] },
  { degree: 'BA', branch: 'Psychology', expectedYears: [1, 2, 3, 4] },
  { degree: 'BA', branch: 'Political Science', expectedYears: [1] },
  
  // JMC
  { degree: 'JMC', branch: 'JMC', expectedYears: [1, 2, 3] },
  
  // B.Pharm
  { degree: 'B.Pharm', branch: 'PHARMACY', expectedYears: [1, 2, 3, 4] },
  
  // BCA
  { degree: 'BCA', branch: 'BCA', expectedYears: [1, 2, 3] },
  
  // B.Sc
  { degree: 'B.Sc', branch: 'Computer Science', expectedYears: [1, 2, 3] },
  { degree: 'B.Sc', branch: 'Physics', expectedYears: [1, 2, 3] },
  { degree: 'B.Sc', branch: 'Biotechnology', expectedYears: [1, 2, 3] },
  { degree: 'B.Sc', branch: 'Mathematics', expectedYears: [1, 2, 3] },
  { degree: 'B.Sc', branch: 'Chemistry', expectedYears: [1, 2, 3] },
  { degree: 'B.Sc', branch: 'Biology', expectedYears: [1, 2, 3] },
];

const coverage: Map<string, MigrationCoverage> = new Map();

/**
 * Extract branch and year from migration filename
 */
function parseMigrationFile(filename: string): {
  branch: string | null;
  year: number | null;
  type: 'signals' | 'questions' | 'mappings' | 'other';
} {
  const lower = filename.toLowerCase();
  
  // Extract year
  const yearMatch = lower.match(/y([1-4])/);
  const year = yearMatch ? parseInt(yearMatch[1], 10) : null;
  
  // Extract branch
  let branch: string | null = null;
  
  // Engineering branches
  if (lower.includes('cse') || lower.includes('computer_science')) {
    branch = 'CSE';
  } else if (lower.includes('ece') || lower.includes('electronics')) {
    branch = 'ECE';
  } else if (lower.includes('me') || lower.includes('mechanical')) {
    branch = 'ME';
  } else if (lower.includes('ee') || lower.includes('electrical')) {
    branch = 'EE';
  }
  // Commerce
  else if (lower.includes('commerce') || lower.includes('bcom')) {
    branch = 'Commerce';
  }
  // BBA
  else if (lower.includes('bba')) {
    branch = 'BBA';
  }
  // BA branches
  else if (lower.includes('sociology')) {
    branch = 'Sociology';
  } else if (lower.includes('psychology')) {
    branch = 'Psychology';
  } else if (lower.includes('political')) {
    branch = 'Political Science';
  }
  // JMC
  else if (lower.includes('jmc')) {
    branch = 'JMC';
  }
  // B.Pharm
  else if (lower.includes('bpharm') || lower.includes('pharmacy')) {
    branch = 'PHARMACY';
  }
  // BCA
  else if (lower.includes('bca')) {
    branch = 'BCA';
  }
  // B.Sc branches
  else if (lower.includes('bsc_cs') || lower.includes('bsc_computer')) {
    branch = 'Computer Science';
  } else if (lower.includes('bsc_physics') || lower.includes('physics')) {
    branch = 'Physics';
  } else if (lower.includes('biotech') || lower.includes('biotechnology')) {
    branch = 'Biotechnology';
  } else if (lower.includes('bsc_math') || lower.includes('mathematics')) {
    branch = 'Mathematics';
  } else if (lower.includes('bsc_chemistry') || lower.includes('chemistry')) {
    branch = 'Chemistry';
  } else if (lower.includes('bsc_biology') || lower.includes('biology')) {
    branch = 'Biology';
  }
  
  // Determine type
  let type: 'signals' | 'questions' | 'mappings' | 'other' = 'other';
  if (lower.includes('signal')) {
    type = 'signals';
  } else if (lower.includes('question')) {
    type = 'questions';
  } else if (lower.includes('map') || lower.includes('option_to_signal')) {
    type = 'mappings';
  }
  
  return { branch, year, type };
}

/**
 * Get degree for a branch
 */
function getDegreeForBranch(branch: string): string {
  const branchInfo = expectedBranches.find(b => b.branch === branch);
  return branchInfo?.degree || 'Unknown';
}

/**
 * Process migration files
 */
async function processMigrations() {
  const migrationsDir = join(process.cwd(), 'database', 'migrations');
  const files = await readdir(migrationsDir);
  
  for (const file of files) {
    if (!file.endsWith('.sql')) continue;
    
    const parsed = parseMigrationFile(file);
    if (!parsed.branch || !parsed.year) continue;
    
    const key = `${parsed.branch}_Y${parsed.year}`;
    
    if (!coverage.has(key)) {
      const degree = getDegreeForBranch(parsed.branch);
      const expectedBranch = expectedBranches.find(b => b.branch === parsed.branch);
      coverage.set(key, {
        degree,
        branch: parsed.branch,
        years: [parsed.year],
        hasSignals: false,
        hasQuestions: false,
        hasMappings: false,
      });
    }
    
    const entry = coverage.get(key)!;
    
    if (parsed.type === 'signals') {
      entry.hasSignals = true;
    } else if (parsed.type === 'questions') {
      entry.hasQuestions = true;
    } else if (parsed.type === 'mappings') {
      entry.hasMappings = true;
    }
  }
}

/**
 * Generate report
 */
function generateReport() {
  console.log('\n📊 MIGRATION COVERAGE REPORT\n');
  console.log('='.repeat(80));
  
  const missing: Array<{ degree: string; branch: string; year: number; missing: string[] }> = [];
  const incomplete: Array<{ degree: string; branch: string; year: number; missing: string[] }> = [];
  
  // Check each expected branch
  for (const expected of expectedBranches) {
    for (const year of expected.expectedYears) {
      const key = `${expected.branch}_Y${year}`;
      const found = coverage.get(key);
      
      if (!found) {
        missing.push({
          degree: expected.degree,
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
            degree: found.degree,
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
    console.log('Degree | Branch | Year | Missing');
    console.log('-'.repeat(80));
    for (const item of missing) {
      console.log(`${item.degree.padEnd(12)} | ${item.branch.padEnd(20)} | ${item.year} | ${item.missing.join(', ')}`);
    }
  } else {
    console.log('\n✅ No completely missing migrations found!');
  }
  
  // Report incomplete
  if (incomplete.length > 0) {
    console.log('\n⚠️  INCOMPLETE (Missing Parts):\n');
    console.log('Degree | Branch | Year | Missing');
    console.log('-'.repeat(80));
    for (const item of incomplete) {
      console.log(`${item.degree.padEnd(12)} | ${item.branch.padEnd(20)} | ${item.year} | ${item.missing.join(', ')}`);
    }
  } else {
    console.log('\n✅ No incomplete migrations found!');
  }
  
  // Summary by branch
  console.log('\n📋 SUMMARY BY BRANCH:\n');
  console.log('Degree | Branch | Expected Years | Covered Years | Status');
  console.log('-'.repeat(80));
  
  for (const expected of expectedBranches) {
    const coveredYears: number[] = [];
    const allComplete = expected.expectedYears.every(year => {
      const key = `${expected.branch}_Y${year}`;
      const found = coverage.get(key);
      if (found && found.hasSignals && found.hasQuestions && found.hasMappings) {
        coveredYears.push(year);
        return true;
      }
      return false;
    });
    
    const status = allComplete ? '✅ Complete' : '⚠️  Incomplete';
    const coveredStr = coveredYears.length > 0 ? coveredYears.join(', ') : 'None';
    const expectedStr = expected.expectedYears.join(', ');
    
    console.log(
      `${expected.degree.padEnd(12)} | ${expected.branch.padEnd(20)} | ${expectedStr.padEnd(15)} | ${coveredStr.padEnd(15)} | ${status}`
    );
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('\n');
  
  // Final summary
  const totalExpected = expectedBranches.reduce((sum, b) => sum + b.expectedYears.length, 0);
  const totalComplete = expectedBranches.reduce((sum, b) => {
    return sum + b.expectedYears.filter(year => {
      const key = `${b.branch}_Y${year}`;
      const found = coverage.get(key);
      return found && found.hasSignals && found.hasQuestions && found.hasMappings;
    }).length;
  }, 0);
  
  console.log(`📊 Coverage: ${totalComplete}/${totalExpected} (${((totalComplete / totalExpected) * 100).toFixed(1)}%)`);
  console.log(`❌ Missing: ${missing.length} year/branch combinations`);
  console.log(`⚠️  Incomplete: ${incomplete.length} year/branch combinations\n`);
}

// Main
async function main() {
  try {
    await processMigrations();
    generateReport();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

main();

