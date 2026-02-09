#!/bin/bash

# =====================================================
# B.COM YEAR-3 MIGRATION RUNNER
# =====================================================
# 
# This script runs all three B.Com Year-3 migrations in order.
# Make sure you have Supabase credentials configured.
#
# Usage:
#   chmod +x run-bcom-migrations.sh
#   ./run-bcom-migrations.sh
# =====================================================

set -e  # Exit on error

echo "🎓 B.COM YEAR-3 MIGRATION RUNNER"
echo "================================"
echo ""

# Check if Supabase URL is set
if [ -z "$SUPABASE_URL" ]; then
  echo "⚠️  SUPABASE_URL not set. Reading from .env.local..."
  if [ -f "../.env.local" ]; then
    export $(grep -v '^#' ../.env.local | xargs)
  else
    echo "❌ .env.local not found. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY"
    exit 1
  fi
fi

echo "✅ Supabase URL: $SUPABASE_URL"
echo ""

# Migration 1: Questions + Options
echo "📝 Running Migration 022: B.Com Year-3 Questions + Options..."
psql "$SUPABASE_URL" -f migrations/022_insert_bcom_y3_questions.sql
if [ $? -eq 0 ]; then
  echo "✅ Migration 022 complete"
else
  echo "❌ Migration 022 failed"
  exit 1
fi
echo ""

# Migration 2: Signal Definitions
echo "🧠 Running Migration 023: Commerce Academic Signals..."
psql "$SUPABASE_URL" -f migrations/023_insert_commerce_academic_signals.sql
if [ $? -eq 0 ]; then
  echo "✅ Migration 023 complete"
else
  echo "❌ Migration 023 failed"
  exit 1
fi
echo ""

# Migration 3: Option-Signal Mappings
echo "🔗 Running Migration 024: Option-Signal Mappings..."
psql "$SUPABASE_URL" -f migrations/024_map_bcom_y3_options_to_signals.sql
if [ $? -eq 0 ]; then
  echo "✅ Migration 024 complete"
else
  echo "❌ Migration 024 failed"
  exit 1
fi
echo ""

echo "🎉 ALL MIGRATIONS COMPLETE!"
echo ""
echo "Next steps:"
echo "1. Test context flow: http://localhost:3000/graduate-analytics"
echo "2. Complete context: Commerce → B.Com → Year 3"
echo "3. Answer 70 questions (30 psychological + 40 academic)"
echo "4. Submit and verify results"
echo ""
echo "To verify migrations:"
echo "  SELECT COUNT(*) FROM questions WHERE branch = 'COMMERCE' AND year = 3;"
echo "  -- Expected: 40"
echo ""



