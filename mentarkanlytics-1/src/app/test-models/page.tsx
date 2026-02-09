'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TestModelsPage() {
  const router = useRouter();
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    // Only allow in development
    if (process.env.NODE_ENV === 'production') {
      router.push('/');
      return;
    }
    setIsDev(true);
  }, [router]);

  if (!isDev) {
    return null;
  }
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

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">AI Models & API Keys Test</h1>
        
        <button
          onClick={runTests}
          disabled={loading}
          className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Testing...' : 'Test All Models & API Keys'}
        </button>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}

        {results && (
          <div className="space-y-6">
            {/* API Keys Status */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">API Keys Status</h2>
              <div className="grid grid-cols-3 gap-4">
                {results.apiKeys?.map((key: any) => (
                  <div
                    key={key.keyName}
                    className={`p-4 rounded ${
                      key.present ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                    }`}
                  >
                    <div className="font-semibold">{key.keyName}</div>
                    <div className={key.present ? 'text-green-700' : 'text-red-700'}>
                      {key.present ? '✓ Present' : '✗ Missing'}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Provider: {key.provider}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Test Summary</h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 bg-blue-50 rounded">
                  <div className="text-sm text-gray-600">Total Models</div>
                  <div className="text-2xl font-bold">{results.summary?.totalModels || 0}</div>
                </div>
                <div className="p-4 bg-green-50 rounded">
                  <div className="text-sm text-gray-600">Successful</div>
                  <div className="text-2xl font-bold text-green-700">
                    {results.summary?.successful || 0}
                  </div>
                </div>
                <div className="p-4 bg-red-50 rounded">
                  <div className="text-sm text-gray-600">Failed</div>
                  <div className="text-2xl font-bold text-red-700">
                    {results.summary?.failed || 0}
                  </div>
                </div>
                <div className="p-4 bg-purple-50 rounded">
                  <div className="text-sm text-gray-600">Total Time</div>
                  <div className="text-2xl font-bold">
                    {results.summary?.totalTime ? `${(results.summary.totalTime / 1000).toFixed(1)}s` : '0s'}
                  </div>
                </div>
              </div>
            </div>

            {/* Model Test Results */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Model Test Results</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Provider
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Model
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Task Type
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Response Time
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Tokens
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Error
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {results.models?.map((model: any, idx: number) => (
                      <tr key={idx} className={model.success ? 'bg-green-50' : 'bg-red-50'}>
                        <td className="px-4 py-3 text-sm font-medium">{model.provider}</td>
                        <td className="px-4 py-3 text-sm">{model.model}</td>
                        <td className="px-4 py-3 text-sm">{model.taskType}</td>
                        <td className="px-4 py-3 text-sm">
                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold ${
                              model.success
                                ? 'bg-green-200 text-green-800'
                                : 'bg-red-200 text-red-800'
                            }`}
                          >
                            {model.success ? '✓ Success' : '✗ Failed'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {model.responseTime ? `${model.responseTime}ms` : '-'}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {model.tokenUsage
                            ? `${model.tokenUsage.input_tokens || 0} / ${model.tokenUsage.output_tokens || 0}`
                            : '-'}
                        </td>
                        <td className="px-4 py-3 text-sm text-red-600">
                          {model.error || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
