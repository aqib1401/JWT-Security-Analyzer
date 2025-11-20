import React, { useState } from 'react';

interface TokenGeneratorProps {
    onGenerate: (type: string) => Promise<void>;
}

const TokenGenerator: React.FC<TokenGeneratorProps> = ({ onGenerate }) => {
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async (type: string) => {
        setIsGenerating(true);
        await onGenerate(type);
        setIsGenerating(false);
    };

    const buttons = [
        { id: 'weak_hs256', label: 'Weak HS256', desc: 'Secret: "secret"', bg: 'bg-orange-50 hover:bg-orange-100', text: 'text-orange-700', border: 'border-orange-200' },
        { id: 'expired', label: 'Expired Token', desc: 'Past exp claim', bg: 'bg-yellow-50 hover:bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200' },
        { id: 'none_alg', label: 'None Algorithm', desc: 'Unsigned token', bg: 'bg-red-50 hover:bg-red-100', text: 'text-red-700', border: 'border-red-200' },
        { id: 'future_iat', label: 'Future Issued', desc: 'Clock skew test', bg: 'bg-blue-50 hover:bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
        { id: 'missing_claims', label: 'Missing Claims', desc: 'No exp/iss/aud', bg: 'bg-purple-50 hover:bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
        { id: 'strong', label: 'Strong Token', desc: 'Valid signature', bg: 'bg-green-50 hover:bg-green-100', text: 'text-green-700', border: 'border-green-200' },
    ];

    return (
        <div className="w-full p-6 bg-white border border-gray-200 shadow-sm rounded-xl animate-fade-in delay-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
                Generate Test Tokens
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {buttons.map((btn) => (
                    <button
                        key={btn.id}
                        onClick={() => handleGenerate(btn.id)}
                        disabled={isGenerating}
                        className={`group relative p-3 text-left transition-all duration-200 border rounded-lg ${btn.bg} ${btn.border}`}
                    >
                        <div className={`font-bold text-sm mb-0.5 ${btn.text}`}>
                            {btn.label}
                        </div>
                        <div className="text-xs text-slate-500">
                            {btn.desc}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TokenGenerator;
