"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { ArrowLeft, Brain, GraduationCap, TrendingUp, Sparkles, ArrowRight, Lightbulb, BookOpen, Target, CheckCircle2, MapPin, AlertTriangle, FileText, Download } from "lucide-react";
import { Page1AnalyticsPayload, IndexScore, AcademicSkill } from "@/lib/analytics/types";
import { AISuggestions } from "@/lib/analytics/aiSuggestions";
import SubjectReadinessOverview from "@/components/graduate-analytics/SubjectReadinessOverview";
import { SubjectAnalysis } from "@/lib/analytics/academicAnalysis/subjectAnalysis";
import { mapStreamToBranch as mapStreamToBranchFromUtils, mapStreamToBranchCode } from "@/lib/utils/streamMapper";
import { Stream } from "@/lib/types/graduate";
import { CommerceAnalytics } from "@/lib/analytics/commerce-analytics";
import { careerClusters, specialisationReadinessStates, mastersVsJobStates, geographicCategories, primaryRisks } from "@/lib/data/commerce-content";
import { generateGraduateAnalyticsPDF } from "@/lib/utils/results-export";
import { EnhancedSuggestions } from "@/lib/analytics/aiSuggestions/enhancedSuggestions";
import YearSpecificDashboard from "@/components/graduate-analytics/YearSpecificDashboard";
import SubjectDashboard from "@/components/graduate-analytics/SubjectDashboard";
import ConceptDashboard from "@/components/graduate-analytics/ConceptDashboard";
import { logger } from "@/lib/utils/logger";
import { isDevelopment } from "@/lib/utils/env";

export default function GraduateAnalyticsResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<(Page1AnalyticsPayload | CommerceAnalytics) & { engineeringAnalytics?: any; branch?: string; academicYear?: number } | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestions | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number | null>(null);
  const [graduateContext, setGraduateContext] = useState<{ stream: string | null; specialization: string | null } | null>(null);
  const [subjectAnalysis, setSubjectAnalysis] = useState<SubjectAnalysis[]>([]);
  const [isCommerce, setIsCommerce] = useState(false);
  const [enhancedSuggestions, setEnhancedSuggestions] = useState<EnhancedSuggestions | null>(null);
  const [conceptAnalysis, setConceptAnalysis] = useState<any[]>([]);
  const [selectedSubjectForConcepts, setSelectedSubjectForConcepts] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [branch, setBranch] = useState<string | null>(null);
  const [studentYear, setStudentYear] = useState<number | null>(null);
  const [personalizedDescriptions, setPersonalizedDescriptions] = useState<{
    cognitivePatterns: { summary: string; description: string };
    academicReadiness: { summary: string; description: string };
  } | null>(null);

  // Fetch subject analysis function - defined outside useEffect so it can be used in JSX
  const fetchSubjectAnalysis = async (
    userId: string,
    year: number,
    stream: string | null,
    subjectId?: string
  ) => {
    try {
      if (!stream) return;
      
      // Map stream to branch code for API (use mapStreamToBranchCode for BA streams)
      const branchCode = mapStreamToBranchCode(stream as Stream | null);
      if (!branchCode) return;
      
      // Skip subject analysis for BA streams (BA Sociology, BA Psychology, BA Political Science), BSC streams (B.Sc. CS/Biotech), and MATH streams (B.Sc. Mathematics)
      // They don't have subject-based analysis like Engineering streams
      if (branchCode === 'BA' || branchCode === 'BSC' || branchCode === 'MATH') {
        logger.info(`Subject-based analysis not available for ${branchCode} streams`);
        return;
      }
      
      const params = new URLSearchParams({
        user_id: userId,
        academic_year: year.toString(),
        branch: branchCode, // API accepts branch codes like CSE, ME, etc.
      });
      
      if (subjectId) {
        params.append('subject_id', subjectId);
      }
      
      const response = await fetch(`/api/analytics/academic?${params.toString()}`);
      
      if (!response.ok) {
        logger.warn('Failed to fetch subject analysis');
        return;
      }
      
      const result = await response.json();
      if (result.success && result.data) {
        if (subjectId) {
          // Fetching concepts for a specific subject
          setConceptAnalysis(result.data.concepts || []);
        } else {
          // Fetching all subjects
          setSubjectAnalysis(result.data.subjects || []);
        }
      }
    } catch (err) {
      console.error('Failed to fetch subject analysis:', err);
    }
  };

  useEffect(() => {
    const loadAnalytics = async () => {
      // Get user_id and year from URL params (for PDF export) or sessionStorage
      const urlParams = new URLSearchParams(window.location.search);
      const urlUserId = urlParams.get('user_id');
      const urlYear = urlParams.get('academic_year');
      
      const storedUserId = sessionStorage.getItem('career-simulation-user-id');
      const storedContext = sessionStorage.getItem('graduate-context');
      
      let userIdValue: string | null = null;
      let yearValue: number | null = null;
      let streamValue: string | null = null;

      // Prefer URL params (for PDF export), fallback to sessionStorage
      userIdValue = urlUserId || storedUserId || null;
      
      if (urlYear) {
        yearValue = parseInt(urlYear, 10);
      } else if (storedContext) {
        try {
          const context = JSON.parse(storedContext);
          if (context.year) {
            yearValue = context.year;
          }
          if (context.stream) {
            streamValue = context.stream;
            setIsCommerce(context.stream === 'bcom');
            
            // EARLY REDIRECT: Users with dedicated pages should NEVER see generic page
            // Redirect immediately before any data fetching or rendering
            
            // Redirect Commerce users
            if (streamValue === 'bcom') {
              router.push('/graduate-analytics/results/commerce');
              return;
            }
            
            // Redirect BBA users (single page handles all 3 years)
            if (streamValue === 'bba') {
              router.push('/graduate-analytics/results/bba');
              return;
            }
            
            // Redirect JMC users
            if (streamValue === 'mass_communication') {
              router.push('/graduate-analytics/results/jmc');
              return;
            }
            
            // Redirect B.Pharm users
            const isBPharmStream = streamValue === 'pharmacy' || streamValue === 'bpharm';
            if (isBPharmStream && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bpharm-y1');
                return;
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bpharm-y2');
                return;
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bpharm-y3');
                return;
              } else if (yearValue === 4) {
                router.push('/graduate-analytics/results/bpharm');
                return;
              } else {
                router.push('/graduate-analytics/results/bpharm');
                return;
              }
            }
            
            // Redirect BA stream users
            if (streamValue === 'political_science' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/ba-political-science-y1');
                return;
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/ba-political-science-y2');
                return;
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/ba-political-science-y3');
                return;
              }
            }
            
            if (streamValue === 'psychology' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/ba-psychology-y1');
                return;
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/ba-psychology-y2');
                return;
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/ba-psychology-y3');
                return;
              }
            }
            
            if (streamValue === 'sociology' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/ba-sociology-y1');
                return;
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/ba-sociology-y2');
                return;
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/ba-sociology-y3');
                return;
              }
            }
            
            // Redirect BSC stream users to their dedicated results pages
            if (streamValue === 'physics' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bsc-physics');
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bsc-physics-y2');
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bsc-physics-y3');
              } else {
                router.push('/graduate-analytics/results/bsc-physics');
              }
              return;
            }
            
            if (streamValue === 'mathematics' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bsc-math-y1');
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bsc-math-y2');
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bsc-math-y3');
              } else {
                router.push('/graduate-analytics/results');
              }
              return;
            }
            
            if (streamValue === 'biotechnology' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bsc-bio-y1');
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bsc-bio-y2');
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bsc-bio-y3');
              } else {
                router.push('/graduate-analytics/results');
              }
              return;
            }
            
            if (streamValue === 'computer_science' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bsc-cs-y1');
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bsc-cs-y2');
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bsc-cs-y3');
              } else {
                router.push('/graduate-analytics/results');
              }
              return;
            }
            
            if (streamValue === 'chemistry' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bsc-chemistry-y1');
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bsc-chemistry-y2');
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bsc-chemistry-y3');
              } else {
                router.push('/graduate-analytics/results/bsc-chemistry');
              }
              return;
            }
            
            if (streamValue === 'biology' && yearValue) {
              if (yearValue === 1) {
                router.push('/graduate-analytics/results/bsc-biology-y1');
              } else if (yearValue === 2) {
                router.push('/graduate-analytics/results/bsc-biology-y2');
              } else if (yearValue === 3) {
                router.push('/graduate-analytics/results/bsc-biology-y3');
              } else {
                router.push('/graduate-analytics/results/bsc-biology');
              }
              return;
            }
            
            // Store stream and specialization for AI suggestions
            setGraduateContext({
              stream: context.stream || null,
              specialization: context.specialization || null
            });
          }
        } catch (e) {
          logger.error('Failed to parse graduate context', e instanceof Error ? e : new Error(String(e)));
        }
      }

      if (!userIdValue) {
        setError('Missing user ID. Please start from the beginning.');
        setLoading(false);
        return;
      }

      // If year is missing, try to fetch it from context API
      if (!yearValue && userIdValue) {
        try {
          logger.debug(`[graduate-analytics] Fetching year for user: ${userIdValue}`);
          const contextResponse = await fetch(`/api/context/get?user_id=${userIdValue}`);
          if (contextResponse.ok) {
            const contextData = await contextResponse.json();
            logger.debug(`[graduate-analytics] Context data`, { contextData });
            if (contextData.year) {
              yearValue = contextData.year;
              logger.debug(`[graduate-analytics] Found year: ${yearValue}`);
              
              // Update stream if available
              if (contextData.stream && !streamValue) {
                streamValue = contextData.stream;
                setIsCommerce(contextData.stream === 'bcom');
              }
              
              // Update sessionStorage with full context
              const updatedContext = {
                year: contextData.year,
                stream: contextData.stream || streamValue || null,
                specialization: null // Could be fetched separately if needed
              };
              sessionStorage.setItem('graduate-context', JSON.stringify(updatedContext));
              setGraduateContext({
                stream: updatedContext.stream,
                specialization: updatedContext.specialization
              });
            } else {
              logger.error(`[graduate-analytics] No year in context data`);
              setError('Missing academic year. Please start from the beginning.');
              setLoading(false);
              return;
            }
          } else {
            const errorText = await contextResponse.text();
            logger.error(`[graduate-analytics] Context API error: ${contextResponse.status} - ${errorText}`);
            setError('Missing academic year. Please start from the beginning.');
            setLoading(false);
            return;
          }
        } catch (err) {
          logger.error('[graduate-analytics] Failed to fetch context', err instanceof Error ? err : new Error(String(err)));
          setError('Missing academic year. Please start from the beginning.');
          setLoading(false);
          return;
        }
      }

      if (!yearValue) {
        setError('Missing academic year. Please start from the beginning.');
        setLoading(false);
        return;
      }

      setUserId(userIdValue);
      setAcademicYear(yearValue);

      // Get context for suggestions
      let context: { stream: string | null; specialization: string | null } | null = null;
      if (storedContext) {
        try {
          const parsed = JSON.parse(storedContext);
          context = {
            stream: parsed.stream || null,
            specialization: parsed.specialization || null
          };
          setGraduateContext(context);
        } catch (e) {
          // Ignore
        }
      }

      const fetchAISuggestions = async (
        userId: string,
        year: number,
        stream: string | null,
        specialization: string | null
      ) => {
        setLoadingSuggestions(true);
        try {
          const params = new URLSearchParams({
            user_id: userId,
            academic_year: year.toString(),
          });
          if (stream) params.append('stream', stream);
          if (specialization) params.append('specialization', specialization);

          // Try enhanced suggestions first (for Engineering streams)
          if (stream && stream !== 'bcom' && stream !== 'bba') {
            try {
              const enhancedResponse = await fetch(`/api/analytics/enhanced-suggestions?${params.toString()}`);
              if (enhancedResponse.ok) {
                const enhancedResult = await enhancedResponse.json();
                if (enhancedResult.success && enhancedResult.data) {
                  setEnhancedSuggestions(enhancedResult.data);
                  setLoadingSuggestions(false);
                  return;
                }
              }
            } catch (err) {
              // Silently fail and fallback to regular suggestions
              logger.warn('Enhanced suggestions failed, falling back to regular suggestions', { error: err });
            }
          }

          // Fallback to regular suggestions
          const response = await fetch(`/api/analytics/suggestions?${params.toString()}`);
          if (!response.ok) {
            logger.warn('Failed to fetch AI suggestions', { statusText: response.statusText });
            return;
          }

          const result = await response.json();
          if (result.success && result.data) {
            setAiSuggestions(result.data);
          }
        } catch (err) {
          logger.error('Failed to fetch AI suggestions', err instanceof Error ? err : new Error(String(err)));
        } finally {
          setLoadingSuggestions(false);
        }
      };

      // Fetch personalized descriptions for Unified Insight section
      // With retry logic and robust error handling
      const fetchPersonalizedDescriptions = async (
        userId: string,
        year: number,
        stream: string | null,
        retryCount: number = 0
      ) => {
        try {
          // Skip for Commerce, BBA, B.Pharm, JMC, and B.Sc Physics (they have their own dedicated pages with AI descriptions)
          if (!stream || 
              stream === 'bcom' || 
              stream === 'bba' || 
              stream === 'bpharm' || 
              stream === 'mass_communication' ||
              stream === 'physics' ||
              stream === 'mathematics') {
            return;
          }

          const params = new URLSearchParams({
            user_id: userId,
            academic_year: year.toString(),
          });
          if (stream) {
            params.append('stream', stream);
          }

          // Add timeout to fetch (30 seconds)
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 30000);

          try {
            const response = await fetch(`/api/analytics/graduate-descriptions?${params.toString()}`, {
              signal: controller.signal,
            });
            
            clearTimeout(timeoutId);

            if (!response.ok) {
              // Try to get error details
              let errorDetails = response.statusText;
              try {
                const errorData = await response.json();
                errorDetails = errorData.error || errorData.details || errorDetails;
              } catch {
                // Ignore JSON parse errors
              }

              // Retry on 500 errors (up to 2 retries)
              if (response.status === 500 && retryCount < 2) {
                logger.warn(`Failed to fetch personalized descriptions (attempt ${retryCount + 1}), retrying...`, { 
                  status: response.status, 
                  error: errorDetails 
                });
                // Exponential backoff: 1s, 2s
                await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, retryCount)));
                return fetchPersonalizedDescriptions(userId, year, stream, retryCount + 1);
              }

              logger.warn('Failed to fetch personalized descriptions', { 
                status: response.status, 
                statusText: response.statusText,
                error: errorDetails 
              });
              return;
            }

            const result = await response.json();
            if (result.success && result.data) {
              // Validate data structure
              if (result.data.cognitivePatterns && result.data.academicReadiness) {
                setPersonalizedDescriptions(result.data);
                logger.info('Successfully fetched personalized descriptions', {
                  hasCognitive: !!result.data.cognitivePatterns.summary,
                  hasAcademic: !!result.data.academicReadiness.summary,
                });
              } else {
                logger.warn('Invalid description data structure received', { data: result.data });
              }
            } else {
              logger.warn('API returned unsuccessful response', { 
                success: result.success, 
                error: result.error,
                details: result.details 
              });
            }
          } catch (fetchError) {
            clearTimeout(timeoutId);
            
            // Retry on network errors (up to 2 retries)
            if (fetchError instanceof Error && 
                (fetchError.name === 'AbortError' || fetchError.message.includes('fetch')) && 
                retryCount < 2) {
              logger.warn(`Network error fetching descriptions (attempt ${retryCount + 1}), retrying...`, { 
                error: fetchError.message 
              });
              await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, retryCount)));
              return fetchPersonalizedDescriptions(userId, year, stream, retryCount + 1);
            }
            
            throw fetchError;
          }
        } catch (err) {
          logger.error('Failed to fetch personalized descriptions after retries', err instanceof Error ? err : new Error(String(err)));
          // Don't set state on error - let fallback text show
        }
      };

      const fetchSubjectAnalysis = async (
        userId: string,
        year: number,
        stream: string | null,
        subjectId?: string
      ) => {
        try {
          if (!stream) return;
          
          // Map stream to branch code for API
          const branchCode = mapStreamToBranchFromUtils(stream as Stream | null);
          if (!branchCode) return;
          
          const params = new URLSearchParams({
            user_id: userId,
            academic_year: year.toString(),
            branch: branchCode, // API accepts branch codes like CSE, ME, etc.
          });
          
          if (subjectId) {
            params.append('subject_id', subjectId);
          }
          
          const response = await fetch(`/api/analytics/academic?${params.toString()}`);
          
          if (!response.ok) {
            logger.warn('Failed to fetch subject analysis', { statusText: response.statusText });
            return;
          }
          
          const result = await response.json();
          if (result.success && result.data) {
            if (subjectId) {
              // Fetching concepts for a specific subject
              setConceptAnalysis(result.data.concepts || []);
            } else {
              // Fetching all subjects
              setSubjectAnalysis(result.data.subjects || []);
            }
          }
        } catch (err) {
          logger.error('Failed to fetch subject analysis', err instanceof Error ? err : new Error(String(err)));
        }
      };

      // For Commerce (B.Com), redirect to Commerce-specific results page
      // For JMC, redirect to JMC-specific results page
      // For Engineering, use dedicated engineering analytics API
      const fetchAnalytics = async () => {
        try {
          const isCommerceStream = streamValue === 'bcom';
          const isJMCStream = streamValue === 'mass_communication';
          
          // Redirect Commerce users to dedicated Commerce results page
          if (isCommerceStream) {
            router.push('/graduate-analytics/results/commerce');
            return;
          }
          
          // Redirect JMC users to dedicated JMC results page
          if (isJMCStream) {
            router.push('/graduate-analytics/results/jmc');
            return;
          }
          
          // Redirect B.Pharm users to dedicated results pages
          const isBPharmStream = streamValue === 'pharmacy' || streamValue === 'bpharm';
          if (isBPharmStream && yearValue) {
            if (yearValue === 1) {
              router.push('/graduate-analytics/results/bpharm-y1');
              return;
            } else if (yearValue === 2) {
              router.push('/graduate-analytics/results/bpharm-y2');
              return;
            } else if (yearValue === 3) {
              router.push('/graduate-analytics/results/bpharm-y3');
              return;
            } else if (yearValue === 4) {
              router.push('/graduate-analytics/results/bpharm');
              return;
            } else {
              router.push('/graduate-analytics/results/bpharm');
              return;
            }
          }
          
          // Redirect BA stream users to their dedicated results pages
          const baStreams: Record<string, (year: number) => string> = {
            'political_science': (year) => {
              if (year === 1) return '/graduate-analytics/results/ba-political-science-y1';
              if (year === 2) return '/graduate-analytics/results/ba-political-science-y2';
              if (year === 3) return '/graduate-analytics/results/ba-political-science-y3';
              return '/graduate-analytics/results';
            },
            'psychology': (year) => {
              if (year === 1) return '/graduate-analytics/results/ba-psychology-y1';
              if (year === 2) return '/graduate-analytics/results/ba-psychology-y2';
              if (year === 3) return '/graduate-analytics/results/ba-psychology-y3';
              return '/graduate-analytics/results';
            },
            'sociology': (year) => {
              if (year === 1) return '/graduate-analytics/results/ba-sociology-y1';
              if (year === 2) return '/graduate-analytics/results/ba-sociology-y2';
              if (year === 3) return '/graduate-analytics/results/ba-sociology-y3';
              return '/graduate-analytics/results';
            },
          };
          
          if (streamValue && streamValue in baStreams && yearValue) {
            const redirectPath = baStreams[streamValue as keyof typeof baStreams](yearValue);
            router.push(redirectPath);
            return;
          }
          
          // Redirect Engineering stream users to their dedicated results pages
          if (streamValue === 'cs_it' && yearValue) {
            if (yearValue === 1) {
              router.push('/graduate-analytics/results/engineering-cse-y1');
            } else if (yearValue === 2) {
              router.push('/graduate-analytics/results/engineering-cse-y2');
            } else if (yearValue === 3) {
              router.push('/graduate-analytics/results/engineering-cse-y3');
            } else if (yearValue === 4) {
              router.push('/graduate-analytics/results/engineering-cse-y4');
            } else {
              router.push('/graduate-analytics/results');
            }
            return;
          }
          
          if (streamValue === 'mechanical' && yearValue) {
            if (yearValue === 1) {
              router.push('/graduate-analytics/results/engineering-me-y1');
            } else if (yearValue === 2) {
              router.push('/graduate-analytics/results/engineering-me-y2');
            } else if (yearValue === 3) {
              router.push('/graduate-analytics/results/engineering-me-y3');
            } else if (yearValue === 4) {
              router.push('/graduate-analytics/results/engineering-me-y4');
            } else {
              router.push('/graduate-analytics/results');
            }
            return;
          }
          
          if (streamValue === 'electrical' && yearValue) {
            if (yearValue === 1) {
              router.push('/graduate-analytics/results/engineering-ee-y1');
            } else if (yearValue === 2) {
              router.push('/graduate-analytics/results/engineering-ee-y2');
            } else if (yearValue === 3) {
              router.push('/graduate-analytics/results/engineering-ee-y3');
            } else if (yearValue === 4) {
              router.push('/graduate-analytics/results/engineering-ee-y4');
            } else {
              router.push('/graduate-analytics/results');
            }
            return;
          }
          
          if (streamValue === 'electronics' && yearValue) {
            if (yearValue === 1) {
              router.push('/graduate-analytics/results/engineering-ece-y1');
            } else if (yearValue === 2) {
              router.push('/graduate-analytics/results/engineering-ece-y2');
            } else if (yearValue === 3) {
              router.push('/graduate-analytics/results/engineering-ece-y3');
            } else if (yearValue === 4) {
              router.push('/graduate-analytics/results/engineering-ece-y4');
            } else {
              router.push('/graduate-analytics/results');
            }
            return;
          }
          
          // Check if this is an Engineering stream (for API calls if not redirected)
          const engineeringStreams: Record<string, 'CSE' | 'ME' | 'ECE' | 'EE'> = {
            'cs_it': 'CSE',
            'mechanical': 'ME',
            'electrical': 'EE',
            'electronics': 'ECE',
          };
          
          const isEngineeringStream = streamValue && streamValue in engineeringStreams;
          const engineeringBranch = isEngineeringStream ? engineeringStreams[streamValue as keyof typeof engineeringStreams] : null;
          
          // Use dedicated engineering analytics API if engineering stream
          const apiEndpoint = isEngineeringStream && engineeringBranch
            ? `/api/analytics/engineering?user_id=${userIdValue}&academic_year=${yearValue}&branch=${engineeringBranch}`
            : `/api/analytics/page1?user_id=${userIdValue}&academic_year=${yearValue}`;
          
          const response = await fetch(apiEndpoint);

          if (!response.ok) {
            let errorMessage = 'Failed to fetch analytics dashboard';
            try {
              const errorData = await response.json();
              errorMessage = errorData.error || errorMessage;
            } catch {
              errorMessage = response.statusText || errorMessage;
            }
            throw new Error(errorMessage);
          }

          const result = await response.json();
          if (result.success && result.data) {
            // For engineering, the data is already in Page1AnalyticsPayload format
            setAnalyticsData(result.data);
            // Fetch AI suggestions after analytics data is loaded (for Engineering streams)
            if (context) {
              fetchAISuggestions(userIdValue, yearValue, context.stream || null, context.specialization || null);
              
              // Fetch subject analysis (skip for engineering as it uses generic indices)
              if (context.stream && !isEngineeringStream) {
                fetchSubjectAnalysis(userIdValue, yearValue, context.stream);
              }
              
              // Fetch personalized descriptions for Unified Insight section
              fetchPersonalizedDescriptions(userIdValue, yearValue, context.stream || null);
            }
          } else {
            throw new Error('Invalid response from analytics API');
          }
        } catch (err) {
          console.error('Failed to fetch analytics:', err);
          setError(err instanceof Error ? err.message : 'Failed to load analytics dashboard');
        } finally {
          setLoading(false);
        }
      };

      fetchAnalytics();

      // Fetch student data for PDF header
      const fetchStudentData = async () => {
        if (!userIdValue) return;
        
        try {
          // Fetch profile
          const profileResponse = await fetch(`/api/profile/get?user_id=${userIdValue}`);
          if (profileResponse.ok) {
            const profileData = await profileResponse.json();
            setStudentName(profileData.full_name || null);
          }

          // Fetch context
          const contextResponse = await fetch(`/api/context/get?user_id=${userIdValue}`);
          if (contextResponse.ok) {
            const contextData = await contextResponse.json();
            setBranch(contextData.stream || null);
            setStudentYear(contextData.year || null);
          }
        } catch (err) {
          console.error('Failed to fetch student data:', err);
        }
      };

      fetchStudentData();
    };

    loadAnalytics();
  }, []);

  const handleCareerPathStimulation = () => {
    // Check if this is an Engineering Year 3 student
    const stream = graduateContext?.stream;
    const year = academicYear;
    
    // Engineering streams that have Y3 path simulation
    const engineeringStreams: Record<string, 'CSE' | 'ME' | 'ECE' | 'EE'> = {
      'cs_it': 'CSE',
      'mechanical': 'ME',
      'electrical': 'EE',
      'electronics': 'ECE',
    };
    
    // If it's Engineering Year 3, route to Engineering Y3 path selection
    if (stream && year === 3 && stream in engineeringStreams) {
      const branch = engineeringStreams[stream as keyof typeof engineeringStreams];
      const userId = sessionStorage.getItem('career-simulation-user-id') || new URLSearchParams(window.location.search).get('user_id');
      const age = new URLSearchParams(window.location.search).get('age') || '20';
      
      if (userId) {
        router.push(`/graduate-analytics/engineering-y3/path-selection?user_id=${userId}&age=${age}&branch=${branch}`);
        return;
      }
    }
    
    // Default: Navigate to alignment selection page
    router.push('/career-simulation/select');
  };

  // Color palette matching 11/12 dashboard
  const GRADUATE_COLORS = [
    'var(--color-electric)',  // Primary purple
    'var(--color-sky)',        // Light blue
    'var(--color-mint)',       // Teal
    'var(--color-amber)',      // Gold
    'var(--color-rose)',       // Pink
    'var(--color-sunset)',     // Orange
  ];

  // Readiness level colors matching academic skills
  const READINESS_COLORS = {
    beginner: 'var(--color-amber)',    // Gold/Orange
    working: 'var(--color-sky)',       // Blue
    strong: 'var(--color-mint)',       // Green/Teal
  };

  // Function to get color by index
  const getColorByIndex = (index: number): string => {
    return GRADUATE_COLORS[index % GRADUATE_COLORS.length];
  };

  // Transform cognitive indices to pie chart data
  const cognitivePieData = useMemo(() => {
    if (!analyticsData || !('cognitiveOverview' in analyticsData) || !analyticsData.cognitiveOverview?.indices) return [];
    
    return analyticsData.cognitiveOverview.indices.map((index, idx) => ({
      name: index.label,
      value: Math.round(index.score * 100),
      fullValue: index.score,
      description: index.description,
      tooltip: index.tooltip,
      color: getColorByIndex(idx),
      originalIndex: idx,
    }));
  }, [analyticsData]);

  // Transform academic skills to pie chart data
  const academicPieData = useMemo(() => {
    if (!analyticsData || !('academicReadiness' in analyticsData) || !analyticsData.academicReadiness?.skills) return [];
    
    return analyticsData.academicReadiness.skills.map((skill, idx) => ({
      name: skill.name.replace(/academic_|_index/g, '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      value: Math.round(skill.score * 100),
      fullValue: skill.score,
      readinessLevel: skill.readinessLevel,
      description: skill.description,
      tooltip: skill.tooltip,
      color: READINESS_COLORS[skill.readinessLevel] || getColorByIndex(idx),
      originalIndex: idx,
    }));
  }, [analyticsData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading analytics dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-red-600 mb-4">{error || 'Failed to load analytics dashboard'}</p>
          <button
            onClick={() => router.push('/graduate-analytics/questions')}
            className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)] no-print">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/graduate-analytics/questions')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>
            <h1 className="text-xl font-bold">Analytics Dashboard</h1>
            <div className="flex gap-2">
              <button
                onClick={async () => {
                  if (!userId) {
                    alert('User ID not found. Please refresh the page.');
                    return;
                  }
                  
                  try {
                    // Try server-side export first
                    const url = `/api/export-report?studentId=${userId}&pageType=graduate`;
                    const response = await fetch(url);
                    
                    if (response.ok && response.headers.get('content-type')?.includes('application/pdf')) {
                      // Server-side export succeeded
                      const blob = await response.blob();
                      const downloadUrl = window.URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = downloadUrl;
                      link.download = `mentark-analytics-${new Date().toISOString().split('T')[0]}.pdf`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      window.URL.revokeObjectURL(downloadUrl);
                    } else {
                      // Server-side failed, use client-side fallback
                      throw new Error('Server-side export failed');
                    }
                  } catch (error) {
                    // Fallback to client-side export
                    console.warn('Server-side PDF export failed, using client-side fallback:', error);
                    try {
                      const { exportAnalyticsPagePDF } = await import('@/lib/utils/client-pdf-export');
                      await exportAnalyticsPagePDF('results-content', {
                        title: 'Mentark Analytics Report',
                        filename: `mentark-analytics-${new Date().toISOString().split('T')[0]}.pdf`,
                      });
                    } catch (clientError) {
                      console.error('Client-side PDF export also failed:', clientError);
                      alert('PDF export failed. Please try again or contact support.');
                    }
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl"
              >
                <FileText className="h-4 w-4" />
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="results-content" className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Print-only Student Header */}
        <div className="print-only mb-6 pb-4 border-b">
          <h1 className="text-2xl font-bold mb-2">Mentark Diagnostics</h1>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div><strong>Student Name:</strong> {studentName || 'N/A'}</div>
            <div><strong>Branch:</strong> {branch || 'N/A'}</div>
            <div><strong>Year:</strong> {studentYear || 'N/A'}</div>
          </div>
        </div>

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-4"
        >
          <h2 className="text-3xl font-bold mb-2">Your Analytics Overview</h2>
          <p className="text-slate-600">
            {('yearContext' in analyticsData && analyticsData.yearContext)
              ? `Year ${analyticsData.yearContext.year} • ${analyticsData.yearContext.emphasis}`
              : 'B.Com Year 3 • Transition & Positioning Analytics'}
          </p>
        </motion.div>

        {/* Year Focus Areas (Engineering only) */}
        {!isCommerce && 'yearContext' in analyticsData && analyticsData.yearContext && analyticsData.yearContext.focusAreas && analyticsData.yearContext.focusAreas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="bg-white rounded-3xl shadow-lg p-6 border border-[var(--color-border)]"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Your Focus This Year</h3>
                <p className="text-sm text-slate-600">
                  Based on Year {analyticsData.yearContext.year}: {analyticsData.yearContext.emphasis}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)]">
                Year {analyticsData.yearContext.year}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3">
              {analyticsData.yearContext.focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-4 border border-[var(--color-border)]"
                >
                  <div className="text-sm font-semibold text-slate-900">{area}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Commerce-Specific Analytics */}
        {isCommerce && 'transition_readiness_score' in analyticsData && (
          <>
            {/* Transition Readiness Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Transition Readiness</h3>
                  <p className="text-sm text-slate-600">Your readiness to transition from college to career</p>
                </div>
              </div>
              <div className="text-center py-6">
                <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  {analyticsData.transition_readiness_score}
                </div>
                <p className="text-lg font-semibold text-slate-700 capitalize">
                  {analyticsData.transition_readiness_band} Readiness
                </p>
              </div>
            </motion.div>

            {/* Career Clusters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Your Career Clusters</h3>
                  <p className="text-sm text-slate-600">Career paths that align with your profile (not ranked)</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {analyticsData.top_clusters.map((clusterId, idx) => {
                  const cluster = careerClusters.find(c => c.id === clusterId);
                  if (!cluster) return null;
                  return (
                    <motion.div
                      key={clusterId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className={`p-6 rounded-xl bg-gradient-to-r ${cluster.gradient} text-white`}
                    >
                      <div className="text-4xl mb-2">{cluster.icon}</div>
                      <h4 className="text-xl font-bold mb-2">{cluster.name}</h4>
                      <p className="text-sm text-white/90 mb-3">{cluster.description}</p>
                      <div className="text-xs text-white/80">
                        <p className="font-semibold mb-1">Who fits:</p>
                        <p>{cluster.whoFits}</p>
                        <p className="font-semibold mt-2 mb-1">Common trade-off:</p>
                        <p>{cluster.commonTradeoff}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Specialisation Readiness */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Specialisation Timing</h3>
                  <p className="text-sm text-slate-600">When to consider specialisation</p>
                </div>
              </div>
              {(() => {
                const state = specialisationReadinessStates.find(s => s.id === analyticsData.specialisation_readiness);
                if (!state) return null;
                return (
                  <div className={`p-6 rounded-xl bg-gradient-to-r ${state.color} text-white`}>
                    <h4 className="text-xl font-bold mb-2">{state.label}</h4>
                    <p className="text-white/90">{state.description}</p>
                  </div>
                );
              })()}
            </motion.div>

            {/* Masters vs Job */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Masters vs Job Insight</h3>
                  <p className="text-sm text-slate-600">Pattern-based insight on next steps</p>
                </div>
              </div>
              {(() => {
                const state = mastersVsJobStates.find(s => s.id === analyticsData.masters_vs_job);
                if (!state) return null;
                return (
                  <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{state.icon}</span>
                      <h4 className="text-xl font-bold text-slate-900">{state.label}</h4>
                    </div>
                    <p className="text-slate-700 mb-3">{state.description}</p>
                    {state.warning && (
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">{state.warning}</p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </motion.div>

            {/* Geographic Leverage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Geographic Leverage</h3>
                  <p className="text-sm text-slate-600">Best compounding environment for your profile</p>
                </div>
              </div>
              {(() => {
                const category = geographicCategories.find(c => c.id === analyticsData.geographic_leverage);
                if (!category) return null;
                return (
                  <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{category.label}</h4>
                    <p className="text-slate-700 mb-3">{category.description}</p>
                    {category.examples.length > 0 && (
                      <div>
                        <p className="text-sm font-semibold text-slate-600 mb-1">Examples:</p>
                        <p className="text-sm text-slate-600">{category.examples.join(', ')}</p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </motion.div>

            {/* Primary Risk */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Primary Risk (Next 12-18 Months)</h3>
                  <p className="text-sm text-slate-600">Pattern-based risk awareness</p>
                </div>
              </div>
              {(() => {
                const risk = primaryRisks.find(r => r.id === analyticsData.primary_risk);
                if (!risk) return null;
                return (
                  <div className={`p-6 rounded-xl bg-gradient-to-r ${risk.color} text-white`}>
                    <h4 className="text-xl font-bold mb-2">{risk.label}</h4>
                    <p className="text-white/90">{risk.description}</p>
                  </div>
                );
              })()}
            </motion.div>
          </>
        )}

        {/* Generic Analytics (Engineering) */}
        {!isCommerce && 'cognitiveOverview' in analyticsData && (
          <>
            {/* 1. Cognitive & Psychological Overview */}
            <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Cognitive & Psychological Overview</h3>
              <p className="text-sm text-slate-600">Descriptive analysis of your cognitive patterns</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cognitivePieData.map((data, idx) => (
              <motion.div
                key={data.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.1, duration: 0.3 }}
                className="bg-slate-50 p-6 rounded-3xl shadow-md border border-[var(--color-border)]"
              >
                {/* Pie Chart */}
                <div className="h-64 w-full mb-4 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Score', value: data.value },
                          { name: 'Remaining', value: 100 - data.value }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                      >
                        <Cell fill={data.color} />
                        <Cell fill="#e2e8f0" />
                      </Pie>
                      <Tooltip
                        formatter={(value: number | undefined) => value !== undefined ? `${value}%` : '0%'}
                        contentStyle={{ 
                          borderRadius: 12, 
                          border: "1px solid #e2e8f0",
                          backgroundColor: "white"
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Label */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <div className="text-3xl font-bold" style={{ color: data.color }}>
                        {data.value}%
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Title and Description */}
                <div className="text-center">
                  <h4 className="font-semibold text-slate-900 mb-2">{data.name}</h4>
                  <p className="text-sm text-slate-600 mb-2">{data.description}</p>
                  {data.tooltip && (
                    <p className="text-xs text-slate-500 italic">
                      {data.tooltip}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 2. Academic Readiness Overview - Subject-wise */}
        {subjectAnalysis.length > 0 ? (
          <SubjectReadinessOverview 
            subjects={subjectAnalysis}
            branch={graduateContext?.stream ?? undefined}
            year={academicYear ?? undefined}
          />
        ) : (
          // Fallback to original academic indices if subject analysis is not available
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-mint)] to-[var(--color-electric)] text-white">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Academic Readiness Overview</h3>
                <p className="text-sm text-slate-600">Conceptual readiness, problem-solving, and learning stability</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {academicPieData.map((data, idx) => {
                const badgeColors = {
                  beginner: 'from-[var(--color-amber)] to-[var(--color-sunset)]',
                  working: 'from-[var(--color-sky)] to-cyan-500',
                  strong: 'from-[var(--color-mint)] to-emerald-500',
                };
                
                return (
                  <motion.div
                    key={data.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.3 }}
                    className="bg-slate-50 p-6 rounded-3xl shadow-md border border-[var(--color-border)]"
                  >
                    {/* Pie Chart */}
                    <div className="h-64 w-full mb-4 relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Score', value: data.value },
                              { name: 'Remaining', value: 100 - data.value }
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                          >
                            <Cell fill={data.color} />
                            <Cell fill="#e2e8f0" />
                          </Pie>
                          <Tooltip
                            formatter={(value: number | undefined) => value !== undefined ? `${value}%` : '0%'}
                            contentStyle={{ 
                              borderRadius: 12, 
                              border: "1px solid #e2e8f0",
                              backgroundColor: "white"
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      {/* Center Label */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                          <div className="text-3xl font-bold" style={{ color: data.color }}>
                            {data.value}%
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Title, Badge, and Description */}
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
                        <h4 className="font-semibold text-slate-900">{data.name}</h4>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${badgeColors[data.readinessLevel]} text-white`}>
                          {data.readinessLevel.charAt(0).toUpperCase() + data.readinessLevel.slice(1)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{data.description}</p>
                      {data.tooltip && (
                        <p className="text-xs text-slate-500 italic">
                          {data.tooltip}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 3. Unified Insight (READ-ONLY) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-mint)] text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Unified Insight</h3>
              <p className="text-sm text-slate-600">Combined view of cognitive tendencies, psychological patterns, and academic readiness</p>
              <p className="text-xs text-slate-500 italic mt-1">Read-only • No inference • No career advice</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl">
              <h4 className="font-semibold mb-2 text-slate-900">Cognitive Patterns</h4>
              <div className="text-sm text-slate-700">
                {personalizedDescriptions?.cognitivePatterns ? (
                  <>
                    {personalizedDescriptions.cognitivePatterns.summary && (
                      <div className="font-semibold mb-2">{personalizedDescriptions.cognitivePatterns.summary}</div>
                    )}
                    {personalizedDescriptions.cognitivePatterns.description}
                  </>
                ) : ('cognitiveOverview' in analyticsData && analyticsData.cognitiveOverview?.indices) ? (
                  <>Your cognitive profile shows strengths in {analyticsData.cognitiveOverview.indices.slice(0, 3).map(i => i.label).join(', ')}. These patterns indicate how you process information and approach problem-solving.</>
                ) : (
                  <>Cognitive patterns analysis is available for engineering streams.</>
                )}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl">
              <h4 className="font-semibold mb-2 text-slate-900">Academic Readiness</h4>
              <div className="text-sm text-slate-700">
                {personalizedDescriptions?.academicReadiness ? (
                  <>
                    {personalizedDescriptions.academicReadiness.summary && (
                      <div className="font-semibold mb-2">{personalizedDescriptions.academicReadiness.summary}</div>
                    )}
                    {personalizedDescriptions.academicReadiness.description}
                  </>
                ) : ('academicReadiness' in analyticsData && analyticsData.academicReadiness?.skills) ? (
                  <>Your academic profile includes {analyticsData.academicReadiness.skills.length} skill areas with varying levels of readiness. This reflects your current academic foundation and areas for development.</>
                ) : (
                  <>Academic readiness analysis is available for engineering streams.</>
                )}
              </div>
            </div>

            {('skillsToImprove' in analyticsData && analyticsData.skillsToImprove && analyticsData.skillsToImprove.length > 0) && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <h4 className="font-semibold mb-2 text-yellow-900">Skills with Improvement Potential</h4>
                <ul className="list-disc list-inside text-sm text-yellow-800 space-y-1">
                  {analyticsData.skillsToImprove.map((skill, idx) => (
                    <li key={idx}>
                      {skill.academicSkill.replace(/academic_|_index/g, '').replace(/_/g, ' ')}: {skill.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This is descriptive information only. No recommendations or career advice are provided.
                Use this as a foundation for understanding your patterns.
              </p>
            </div>
          </div>
        </motion.div>
          </>
        )}

        {/* Engineering-Specific Analytics Section */}
        {analyticsData && 'engineeringAnalytics' in analyticsData && analyticsData.engineeringAnalytics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Engineering Analytics</h3>
                <p className="text-sm text-slate-600">Year-specific insights for {analyticsData.branch || 'Engineering'} students</p>
              </div>
            </div>

            {/* Display year-specific analytics */}
            {analyticsData.academicYear === 1 && analyticsData.engineeringAnalytics.foundation_readiness && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h4 className="font-semibold mb-2 text-slate-900">Foundation Readiness</h4>
                  <p className="text-sm text-slate-700 mb-2">
                    Band: <span className="font-semibold capitalize">{analyticsData.engineeringAnalytics.foundation_readiness.band}</span>
                  </p>
                  {analyticsData.engineeringAnalytics.foundation_readiness.strengths.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs font-semibold text-slate-600 mb-1">Strengths:</p>
                      <ul className="list-disc list-inside text-sm text-slate-700">
                        {analyticsData.engineeringAnalytics.foundation_readiness.strengths.map((s: string, idx: number) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {analyticsData.engineeringAnalytics.foundation_readiness.priority_areas.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs font-semibold text-amber-600 mb-1">Priority Areas:</p>
                      <ul className="list-disc list-inside text-sm text-amber-700">
                        {analyticsData.engineeringAnalytics.foundation_readiness.priority_areas.map((a: string, idx: number) => (
                          <li key={idx}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {analyticsData.engineeringAnalytics.primary_insight && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <h4 className="font-semibold mb-2 text-blue-900">Primary Insight</h4>
                    <p className="text-sm text-blue-800">{analyticsData.engineeringAnalytics.primary_insight.message}</p>
                  </div>
                )}
              </div>
            )}

            {analyticsData.academicYear === 2 && analyticsData.engineeringAnalytics.specialization_readiness && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h4 className="font-semibold mb-2 text-slate-900">Specialization Readiness</h4>
                  <p className="text-sm text-slate-700 mb-2">
                    Band: <span className="font-semibold capitalize">{analyticsData.engineeringAnalytics.specialization_readiness.band}</span>
                  </p>
                  {analyticsData.engineeringAnalytics.specialization_readiness.recommendations.length > 0 && (
                    <div className="mt-2">
                      <p className="text-xs font-semibold text-slate-600 mb-1">Recommendations:</p>
                      <ul className="list-disc list-inside text-sm text-slate-700">
                        {analyticsData.engineeringAnalytics.specialization_readiness.recommendations.map((r: string, idx: number) => (
                          <li key={idx}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {analyticsData.engineeringAnalytics.career_clusters_preview && analyticsData.engineeringAnalytics.career_clusters_preview.length > 0 && (
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <h4 className="font-semibold mb-2 text-slate-900">Career Clusters Preview</h4>
                    <div className="grid md:grid-cols-3 gap-3">
                      {analyticsData.engineeringAnalytics.career_clusters_preview.map((cluster: any, idx: number) => (
                        <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200">
                          <p className="font-semibold text-sm text-slate-900">{cluster.name}</p>
                          <p className="text-xs text-slate-600 mt-1">Fit: {Math.round(cluster.fit_score * 100)}%</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {analyticsData.academicYear === 3 && analyticsData.engineeringAnalytics.career_clusters && (
              <div className="space-y-4">
                {analyticsData.engineeringAnalytics.career_clusters.length > 0 && (
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <h4 className="font-semibold mb-3 text-slate-900">Career Clusters</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {analyticsData.engineeringAnalytics.career_clusters.map((cluster: any, idx: number) => (
                        <div key={idx} className="p-4 bg-white rounded-lg border border-slate-200">
                          <p className="font-semibold text-slate-900 mb-1">{cluster.name}</p>
                          <p className="text-xs text-slate-600 mb-2">Fit: {Math.round(cluster.fit_score * 100)}%</p>
                          {cluster.why_fit && cluster.why_fit.length > 0 && (
                            <div className="text-xs text-slate-700">
                              <p className="font-semibold mb-1">Why it fits:</p>
                              <ul className="list-disc list-inside">
                                {cluster.why_fit.map((reason: string, rIdx: number) => (
                                  <li key={rIdx}>{reason}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {analyticsData.engineeringAnalytics.placement_readiness && (
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <h4 className="font-semibold mb-2 text-slate-900">Placement Readiness</h4>
                    <p className="text-sm text-slate-700">
                      Overall Score: <span className="font-semibold">{analyticsData.engineeringAnalytics.placement_readiness.overall_score}/100</span>
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Band: {analyticsData.engineeringAnalytics.placement_readiness.band}</p>
                  </div>
                )}
              </div>
            )}

            {analyticsData.academicYear === 4 && analyticsData.engineeringAnalytics.placement_readiness && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h4 className="font-semibold mb-2 text-slate-900">Placement Readiness</h4>
                  <p className="text-sm text-slate-700 mb-2">
                    Overall Score: <span className="font-semibold text-2xl">{analyticsData.engineeringAnalytics.placement_readiness.overall_score}/100</span>
                  </p>
                  <p className="text-xs text-slate-600 mb-3">Band: {analyticsData.engineeringAnalytics.placement_readiness.band}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>Technical Skills: <span className="font-semibold capitalize">{analyticsData.engineeringAnalytics.placement_readiness.technical_skills}</span></div>
                    <div>Communication: <span className="font-semibold capitalize">{analyticsData.engineeringAnalytics.placement_readiness.communication}</span></div>
                    <div>Problem Solving: <span className="font-semibold capitalize">{analyticsData.engineeringAnalytics.placement_readiness.problem_solving}</span></div>
                    <div>Teamwork: <span className="font-semibold capitalize">{analyticsData.engineeringAnalytics.placement_readiness.teamwork}</span></div>
                  </div>
                </div>
                {analyticsData.engineeringAnalytics.next_steps && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <h4 className="font-semibold mb-2 text-blue-900">Next Steps</h4>
                    {analyticsData.engineeringAnalytics.next_steps.immediate_actions && analyticsData.engineeringAnalytics.next_steps.immediate_actions.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-blue-700 mb-1">Immediate Actions:</p>
                        <ul className="list-disc list-inside text-sm text-blue-800">
                          {analyticsData.engineeringAnalytics.next_steps.immediate_actions.map((action: string, idx: number) => (
                            <li key={idx}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* AI Suggestions Section */}
        {aiSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] text-white">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">AI-Powered Suggestions</h3>
                <p className="text-sm text-slate-600">Personalized recommendations based on your profile</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Topic Exploration */}
              <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <h4 className="font-bold text-slate-900">Topic Exploration</h4>
                </div>
                <p className="text-sm text-slate-700 mb-4">{aiSuggestions.topicExploration.explanation}</p>
                <div className="flex flex-wrap gap-2">
                  {aiSuggestions.topicExploration.recommendedTopics.map((topic, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-white rounded-full text-sm font-medium text-blue-700 border border-blue-200"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Study Pattern */}
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-100">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="h-5 w-5 text-emerald-600" />
                  <h4 className="font-bold text-slate-900">Preferred Study Pattern</h4>
                </div>
                <p className="text-sm font-semibold text-slate-900 mb-2">{aiSuggestions.studyPattern.preferredApproach}</p>
                <p className="text-sm text-slate-700 mb-4">{aiSuggestions.studyPattern.explanation}</p>
                <ul className="space-y-2">
                  {aiSuggestions.studyPattern.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Subject Recommendations */}
              <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="h-5 w-5 text-amber-600" />
                  <h4 className="font-bold text-slate-900">Subject Recommendations</h4>
                </div>
                <p className="text-sm text-slate-700 mb-4">{aiSuggestions.subjectRecommendations.explanation}</p>
                <div className="space-y-3">
                  {aiSuggestions.subjectRecommendations.subjects.map((subject, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-white rounded-xl border border-amber-200"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-900">{subject.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            subject.priority === 'high'
                              ? 'bg-red-100 text-red-700'
                              : subject.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {subject.priority} priority
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{subject.reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Year-Specific Guidance */}
              <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  <h4 className="font-bold text-slate-900">Year {('yearContext' in analyticsData && analyticsData.yearContext) ? analyticsData.yearContext.year : academicYear || 'N/A'} Specific Guidance</h4>
                </div>
                <p className="text-sm text-slate-700 mb-4">{aiSuggestions.yearSpecificGuidance.explanation}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold text-slate-900 mb-2">Focus Areas</h5>
                    <ul className="space-y-1">
                      {aiSuggestions.yearSpecificGuidance.focusAreas.map((area, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900 mb-2">Action Items</h5>
                    <ul className="space-y-1">
                      {aiSuggestions.yearSpecificGuidance.actionItems.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loading state for suggestions */}
        {loadingSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-lg p-8 border border-[var(--color-border)]"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-600">Loading AI suggestions...</p>
            </div>
          </motion.div>
        )}

        {/* Year-Specific Dashboard (for Engineering streams) */}
        {!isCommerce && academicYear && enhancedSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <YearSpecificDashboard 
              year={academicYear as 1 | 2 | 3 | 4} 
              suggestions={enhancedSuggestions} 
            />
          </motion.div>
        )}

        {/* Academic Analysis - Subjects (for Engineering streams) */}
        {!isCommerce && subjectAnalysis.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <SubjectDashboard
              subjects={subjectAnalysis}
            />
          </motion.div>
        )}

        {/* Academic Analysis - Concepts for Selected Subject (for Engineering streams) */}
        {!isCommerce && selectedSubjectForConcepts && conceptAnalysis.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <ConceptDashboard
              concepts={conceptAnalysis}
              subjectName={subjectAnalysis.find((s) => s.subjectId === selectedSubjectForConcepts)?.subjectName || selectedSubjectForConcepts}
            />
          </motion.div>
        )}

        {/* Career Path Stimulation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: aiSuggestions ? 0.5 : 0.4 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="h-8 w-8 text-white" />
            <h3 className="text-2xl font-bold text-white">Ready to Explore Career Paths?</h3>
          </div>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Discover career paths aligned with your cognitive profile, psychological patterns, and academic readiness.
            These are categories, not rankings—explore possibilities that match your profile.
          </p>
          <button
            onClick={handleCareerPathStimulation}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl"
          >
            Career Path Stimulation
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

