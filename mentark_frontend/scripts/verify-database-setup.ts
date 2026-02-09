/**
 * Script to verify database setup for diagnostics
 * Checks:
 * 1. Questions exist in database
 * 2. User responses can be saved
 * 3. Analytics are being saved
 * 4. All required tables exist
 */

import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import * as path from "path";

// Load environment variables
dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("❌ Missing Supabase credentials");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

interface VerificationResult {
  category: string;
  status: "✅" | "❌" | "⚠️";
  message: string;
  details?: any;
}

async function verifyDatabaseSetup(): Promise<void> {
  console.log("🔍 Verifying Database Setup for Diagnostics\n");
  console.log("=" .repeat(60));

  const results: VerificationResult[] = [];

  // 1. Check required tables exist
  console.log("\n1️⃣ Checking Required Tables...");
  const requiredTables = [
    "questions",
    "question_options",
    "users",
    "diagnostic_sessions",
    "diagnostic_responses",
    "diagnostic_responses_raw",
    "ai_analysis_results",
    "user_signal_scores",
    "rank_predictions",
  ];

  for (const table of requiredTables) {
    const { error } = await supabase.from(table).select("*").limit(0);
    if (error) {
      results.push({
        category: `Table: ${table}`,
        status: "❌",
        message: `Missing or inaccessible: ${error.message}`,
      });
      console.log(`  ❌ ${table}: ${error.message}`);
    } else {
      results.push({
        category: `Table: ${table}`,
        status: "✅",
        message: "Exists and accessible",
      });
      console.log(`  ✅ ${table}: OK`);
    }
  }

  // 2. Check diagnostic questions exist
  console.log("\n2️⃣ Checking Diagnostic Questions...");
  const examTypes = [
    { examType: "jee-11th", branch: "jee", year: 11 },
    { examType: "jee-12th", branch: "jee", year: 12 },
    { examType: "jee-repeater", branch: "jee", year: null },
    { examType: "neet-11th", branch: "neet", year: 11 },
    { examType: "neet-12th", branch: "neet", year: 12 },
    { examType: "neet-repeater", branch: "neet", year: null },
  ];

  for (const { examType, branch, year } of examTypes) {
    let query = supabase
      .from("questions")
      .select("question_id", { count: "exact" })
      .eq("domain", "diagnostic")
      .eq("branch", branch);

    if (year !== null) {
      query = query.eq("year", year);
    } else {
      query = query.is("year", null);
    }

    const { count, error } = await query;

    if (error) {
      results.push({
        category: `Questions: ${examType}`,
        status: "❌",
        message: `Error: ${error.message}`,
      });
      console.log(`  ❌ ${examType}: ${error.message}`);
    } else if (count === 0) {
      results.push({
        category: `Questions: ${examType}`,
        status: "⚠️",
        message: `No questions found (count: 0)`,
      });
      console.log(`  ⚠️ ${examType}: No questions found`);
    } else {
      results.push({
        category: `Questions: ${examType}`,
        status: "✅",
        message: `Found ${count} questions`,
        details: { count },
      });
      console.log(`  ✅ ${examType}: ${count} questions`);
    }
  }

  // 3. Check question options exist
  console.log("\n3️⃣ Checking Question Options...");
  // Get question IDs for diagnostic questions first
  const { data: diagnosticQuestionIds } = await supabase
    .from("questions")
    .select("id")
    .eq("domain", "diagnostic");
  
  const questionIds = diagnosticQuestionIds?.map(q => q.id) || [];
  
  const { count: optionsCount, error: optionsError } = questionIds.length > 0
    ? await supabase
        .from("question_options")
        .select("option_id", { count: "exact" })
        .in("question_id", questionIds)
    : { count: 0, error: null };

  if (optionsError) {
    results.push({
      category: "Question Options",
      status: "❌",
      message: `Error: ${optionsError.message}`,
    });
    console.log(`  ❌ Question Options: ${optionsError.message}`);
  } else {
    results.push({
      category: "Question Options",
      status: optionsCount === 0 ? "⚠️" : "✅",
      message: `Found ${optionsCount} options`,
      details: { count: optionsCount },
    });
    console.log(`  ${optionsCount === 0 ? "⚠️" : "✅"} Question Options: ${optionsCount} options`);
  }

  // 4. Check recent diagnostic sessions
  console.log("\n4️⃣ Checking Recent Diagnostic Sessions...");
  const { data: sessions, error: sessionsError } = await supabase
    .from("diagnostic_sessions")
    .select("id, exam_type, status, started_at, completed_at")
    .order("started_at", { ascending: false })
    .limit(10);

  if (sessionsError) {
    results.push({
      category: "Diagnostic Sessions",
      status: "❌",
      message: `Error: ${sessionsError.message}`,
    });
    console.log(`  ❌ Diagnostic Sessions: ${sessionsError.message}`);
  } else {
    const completed = sessions?.filter((s) => s.status === "completed").length || 0;
    results.push({
      category: "Diagnostic Sessions",
      status: "✅",
      message: `Found ${sessions?.length || 0} recent sessions (${completed} completed)`,
      details: { total: sessions?.length || 0, completed },
    });
    console.log(`  ✅ Diagnostic Sessions: ${sessions?.length || 0} recent (${completed} completed)`);
  }

  // 5. Check saved responses
  console.log("\n5️⃣ Checking Saved Responses...");
  const { count: responsesCount, error: responsesError } = await supabase
    .from("diagnostic_responses")
    .select("id", { count: "exact" });

  if (responsesError) {
    results.push({
      category: "Saved Responses",
      status: "❌",
      message: `Error: ${responsesError.message}`,
    });
    console.log(`  ❌ Saved Responses: ${responsesError.message}`);
  } else {
    results.push({
      category: "Saved Responses",
      status: "✅",
      message: `Found ${responsesCount} saved responses`,
      details: { count: responsesCount },
    });
    console.log(`  ✅ Saved Responses: ${responsesCount} total`);
  }

  // 6. Check AI analysis results
  console.log("\n6️⃣ Checking AI Analysis Results...");
  const { count: aiCount, error: aiError } = await supabase
    .from("ai_analysis_results")
    .select("id", { count: "exact" });

  if (aiError) {
    results.push({
      category: "AI Analysis Results",
      status: "❌",
      message: `Error: ${aiError.message}`,
    });
    console.log(`  ❌ AI Analysis Results: ${aiError.message}`);
  } else {
    results.push({
      category: "AI Analysis Results",
      status: "✅",
      message: `Found ${aiCount} saved AI analyses`,
      details: { count: aiCount },
    });
    console.log(`  ✅ AI Analysis Results: ${aiCount} total`);
  }

  // 7. Check rank predictions
  console.log("\n7️⃣ Checking Rank Predictions...");
  const { count: rankCount, error: rankError } = await supabase
    .from("rank_predictions")
    .select("id", { count: "exact" });

  if (rankError) {
    results.push({
      category: "Rank Predictions",
      status: "❌",
      message: `Error: ${rankError.message}`,
    });
    console.log(`  ❌ Rank Predictions: ${rankError.message}`);
  } else {
    results.push({
      category: "Rank Predictions",
      status: "✅",
      message: `Found ${rankCount} saved predictions`,
      details: { count: rankCount },
    });
    console.log(`  ✅ Rank Predictions: ${rankCount} total`);
  }

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("📊 SUMMARY");
  console.log("=".repeat(60));

  const successCount = results.filter((r) => r.status === "✅").length;
  const warningCount = results.filter((r) => r.status === "⚠️").length;
  const errorCount = results.filter((r) => r.status === "❌").length;

  console.log(`✅ Passed: ${successCount}`);
  console.log(`⚠️ Warnings: ${warningCount}`);
  console.log(`❌ Errors: ${errorCount}`);

  if (errorCount > 0) {
    console.log("\n❌ ERRORS FOUND:");
    results
      .filter((r) => r.status === "❌")
      .forEach((r) => {
        console.log(`  - ${r.category}: ${r.message}`);
      });
  }

  if (warningCount > 0) {
    console.log("\n⚠️ WARNINGS:");
    results
      .filter((r) => r.status === "⚠️")
      .forEach((r) => {
        console.log(`  - ${r.category}: ${r.message}`);
      });
  }

  // Recommendations
  console.log("\n💡 RECOMMENDATIONS:");
  const missingQuestions = results.filter(
    (r) => r.category.startsWith("Questions:") && r.status === "⚠️"
  );
  if (missingQuestions.length > 0) {
    console.log("  - Run question migration scripts to populate questions table");
    console.log("  - Check database/migrations/ for migration files");
  }

  const missingTables = results.filter(
    (r) => r.category.startsWith("Table:") && r.status === "❌"
  );
  if (missingTables.length > 0) {
    console.log("  - Run database schema migrations");
    console.log("  - Check database/supabase_complete_migration.sql");
  }

  console.log("\n" + "=".repeat(60));
}

// Run verification
verifyDatabaseSetup()
  .then(() => {
    console.log("\n✅ Verification complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Verification failed:", error);
    process.exit(1);
  });
