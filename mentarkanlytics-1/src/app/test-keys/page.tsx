'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            API Key Tester
          </h1>
          <p className="text-gray-600 mb-6">
            Test all API keys (1-14) from your .env.local file
          </p>

          <button
            onClick={runTests}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {loading ? 'Testing...' : 'Test All API Keys'}
          </button>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 font-medium">Error:</p>
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {results && (
            <div className="mt-8">
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Summary
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Keys</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {results.summary.total}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Working</p>
                    <p className="text-2xl font-bold text-green-600">
                      {results.summary.successful}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Failed</p>
                    <p className="text-2xl font-bold text-red-600">
                      {results.summary.failed}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Detailed Results
                </h2>
                {results.results.map((result, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      result.success
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`text-2xl ${
                              result.success ? 'text-green-600' : 'text-red-600'
                            }`}
                          >
                            {result.success ? '✓' : '✗'}
                          </span>
                          <span className="font-semibold text-gray-900">
                            {result.keyName}
                          </span>
                          <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                            {result.apiType}
                          </span>
                          {result.provider && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                              Provider: {result.provider}
                            </span>
                          )}
                        </div>
                        {result.success ? (
                          <p className="text-green-700 text-sm">
                            Status: {result.status || 'OK'}
                          </p>
                        ) : (
                          <div>
                            <p className="text-red-700 text-sm font-medium">
                              Error: {result.error || 'Unknown error'}
                            </p>
                            {result.status && (
                              <p className="text-red-600 text-sm">
                                HTTP Status: {result.status}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

