/**
 * Seed Corporate Roles to Database
 * 
 * Migrates all hardcoded roles from roleRegistry.ts to the corporate_roles table.
 * This script should be run once to populate the database.
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { CorporateRoleRegistry } from '@/lib/simulation/roleRegistry';
import { logger } from '@/lib/utils/logger';

async function seedCorporateRoles() {
  if (!supabaseAdmin) {
    logger.error('[seedCorporateRoles] Supabase not configured');
    process.exit(1);
  }

  // Get all default roles
  const defaultRoles = CorporateRoleRegistry.generateAllRoles();
  
  logger.info('[seedCorporateRoles] Starting seed', {
    roleCount: defaultRoles.length,
  });

  let successCount = 0;
  let errorCount = 0;

  // Insert roles in batches
  const batchSize = 10;
  for (let i = 0; i < defaultRoles.length; i += batchSize) {
    const batch = defaultRoles.slice(i, i + batchSize);
    
    const insertData = batch.map(role => ({
      role_id: role.role_id,
      job_title: role.job_title,
      industry: role.industry,
      company_type: role.company_type,
      cognitive_requirements: role.cognitive_requirements,
      academic_requirements: role.academic_requirements,
      skill_prerequisites: role.skill_prerequisites,
      typical_tenure_years: role.typical_tenure_years,
      transition_checkpoint: role.transition_checkpoint,
      next_role_preparation: role.next_role_preparation,
      cognitive_load: role.cognitive_load,
      stress_risk: role.stress_risk,
      learning_opportunity: role.learning_opportunity,
      version: role.version,
      is_active: true,
    }));

    try {
      const { data, error } = await supabaseAdmin
        .from('corporate_roles')
        .upsert(insertData, {
          onConflict: 'role_id',
          ignoreDuplicates: false,
        })
        .select('role_id');

      if (error) {
        logger.error('[seedCorporateRoles] Batch insert failed', error, {
          batchStart: i,
          batchSize: batch.length,
        });
        errorCount += batch.length;
      } else {
        successCount += data?.length || 0;
        logger.debug('[seedCorporateRoles] Batch inserted', {
          batchStart: i,
          inserted: data?.length || 0,
        });
      }
    } catch (error) {
      logger.error('[seedCorporateRoles] Batch insert exception', error, {
        batchStart: i,
      });
      errorCount += batch.length;
    }
  }

  logger.info('[seedCorporateRoles] Seed complete', {
    total: defaultRoles.length,
    success: successCount,
    errors: errorCount,
  });

  if (errorCount > 0) {
    logger.warn('[seedCorporateRoles] Some roles failed to insert', {
      errorCount,
    });
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  seedCorporateRoles()
    .then(() => {
      logger.info('[seedCorporateRoles] Script completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      logger.error('[seedCorporateRoles] Script failed', error);
      process.exit(1);
    });
}

export { seedCorporateRoles };
