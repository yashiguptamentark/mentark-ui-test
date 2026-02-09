'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Key,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Play,
  Lock,
  AlertTriangle,
  Server
} from 'lucide-react';

interface TestResult {
  keyName: string;
  apiType: string;
  success: boolean;
  status?: number;
  error?: string;
  provider?: string;
}

interface TestResponse {
  summary: {
    total: number;
    successful: number;
    failed: number;
  };
  results: TestResult[];
}

export default function TestKeysPage() {
  const router = useRouter();
  const [isDev, setIsDev] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<TestResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      router.push('/');
      return;
    }
    setIsDev(true);
  }, [router]);

  if (!isDev) return null;

  const runTests = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/test-keys');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to test API keys');
      }

      setResults(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
                <Key className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">API Key Validation</h1>
            </div>
            <p className="text-slate-500 text-lg">Securely validate environmental variables and service connections.</p>
          </div>

          <button
            onClick={runTests}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Validating Keys...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>Verify All Keys</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-4"
          >
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-red-900 mb-1">Validation Failed</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </motion.div>
        )}

        {results && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Keys', value: results.summary.total, icon: Key, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                { label: 'Valid & Active', value: results.summary.successful, icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Invalid / Missing', value: results.summary.failed, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
              ].map((metric, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4"
                >
                  <div className={`p-4 rounded-xl ${metric.bg} ${metric.color}`}>
                    <metric.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                    <p className="text-3xl font-bold text-slate-900">{metric.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Detailed Results List */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Server className="w-5 h-5 text-slate-400" />
                Key Status Details
              </h2>

              <div className="grid gap-4">
                {results.results.map((result, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`group p-6 rounded-2xl border ${result.success
                      ? 'bg-white border-slate-200 hover:border-green-200'
                      : 'bg-red-50/50 border-red-100'
                      } shadow-sm transition-all hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl flex-shrink-0 ${result.success ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        }`}>
                        {result.success ? <Lock className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-slate-900">{result.keyName}</h3>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                            {result.apiType}
                          </span>
                          {result.provider && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
                              {result.provider}
                            </span>
                          )}
                        </div>

                        <div className="text-sm">
                          {result.success ? (
                            <span className="text-green-600 font-medium flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              Active • Status {result.status || 200}
                            </span>
                          ) : (
                            <div className="text-red-600 font-medium flex flex-col gap-1">
                              <span className="flex items-center gap-1.5">
                                <XCircle className="w-4 h-4" />
                                Connection Failed
                              </span>
                              <span className="text-xs bg-red-100 px-2 py-1 rounded inline-block">
                                Error: {result.error || 'Unknown error'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      {result.success ? (
                        <div className="w-32 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 w-full" />
                        </div>
                      ) : (
                        <div className="px-4 py-2 bg-white border border-red-100 rounded-lg text-sm text-red-600 font-medium">
                          Check Config
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

