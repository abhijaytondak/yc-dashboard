import React from 'react';
import { X, CheckCircle, AlertTriangle, Info, Clock, LayoutGrid } from 'lucide-react';
import { IssueDetail, Severity } from '../types/audit';

interface IssueDetailPanelProps {
    issue: IssueDetail | null;
    onClose: () => void;
    onResolve: (issueId: string) => void;
    onIgnore: (issueId: string) => void;
    loading?: boolean;
}

export function IssueDetailPanel({ issue, onClose, onResolve, onIgnore, loading }: IssueDetailPanelProps) {
    if (loading) {
        return (
            <div className="w-[400px] border-l border-gray-100 bg-white h-full p-8 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center animate-bounce mb-4">
                    <Clock size={20} className="text-indigo-600" />
                </div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest animate-pulse">Analyzing Detail...</p>
            </div>
        );
    }

    if (!issue) {
        return (
            <div className="w-[400px] border-l border-gray-100 bg-white h-full p-8 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 rounded-[32px] bg-gray-50 flex items-center justify-center mb-6">
                    <Info size={32} className="text-gray-300" />
                </div>
                <h3 className="text-lg font-black text-black mb-2">Issue Inspector</h3>
                <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-[200px]">
                    Click on a highlighted cell or an issue in the list to inspect discrepancies.
                </p>
            </div>
        );
    }

    const getSeverityStyles = (severity: Severity) => {
        switch (severity) {
            case 'critical': return { bg: 'bg-red-50 text-red-600', dot: 'bg-red-500', label: 'Critical Mismatch' };
            case 'warning': return { bg: 'bg-orange-50 text-orange-600', dot: 'bg-orange-500', label: 'Potential Warning' };
            case 'success': return { bg: 'bg-green-50 text-green-600', dot: 'bg-green-500', label: 'Validated Match' };
            case 'resolved': return { bg: 'bg-purple-50 text-purple-600', dot: 'bg-purple-500', label: 'Manually Resolved' };
            default: return { bg: 'bg-gray-50 text-gray-600', dot: 'bg-gray-500', label: 'Audit Result' };
        }
    };

    const styles = getSeverityStyles(issue.severity);

    return (
        <div className="w-[400px] border-l border-gray-100 bg-white h-full flex flex-col shadow-[-32px_0_64px_rgba(0,0,0,0.02)]">
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    <h3 className="font-black text-black text-[10px] uppercase tracking-[0.2em]">Inspector</h3>
                </div>
                <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-50 transition-all text-gray-400">
                    <X size={18} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
                {/* Title and Severity */}
                <div className="space-y-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${styles.bg}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${styles.dot} ${issue.severity === 'critical' ? 'animate-pulse' : ''}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                            {styles.label}
                        </span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-black leading-tight tracking-tight mb-2">{issue.title}</h2>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-gray-100 rounded text-[10px] font-bold text-gray-500 tracking-tighter uppercase">{issue.sheet_name}</span>
                            <span className="text-gray-300 text-lg">/</span>
                            <span className="text-[10px] font-black text-indigo-600 tracking-widest uppercase">Cell {issue.cell_ref}</span>
                        </div>
                    </div>
                </div>

                {/* Comparison Section */}
                <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Comparison</h4>

                    <div className="space-y-2">
                        <div className="p-5 rounded-[24px] bg-white border border-gray-100 shadow-sm transition-all hover:border-indigo-100">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Your File</span>
                                <span className="px-2 py-0.5 bg-gray-50 rounded text-[9px] font-bold text-gray-400">INPUT</span>
                            </div>
                            <p className="text-2xl font-black text-black tracking-tight">{issue.user.display}</p>
                            {issue.user.formula && (
                                <div className="mt-3 p-2 bg-gray-50 rounded-lg font-mono text-[10px] text-gray-400 truncate">
                                    {issue.user.formula}
                                </div>
                            )}
                        </div>

                        <div className="p-5 rounded-[24px] bg-indigo-50/20 border border-indigo-100/50 shadow-sm transition-all hover:border-indigo-200">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Source of Truth</span>
                                <span className="px-2 py-0.5 bg-indigo-100/50 rounded text-[9px] font-bold text-indigo-600">EXPECTED</span>
                            </div>
                            <p className="text-2xl font-black text-indigo-600 tracking-tight">{issue.source.display}</p>
                            {issue.source.formula && (
                                <div className="mt-3 p-2 bg-indigo-50/50 rounded-lg font-mono text-[10px] text-indigo-400 truncate">
                                    {issue.source.formula}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Variance Metrics */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Variance</p>
                        <p className={`text-xl font-black ${issue.computed.diff_pct > issue.computed.threshold_pct ? 'text-red-500' : 'text-orange-500'}`}>
                            {(issue.computed.diff_pct * 100).toFixed(2)}%
                        </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Tolerance</p>
                        <p className="text-xl font-black text-black">
                            {(issue.computed.threshold_pct * 100).toFixed(2)}%
                        </p>
                    </div>
                </div>

                {/* Explanation & Suggestion */}
                <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Analysis</h4>
                    <div className="p-5 rounded-[24px] bg-blue-50/30 border border-blue-100/50 space-y-4">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                                <AlertTriangle size={16} className="text-blue-600" />
                            </div>
                            <p className="text-xs text-blue-900 leading-relaxed font-medium pt-1">
                                {issue.explanation.short}
                            </p>
                        </div>

                        <div className="pt-4 border-t border-blue-100/50">
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Recommendation</p>
                            <p className="text-xs text-blue-800 font-bold italic">
                                "{issue.explanation.fix_suggestion || `Review the input cell ${issue.cell_ref} for data entry errors.`}"
                            </p>
                        </div>
                    </div>
                </div>

                {/* Activity Log */}
                <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] text-center">Audit Activity</h4>
                    <div className="space-y-6 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-100">
                        {issue.activity_log.map((log, i) => (
                            <div key={i} className="flex gap-4 relative z-10">
                                <div className="w-5 h-5 rounded-full bg-white border-4 border-gray-100 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-bold text-black leading-tight">{log.event}</p>
                                    <p className="text-[10px] text-gray-400 font-medium flex items-center gap-1 mt-1">
                                        <Clock size={10} />
                                        {new Date(log.ts).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-50 bg-white grid grid-cols-2 gap-3">
                {issue.actions.can_resolve && issue.severity !== 'resolved' && (
                    <button
                        onClick={() => onResolve(issue.issue_id)}
                        className="col-span-2 flex items-center justify-center gap-2 rounded-2xl bg-black px-6 py-4 text-xs font-black text-white hover:bg-gray-800 transition-all shadow-xl active:scale-[0.98]"
                    >
                        <CheckCircle size={16} />
                        MARK AS RESOLVED
                    </button>
                )}
                {issue.actions.can_ignore && (
                    <button
                        onClick={() => onIgnore(issue.issue_id)}
                        className="flex items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white px-4 py-3 text-[10px] font-black text-gray-400 hover:bg-gray-50 hover:text-red-500 hover:border-red-100 transition-all"
                    >
                        <X size={14} />
                        IGNORE
                    </button>
                )}
                <button
                    onClick={() => {
                        // Scroll logic handled by selectedCell dependency in Viewer
                        onClose();
                    }}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white px-4 py-3 text-[10px] font-black text-gray-400 hover:bg-gray-50 hover:text-indigo-600 hover:border-indigo-100 transition-all"
                >
                    <LayoutGrid size={14} />
                    VIEW GRID
                </button>
            </div>
        </div>
    );
}
