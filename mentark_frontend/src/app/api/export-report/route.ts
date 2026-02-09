/**
 * API Route: Export analytics report as PDF using Puppeteer
 * GET /api/export-report?studentId=xxx&pageType=graduate|diagnostic&examType=jee|neet|jee-repeater|neet-repeater
 */

import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export async function GET(req: NextRequest) {
  // Rate limiting: 5 requests per minute (expensive operation)
  const rateLimitConfig = RATE_LIMITS['export-report'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'export-report',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  const startTime = Date.now();

  try {
    const { searchParams } = new URL(req.url);
    const studentId = searchParams.get("studentId");
    const pageType = searchParams.get("pageType"); // 'graduate' or 'diagnostic'
    const examType = searchParams.get("examType"); // 'jee', 'neet', 'jee-repeater', 'neet-repeater'

    // Validate required parameters
    if (!studentId) {
      return NextResponse.json(
        { error: "Missing required parameter: studentId" },
        { status: 400 }
      );
    }

    if (!pageType || !["graduate", "diagnostic"].includes(pageType)) {
      return NextResponse.json(
        { error: "Missing or invalid pageType. Must be 'graduate' or 'diagnostic'" },
        { status: 400 }
      );
    }

    if (pageType === "diagnostic" && !examType) {
      return NextResponse.json(
        { error: "Missing required parameter: examType (for diagnostic pages)" },
        { status: 400 }
      );
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(studentId)) {
      return NextResponse.json(
        { error: "Invalid studentId format (must be UUID)" },
        { status: 400 }
      );
    }

    // Fetch student data
    let studentName: string | null = null;
    let branch: string | null = null;
    let year: number | null = null;

    if (supabaseAdmin) {
      // Fetch profile for name
      try {
        const { data: profile } = await supabaseAdmin
          .from("user_profiles")
          .select("full_name")
          .eq("user_id", studentId)
          .single();
        studentName = profile?.full_name || null;
      } catch (error) {
        logger.warn("[export-report] Failed to fetch profile", { error: error instanceof Error ? error.message : String(error) });
      }

      // Fetch context for branch and year
      try {
        // For graduate analytics, filter by academic_level = "Graduate"
        // For diagnostic, we don't filter by academic_level
        let query = supabaseAdmin
          .from("real_time_context")
          .select("stream, year, class, academic_level, specialization")
          .eq("user_id", studentId);
        
        if (pageType === "graduate") {
          query = query.eq("academic_level", "Graduate");
        }
        
        const { data: contexts } = await query
          .order("created_at", { ascending: false })
          .limit(1);

        if (contexts && contexts.length > 0) {
          const context = contexts[0];
          branch = context.stream || null;
          
          // For graduate students, use year field (1-4)
          // For 11_12 students, use class field (11 or 12)
          if (context.academic_level === "11_12") {
            year = context.class || null;
          } else if (context.academic_level === "Graduate") {
            year = context.year || null;
          } else {
            // Fallback: try year first, then class
            year = context.year || context.class || null;
          }
          
          logger.info(`[export-report] Context found`, { academic_level: context.academic_level, year, branch });
        } else {
          logger.warn(`[export-report] No context found for user ${studentId}`, { pageType });
        }
      } catch (error) {
        logger.warn("[export-report] Failed to fetch context", { error: error instanceof Error ? error.message : String(error) });
      }
    }

    // Determine target URL
    const baseUrl = process.env.APP_URL || 
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
      "http://localhost:3000";

    let targetUrl: string;
    if (pageType === "graduate") {
      // Always include user_id in URL - year will be injected into sessionStorage
      // Also include year in URL if available for redundancy
      const yearParam = year ? `&academic_year=${year}` : "";
      targetUrl = `${baseUrl}/graduate-analytics/results?user_id=${studentId}${yearParam}`;
      logger.info(`[export-report] Graduate URL`, { targetUrl, year, branch });
    } else {
      // For diagnostic pages
      const examPath = examType === "jee-repeater"
        ? "jee-repeater"
        : examType === "neet-repeater"
        ? "neet-repeater"
        : examType === "jee"
        ? "jee"
        : "neet";
      targetUrl = `${baseUrl}/diagnostic/${examPath}/results`;
    }

    // Determine if we're in a serverless environment (Vercel) or local development
    const isServerless = process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME;
    
    // Launch Puppeteer with appropriate configuration
    let browser;
    try {
      if (isServerless) {
        // Vercel/serverless environment - use @sparticuz/chromium
        // Get chromium executable path
        const executablePath = await chromium.executablePath();
        
        logger.info("[export-report] Launching browser in serverless mode", { 
          executablePath: executablePath ? "found" : "not found"
        });
        
        browser = await puppeteer.launch({
          args: [
            ...(chromium.args || []),
            '--disable-gpu',
            '--disable-dev-shm-usage',
            '--disable-setuid-sandbox',
            '--no-first-run',
            '--no-sandbox',
            '--no-zygote',
            '--single-process',
            '--disable-extensions',
            '--disable-background-networking',
            '--disable-background-timer-throttling',
            '--disable-backgrounding-occluded-windows',
            '--disable-breakpad',
            '--disable-client-side-phishing-detection',
            '--disable-default-apps',
            '--disable-features=TranslateUI,BlinkGenPropertyTrees',
            '--disable-hang-monitor',
            '--disable-ipc-flooding-protection',
            '--disable-popup-blocking',
            '--disable-prompt-on-repost',
            '--disable-renderer-backgrounding',
            '--disable-sync',
            '--disable-translate',
            '--metrics-recording-only',
            '--mute-audio',
            '--no-default-browser-check',
            '--safebrowsing-disable-auto-update',
            '--enable-automation',
            '--password-store=basic',
            '--use-mock-keychain',
            '--disable-software-rasterizer',
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
          ],
          defaultViewport: { width: 1920, height: 1080 },
          executablePath: executablePath,
          headless: true,
        });
      } else {
        // Local development - try to use system Chrome/Chromium
        // First, try to find Chrome in common locations
        const possiblePaths = [
          process.env.PUPPETEER_EXECUTABLE_PATH, // User can set this
          'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', // Windows
          'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', // Windows 32-bit
          process.platform === 'win32' ? undefined : '/usr/bin/google-chrome', // Linux
          process.platform === 'win32' ? undefined : '/usr/bin/chromium-browser', // Linux
          process.platform === 'win32' ? undefined : '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', // macOS
        ].filter(Boolean) as string[];

        let executablePath: string | undefined;
        const fs = await import('fs/promises');
        
        for (const path of possiblePaths) {
          try {
            await fs.access(path);
            executablePath = path;
            break;
          } catch {
            // Path doesn't exist, try next
          }
        }

        if (!executablePath) {
          return NextResponse.json(
            {
              error: "Failed to generate PDF",
              details: "Chrome/Chromium not found. For local development, please install Google Chrome or set PUPPETEER_EXECUTABLE_PATH environment variable pointing to your Chrome executable.",
              hint: "Alternatively, install 'puppeteer' (not puppeteer-core) as a dev dependency: npm install -D puppeteer",
            },
            { status: 500 }
          );
        }

        browser = await puppeteer.launch({
          executablePath,
          headless: true,
          args: ['--no-sandbox', '--disable-setuid-sandbox'],
        });
      }
    } catch (launchError) {
      const errorMessage = launchError instanceof Error ? launchError.message : "Unknown error";
      const errorDetails = errorMessage.includes('libnss3.so') || errorMessage.includes('shared libraries')
        ? "Chromium binary is missing system dependencies. This is a known issue with serverless environments. Please ensure @sparticuz/chromium is properly configured."
        : errorMessage;
      
      logger.error("[export-report] Browser launch failed", { 
        error: errorMessage, 
        isServerless
      });
      
      return NextResponse.json(
        {
          error: "Failed to launch browser",
          details: errorDetails,
          hint: isServerless 
            ? "This is a serverless environment issue. The chromium binary may need to be re-bundled or a different PDF generation approach may be needed. Check Vercel function logs for more details."
            : "For local development, ensure Chrome is installed or set PUPPETEER_EXECUTABLE_PATH.",
          troubleshooting: isServerless ? {
            step1: "Ensure @sparticuz/chromium is installed: npm install @sparticuz/chromium",
            step2: "Check that the package version is compatible with your Node.js version",
            step3: "Consider using an alternative PDF generation service or API",
            step4: "Check Vercel function logs for detailed error messages"
          } : undefined
        },
        { status: 500 }
      );
    }

    try {
      const page = await browser.newPage();

      // For graduate analytics, fetch and inject user data into sessionStorage
      if (pageType === "graduate" && supabaseAdmin) {
        try {
          // Ensure we have year - if not, try one more time with broader query
          if (!year) {
            logger.warn(`[export-report] Year is null, trying broader query for user ${studentId}`);
            const { data: anyContexts } = await supabaseAdmin
              .from("real_time_context")
              .select("stream, year, class, academic_level, specialization")
              .eq("user_id", studentId)
              .order("created_at", { ascending: false })
              .limit(1);
            
            if (anyContexts && anyContexts.length > 0) {
              const ctx = anyContexts[0];
              branch = ctx.stream || branch;
              if (ctx.academic_level === "Graduate") {
                year = ctx.year || null;
              } else if (ctx.academic_level === "11_12") {
                // For 11_12, we can't use class as graduate year, but log it
                logger.warn(`[export-report] Found 11_12 context but need Graduate year`);
              } else {
                year = ctx.year || ctx.class || null;
              }
            }
          }
          
          // Fetch full graduate context (stream, specialization)
          let graduateContext: any = null;
          if (branch || year) {
            graduateContext = {
              stream: branch || null,
              specialization: null, // Could be fetched separately if needed
              year: year
            };
          }

          // Only inject if we have at least user_id and year
          if (studentId && year) {
            // Inject into sessionStorage before page loads
            await page.evaluateOnNewDocument((data: { userId: string; year: number; context: any }) => {
              // Inject user_id into sessionStorage
              sessionStorage.setItem('career-simulation-user-id', data.userId);
              
              // Inject graduate context with year
              if (data.context) {
                sessionStorage.setItem('graduate-context', JSON.stringify(data.context));
              } else {
                // Create minimal context with year
                sessionStorage.setItem('graduate-context', JSON.stringify({ year: data.year }));
              }
            }, { userId: studentId, year: year, context: graduateContext });
            
            logger.info(`[export-report] Injected graduate data`, { userId: studentId, year, branch });
          } else {
            logger.error(`[export-report] Cannot inject graduate data: missing userId or year`, new Error('Missing userId or year'), { userId: studentId, year });
            // Don't throw - let the page try to fetch from API
          }
        } catch (gradError) {
          logger.warn("[export-report] Failed to inject graduate data", { error: gradError instanceof Error ? gradError.message : String(gradError) });
          // Continue anyway - page will try to fetch from API
        }
      }

      // For diagnostic pages, fetch and inject sessionStorage data
      if (pageType === "diagnostic" && supabaseAdmin) {
        try {
          // Determine exam type for database query
          const dbExamType = examType?.replace("-repeater", "") || "jee";
          
          // Fetch latest diagnostic session for this user
          const { data: sessions } = await supabaseAdmin
            .from("diagnostic_sessions")
            .select("id, exam_type, completed_at")
            .eq("user_id", studentId)
            .eq("exam_type", dbExamType)
            .eq("status", "completed")
            .order("completed_at", { ascending: false })
            .limit(1);

          if (sessions && sessions.length > 0) {
            const sessionId = sessions[0].id;
            
            // Fetch diagnostic scores (signal bands)
            const { data: scores } = await supabaseAdmin
              .from("diagnostic_scores")
              .select("academic_strength_score, cognitive_blueprint_score, exam_mindset_score, study_habit_score, rank_potential_score")
              .eq("session_id", sessionId)
              .single();

            // Fetch rank prediction
            const { data: rankPred } = await supabaseAdmin
              .from("rank_predictions")
              .select("prediction_details")
              .eq("session_id", sessionId)
              .single();

            // Fetch AI insights
            const { data: aiData } = await supabaseAdmin
              .from("ai_analysis_results")
              .select("analysis_data")
              .eq("session_id", sessionId)
              .single();

            if (scores) {
              // Reconstruct FinalSignals format
              const finalSignals = {
                signalBands: {
                  academic: scores.academic_strength_score || 0,
                  cognitive: scores.cognitive_blueprint_score || 0,
                  mindset: scores.exam_mindset_score || 0,
                  habits: scores.study_habit_score || 0,
                  rank: scores.rank_potential_score || 0,
                },
                tagExtractions: [],
              };

              // Inject sessionStorage data before page loads
              await page.evaluateOnNewDocument((data: any) => {
                const storageKey = data.examType === "jee-repeater" 
                  ? "jee-repeater-diagnostic-signals"
                  : data.examType === "neet-repeater"
                  ? "neet-repeater-diagnostic-signals"
                  : data.examType === "jee"
                  ? "jee-diagnostic-signals"
                  : "neet-diagnostic-signals";
                
                const aiKey = data.examType === "jee-repeater"
                  ? "jee-repeater-ai-insights"
                  : data.examType === "neet-repeater"
                  ? "neet-repeater-ai-insights"
                  : data.examType === "jee"
                  ? "jee-ai-insights"
                  : "neet-ai-insights";
                
                const rankKey = data.examType === "jee-repeater"
                  ? "jee-repeater-rank-prediction"
                  : data.examType === "neet-repeater"
                  ? "neet-repeater-rank-prediction"
                  : data.examType === "jee"
                  ? "jee-rank-prediction"
                  : "neet-rank-prediction";

                sessionStorage.setItem(storageKey, JSON.stringify(data.signals));
                if (data.rankPrediction) {
                  sessionStorage.setItem(rankKey, JSON.stringify(data.rankPrediction));
                }
                if (data.aiInsights) {
                  sessionStorage.setItem(aiKey, JSON.stringify(data.aiInsights));
                }
              }, {
                examType: examType || "jee",
                signals: finalSignals,
                rankPrediction: rankPred?.prediction_details || null,
                aiInsights: aiData?.analysis_data || null,
              });
            }
          }
        } catch (dbError) {
          logger.warn("[export-report] Failed to fetch diagnostic data from DB", { error: dbError instanceof Error ? dbError.message : String(dbError) });
          // Continue anyway - page will show error but at least we tried
        }
      }

      // Set viewport for consistent rendering
      await page.setViewport({ width: 1920, height: 1080 });

      // Navigate to the page
      await page.goto(targetUrl, {
        waitUntil: "networkidle0",
        timeout: 30000,
      });

      // Wait a bit more for charts to fully render
      // Use Promise-based delay instead of deprecated waitForTimeout
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate PDF
      const pdf = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: {
          top: "0.5cm",
          right: "0.5cm",
          bottom: "0.5cm",
          left: "0.5cm",
        },
      });

      await browser.close();

      // Return PDF as downloadable response
      return new NextResponse(Buffer.from(pdf), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="mentark-report-${Date.now()}.pdf"`,
          "Content-Length": pdf.length.toString(),
        },
      });
    } catch (error) {
      await browser.close();
      throw error;
    }
  } catch (error) {
    logger.error("[export-report] Error", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      {
        error: "Failed to generate PDF",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

