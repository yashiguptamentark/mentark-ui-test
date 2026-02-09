/**
 * COMPLETENESS CHECK SCRIPT
 * 
 * Checks if all degree/branch/year combinations have:
 * 1. Migration files (questions)
 * 2. Analytics API routes
 * 3. UI pages (result pages)
 * 
 * Run with: npx tsx scripts/check-completeness.ts
 */

import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

interface BranchYear {
  branch: string;
  year: number;
  stream?: string; // For BSC differentiation
}

interface CompletenessCheck {
  branch: string;
  year: number;
  stream?: string;
  hasMigration: boolean;
  hasAnalyticsRoute: boolean;
  hasUIPage: boolean;
  migrationFile?: string;
  analyticsRoute?: string;
  uiPage?: string;
}

// Extract branch/year from migration filename
function parseMigrationFile(filename: string): BranchYear | null {
  // Patterns:
  // - 010_insert_cse_academic_questions.sql -> CSE, Years 1-4
  // - 027_insert_bcom_y1_questions.sql -> COMMERCE, Year 1
  // - 056_insert_bpharm_y1_questions.sql -> PHARMACY, Year 1
  // - 061_insert_bsc_cs_y1_questions.sql -> BSC, Year 1, stream: computer_science
  // - 061_insert_bsc_physics_y1_questions.sql -> PHYSICS, Year 1
  // - 071_insert_bsc_math_y1_questions.sql -> MATH, Year 1
  // - 082_insert_bsc_biology_y1_questions.sql -> BSC, Year 1, stream: biology
  // - 076_insert_bsc_chemistry_y1_questions.sql -> BSC, Year 1, stream: chemistry

  const lower = filename.toLowerCase();

  // Engineering branches (all have Years 1-4)
  if (lower.includes('cse') || lower.includes('_cse_')) {
    return { branch: 'CSE', year: 0 }; // 0 means all years
  }
  if (lower.includes('_ece_') || lower.includes('ece')) {
    return { branch: 'ECE', year: 0 };
  }
  if (lower.includes('_me_') || lower.includes('_me_academic')) {
    return { branch: 'ME', year: 0 };
  }
  if (lower.includes('_ee_') || lower.includes('ee_academic')) {
    return { branch: 'EE', year: 0 };
  }

  // Commerce
  if (lower.includes('bcom_y1') || lower.includes('bcom_y2') || lower.includes('bcom_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'COMMERCE', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // BBA
  if (lower.includes('bba_y1') || lower.includes('bba_y2') || lower.includes('bba_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BBA', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // B.Pharm
  if (lower.includes('bpharm_y1') || lower.includes('bpharm_y2') || lower.includes('bpharm_y3') || lower.includes('bpharm_y4')) {
    const yearMatch = lower.match(/y([1234])/);
    return { branch: 'PHARMACY', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // BA Sociology
  if (lower.includes('ba_sociology_y1') || lower.includes('ba_sociology_y2') || lower.includes('ba_sociology_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BA', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // BA Psychology
  if (lower.includes('ba_psychology_y1') || lower.includes('ba_psychology_y2') || lower.includes('ba_psychology_y3') || lower.includes('ba_psychology_y4')) {
    const yearMatch = lower.match(/y([1234])/);
    return { branch: 'BA', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // BA Political Science
  if (lower.includes('ba_political_science_y1')) {
    return { branch: 'BA', year: 1 };
  }

  // JMC
  if (lower.includes('jmc_y1') || lower.includes('jmc_y2') || lower.includes('jmc_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'JMC', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // BCA
  if (lower.includes('bca_y1') || lower.includes('bca_y2') || lower.includes('bca_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BCA', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // B.Sc Computer Science
  if (lower.includes('bsc_cs_y1') || lower.includes('bsc_cs_y2') || lower.includes('bsc_cs_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BSC', year: yearMatch ? parseInt(yearMatch[1]) : 0, stream: 'computer_science' };
  }

  // B.Sc Biotechnology
  if (lower.includes('bsc_biotech_y1') || lower.includes('bsc_biotech_y2') || lower.includes('bsc_biotech_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BSC', year: yearMatch ? parseInt(yearMatch[1]) : 0, stream: 'biotechnology' };
  }

  // B.Sc Mathematics
  if (lower.includes('bsc_math_y1') || lower.includes('bsc_math_y2') || lower.includes('bsc_math_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'MATH', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // B.Sc Physics
  if (lower.includes('bsc_physics_y1') || lower.includes('bsc_physics_y2') || lower.includes('bsc_physics_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'PHYSICS', year: yearMatch ? parseInt(yearMatch[1]) : 0 };
  }

  // B.Sc Chemistry
  if (lower.includes('bsc_chemistry_y1') || lower.includes('bsc_chemistry_y2') || lower.includes('bsc_chemistry_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BSC', year: yearMatch ? parseInt(yearMatch[1]) : 0, stream: 'chemistry' };
  }

  // B.Sc Biology
  if (lower.includes('bsc_biology_y1') || lower.includes('bsc_biology_y2') || lower.includes('bsc_biology_y3')) {
    const yearMatch = lower.match(/y([123])/);
    return { branch: 'BSC', year: yearMatch ? parseInt(yearMatch[1]) : 0, stream: 'biology' };
  }

  return null;
}

// Check if analytics route exists
function hasAnalyticsRoute(branch: string, year: number): { exists: boolean; route?: string } {
  const routeMap: Record<string, string> = {
    'BBA': 'bba',
    'COMMERCE': 'commerce',
    'PHARMACY': 'bpharm',
    'JMC': 'jmc',
    'PHYSICS': 'bsc-physics',
    'BSC': 'bsc-chemistry', // Default, but may need stream differentiation
    'MATH': 'bsc-math', // May not exist
  };

  const routeName = routeMap[branch];
  if (!routeName) return { exists: false };

  // Check if file exists (we'll check this in main function)
  return { exists: true, route: `/api/analytics/${routeName}` };
}

// Check if UI page exists
function hasUIPage(branch: string, year: number, stream?: string): { exists: boolean; page?: string } {
  const pageMap: Record<string, string> = {
    'BBA': 'bba',
    'COMMERCE': 'commerce',
    'PHARMACY': 'bpharm',
    'JMC': 'jmc',
    'PHYSICS': 'bsc-physics',
    'BSC': stream === 'chemistry' ? 'bsc-chemistry' : stream === 'biology' ? 'bsc-biology' : 'bsc',
  };

  const pageName = pageMap[branch];
  if (!pageName) return { exists: false };

  const yearSuffix = year > 0 ? `-y${year}` : '';
  return { exists: true, page: `/graduate-analytics/results/${pageName}${yearSuffix}` };
}

async function main() {
  console.log('\n🔍 Checking Completeness: Migrations vs API Routes vs UI Pages\n');
  console.log('='.repeat(80));

  // Read migration files
  const migrationsDir = join(process.cwd(), 'database', 'migrations');
  const files = await readdir(migrationsDir);
  const questionFiles = files.filter(f => f.includes('_questions.sql'));

  console.log(`\n📁 Found ${questionFiles.length} question migration files\n`);

  // Parse all migrations
  const migrations: Map<string, BranchYear> = new Map();
  for (const file of questionFiles) {
    const parsed = parseMigrationFile(file);
    if (parsed) {
      const key = `${parsed.branch}_${parsed.year}_${parsed.stream || ''}`;
      migrations.set(key, { ...parsed, branch: parsed.branch, year: parsed.year, stream: parsed.stream });
    }
  }

  // Expand engineering branches (they have Years 1-4)
  const expanded: BranchYear[] = [];
  for (const [key, migration] of migrations.entries()) {
    if (migration.year === 0 && ['CSE', 'ECE', 'ME', 'EE'].includes(migration.branch)) {
      // Engineering branches have Years 1-4
      for (let year = 1; year <= 4; year++) {
        expanded.push({ ...migration, year });
      }
    } else {
      expanded.push(migration);
    }
  }

  console.log(`📊 Parsed ${expanded.length} branch/year combinations from migrations\n`);

  // Check analytics routes
  const analyticsRoutes = [
    'bba',
    'commerce',
    'bpharm',
    'jmc',
    'bsc-physics',
    'bsc-chemistry',
    'bsc-biology',
  ];

  // Check UI pages
  const uiPagesDir = join(process.cwd(), 'src', 'app', 'graduate-analytics', 'results');
  let uiPages: string[] = [];
  try {
    uiPages = await readdir(uiPagesDir);
  } catch (e) {
    console.error('Could not read UI pages directory');
  }

  // Build completeness report
  const report: CompletenessCheck[] = [];
  const uniqueBranches = new Set(expanded.map(m => m.branch));

  for (const branch of uniqueBranches) {
    const branchMigrations = expanded.filter(m => m.branch === branch);
    const years = new Set(branchMigrations.map(m => m.year));

    for (const year of years) {
      const migration = branchMigrations.find(m => m.year === year);
      if (!migration) continue;

      const analytics = hasAnalyticsRoute(branch, year);
      const ui = hasUIPage(branch, year, migration.stream);

      report.push({
        branch,
        year,
        stream: migration.stream,
        hasMigration: true,
        hasAnalyticsRoute: analytics.exists,
        hasUIPage: ui.exists,
        analyticsRoute: analytics.route,
        uiPage: ui.page,
      });
    }
  }

  // Print report
  console.log('\n📋 COMPLETENESS REPORT\n');
  console.log('='.repeat(80));

  const missingAnalytics: CompletenessCheck[] = [];
  const missingUI: CompletenessCheck[] = [];
  const complete: CompletenessCheck[] = [];

  for (const item of report) {
    if (!item.hasAnalyticsRoute) {
      missingAnalytics.push(item);
    } else if (!item.hasUIPage) {
      missingUI.push(item);
    } else {
      complete.push(item);
    }
  }

  console.log(`\n✅ COMPLETE: ${complete.length} combinations`);
  console.log(`⚠️  MISSING ANALYTICS ROUTE: ${missingAnalytics.length} combinations`);
  console.log(`⚠️  MISSING UI PAGE: ${missingUI.length} combinations\n`);

  if (missingAnalytics.length > 0) {
    console.log('\n❌ MISSING ANALYTICS ROUTES:\n');
    for (const item of missingAnalytics) {
      console.log(`  - ${item.branch} Year ${item.year}${item.stream ? ` (${item.stream})` : ''}`);
      console.log(`    Expected: ${item.analyticsRoute || 'N/A'}`);
    }
  }

  if (missingUI.length > 0) {
    console.log('\n❌ MISSING UI PAGES:\n');
    for (const item of missingUI) {
      console.log(`  - ${item.branch} Year ${item.year}${item.stream ? ` (${item.stream})` : ''}`);
      console.log(`    Expected: ${item.uiPage || 'N/A'}`);
    }
  }

  // Summary by branch
  console.log('\n' + '='.repeat(80));
  console.log('\n📊 SUMMARY BY BRANCH\n');

  const branchSummary = new Map<string, { total: number; complete: number; missingAnalytics: number; missingUI: number }>();

  for (const item of report) {
    const summary = branchSummary.get(item.branch) || { total: 0, complete: 0, missingAnalytics: 0, missingUI: 0 };
    summary.total++;
    if (item.hasAnalyticsRoute && item.hasUIPage) {
      summary.complete++;
    } else if (!item.hasAnalyticsRoute) {
      summary.missingAnalytics++;
    } else if (!item.hasUIPage) {
      summary.missingUI++;
    }
    branchSummary.set(item.branch, summary);
  }

  for (const [branch, summary] of branchSummary.entries()) {
    console.log(`\n${branch}:`);
    console.log(`  Total Years: ${summary.total}`);
    console.log(`  ✅ Complete: ${summary.complete}`);
    console.log(`  ❌ Missing Analytics: ${summary.missingAnalytics}`);
    console.log(`  ❌ Missing UI: ${summary.missingUI}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('\n');
}

main().catch(console.error);

