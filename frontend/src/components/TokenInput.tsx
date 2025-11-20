import React, { useState } from 'react';

interface TokenInputProps {
  onScan: (token: string) => void;
  isLoading: boolean;
}

const TokenInput: React.FC<TokenInputProps> = ({ onScan, isLoading }) => {
  const [token, setToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.trim()) {
      onScan(token.trim());
    }
  };

  const handleClear = () => setToken('');

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setToken(text);
    } catch (err) {
      console.error('Failed to read clipboard', err);
    }
  };

  return (
    <div className="w-full p-6 bg-white border border-gray-200 shadow-sm rounded-xl animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800">
          Analyze JWT
        </h2>
        <div className="space-x-2">
          <button
            onClick={handlePaste}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
          >
            Paste
          </button>
          <button
            onClick={handleClear}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          className="w-full h-32 p-4 bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-slate-800 rounded-lg font-mono text-sm resize-none placeholder-slate-400"
          placeholder="Paste your JWT here (eyJ...)"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          spellCheck={false}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!token.trim() || isLoading}
            className={`px-6 py-2.5 rounded-lg font-semibold text-white shadow-sm transition-all duration-200 ${!token.trim() || isLoading
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
              }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Scanning...
              </span>
            ) : (
              'Scan Token'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TokenInput;
