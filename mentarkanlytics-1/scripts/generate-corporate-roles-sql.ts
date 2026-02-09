/**
 * Generate SQL INSERT statements for corporate roles
 * 
 * Reads roles from roleRegistry.ts and generates SQL INSERT statements
 */

import { CorporateRoleRegistry } from '@/lib/simulation/roleRegistry';
import fs from 'fs';
import path from 'path';

function escapeSqlString(str: string): string {
  return str.replace(/'/g, "''");
}

function formatJsonb(obj: Record<string, any>): string {
  return `'${JSON.stringify(obj).replace(/'/g, "''")}'::jsonb`;
}

function formatArray(arr: string[]): string {
  return `ARRAY[${arr.map(s => `'${escapeSqlString(s)}'`).join(', ')}]`;
}

function generateSQL() {
  const roles = CorporateRoleRegistry.generateAllRoles();
  
  const sqlStatements: string[] = [];
  
  sqlStatements.push('-- =====================================================');
  sqlStatements.push('-- MIGRATION 106: Seed Corporate Roles');
  sqlStatements.push('-- Seeds the corporate_roles table with all default roles');
  sqlStatements.push('-- =====================================================');
  sqlStatements.push('');
  
  for (const role of roles) {
    const values = [
      `'${escapeSqlString(role.role_id)}'`,
      `'${escapeSqlString(role.job_title)}'`,
      `'${escapeSqlString(role.industry)}'`,
      `'${escapeSqlString(role.company_type)}'`,
      formatJsonb(role.cognitive_requirements),
      formatJsonb(role.academic_requirements),
      formatArray(role.skill_prerequisites),
      `ARRAY[${role.typical_tenure_years.join(', ')}]`,
      role.transition_checkpoint.toString(),
      formatJsonb(role.next_role_preparation),
      role.cognitive_load.toString(),
      role.stress_risk.toString(),
      role.learning_opportunity.toString(),
      `'${escapeSqlString(role.version)}'`,
      'true',
    ];
    
    sqlStatements.push(`INSERT INTO corporate_roles (
  role_id, job_title, industry, company_type,
  cognitive_requirements, academic_requirements, skill_prerequisites,
  typical_tenure_years, transition_checkpoint, next_role_preparation,
  cognitive_load, stress_risk, learning_opportunity, version, is_active
) VALUES (
  ${values.join(',\n  ')}
)
ON CONFLICT (role_id) DO UPDATE SET
  job_title = EXCLUDED.job_title,
  industry = EXCLUDED.industry,
  company_type = EXCLUDED.company_type,
  cognitive_requirements = EXCLUDED.cognitive_requirements,
  academic_requirements = EXCLUDED.academic_requirements,
  skill_prerequisites = EXCLUDED.skill_prerequisites,
  typical_tenure_years = EXCLUDED.typical_tenure_years,
  transition_checkpoint = EXCLUDED.transition_checkpoint,
  next_role_preparation = EXCLUDED.next_role_preparation,
  cognitive_load = EXCLUDED.cognitive_load,
  stress_risk = EXCLUDED.stress_risk,
  learning_opportunity = EXCLUDED.learning_opportunity,
  version = EXCLUDED.version,
  updated_at = NOW();`);
    sqlStatements.push('');
  }
  
  return sqlStatements.join('\n');
}

// Generate and write SQL file
const sql = generateSQL();
const outputPath = path.join(process.cwd(), 'database/migrations/106_seed_corporate_roles.sql');

fs.writeFileSync(outputPath, sql, 'utf8');
console.log(`✅ Generated SQL file: ${outputPath}`);
console.log(`   Total roles: ${CorporateRoleRegistry.generateAllRoles().length}`);
