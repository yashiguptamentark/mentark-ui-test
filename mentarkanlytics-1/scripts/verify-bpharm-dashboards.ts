/**
 * B.PHARM DASHBOARD VERIFICATION SCRIPT
 * 
 * Checks if all B.Pharm year dashboards are working correctly.
 */

import { readFile } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

interface VerificationResult {
  year: number;
  analyticsEngine: boolean;
  apiRoute: boolean;
  uiPage: boolean;
  usesAIContract: boolean;
  hasAIStatusBanner: boolean;
  status: 'working' | 'needs_fix' | 'missing';
}

async function verifyBPharmDashboards() {
  console.log('\n🔍 B.PHARM DASHBOARD VERIFICATION\n');
  console.log('='.repeat(80));

  const results: VerificationResult[] = [];

  for (let year = 1; year <= 4; year++) {
    const result: VerificationResult = {
      year,
      analyticsEngine: false,
      apiRoute: false,
      uiPage: false,
      usesAIContract: false,
      hasAIStatusBanner: false,
      status: 'missing',
    };

    // Check analytics engine
    const enginePath = join(process.cwd(), 'src', 'lib', 'analytics', `bpharm-y${year}-analytics.ts`);
    result.analyticsEngine = existsSync(enginePath);
    if (result.analyticsEngine) {
      try {
        const content = await readFile(enginePath, 'utf-8');
        result.analyticsEngine = content.includes(`computeBPharmY${year}Analytics`);
      } catch {
        result.analyticsEngine = false;
      }
    }

    // Check API route
    const apiPath = join(process.cwd(), 'src', 'app', 'api', 'analytics', 'bpharm', 'route.ts');
    if (existsSync(apiPath)) {
      try {
        const content = await readFile(apiPath, 'utf-8');
        result.apiRoute = content.includes(`handleYear${year}`) && content.includes('AIBlock');
      } catch {
        result.apiRoute = false;
      }
    }

    // Check UI page
    let uiPath: string;
    if (year === 4) {
      uiPath = join(process.cwd(), 'src', 'app', 'graduate-analytics', 'results', 'bpharm', 'page.tsx');
    } else {
      uiPath = join(process.cwd(), 'src', 'app', 'graduate-analytics', 'results', `bpharm-y${year}`, 'page.tsx');
    }
    result.uiPage = existsSync(uiPath);

    if (result.uiPage) {
      try {
        const content = await readFile(uiPath, 'utf-8');
        // Check if uses AIBlock contract
        result.usesAIContract = content.includes('data.ai') || content.includes('analyticsData.ai');
        // Check if has AI Status Banner
        result.hasAIStatusBanner = content.includes('AIStatusBanner') || content.includes('shouldShowAIStatusBanner');
        
        // Check if still uses old aiDescriptions
        const usesOldStructure = content.includes('aiDescriptions') && !content.includes('ai.data');
        if (usesOldStructure) {
          result.usesAIContract = false;
        }
      } catch {
        result.uiPage = false;
      }
    }

    // Determine status
    if (result.analyticsEngine && result.apiRoute && result.uiPage && result.usesAIContract && result.hasAIStatusBanner) {
      result.status = 'working';
    } else if (result.analyticsEngine && result.apiRoute && result.uiPage) {
      result.status = 'needs_fix';
    } else {
      result.status = 'missing';
    }

    results.push(result);
  }

  // Print results
  console.log('\n📊 VERIFICATION RESULTS\n');
  console.log('='.repeat(80));

  for (const result of results) {
    const statusIcon = result.status === 'working' ? '✅' : result.status === 'needs_fix' ? '⚠️' : '❌';
    console.log(`\n${statusIcon} Year ${result.year}:`);
    console.log(`  Analytics Engine: ${result.analyticsEngine ? '✅' : '❌'}`);
    console.log(`  API Route: ${result.apiRoute ? '✅' : '❌'}`);
    console.log(`  UI Page: ${result.uiPage ? '✅' : '❌'}`);
    console.log(`  Uses AI Contract: ${result.usesAIContract ? '✅' : '❌'}`);
    console.log(`  Has AI Status Banner: ${result.hasAIStatusBanner ? '✅' : '❌'}`);
    console.log(`  Status: ${result.status.toUpperCase()}`);
  }

  // Summary
  const working = results.filter(r => r.status === 'working').length;
  const needsFix = results.filter(r => r.status === 'needs_fix').length;
  const missing = results.filter(r => r.status === 'missing').length;

  console.log('\n' + '='.repeat(80));
  console.log('\n📋 SUMMARY\n');
  console.log(`✅ Working: ${working}/4`);
  console.log(`⚠️  Needs Fix: ${needsFix}/4`);
  console.log(`❌ Missing: ${missing}/4`);

  if (needsFix > 0) {
    console.log('\n⚠️  ISSUES FOUND:\n');
    results.filter(r => r.status === 'needs_fix').forEach(r => {
      console.log(`  Year ${r.year}:`);
      if (!r.usesAIContract) {
        console.log('    - Not using AIBlock contract (still using aiDescriptions)');
      }
      if (!r.hasAIStatusBanner) {
        console.log('    - Missing AI Status Banner');
      }
    });
  }

  console.log('\n' + '='.repeat(80));
}

verifyBPharmDashboards().catch(console.error);

