'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Cpu,
  CheckCircle2,
  XCircle,
  Clock,
  Play,
  Server,
  Activity,
  AlertTriangle,
  Zap
} from 'lucide-react';

export default function TestModelsPage() {
  const router = useRouter();
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      router.push('/');
      return;
    }
    setIsDev(true);
  }, [router]);

  if (!isDev) return null;

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const runTests = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/test-all-models');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Test failed');
      }

      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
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
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-200">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">AI Models Diagnostics</h1>
            </div>
            <p className="text-slate-500 text-lg">Comprehensive health check for all integration points.</p>
          </div>

          <button
            onClick={runTests}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Running Diagnostics...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>Run System Check</span>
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
              <h3 className="text-lg font-semibold text-red-900 mb-1">Execution Failed</h3>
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
            {/* Key Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {results.apiKeys?.map((key: any, idx: number) => (
                <motion.div
                  key={key.keyName}
                  variants={itemVariants}
                  className={`relative overflow-hidden p-6 rounded-2xl border ${key.present
                    ? 'bg-white border-slate-200'
                    : 'bg-red-50 border-red-100'
                    } shadow-sm transition-all hover:shadow-md`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 rounded-lg ${key.present ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {key.present ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    </div>
                    <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-500 rounded-full">
                      {key.provider || 'System'}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 truncate" title={key.keyName}>
                    {key.keyName}
                  </h3>
                  <p className={`text-sm mt-1 font-medium ${key.present ? 'text-green-600' : 'text-red-600'}`}>
                    {key.present ? 'Active & Configured' : 'Missing Configuration'}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Metrics Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Models', value: results.summary?.totalModels || 0, icon: Server, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Operational', value: results.summary?.successful || 0, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Failures', value: results.summary?.failed || 0, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Total Latency', value: results.summary?.totalTime ? `${(results.summary.totalTime / 1000).toFixed(2)}s` : '0s', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map((metric, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4"
                >
                  <div className={`p-3 rounded-xl ${metric.bg} ${metric.color}`}>
                    <metric.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                    <p className="text-2xl font-bold text-slate-900">{metric.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Detailed Results Table */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-slate-400" />
                  Model Performance Details
                </h2>
                <span className="text-sm text-slate-500">
                  {results.models?.length} checks performed
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-xs tracking-wider">
                      <th className="px-6 py-4">Provider / Model</th>
                      <th className="px-6 py-4">Task</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Latency</th>
                      <th className="px-6 py-4">Token Usage</th>
                      <th className="px-6 py-4">Diagnostics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {results.models?.map((model: any, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-10 rounded-full ${model.success ? 'bg-green-500' : 'bg-red-500'}`} />
                            <div>
                              <p className="font-semibold text-slate-900">{model.model}</p>
                              <p className="text-xs text-slate-500">{model.provider}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                            {model.taskType}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {model.success ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Operational
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                              <XCircle className="w-3.5 h-3.5" />
                              Failed
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 font-mono text-slate-600">
                          {model.responseTime ? `${model.responseTime}ms` : '-'}
                        </td>
                        <td className="px-6 py-4">
                          {model.tokenUsage ? (
                            <div className="flex items-center gap-2 text-xs">
                              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded">In: {model.tokenUsage.input_tokens}</span>
                              <span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded">Out: {model.tokenUsage.output_tokens}</span>
                            </div>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 max-w-xs">
                          {model.error ? (
                            <span className="text-red-600 text-xs font-medium bg-red-50 px-2 py-1 rounded block truncate" title={model.error}>
                              {model.error}
                            </span>
                          ) : (
                            <span className="text-slate-400 text-xs">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
