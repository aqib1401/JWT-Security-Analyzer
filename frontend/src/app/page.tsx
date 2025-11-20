'use client';

import React, { useState } from 'react';
import TokenInput from '@/components/TokenInput';
import ResultsView from '@/components/ResultsView';
import TokenGenerator from '@/components/TokenGenerator';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [scanResults, setScanResults] = useState<any>(null);
  const [header, setHeader] = useState<any>(null);
  const [payload, setPayload] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (token: string) => {
    setIsLoading(true);
    setError(null);
    setScanResults(null);

    try {
      const response = await fetch('http://localhost:8000/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (data.success) {
        setHeader(data.header);
        setPayload(data.payload);
        setScanResults(data.scan_results);
      } else {
        setError(data.error || 'Failed to scan token');
      }
    } catch (err) {
      setError('Failed to connect to the scanner backend. Is it running?');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async (type: string) => {
    try {
      const response = await fetch('http://localhost:8000/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type }),
      });
      const data = await response.json();
      if (data.token) {
        // Auto-scan the generated token
        await handleScan(data.token);
        // Scroll to top to see results
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error("Failed to generate token", err);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-[800px] mx-auto space-y-8">
        <header className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-3 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide uppercase">
            v1.0.0 Beta
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            JWT Security Analyzer
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            Detect weak signatures, timing attacks, and insecure claims instantly.
          </p>
        </header>

        <TokenInput onScan={handleScan} isLoading={isLoading} />

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-center animate-fade-in">
            <span className="font-bold mr-2">Error:</span> {error}
          </div>
        )}

        {scanResults && (
          <ResultsView
            header={header}
            payload={payload}
            results={scanResults}
          />
        )}

        <TokenGenerator onGenerate={handleGenerate} />

        <footer className="mt-16 text-center text-slate-400 text-sm pb-8">
          <p>
            Built with FastAPI & Next.js • Local Security Sandbox
          </p>
        </footer>
      </div>
    </main>
  );
}
