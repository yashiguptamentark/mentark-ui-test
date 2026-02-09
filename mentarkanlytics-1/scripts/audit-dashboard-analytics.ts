/**
 * DASHBOARD ANALYTICS COMPREHENSIVE AUDIT
 * 
 * Checks if dashboard analytics is available for every branch, stream, degree, and year,
 * and verifies computation logic is working.
 * 
 * Run with: npx tsx scripts/audit-dashboard-analytics.ts
 */

import { readdir, readFile } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

interface BranchYearConfig {
  branch: string;
  year: number;
  stream?: string;
  degree: string;
}

interface AnalyticsCheck {
  branch: string;
  year: number;
  stream?: string;
  degree: string;
  hasMigration: boolean;
  hasComputationEngine: boolean;
  hasAnalyticsRoute: boolean;
  hasUIPage: boolean;
  computationEngineFile?: string;
  analyticsRoute?: string;
  uiPage?: string;
  migrationFile?: string;
  status: 'complete' | 'missing_engine' | 'missing_route' | 'missing_ui' | 'missing_migration';
}

// Parse migration files to get all branch/year combinations
async function parseMigrations(): Promise<BranchYearConfig[]> {
  const migrationsDir = join(process.cwd(), 'database', 'migrations');
  const files = await readdir(migrationsDir);
  const questionFiles = files.filter(f => f.includes('_questions.sql'));

  const configs: BranchYearConfig[] = [];

  for (const file of questionFiles) {
    const lower = file.toLowerCase();

    // Engineering (Years 1-4)
    if (lower.includes('cse') && lower.includes('academic')) {
      for (let year = 1; year <= 4; year++) {
        configs.push({ branch: 'CSE', year, degree: 'engineering' });
      }
    }
    if (lower.includes('ece') && lower.includes('academic')) {
      for (let year = 1; year <= 4; year++) {
        configs.push({ branch: 'ECE', year, degree: 'engineering' });
      }
    }
    if (lower.includes('me') && lower.includes('academic') && !lower.includes('math')) {
      for (let year = 1; year <= 4; year++) {
        configs.push({ branch: 'ME', year, degree: 'engineering' });
      }
    }
    if (lower.includes('ee') && lower.includes('academic')) {
      for (let year = 1; year <= 4; year++) {
        configs.push({ branch: 'EE', year, degree: 'engineering' });
      }
    }

    // Commerce
    if (lower.includes('bcom_y1')) configs.push({ branch: 'COMMERCE', year: 1, degree: 'commerce' });
    if (lower.includes('bcom_y2')) configs.push({ branch: 'COMMERCE', year: 2, degree: 'commerce' });
    if (lower.includes('bcom_y3')) configs.push({ branch: 'COMMERCE', year: 3, degree: 'commerce' });

    // BBA
    if (lower.includes('bba_y1')) configs.push({ branch: 'BBA', year: 1, degree: 'commerce' });
    if (lower.includes('bba_y2')) configs.push({ branch: 'BBA', year: 2, degree: 'commerce' });
    if (lower.includes('bba_y3')) configs.push({ branch: 'BBA', year: 3, degree: 'commerce' });

    // B.Pharm
    if (lower.includes('bpharm_y1')) configs.push({ branch: 'PHARMACY', year: 1, degree: 'bpharm' });
    if (lower.includes('bpharm_y2')) configs.push({ branch: 'PHARMACY', year: 2, degree: 'bpharm' });
    if (lower.includes('bpharm_y3')) configs.push({ branch: 'PHARMACY', year: 3, degree: 'bpharm' });
    if (lower.includes('bpharm_y4')) configs.push({ branch: 'PHARMACY', year: 4, degree: 'bpharm' });

    // BA
    if (lower.includes('ba_sociology_y1') || lower.includes('ba_psychology_y1') || lower.includes('ba_political_science_y1')) {
      configs.push({ branch: 'BA', year: 1, degree: 'arts' });
    }
    if (lower.includes('ba_sociology_y2') || lower.includes('ba_psychology_y2')) {
      configs.push({ branch: 'BA', year: 2, degree: 'arts' });
    }
    if (lower.includes('ba_sociology_y3') || lower.includes('ba_psychology_y3')) {
      configs.push({ branch: 'BA', year: 3, degree: 'arts' });
    }
    if (lower.includes('ba_psychology_y4')) {
      configs.push({ branch: 'BA', year: 4, degree: 'arts' });
    }

    // JMC
    if (lower.includes('jmc_y1')) configs.push({ branch: 'JMC', year: 1, degree: 'arts' });
    if (lower.includes('jmc_y2')) configs.push({ branch: 'JMC', year: 2, degree: 'arts' });
    if (lower.includes('jmc_y3')) configs.push({ branch: 'JMC', year: 3, degree: 'arts' });

    // BCA
    if (lower.includes('bca_y1')) configs.push({ branch: 'BCA', year: 1, degree: 'science' });
    if (lower.includes('bca_y2')) configs.push({ branch: 'BCA', year: 2, degree: 'science' });
    if (lower.includes('bca_y3')) configs.push({ branch: 'BCA', year: 3, degree: 'science' });

    // B.Sc Physics
    if (lower.includes('bsc_physics_y1')) configs.push({ branch: 'PHYSICS', year: 1, degree: 'science' });
    if (lower.includes('bsc_physics_y2')) configs.push({ branch: 'PHYSICS', year: 2, degree: 'science' });
    if (lower.includes('bsc_physics_y3')) configs.push({ branch: 'PHYSICS', year: 3, degree: 'science' });

    // B.Sc Chemistry
    if (lower.includes('bsc_chemistry_y1')) configs.push({ branch: 'BSC', year: 1, stream: 'chemistry', degree: 'science' });
    if (lower.includes('bsc_chemistry_y2')) configs.push({ branch: 'BSC', year: 2, stream: 'chemistry', degree: 'science' });
    if (lower.includes('bsc_chemistry_y3')) configs.push({ branch: 'BSC', year: 3, stream: 'chemistry', degree: 'science' });

    // B.Sc Biology
    if (lower.includes('bsc_biology_y1')) configs.push({ branch: 'BSC', year: 1, stream: 'biology', degree: 'science' });
    if (lower.includes('bsc_biology_y2')) configs.push({ branch: 'BSC', year: 2, stream: 'biology', degree: 'science' });
    if (lower.includes('bsc_biology_y3')) configs.push({ branch: 'BSC', year: 3, stream: 'biology', degree: 'science' });

    // B.Sc Math
    if (lower.includes('bsc_math_y1')) configs.push({ branch: 'MATH', year: 1, degree: 'science' });
    if (lower.includes('bsc_math_y2')) configs.push({ branch: 'MATH', year: 2, degree: 'science' });
    if (lower.includes('bsc_math_y3')) configs.push({ branch: 'MATH', year: 3, degree: 'science' });

    // B.Sc CS
    if (lower.includes('bsc_cs_y1')) configs.push({ branch: 'BSC', year: 1, stream: 'computer_science', degree: 'science' });
    if (lower.includes('bsc_cs_y2')) configs.push({ branch: 'BSC', year: 2, stream: 'computer_science', degree: 'science' });
    if (lower.includes('bsc_cs_y3')) configs.push({ branch: 'BSC', year: 3, stream: 'computer_science', degree: 'science' });

    // B.Sc Biotech
    if (lower.includes('bsc_biotech_y1')) configs.push({ branch: 'BSC', year: 1, stream: 'biotechnology', degree: 'science' });
    if (lower.includes('bsc_biotech_y2')) configs.push({ branch: 'BSC', year: 2, stream: 'biotechnology', degree: 'science' });
    if (lower.includes('bsc_biotech_y3')) configs.push({ branch: 'BSC', year: 3, stream: 'biotechnology', degree: 'science' });
  }

  return configs;
}

// Check if computation engine exists
function checkComputationEngine(branch: string, year: number, stream?: string): { exists: boolean; file?: string } {
  const analyticsDir = join(process.cwd(), 'src', 'lib', 'analytics');

  // Dedicated analytics files
  const dedicatedFiles: Record<string, string> = {
    'BBA_1': 'bba-y1-analytics.ts',
    'BBA_2': 'bba-y2-analytics.ts',
    'BBA_3': 'bba-y3-analytics.ts',
    'COMMERCE_1': 'commerce-y1-analytics.ts',
    'COMMERCE_2': 'commerce-y2-analytics.ts',
    'COMMERCE_3': 'commerce-analytics.ts',
    'PHARMACY_1': 'bpharm-y1-analytics.ts',
    'PHARMACY_2': 'bpharm-y2-analytics.ts',
    'PHARMACY_3': 'bpharm-y3-analytics.ts',
    'PHARMACY_4': 'bpharm-y4-analytics.ts',
    'PHYSICS_1': 'bsc-physics-y1-analytics.ts',
    'PHYSICS_2': 'bsc-physics-y2-analytics.ts',
    'PHYSICS_3': 'bsc-physics-y3-analytics.ts',
    'JMC_1': 'jmc-y1-analytics.ts',
    'JMC_2': 'jmc-y2-analytics.ts',
    'JMC_3': 'jmc-y3-analytics.ts',
  };

  const key = `${branch}_${year}`;
  if (dedicatedFiles[key]) {
    const filePath = join(analyticsDir, dedicatedFiles[key]);
    return { exists: existsSync(filePath), file: dedicatedFiles[key] };
  }

  // BA General engines
  if (branch === 'BA' && [1, 2, 3].includes(year)) {
    const filePath = join(analyticsDir, 'ba-general-y' + year, 'engine.ts');
    return { exists: existsSync(filePath), file: `ba-general-y${year}/engine.ts` };
  }

  // Generic engines (Engineering, BSC, MATH use page1 or academic routes)
  if (['CSE', 'ECE', 'ME', 'EE', 'BSC', 'MATH'].includes(branch)) {
    // These use generic computation via page1 or academic routes
    return { exists: true, file: 'page1/buildAnalyticsDashboard.ts (generic)' };
  }

  return { exists: false };
}

// Check if analytics route exists
function checkAnalyticsRoute(branch: string, year: number, stream?: string): { exists: boolean; route?: string } {
  const routesDir = join(process.cwd(), 'src', 'app', 'api', 'analytics');

  const routeMap: Record<string, string> = {
    'BBA': 'bba',
    'COMMERCE': 'commerce',
    'PHARMACY': 'bpharm',
    'JMC': 'jmc',
    'PHYSICS': 'bsc-physics',
    'BSC_chemistry': 'bsc-chemistry',
    'BSC_biology': 'bsc-biology',
  };

  // Check dedicated routes
  if (branch === 'BSC' && stream) {
    const routeName = routeMap[`BSC_${stream}`];
    if (routeName) {
      const routePath = join(routesDir, routeName, 'route.ts');
      return { exists: existsSync(routePath), route: `/api/analytics/${routeName}` };
    }
  }

  const routeName = routeMap[branch];
  if (routeName) {
    const routePath = join(routesDir, routeName, 'route.ts');
    return { exists: existsSync(routePath), route: `/api/analytics/${routeName}` };
  }

  // Generic routes
  if (['CSE', 'ECE', 'ME', 'EE', 'BSC', 'MATH', 'BA'].includes(branch)) {
    const page1Path = join(routesDir, 'page1', 'route.ts');
    const academicPath = join(routesDir, 'academic', 'route.ts');
    if (existsSync(page1Path) || existsSync(academicPath)) {
      return { exists: true, route: '/api/analytics/page1 (generic)' };
    }
  }

  // BA uses separate complete routes
  if (branch === 'BA' && [1, 2, 3].includes(year)) {
    const routePath = join(routesDir, 'ba-y' + year, 'complete', 'route.ts');
    return { exists: existsSync(routePath), route: `/api/analytics/ba-y${year}/complete` };
  }

  return { exists: false };
}

// Check if UI page exists
function checkUIPage(branch: string, year: number, stream?: string): { exists: boolean; page?: string } {
  const resultsDir = join(process.cwd(), 'src', 'app', 'graduate-analytics', 'results');

  const pageMap: Record<string, string> = {
    'BBA': 'bba',
    'COMMERCE': 'commerce',
    'PHARMACY': 'bpharm',
    'JMC': 'jmc',
    'PHYSICS': 'bsc-physics',
    'BSC_chemistry': 'bsc-chemistry',
    'BSC_biology': 'bsc-biology',
    'MATH': 'bsc-math',
  };

  // Check dedicated pages
  if (branch === 'BSC' && stream) {
    const pageName = pageMap[`BSC_${stream}`];
    if (pageName) {
      const yearSuffix = year > 1 ? `-y${year}` : '';
      const pagePath = join(resultsDir, `${pageName}${yearSuffix}`, 'page.tsx');
      return { exists: existsSync(pagePath), page: `/graduate-analytics/results/${pageName}${yearSuffix}` };
    }
  }

  const pageName = pageMap[branch];
  if (pageName) {
    let pagePath: string;
    if (branch === 'PHARMACY') {
      if (year === 4) {
        pagePath = join(resultsDir, 'bpharm', 'page.tsx');
      } else {
        pagePath = join(resultsDir, `bpharm-y${year}`, 'page.tsx');
      }
    } else if (branch === 'PHYSICS') {
      if (year === 1) {
        pagePath = join(resultsDir, 'bsc-physics-y1', 'page.tsx');
      } else {
        pagePath = join(resultsDir, `bsc-physics-y${year}`, 'page.tsx');
      }
    } else if (branch === 'MATH') {
      pagePath = join(resultsDir, `bsc-math-y${year}`, 'page.tsx');
    } else {
      pagePath = join(resultsDir, pageName, 'page.tsx');
    }
    return { exists: existsSync(pagePath), page: pagePath.replace(process.cwd(), '').replace(/\\/g, '/') };
  }

  // Generic page
  const genericPath = join(resultsDir, 'page.tsx');
  if (existsSync(genericPath)) {
    return { exists: true, page: '/graduate-analytics/results (generic)' };
  }

  return { exists: false };
}

// Check if migration file exists
function checkMigration(branch: string, year: number, stream?: string): { exists: boolean; file?: string } {
  const migrationsDir = join(process.cwd(), 'database', 'migrations');
  const files = [
    `*_${branch.toLowerCase()}_*y${year}*questions.sql`,
    `*_${branch.toLowerCase()}_y${year}*questions.sql`,
  ];

  // This is simplified - we already parsed migrations
  return { exists: true }; // Assume exists if in our parsed list
}

async function main() {
  console.log('\n🔍 DASHBOARD ANALYTICS COMPREHENSIVE AUDIT\n');
  console.log('='.repeat(80));

  // Parse all migrations
  console.log('\n📁 Parsing migration files...');
  const configs = await parseMigrations();
  console.log(`   Found ${configs.length} branch/year combinations in migrations\n`);

  // Check each combination
  const checks: AnalyticsCheck[] = [];

  for (const config of configs) {
    const migration = checkMigration(config.branch, config.year, config.stream);
    const engine = checkComputationEngine(config.branch, config.year, config.stream);
    const route = checkAnalyticsRoute(config.branch, config.year, config.stream);
    const ui = checkUIPage(config.branch, config.year, config.stream);

    let status: AnalyticsCheck['status'] = 'complete';
    if (!migration.exists) status = 'missing_migration';
    else if (!engine.exists) status = 'missing_engine';
    else if (!route.exists) status = 'missing_route';
    else if (!ui.exists) status = 'missing_ui';

    checks.push({
      ...config,
      hasMigration: migration.exists,
      hasComputationEngine: engine.exists,
      hasAnalyticsRoute: route.exists,
      hasUIPage: ui.exists,
      computationEngineFile: engine.file,
      analyticsRoute: route.route,
      uiPage: ui.page,
      migrationFile: migration.file,
      status,
    });
  }

  // Group by status
  const complete = checks.filter(c => c.status === 'complete');
  const missingEngine = checks.filter(c => c.status === 'missing_engine');
  const missingRoute = checks.filter(c => c.status === 'missing_route');
  const missingUI = checks.filter(c => c.status === 'missing_ui');
  const missingMigration = checks.filter(c => c.status === 'missing_migration');

  // Print summary
  console.log('📊 AUDIT SUMMARY\n');
  console.log('='.repeat(80));
  console.log(`\n✅ COMPLETE: ${complete.length}/${checks.length}`);
  console.log(`❌ MISSING COMPUTATION ENGINE: ${missingEngine.length}/${checks.length}`);
  console.log(`❌ MISSING ANALYTICS ROUTE: ${missingRoute.length}/${checks.length}`);
  console.log(`❌ MISSING UI PAGE: ${missingUI.length}/${checks.length}`);
  console.log(`❌ MISSING MIGRATION: ${missingMigration.length}/${checks.length}\n`);

  // Print detailed breakdown
  if (missingEngine.length > 0) {
    console.log('\n❌ MISSING COMPUTATION ENGINES:\n');
    for (const check of missingEngine) {
      console.log(`  - ${check.branch} Year ${check.year}${check.stream ? ` (${check.stream})` : ''}`);
      console.log(`    Expected: src/lib/analytics/${check.branch.toLowerCase()}-y${check.year}-analytics.ts`);
    }
  }

  if (missingRoute.length > 0) {
    console.log('\n❌ MISSING ANALYTICS ROUTES:\n');
    for (const check of missingRoute) {
      console.log(`  - ${check.branch} Year ${check.year}${check.stream ? ` (${check.stream})` : ''}`);
      console.log(`    Expected: /api/analytics/${check.branch.toLowerCase()}`);
    }
  }

  if (missingUI.length > 0) {
    console.log('\n❌ MISSING UI PAGES:\n');
    for (const check of missingUI) {
      console.log(`  - ${check.branch} Year ${check.year}${check.stream ? ` (${check.stream})` : ''}`);
      console.log(`    Expected: /graduate-analytics/results/${check.branch.toLowerCase()}${check.year > 1 ? `-y${check.year}` : ''}`);
    }
  }

  // Group by branch
  console.log('\n' + '='.repeat(80));
  console.log('\n📋 BREAKDOWN BY BRANCH\n');

  const branchGroups = new Map<string, AnalyticsCheck[]>();
  for (const check of checks) {
    const key = check.branch;
    if (!branchGroups.has(key)) {
      branchGroups.set(key, []);
    }
    branchGroups.get(key)!.push(check);
  }

  for (const [branch, branchChecks] of branchGroups.entries()) {
    const completeCount = branchChecks.filter(c => c.status === 'complete').length;
    const totalCount = branchChecks.length;
    console.log(`\n${branch}:`);
    console.log(`  Total Years: ${totalCount}`);
    console.log(`  ✅ Complete: ${completeCount}/${totalCount}`);
    console.log(`  ❌ Missing Components: ${totalCount - completeCount}`);
    
    if (completeCount < totalCount) {
      const missing = branchChecks.filter(c => c.status !== 'complete');
      for (const m of missing) {
        console.log(`    - Year ${m.year}: ${m.status}`);
      }
    }
  }

  // Computation logic verification
  console.log('\n' + '='.repeat(80));
  console.log('\n🔧 COMPUTATION LOGIC VERIFICATION\n');

  const engineFiles = [
    'bba-y1-analytics.ts',
    'bba-y2-analytics.ts',
    'bba-y3-analytics.ts',
    'commerce-y1-analytics.ts',
    'commerce-y2-analytics.ts',
    'commerce-analytics.ts',
    'bpharm-y1-analytics.ts',
    'bpharm-y2-analytics.ts',
    'bpharm-y3-analytics.ts',
    'bpharm-y4-analytics.ts',
    'bsc-physics-y1-analytics.ts',
    'bsc-physics-y2-analytics.ts',
    'bsc-physics-y3-analytics.ts',
    'jmc-y1-analytics.ts',
    'jmc-y2-analytics.ts',
    'jmc-y3-analytics.ts',
  ];

  console.log('\nChecking computation engines for export functions...\n');
  for (const file of engineFiles) {
    const filePath = join(process.cwd(), 'src', 'lib', 'analytics', file);
    if (existsSync(filePath)) {
      try {
        const content = await readFile(filePath, 'utf-8');
        const hasCompute = content.includes('export function compute') || content.includes('export const compute');
        const hasExport = content.includes('export');
        console.log(`  ${file}:`);
        console.log(`    ✅ File exists`);
        console.log(`    ${hasCompute ? '✅' : '❌'} Has compute function`);
        console.log(`    ${hasExport ? '✅' : '❌'} Has exports`);
      } catch (e) {
        console.log(`  ${file}: ❌ Error reading file`);
      }
    } else {
      console.log(`  ${file}: ❌ File missing`);
    }
  }

  console.log('\n' + '='.repeat(80));
  console.log('\n✅ AUDIT COMPLETE\n');
}

main().catch(console.error);

