/**
 * CAREER STIMULATION QUESTIONS API
 * 
 * Fetches questions for Career Stimulation Engine:
 * 1. Psychological questions (Q1-Q30) - common to all
 * 2. Academic questions - branch and year specific
 */

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { logger } from "@/lib/utils/logger";

function getExpectedQuestionCount(
  isBA: boolean,
  isBSC: boolean,
  isMATH: boolean,
  isPharmacy: boolean,
  isPhysics: boolean,
  isChemistry: boolean,
  isBiology: boolean,
  isBBA: boolean,
  isCommerce: boolean,
  stream: string | null,
  year: number | null
): number | string {
  if (isBA) return stream === 'political_science' ? 47 : 40;
  if (isBSC) return 20;
  if (isMATH) return year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
  if (isPharmacy) return year === 1 ? 30 : year === 2 ? 40 : year === 3 ? 50 : year === 4 ? 50 : 40;
  if (isPhysics) return year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
  if (isChemistry) return year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
  if (isBiology) return year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
  if (isBBA) return year === 1 ? 35 : year === 2 ? 38 : year === 3 ? 44 : 35;
  if (isCommerce) return year === 1 ? 35 : year === 2 ? 35 : year === 3 ? 40 : 35;
  // Default fallback when stream/branch combination is not explicitly modeled
  return 'some';
}

/**
 * Request query params:
 * - branch: string (CSE, ME, EE, ECE)
 * - year: number (1, 2, 3, 4)
 */
export async function GET(req: NextRequest) {
  if (!supabaseAdmin) {
    const { env } = await import('@/lib/utils/env');
    const missingVars: string[] = [];
    try {
      env.supabaseUrl();
    } catch {
      missingVars.push('SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL');
    }
    try {
      env.supabaseServiceRoleKey();
    } catch {
      missingVars.push('SUPABASE_SERVICE_ROLE_KEY');
    }

    return NextResponse.json(
      { 
        error: "Database not configured",
        details: `Missing environment variables: ${missingVars.join(', ')}`,
        setup_instructions: {
          step1: "Create a .env.local file in the root directory",
          step2: "Add the following variables:",
          variables: {
            SUPABASE_URL: "Your Supabase project URL (from Settings → API)",
            SUPABASE_SERVICE_ROLE_KEY: "Your Supabase service role key (from Settings → API)"
          },
          where_to_find: "Go to your Supabase project → Settings → API",
          note: "After adding variables, restart your dev server (npm run dev)"
        }
      },
      { status: 500 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const branch = searchParams.get('branch');
    const yearParam = searchParams.get('year');
    const year = yearParam ? parseInt(yearParam, 10) : null;
    const stream = searchParams.get('stream'); // Stream ID (e.g., 'computer_science', 'biotechnology') for BSC differentiation

    // Non-Engineering streams that only use academic questions (skip psychological):
    // - Commerce streams: COMMERCE, BBA
    // - BA streams: BA (Sociology/Psychology/Political Science), BA_GENERAL, JMC
    // - Science streams: BSC (Computer Science/Biotechnology), MATH (Mathematics), BSC_CHEM (Chemistry), BSC_BIO (Biology)
    // - Pharmacy streams: PHARMACY
    // - Physics streams: PHYSICS
    // Engineering streams (CSE, ME, EE, ECE) get both: 30 psychological + 10 academic = 40 total
    const isCommerce = branch === 'COMMERCE';
    const isBBA = branch === 'BBA'; // BBA uses 'BBA' branch code
    const isBA = branch === 'BA'; // BA Sociology, BA Psychology, and BA Political Science all use 'BA' branch code
    const isBAGeneral = branch === 'BA_GENERAL'; // BA General uses 'BA_GENERAL' branch code
    const isJMC = branch === 'JMC'; // JMC uses 'JMC' branch code
    const isBSC = branch === 'BSC'; // B.Sc. Computer Science and B.Sc. Biotechnology use 'BSC' branch code
    const isMATH = branch === 'MATH'; // B.Sc. Mathematics uses 'MATH' branch code
    const isPharmacy = branch === 'PHARMACY'; // B.Pharm uses 'PHARMACY' branch code
    const isPhysics = branch === 'PHYSICS'; // B.Sc. Physics uses 'PHYSICS' branch code
    const isChemistry = branch === 'BSC_CHEM'; // B.Sc. Chemistry uses 'BSC_CHEM' branch code
    const isBiology = branch === 'BSC_BIO'; // B.Sc. Biology uses 'BSC_BIO' branch code
    const academicOnly = isCommerce || isBBA || isBA || isBAGeneral || isJMC || isBSC || isMATH || isPharmacy || isPhysics || isChemistry || isBiology;
    
    // Step 1: Fetch psychological questions (Q1-Q30) - ONLY for Engineering streams (CSE, ME, EE, ECE)
    // These have domain IS NULL (not set in migration 005)
    // All non-Engineering streams use only academic questions (no separate psychological questions)
    let psychologicalQuestions: any[] = [];
    let psychOptions: any[] = [];

    if (!academicOnly) {
      const { data: psychQuestions, error: psychError } = await supabaseAdmin
        .from('questions')
        .select('question_id, text, category, domain, branch, year')
        .in('question_id', Array.from({ length: 30 }, (_, i) => `Q${i + 1}`))
        .is('domain', null) // Psychological questions have NULL domain
        .order('question_id', { ascending: true });

      if (psychError) {
        logger.error("[career-stimulation/questions] Failed to fetch psychological questions", new Error(psychError.message));
        return NextResponse.json(
          { error: `Failed to fetch psychological questions: ${psychError.message}`, details: psychError },
          { status: 500 }
        );
      }

      if (!psychQuestions || psychQuestions.length === 0) {
        logger.warn("[career-stimulation/questions] No psychological questions found in database");
        return NextResponse.json(
          { error: "No psychological questions found. Please ensure database migrations have been run." },
          { status: 404 }
        );
      }

      psychologicalQuestions = psychQuestions;

      // Step 2: Fetch options for psychological questions
      const psychQuestionIds = psychologicalQuestions.map(q => q.question_id);
      const { data: psychOpts, error: psychOptError } = await supabaseAdmin
        .from('question_options')
        .select('option_id, question_id, label, text, display_order')
        .in('question_id', psychQuestionIds)
        .order('question_id', { ascending: true })
        .order('display_order', { ascending: true });

      if (psychOptError) {
        logger.error("[career-stimulation/questions] Failed to fetch psychological options", new Error(psychOptError.message));
        return NextResponse.json(
          { error: `Failed to fetch psychological options: ${psychOptError.message}` },
          { status: 500 }
        );
      }

      psychOptions = psychOpts || [];
    }

    // Step 3: Fetch academic questions - REQUIRED for Commerce and BA Sociology, optional for Engineering
    let academicQuestions: any[] = [];
    let academicOptions: any[] = [];

    // For all non-Engineering streams, branch and year are mandatory
    if (academicOnly && (!branch || !year)) {
      const streamName = isCommerce ? 'Commerce' : 
                        isBBA ? 'BBA' :
                        isBA ? 'BA streams (BA Sociology, BA Psychology, BA Political Science)' :
                        isBAGeneral ? 'BA General' :
                        isJMC ? 'JMC (Mass Communication)' :
                        isBSC ? 'BSC streams (B.Sc. Computer Science/Biotechnology)' :
                        isMATH ? 'MATH streams (B.Sc. Mathematics)' :
                        isPharmacy ? 'Pharmacy (B.Pharm)' :
                        isPhysics ? 'Physics (B.Sc. Physics)' :
                        isChemistry ? 'Chemistry (B.Sc. Chemistry)' :
                        isBiology ? 'Biology (B.Sc. Biology)' :
                        'these streams';
      return NextResponse.json(
        { error: `Branch and year are required for ${streamName}` },
        { status: 400 }
      );
    }

    if (branch && year) {
      // For BA Sociology, BA Psychology, BA Political Science: fetch ALL questions (both academic and psychological) where branch='BA' and year=X
      // For BA General: fetch questions where branch='BA_GENERAL' and year=X
      // For JMC: fetch questions where branch='JMC' and year=X
      // For Commerce: fetch only academic questions
      // For Engineering: fetch only academic questions
      let query = supabaseAdmin
        .from('questions')
        .select('question_id, text, category, domain, branch, year')
        .eq('branch', branch)
        .eq('year', year!); // Use parsed integer, not string
      
      if (isCommerce || isBBA || isPharmacy || isPhysics) {
        // Commerce, BBA, Pharmacy, and Physics only have academic questions
        query = query.eq('domain', 'academic');
      } else if (isBA) {
        // BA streams share branch='BA' in DB; MUST filter by stream prefix to avoid mixing streams.
        // - Sociology: BA_SOC_Y{year}_Q...
        // - Psychology: BA_PSY_Y{year}_Q...
        // - Political Science: BA_POL_Y{year}_Q...
        if (stream === 'sociology') {
          query = query.like('question_id', `BA_SOC_Y${year}_%`);
        } else if (stream === 'psychology') {
          query = query.like('question_id', `BA_PSY_Y${year}_%`);
        } else if (stream === 'political_science') {
          query = query.like('question_id', `BA_POL_Y${year}_%`);
        } else {
          logger.warn('[career-stimulation/questions] BA branch detected but stream parameter missing. May return mixed BA stream questions.');
        }
      } else if (isBAGeneral || isJMC) {
        // BA General and JMC have academic questions - fetch all questions for their branch
        // No domain filter needed - we want all questions for BA_GENERAL or JMC branch
      } else if (isBSC) {
        // B.Sc. Computer Science and B.Sc. Biotechnology have both cognitive/psychological (Q1-Q10) and academic (Q11-Q20) - fetch all
        // No domain filter needed - we want all questions for BSC branch
        // CRITICAL: Filter by question_id prefix to differentiate between CS and Biotechnology
        if (stream === 'computer_science') {
          // Filter for B.Sc. Computer Science questions (BSC_CS_Y*_Q*)
          query = query.like('question_id', 'BSC_CS_Y%');
        } else if (stream === 'biotechnology') {
          // Filter for B.Sc. Biotechnology questions (BSC_BIO_Y*_Q*)
          query = query.like('question_id', 'BSC_BIO_Y%');
        } else {
          // If stream not provided, log warning but continue (may return questions from both streams)
          logger.warn('[career-stimulation/questions] BSC branch detected but stream parameter missing. May return questions from both CS and Biotechnology.');
        }
      } else if (isMATH) {
        // B.Sc. Mathematics has cognitive/psychological (Q1-Q10), academic (Q11-Q30), financial/social (Q31-Q37), and interests (Q38-Q40) - fetch all
        // No domain filter needed - we want all questions for MATH branch
      } else {
        // Engineering (CSE, ME, EE, ECE) - only academic questions
        query = query.eq('domain', 'academic');
      }
      
      const { data: acadQuestions, error: acadError } = await query.order('question_id', { ascending: true });

      if (acadError) {
        logger.error("[career-stimulation/questions] Failed to fetch academic questions", new Error(acadError.message));
        // For Commerce and BA Sociology, academic questions are required
        if (academicOnly) {
          return NextResponse.json(
            { error: `Failed to fetch academic questions: ${acadError.message}` },
            { status: 500 }
          );
        }
        // For Engineering, just log and continue without academic questions
      } else {
        academicQuestions = acadQuestions || [];
        
        // For all non-Engineering streams, we must have questions
        if (academicOnly && academicQuestions.length === 0) {
          // For JMC, provide specific expected counts
          let expectedCount: number | string = 'some';
          if (isJMC) {
            expectedCount = year === 1 ? 33 : year === 2 ? 43 : year === 3 ? 50 : 33;
          } else {
            expectedCount = getExpectedQuestionCount(
              isBA, isBSC, isMATH, isPharmacy, isPhysics, isChemistry, isBiology, isBBA, isCommerce,
              stream, year
            );
          }
          return NextResponse.json(
            { error: `No questions found for branch=${branch}, year=${yearParam}. Expected ${expectedCount} questions.` },
            { status: 404 }
          );
        }
        
        // For BA streams, counts vary by stream (Political Science uses 47-question format).
        if (isBA) {
          const expectedBA = stream === 'political_science' ? 47 : 40;
          if (academicQuestions.length !== expectedBA) {
            logger.warn(`[career-stimulation/questions] BA stream: Expected ${expectedBA} questions for stream=${stream ?? 'unknown'}, got ${academicQuestions.length}`);
          }
        }
        
        // For BSC streams (B.Sc. CS/Biotech), verify we have 20 questions (10 cognitive/psychological + 10 academic)
        if (isBSC && academicQuestions.length !== 20) {
          logger.warn(`[career-stimulation/questions] BSC stream: Expected 20 questions, got ${academicQuestions.length}`);
        }
        
        // For MATH streams (B.Sc. Mathematics), verify question counts by year:
        // Year 1: 40 questions (10 cognitive/psychological + 10 academic + 10 additional academic + 7 financial/social/cultural + 3 interests/hobbies)
        // Year 2: 40 questions (8 cognitive/psychological + 7 academic + 25 new questions)
        // Year 3: 50 questions (specialization clarity, competitive exams, financial reality, career commitment, application readiness)
        if (isMATH) {
          const expectedCount = year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] MATH stream Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // For Physics streams (B.Sc. Physics), verify question counts by year:
        // Year 1: 40 questions (identity, math relationship, physics triangle, learning, career, financial)
        // Year 2: 40 questions (specialization, skills, competitive positioning, career decision)
        // Year 3: 50 questions (specialization clarity, competitive exam readiness, financial reality, career commitment, application readiness)
        if (isPhysics) {
          const expectedCount = year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] Physics stream Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // For Chemistry streams (B.Sc. Chemistry), verify question counts by year:
        // Year 1: 40 questions (identity, choice, chemistry triangle, learning, career, financial)
        // Year 2: 40 questions (specialization, skills, competitive positioning, career decision)
        // Year 3: 50 questions (specialization clarity, competitive exam readiness, financial reality, career commitment, application readiness)
        if (isChemistry) {
          const expectedCount = year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] Chemistry stream Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // For Biology streams (B.Sc. Biology), verify question counts by year:
        // Year 1: 40 questions (identity, choice, biology triangle, learning, career, financial)
        // Year 2: 40 questions (specialization, skills, competitive positioning, career decision)
        // Year 3: 50 questions (specialization clarity, competitive exam readiness, financial reality, career commitment, application readiness)
        if (isBiology) {
          const expectedCount = year === 1 ? 40 : year === 2 ? 40 : year === 3 ? 50 : 40;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] Biology stream Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // For B.Pharm streams, verify question counts by year:
        // Year 1: 30 questions (orientation & reality check)
        // Year 2: 40 questions (capability testing & exposure)
        // Year 3: 50 questions (direction & differentiation)
        // Year 4: 50 questions (transition & credibility)
        if (isPharmacy) {
          const expectedCount = year === 1 ? 30 : year === 2 ? 40 : year === 3 ? 50 : year === 4 ? 50 : 40;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] B.Pharm Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // For BBA streams, verify question counts by year:
        // Year 1: 35 questions (foundation & adjustment)
        // Year 2: 38 questions (career readiness & trajectory)
        // Year 3: 44 questions (positioning & access analytics)
        if (isBBA) {
          const expectedCount = year === 1 ? 35 : year === 2 ? 38 : year === 3 ? 44 : 35;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] BBA stream Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // For B.Com streams, verify question counts by year:
        // Year 1: 35 questions (orientation & belonging)
        // Year 2: 35 questions (decision readiness)
        // Year 3: 40 questions (transition & positioning)
        if (isCommerce) {
          const expectedCount = year === 1 ? 35 : year === 2 ? 35 : year === 3 ? 40 : 35;
          if (academicQuestions.length !== expectedCount) {
            logger.warn(`[career-stimulation/questions] B.Com stream Year ${year}: Expected ${expectedCount} questions, got ${academicQuestions.length}`);
          }
        }

        // Fetch options for academic questions
        const acadQuestionIds = academicQuestions.map(q => q.question_id);
        if (acadQuestionIds.length > 0) {
          const { data: acadOpts, error: acadOptError } = await supabaseAdmin
            .from('question_options')
            .select('option_id, question_id, label, text, display_order')
            .in('question_id', acadQuestionIds)
            .order('question_id', { ascending: true })
            .order('display_order', { ascending: true });

          if (acadOptError) {
            logger.error("[career-stimulation/questions] Failed to fetch academic options", new Error(acadOptError.message));
          } else {
            academicOptions = acadOpts || [];
          }
        }
      }
    }

    // Step 4: Combine and format questions
    // For Engineering (CSE, ME, EE, ECE): psychological (Q1-Q30) + academic (10 per year) = 40 total
    // For Commerce/BBA/Pharmacy/Physics: only academic questions (no psychological)
    // For BA streams (BA Sociology, BA Psychology, BA Political Science): all questions (academic Q1-Q20 + psychological Q21-Q40) - already fetched together
    // For BSC streams (B.Sc. CS/Biotech): all questions (cognitive/psychological Q1-Q10 + academic Q11-Q20) - already fetched together
    // For MATH streams (B.Sc. Mathematics): all questions (cognitive/psychological Q1-Q10 + academic Q11-Q40) - already fetched together
    const allQuestions = [
      // For Engineering: add psychological questions first
      ...(psychologicalQuestions || []).map(q => ({
        question_id: q.question_id,
        text: q.text,
        category: q.category,
        domain: q.domain || 'psychological',
        branch: q.branch || null,
        year: q.year || null,
        options: (psychOptions || [])
          .filter(opt => opt.question_id === q.question_id)
          .map(opt => ({
            option_id: opt.option_id,
            label: opt.label,
            text: opt.text,
            display_order: opt.display_order,
          }))
          .sort((a, b) => a.display_order - b.display_order),
      })),
      // For all: add academic questions (or all questions for BA Sociology)
      ...academicQuestions.map(q => ({
        question_id: q.question_id,
        text: q.text,
        category: q.category,
        domain: q.domain || 'psychological', // BA streams (BA Sociology, BA Psychology) Q21-Q40 have NULL domain, treat as psychological
        branch: q.branch,
        year: q.year,
        options: academicOptions
          .filter(opt => opt.question_id === q.question_id)
          .map(opt => ({
            option_id: opt.option_id,
            label: opt.label,
            text: opt.text,
            display_order: opt.display_order,
          }))
          .sort((a, b) => a.display_order - b.display_order),
      })),
    ];

    // Log question count for debugging
    logger.info(`[career-stimulation/questions] Returning ${allQuestions.length} questions`, {
      engineering: !academicOnly,
      commerce: isCommerce,
      bba: isBBA,
      pharmacy: isPharmacy,
      physics: isPhysics,
      chemistry: isChemistry,
      biology: isBiology,
      baStreams: isBA || isBAGeneral || isJMC,
      bscStreams: isBSC,
      mathStreams: isMATH,
      psychological: psychologicalQuestions?.length || 0,
      academic: academicQuestions.length,
    });
    
    return NextResponse.json({
      success: true,
      questions: allQuestions,
      counts: {
        psychological: psychologicalQuestions?.length || 0,
        academic: academicQuestions.length,
        total: allQuestions.length,
      },
    });

  } catch (error) {
    logger.error("[career-stimulation/questions] FATAL ERROR", error instanceof Error ? error : new Error(String(error)));
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Internal server error", details: errorMessage },
      { status: 500 }
    );
  }
}

