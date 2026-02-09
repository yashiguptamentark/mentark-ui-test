/**
 * Tag Validation Script
 * 
 * Run this to validate all tags in questions match the dictionary
 * 
 * Usage: npx tsx scripts/validate-tags.ts
 */

import { jeeDiagnosticQuestions } from '../src/lib/data/jee-diagnostic-questions';
import { neetDiagnosticQuestions } from '../src/lib/data/neet-diagnostic-questions';
import { validateQuestionTags } from '../src/lib/utils/tagValidator';

console.log('🔍 Validating JEE Questions...\n');
const jeeResult = validateQuestionTags(jeeDiagnosticQuestions);

console.log(`JEE Questions: ${jeeDiagnosticQuestions.length} total`);
console.log(`Valid: ${jeeResult.isValid ? '✅ YES' : '❌ NO'}`);
console.log(`Errors: ${jeeResult.errors.length}`);
console.log(`Warnings: ${jeeResult.warnings.length}\n`);

if (jeeResult.errors.length > 0) {
  console.log('❌ ERRORS:\n');
  jeeResult.errors.forEach((error, idx) => {
    console.log(`${idx + 1}. [${error.type}] ${error.message}`);
    if (error.questionId) console.log(`   Question ID: ${error.questionId}`);
    if (error.tag) console.log(`   Tag: ${error.tag}`);
    console.log('');
  });
}

if (jeeResult.warnings.length > 0) {
  console.log('⚠️  WARNINGS:\n');
  jeeResult.warnings.slice(0, 10).forEach((warning, idx) => {
    console.log(`${idx + 1}. [${warning.type}] ${warning.message}`);
  });
  if (jeeResult.warnings.length > 10) {
    console.log(`\n... and ${jeeResult.warnings.length - 10} more warnings`);
  }
}

console.log('\n' + '='.repeat(60) + '\n');

console.log('🔍 Validating NEET Questions...\n');
const neetResult = validateQuestionTags(neetDiagnosticQuestions);

console.log(`NEET Questions: ${neetDiagnosticQuestions.length} total`);
console.log(`Valid: ${neetResult.isValid ? '✅ YES' : '❌ NO'}`);
console.log(`Errors: ${neetResult.errors.length}`);
console.log(`Warnings: ${neetResult.warnings.length}\n`);

if (neetResult.errors.length > 0) {
  console.log('❌ ERRORS:\n');
  neetResult.errors.forEach((error, idx) => {
    console.log(`${idx + 1}. [${error.type}] ${error.message}`);
    if (error.questionId) console.log(`   Question ID: ${error.questionId}`);
    if (error.tag) console.log(`   Tag: ${error.tag}`);
    console.log('');
  });
}

if (neetResult.warnings.length > 0) {
  console.log('⚠️  WARNINGS:\n');
  neetResult.warnings.slice(0, 10).forEach((warning, idx) => {
    console.log(`${idx + 1}. [${warning.type}] ${warning.message}`);
  });
  if (neetResult.warnings.length > 10) {
    console.log(`\n... and ${neetResult.warnings.length - 10} more warnings`);
  }
}

console.log('\n' + '='.repeat(60) + '\n');

if (jeeResult.isValid && neetResult.isValid) {
  console.log('✅ All tags are valid!');
  process.exit(0);
} else {
  console.log('❌ Validation failed. Please fix the errors above.');
  process.exit(1);
}

