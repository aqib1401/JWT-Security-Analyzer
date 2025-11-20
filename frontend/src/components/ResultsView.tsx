import React from 'react';

interface ScanResults {
    risk_score: number;
    risk_level: string;
    vulnerabilities: Array<{
        severity: string;
        title: string;
        description: string;
    }>;
}

interface ResultsViewProps {
    header: any;
    payload: any;
    results: ScanResults;
}

const ResultsView: React.FC<ResultsViewProps> = ({ header, payload, results }) => {
    const getRiskColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'critical': return 'text-red-600 bg-red-50 border-red-100';
            case 'high': return 'text-orange-600 bg-orange-50 border-orange-100';
            case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-100';
            default: return 'text-green-600 bg-green-50 border-green-100';
        }
    };

    const getProgressBarColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'critical': return 'bg-red-500';
            case 'high': return 'bg-orange-500';
            case 'medium': return 'bg-yellow-500';
            default: return 'bg-green-500';
        }
    };

    const getSeverityBadge = (severity: string) => {
        const base = "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border";
        switch (severity.toLowerCase()) {
            case 'critical': return `${base} bg-red-50 text-red-700 border-red-200`;
            case 'high': return `${base} bg-orange-50 text-orange-700 border-orange-200`;
            case 'medium': return `${base} bg-yellow-50 text-yellow-700 border-yellow-200`;
            default: return `${base} bg-blue-50 text-blue-700 border-blue-200`;
        }
    };

    return (
        <div className="space-y-6 animate-fade-in delay-100">
            {/* Risk Score Card */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Security Risk Score</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold border ${getRiskColor(results.risk_level)}`}>
                        {results.risk_level.toUpperCase()}
                    </span>
                </div>

                <div className="flex items-end gap-2 mb-4">
                    <span className="text-5xl font-black text-slate-900">
                        {results.risk_score}
                    </span>
                    <span className="text-xl text-slate-400 font-medium mb-1">/100</span>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                        className={`h-full rounded-full ${getProgressBarColor(results.risk_level)} transition-all duration-1000 ease-out`}
                        style={{ width: `${results.risk_score}%` }}
                    ></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Header */}
                <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-3">Header</h3>
                    <pre className="bg-slate-50 p-4 rounded-lg overflow-x-auto text-xs font-mono border border-slate-100 text-slate-700">
                        <code>{JSON.stringify(header, null, 2)}</code>
                    </pre>
                </div>

                {/* Payload */}
                <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-3">Payload</h3>
                    <pre className="bg-slate-50 p-4 rounded-lg overflow-x-auto text-xs font-mono border border-slate-100 text-slate-700">
                        <code>{JSON.stringify(payload, null, 2)}</code>
                    </pre>
                </div>
            </div>

            {/* Vulnerabilities List */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4">
                    Vulnerabilities Found
                </h3>

                {results.vulnerabilities.length === 0 ? (
                    <div className="text-center py-8 bg-green-50 rounded-lg border border-green-100">
                        <div className="text-green-600 font-medium">No vulnerabilities detected.</div>
                        <div className="text-green-500 text-sm mt-1">This token appears safe based on standard checks.</div>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {results.vulnerabilities.map((vuln, idx) => (
                            <div key={idx} className="p-4 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-semibold text-slate-800 text-sm">{vuln.title}</h4>
                                    <span className={getSeverityBadge(vuln.severity)}>
                                        {vuln.severity}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">{vuln.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResultsView;
