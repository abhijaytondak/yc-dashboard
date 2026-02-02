import React, { useState, useEffect, useMemo } from 'react';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend, Cell, PieChart, Pie
} from 'recharts';
import {
    LayoutGrid, AlertCircle, CheckCircle2, Clock, Play,
    RefreshCw, Upload, FileSpreadsheet, Filter, ChevronRight,
    TrendingUp, Activity, ShieldCheck, Search, Info, CheckCircle
} from 'lucide-react';
import { auditApi } from '../api/audit';
import { AuditResponse, IssueListItem, IssueDetail, Severity, StageStep, AuditStatus } from '../types/audit';
import { ExcelGridViewer } from './ExcelGridViewer';
import { IssueDetailPanel } from './IssueDetailPanel';

interface FinancialAuditDashboardProps {
    onBack: () => void;
}

export function FinancialAuditDashboard({ onBack }: FinancialAuditDashboardProps) {
    // --- State Management ---
    const [yourFile, setYourFile] = useState<File | null>(null);
    const [sourceFile, setSourceFile] = useState<File | null>(null);
    const [instruction, setInstruction] = useState('');

    const [isRunning, setIsRunning] = useState(false);
    const [auditId, setAuditId] = useState<string | null>(null);
    const [error, setError] = useState<string>('');

    const [status, setStatus] = useState<AuditStatus | null>(null);
    const [auditData, setAuditData] = useState<AuditResponse | null>(null);
    const [selectedSheet, setSelectedSheet] = useState<string | null>(null);
    const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
    const [selectedIssueDetail, setSelectedIssueDetail] = useState<IssueDetail | null>(null);
    const [loadingIssueDetail, setLoadingIssueDetail] = useState(false);
    const [severityFilter, setSeverityFilter] = useState<Severity | 'all'>('all');
    const [progressHistory, setProgressHistory] = useState<{ time: string; progress: number }[]>([]);
    const [threshold, setThreshold] = useState(0.01); // 1% default
    const [currentStage, setCurrentStage] = useState('');
    const [logs, setLogs] = useState<string[]>([]);
    const [isComplete, setIsComplete] = useState(false);
    const [recentAudits, setRecentAudits] = useState<any[]>([]);

    // Load recent audits from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('recent_excel_audits');
        if (saved) setRecentAudits(JSON.parse(saved));
    }, []);

    const handleLoadHistory = async (id: string) => {
        setAuditId(id);
        setIsRunning(true); // Trigger polling/fetch logic
    };

    // --- Helpers ---
    const readFileAsBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUrl = e.target?.result as string;
                const base64 = dataUrl.split(',')[1] || '';
                resolve(base64);
            };
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(file);
        });
    };

    // --- Audit Trigger ---
    const handleRunAudit = async () => {
        if (!yourFile || !sourceFile) {
            setError('Both user and source Excel files are required.');
            return;
        }

        setIsRunning(true);
        setError('');
        setAuditId(null);
        setAuditData(null);
        setProgressHistory([{ time: new Date().toLocaleTimeString(), progress: 0 }]);

        try {
            const userContent = await readFileAsBase64(yourFile);
            const sourceContent = await readFileAsBase64(sourceFile);

            const { audit_id } = await auditApi.create({
                user_file_content: userContent,
                source_file_content: sourceContent,
                instructions: instruction,
            });

            setAuditId(audit_id);
        } catch (err: any) {
            console.error('Audit failure:', err);
            setError(err.message || 'Failed to start audit processing.');
            setIsRunning(false);
        }
    };

    // --- Polling Logic ---
    useEffect(() => {
        let pollInterval: any;

        if (isRunning && auditId) {
            pollInterval = setInterval(async () => {
                try {
                    const statusData = await auditApi.getStatus(auditId);
                    setStatus(statusData);

                    // Update progress history
                    setProgressHistory(prev => {
                        const last = prev[prev.length - 1];
                        if (last && last.progress === statusData.progress) return prev;
                        return [...prev, { time: new Date().toLocaleTimeString(), progress: statusData.progress }].slice(-20);
                    });

                    if (statusData.status === 'COMPLETED') {
                        setIsRunning(false);
                        clearInterval(pollInterval);
                        // Fetch final data
                        const data = await auditApi.getIssues(auditId);
                        setAuditData(data);
                        if (data.sheets.length > 0) {
                            const firstWithIssues = data.sheets.find(s => s.issue_count > 0) || data.sheets[0];
                            setSelectedSheet(firstWithIssues.sheet_name);
                        }

                        // Save to history
                        const newHistoryItem = {
                            id: auditId,
                            time: new Date().toISOString(),
                            files: {
                                user: yourFile?.name || 'Uploaded File',
                                source: sourceFile?.name || 'Source File'
                            },
                            summary: data.summary
                        };
                        const updatedHistory = [newHistoryItem, ...recentAudits.filter(a => a.id !== auditId)].slice(0, 5);
                        setRecentAudits(updatedHistory);
                        localStorage.setItem('recent_excel_audits', JSON.stringify(updatedHistory));

                    } else if (statusData.status === 'FAILED') {
                        setIsRunning(false);
                        setError(statusData.error || 'Audit encountered an internal error.');
                        clearInterval(pollInterval);
                    }
                } catch (err) {
                    console.error('Polling error:', err);
                }
            }, 1500);
        }

        return () => clearInterval(pollInterval);
    }, [isRunning, auditId]);

    // --- Item Detail Fetcher ---
    useEffect(() => {
        if (selectedIssueId && auditId) {
            setLoadingIssueDetail(true);
            auditApi.getIssueDetail(auditId, selectedIssueId)
                .then(detail => setSelectedIssueDetail(detail))
                .catch(err => console.error(err))
                .finally(() => setLoadingIssueDetail(false));
        }
    }, [selectedIssueId, auditId]);

    // --- Filtered Data ---
    const filteredIssues = useMemo(() => {
        if (!auditData || !selectedSheet) return [];
        return auditData.issues.filter(i => {
            const sheetMatch = i.sheet_name === selectedSheet;
            const severityMatch = severityFilter === 'all' || i.severity === severityFilter;
            return sheetMatch && severityMatch;
        });
    }, [auditData, selectedSheet, severityFilter]);

    // --- Severity Chart Data ---
    const severityChartData = useMemo(() => {
        if (!auditData) return [];
        const { critical, warning, resolved, success } = auditData.summary;
        return [
            { name: 'Critical', value: critical, color: '#ef4444' },
            { name: 'Warning', value: warning, color: '#fb923c' },
            { name: 'Resolved', value: resolved, color: '#a855f7' },
            { name: 'Success', value: success, color: '#22c55e' },
        ];
    }, [auditData]);

    // --- Handlers ---
    const handleResolve = (id: string) => {
        auditApi.resolve(auditId!, id).then(() => {
            setAuditData(prev => prev ? {
                ...prev,
                summary: { ...prev.summary, resolved: prev.summary.resolved + 1 },
                issues: prev.issues.map(i => i.issue_id === id ? { ...i, severity: 'resolved' as Severity } : i)
            } : null);
        });
    };

    const handleIgnore = (id: string) => {
        auditApi.ignore(auditId!, id).then(() => {
            setAuditData(prev => prev ? {
                ...prev,
                issues: prev.issues.filter(i => i.issue_id !== id)
            } : null);
        });
    };

    const currentSummary = auditData?.summary || { total: 0, critical: 0, warning: 0, success: 0, resolved: 0 };

    return (
        <div className="flex h-screen w-full bg-[#1a1a1a] text-gray-100 overflow-hidden font-sans">

            {/* Sidebar Navigation */}
            <aside className="w-72 border-r border-[#2d2d2d] bg-[#1a1a1a] flex flex-col">
                <div className="p-6 border-b border-[#2d2d2d] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                        <ShieldCheck className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tight text-white leading-none">AUDITOR</h1>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Financial Intelligence</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4 px-2">Navigation</p>
                    <button onClick={onBack} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-400 hover:text-white hover:bg-[#2d2d2d] transition-all">
                        <LayoutGrid size={18} />
                        <span className="text-sm font-bold">Agents Dashboard</span>
                    </button>

                    {auditData && (
                        <>
                            <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mt-8 mb-4 px-2">Workbook Sheets</p>
                            {auditData.sheets.map(sheet => (
                                <button
                                    key={sheet.sheet_name}
                                    onClick={() => setSelectedSheet(sheet.sheet_name)}
                                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all ${selectedSheet === sheet.sheet_name ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 shadow-lg' : 'text-gray-400 hover:bg-[#2d2d2d]'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <FileSpreadsheet size={16} />
                                        <span className="text-xs font-bold">{sheet.sheet_name}</span>
                                    </div>
                                    {sheet.issue_count > 0 && (
                                        <span className="bg-[#2d2d2d] text-gray-400 text-[9px] font-black px-1.5 py-0.5 rounded-full">{sheet.issue_count}</span>
                                    )}
                                </button>
                            ))}
                        </>
                    )}

                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mt-8 mb-4 px-2">History</p>
                    <div className="space-y-2 overflow-y-auto max-h-[200px] scrollbar-hide px-2">
                        {recentAudits.map((audit: any) => (
                            <div
                                key={audit.id}
                                onClick={() => handleLoadHistory(audit.id)}
                                className="p-3 rounded-2xl bg-[#2d2d2d]/50 border border-[#4b4b4b] flex items-center justify-between group hover:border-indigo-500/50 transition-all cursor-pointer active:scale-[0.98]"
                            >
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-white tracking-tighter truncate w-32 uppercase">{audit.files.user}</span>
                                    <span className="text-[9px] font-medium text-gray-500">{new Date(audit.time).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {!auditData && !isRunning && (
                        <div className="mt-8 p-4 rounded-3xl bg-[#2d2d2d]/50 border border-dashed border-[#4b4b4b] text-center">
                            <Upload size={24} className="mx-auto text-gray-600 mb-2" />
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Awaiting Analysis</p>
                        </div>
                    )}
                </nav>

                {/* User Session */}
                <div className="p-6 border-t border-[#2d2d2d] bg-[#2d2d2d]/20">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#4b4b4b] to-[#1a1a1a] border border-[#4b4b4b]" />
                        <div>
                            <p className="text-xs font-black text-white">Senior Auditor</p>
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter tracking-widest mt-0.5 tracking-normal">ABHIJAY SHARMA</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Workspace */}
            <main className="flex-1 flex flex-col bg-[#1a1a1a] overflow-hidden">
                {/* Header Strip */}
                <header className="px-8 py-5 bg-[#1a1a1a] border-b border-[#2d2d2d] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                            <span>Agents</span> <ChevronRight size={10} /> <span className="text-gray-300">Excel Auditor Dashboard</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-3 py-1.5 rounded-xl bg-[#2d2d2d] border border-[#4b4b4b] flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(249,115,22,.4)]' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,.4)]'}`} />
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">{isRunning ? 'Analytic Pass In Progress' : 'System Engine Ready'}</span>
                        </div>
                        <button
                            onClick={handleRunAudit}
                            disabled={!yourFile || !sourceFile || isRunning}
                            className="px-6 py-2.5 rounded-xl bg-white text-black text-xs font-black uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-all active:scale-95 shadow-xl shadow-white/5"
                        >
                            {isRunning ? 'Finalizing Audit...' : 'Run Audit'}
                        </button>
                    </div>
                </header>

                {/* Scrollable Dashboard Body */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">

                    {/* Top Row: KPI Cards & Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* KPI 1 */}
                        <div className="bg-[#2d2d2d] p-6 rounded-[32px] border border-[#4b4b4b] shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 text-gray-100 opacity-5 group-hover:opacity-10 transition-all scale-150 rotate-12">
                                <AlertCircle size={80} />
                            </div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Total Discrepancies</p>
                            <div className="flex items-end gap-3">
                                <h2 className="text-5xl font-black text-white leading-none">{currentSummary.total}</h2>
                                <div className="flex flex-col mb-1">
                                    <span className="text-[10px] font-black text-orange-400 uppercase">+{currentSummary.warning} minor</span>
                                    <span className="text-[10px] font-black text-red-500 uppercase">+{currentSummary.critical} critical</span>
                                </div>
                            </div>
                        </div>

                        {/* KPI 2 */}
                        <div className="bg-[#2d2d2d] p-6 rounded-[32px] border border-[#4b4b4b] shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 text-red-500 opacity-5 group-hover:opacity-10 transition-all scale-150 -rotate-12">
                                <Activity size={80} />
                            </div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Critical At-Risk Items</p>
                            <div className="flex items-end gap-3">
                                <h2 className="text-5xl font-black text-red-500 leading-none">{currentSummary.critical}</h2>
                                <div className="flex flex-col mb-1 text-[10px] font-black text-gray-500 uppercase">
                                    <span>Requires immediate</span>
                                    <span>specialist attention</span>
                                </div>
                            </div>
                        </div>

                        {/* Audit Configuration & Progress */}
                        <div className="bg-[#2d2d2d] p-8 rounded-[32px] border border-[#4b4b4b] flex flex-col justify-center gap-6">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Live Analysis Flow</p>
                                    <span className="text-xs font-black text-white">{(status?.progress || 0)}%</span>
                                </div>
                                <div className="w-full h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-indigo-500 transition-all duration-500 ease-out shadow-[0_0_8px_rgba(99,102,242,.5)]"
                                        style={{ width: `${status?.progress || 0}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="text-[9px] font-black text-gray-500 uppercase block mb-1">Target File</label>
                                    <div className="px-3 py-2 rounded-xl bg-[#1a1a1a] border border-[#4b4b4b] text-[10px] font-bold text-gray-300 truncate">
                                        {yourFile ? yourFile.name : 'Not Uploaded'}
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <label className="text-[9px] font-black text-gray-500 uppercase block mb-1">Source Truth</label>
                                    <div className="px-3 py-2 rounded-xl bg-[#1a1a1a] border border-[#4b4b4b] text-[10px] font-bold text-gray-300 truncate">
                                        {sourceFile ? sourceFile.name : 'Not Uploaded'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Middle Row: Visualizations */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Progress Over Time */}
                        <div className="bg-[#2d2d2d] p-8 rounded-[32px] border border-[#4b4b4b] shadow-2xl h-[340px] flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Analytic Velocity</h3>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mt-1 italic">Real-time processing throughput timeline</p>
                                </div>
                                <TrendingUp className="text-indigo-400" size={18} />
                            </div>
                            <div className="flex-1 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={progressHistory}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#4b4b4b" vertical={false} />
                                        <XAxis dataKey="time" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #4b4b4b', borderRadius: '12px', fontSize: '10px' }}
                                            itemStyle={{ color: '#fff', fontWeight: '900' }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="progress"
                                            stroke="#6366f1"
                                            strokeWidth={4}
                                            dot={false}
                                            animationDuration={1000}
                                            shadow-lg
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Severity Distribution */}
                        <div className="bg-[#2d2d2d] p-8 rounded-[32px] border border-[#4b4b4b] shadow-2xl h-[340px] flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Risk Classification</h3>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mt-1 italic">Distribution of identified discrepancies</p>
                                </div>
                                <BarChart className="text-orange-400" size={18} />
                            </div>
                            <div className="flex-1 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={severityChartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#4b4b4b" vertical={false} />
                                        <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                                        <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #4b4b4b', borderRadius: '12px' }} />
                                        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                                            {severityChartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Files Upload & Configuration */}
                    {!auditId && !isRunning && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Upload Card 1 */}
                                <label className="group cursor-pointer">
                                    <input type="file" accept=".xlsx,.xls" className="hidden" onChange={(e) => setYourFile(e.target.files?.[0] || null)} />
                                    <div className={`p-10 rounded-[40px] bg-[#2d2d2d] border-2 border-dashed ${yourFile ? 'border-indigo-500' : 'border-[#4b4b4b]'} transition-all hover:bg-[#3d3d3d] flex flex-col items-center text-center gap-6 shadow-2xl`}>
                                        <div className={`w-20 h-20 rounded-3xl ${yourFile ? 'bg-indigo-600' : 'bg-[#1a1a1a]'} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform`}>
                                            <Upload size={32} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-black text-white">Target Auditor File</p>
                                            <p className="text-xs text-gray-500 font-bold uppercase mt-1">Upload the financial sheet to audit</p>
                                            {yourFile && <div className="mt-4 px-4 py-2 bg-indigo-600/20 text-indigo-400 rounded-full text-[10px] font-black truncate max-w-[200px]">{yourFile.name}</div>}
                                        </div>
                                    </div>
                                </label>

                                {/* Upload Card 2 */}
                                <label className="group cursor-pointer">
                                    <input type="file" accept=".xlsx,.xls" className="hidden" onChange={(e) => setSourceFile(e.target.files?.[0] || null)} />
                                    <div className={`p-10 rounded-[40px] bg-[#2d2d2d] border-2 border-dashed ${sourceFile ? 'border-indigo-500' : 'border-[#4b4b4b]'} transition-all hover:bg-[#3d3d3d] flex flex-col items-center text-center gap-6 shadow-2xl`}>
                                        <div className={`w-20 h-20 rounded-3xl ${sourceFile ? 'bg-indigo-600' : 'bg-[#1a1a1a]'} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform`}>
                                            <Upload size={32} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-black text-white">Source of Truth</p>
                                            <p className="text-xs text-gray-500 font-bold uppercase mt-1">Reference file for verification</p>
                                            {sourceFile && <div className="mt-4 px-4 py-2 bg-indigo-600/20 text-indigo-400 rounded-full text-[10px] font-black truncate max-w-[200px]">{sourceFile.name}</div>}
                                        </div>
                                    </div>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="md:col-span-2 space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                                        <Activity size={14} className="text-indigo-400" />
                                        Custom Audit Instructions
                                    </label>
                                    <textarea
                                        value={instruction}
                                        onChange={(e) => setInstruction(e.target.value)}
                                        placeholder="e.g. 'Compare the totals in Column G, ignore row 34, ensure currency alignment...'"
                                        className="w-full h-32 bg-[#2d2d2d] border border-[#4b4b4b] rounded-[32px] p-6 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all custom-scrollbar resize-none"
                                    />
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center justify-between">
                                            <span>Variance Threshold</span>
                                            <span className="text-indigo-400">{(threshold * 100).toFixed(1)}%</span>
                                        </label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="0.1"
                                            step="0.001"
                                            value={threshold}
                                            onChange={(e) => setThreshold(parseFloat(e.target.value))}
                                            className="w-full h-1.5 bg-[#2d2d2d] rounded-lg appearance-none cursor-pointer accent-indigo-500 mt-4"
                                        />
                                        <div className="flex justify-between mt-2 text-[9px] font-black text-gray-600 uppercase">
                                            <span>Strict (0%)</span>
                                            <span>Loose (10%)</span>
                                        </div>
                                    </div>
                                    <div className="p-6 rounded-[32px] bg-indigo-600/5 border border-indigo-500/20">
                                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                            <Info size={12} />
                                            Auditor Tip
                                        </p>
                                        <p className="text-[10px] text-gray-500 font-medium leading-relaxed uppercase">
                                            Higher thresholds reduce noise but may miss significant rounding errors. Recommended: 0.5% - 2%.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Results Body: Only visible after audit */}
                    {auditData && !isRunning && (
                        <div className="flex items-center justify-between bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-[32px] mb-8 group overflow-hidden relative">
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-600/20">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Audit Engine Pass Complete</h3>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mt-1 italic">Scan results are verified and ready for remediation</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 relative z-10">
                                <button
                                    onClick={() => { setAuditId(null); setAuditData(null); }}
                                    className="px-6 py-2.5 rounded-xl bg-[#2d2d2d] text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-white border border-[#4b4b4b] hover:border-white transition-all"
                                >
                                    Adjust Settings & Re-run
                                </button>
                                <button className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">
                                    Export Verified Result
                                </button>
                            </div>
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all" />
                        </div>
                    )}

                    {/* Bottom Row: Grid Workspace & Issues */}
                    {auditData && selectedSheet && (
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                            {/* Excel Grid Preview */}
                            <div className="xl:col-span-2 space-y-4">
                                <div className="flex items-center justify-between px-2">
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <LayoutGrid size={16} className="text-indigo-400" />
                                        Deterministic Grid View
                                    </h3>
                                    <div className="flex items-center gap-4 text-[10px] font-black text-gray-500">
                                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500" /> CRITICAL</div>
                                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-orange-500" /> WARNING</div>
                                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-500" /> RESOLVED</div>
                                    </div>
                                </div>
                                <div className="h-[600px] rounded-[32px] overflow-hidden border border-[#2d2d2d] shadow-2xl">
                                    {/* We adapt the ExcelGridViewer with custom dark prop if needed or it will use its internal styles (currently light-ish but we can wrap it) */}
                                    <ExcelGridViewer
                                        sheetName={selectedSheet}
                                        issues={filteredIssues}
                                        selectedCell={selectedIssueId ? auditData.issues.find(i => i.issue_id === selectedIssueId)?.cell_ref : null}
                                        onCellClick={(cellRef) => {
                                            const issue = auditData.issues.find(i => i.cell_ref === cellRef && i.sheet_name === selectedSheet);
                                            if (issue) setSelectedIssueId(issue.issue_id);
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Interactive Issue List */}
                            <div className="space-y-4 flex flex-col">
                                <div className="flex items-center justify-between px-2">
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                                        <Filter size={16} className="text-indigo-400" />
                                        Discrepancy Log
                                    </h3>
                                    <div className="relative group">
                                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#2d2d2d] text-[10px] font-black text-white border border-[#4b4b4b] hover:border-white transition-all">
                                            <span className="capitalize">{severityFilter}</span>
                                            <Clock size={12} />
                                        </button>
                                        <div className="absolute right-0 top-full mt-2 bg-[#2d2d2d] border border-[#4b4b4b] rounded-2xl shadow-2xl hidden group-hover:block z-50 p-2 min-w-[120px]">
                                            {['all', 'critical', 'warning', 'resolved'].map(f => (
                                                <button
                                                    key={f}
                                                    onClick={() => setSeverityFilter(f as any)}
                                                    className="w-full text-left px-4 py-2 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:text-white hover:bg-[#1a1a1a] transition-all"
                                                >
                                                    {f}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar max-h-[600px]">
                                    {filteredIssues.length === 0 ? (
                                        <div className="p-10 rounded-[32px] bg-[#2d2d2d] border border-dashed border-[#4b4b4b] text-center">
                                            <CheckCircle2 size={40} className="mx-auto text-green-500 mb-4 opacity-50" />
                                            <p className="text-sm font-black text-white uppercase tracking-widest leading-none">Sheet Validated</p>
                                            <p className="text-[10px] font-bold text-gray-500 uppercase mt-2 italic">Zero systemic issues detected in current filter</p>
                                        </div>
                                    ) : (
                                        filteredIssues.map((issue) => (
                                            <div
                                                key={issue.issue_id}
                                                onClick={() => setSelectedIssueId(issue.issue_id)}
                                                className={`p-6 rounded-[32px] border transition-all cursor-pointer group ${selectedIssueId === issue.issue_id ? 'bg-indigo-600/10 border-indigo-500 shadow-2xl scale-[1.02]' : 'bg-[#2d2d2d] border-[#4b4b4b] hover:border-gray-500'
                                                    }`}
                                            >
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-tighter ${issue.severity === 'critical' ? 'bg-red-500/20 text-red-500' :
                                                        issue.severity === 'warning' ? 'bg-orange-500/20 text-orange-500' :
                                                            issue.severity === 'resolved' ? 'bg-purple-500/20 text-purple-400' :
                                                                'bg-green-500/20 text-green-500'
                                                        }`}>
                                                        {issue.severity}
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] font-black text-gray-500">{issue.cell_ref}</span>
                                                        <TrendingUp size={12} className="text-gray-600 group-hover:text-indigo-400 transition-colors" />
                                                    </div>
                                                </div>
                                                <h4 className="text-xs font-black text-white mb-2 leading-tight">{issue.title}</h4>
                                                <p className="text-[10px] text-gray-400 font-medium line-clamp-2 mb-4 leading-relaxed">{issue.hover_summary}</p>

                                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleResolve(issue.issue_id); }}
                                                        className="flex-1 py-2 rounded-xl bg-white/10 text-[9px] font-black text-white uppercase hover:bg-white/20 transition-all border border-white/5"
                                                    >
                                                        Resolve
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleIgnore(issue.issue_id); }}
                                                        className="flex-1 py-2 rounded-xl bg-red-500/10 text-[9px] font-black text-red-500 uppercase hover:bg-red-500/20 transition-all border border-red-500/10"
                                                    >
                                                        Ignore
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Issue Detail Overlay (Side Sheet Logic) */}
                    {selectedIssueId && (
                        <div className="fixed inset-y-0 right-0 w-[500px] z-[100] bg-[#1a1a1a] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] border-l border-[#2d2d2d] transform transition-transform duration-300 animate-[slideIn_0.3s_ease-out]">
                            <div className="h-full flex flex-col p-8 overflow-y-auto">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-[#2d2d2d] flex items-center justify-center text-white">
                                            <Info size={20} />
                                        </div>
                                        <div>
                                            <h2 className="text-lg font-black text-white uppercase tracking-tight">Issue Analysis</h2>
                                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Deep inspection engine</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setSelectedIssueId(null)} className="p-3 rounded-2xl bg-[#2d2d2d] text-gray-500 hover:text-white transition-all">
                                        <Play className="rotate-90" size={16} /> {/* Using play as a chevron for style */}
                                    </button>
                                </div>

                                <div className="flex-1">
                                    {loadingIssueDetail ? (
                                        <div className="flex flex-col items-center justify-center h-64">
                                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mb-4" />
                                            <p className="text-[10px] font-black text-gray-500 uppercase animate-pulse">Running diagnostic passing...</p>
                                        </div>
                                    ) : selectedIssueDetail ? (
                                        <div className="space-y-8">
                                            <div className="p-6 rounded-[32px] bg-[#2d2d2d] border border-[#4b4b4b]">
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${selectedIssueDetail.severity === 'critical' ? 'bg-red-500/20 text-red-500' : 'bg-orange-500/20 text-orange-500'
                                                        }`}>
                                                        {selectedIssueDetail.severity}
                                                    </span>
                                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{selectedIssueDetail.cell_ref} on {selectedIssueDetail.sheet_name}</span>
                                                </div>
                                                <h3 className="text-xl font-black text-white leading-tight mb-4">{selectedIssueDetail.title}</h3>
                                                <p className="text-xs text-gray-400 font-medium leading-relaxed italic border-l-2 border-indigo-500 pl-4">
                                                    "{selectedIssueDetail.explanation.short}"
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="p-5 rounded-3xl bg-[#1a3a1a]/10 border border-[#22c55e]/20">
                                                    <p className="text-[9px] font-black text-gray-500 uppercase mb-2">Source Value</p>
                                                    <p className="text-lg font-black text-green-500 truncate">{selectedIssueDetail.source.display}</p>
                                                    <p className="text-[10px] font-mono text-gray-600 mt-1 uppercase tracking-tighter">{selectedIssueDetail.source.type}</p>
                                                </div>
                                                <div className="p-5 rounded-3xl bg-[#3a1a1a]/10 border border-[#ef4444]/20">
                                                    <p className="text-[9px] font-black text-gray-500 uppercase mb-2">Reported Value</p>
                                                    <p className="text-lg font-black text-red-500 truncate">{selectedIssueDetail.user.display}</p>
                                                    <p className="text-[10px] font-mono text-gray-600 mt-1 uppercase tracking-tighter">{selectedIssueDetail.user.type}</p>
                                                </div>
                                            </div>

                                            <div className="p-6 rounded-[32px] bg-[#1a1a1a] border border-[#4b4b4b]">
                                                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                                    <RefreshCw size={12} />
                                                    Suggested Remediation
                                                </h4>
                                                <p className="text-xs text-gray-300 font-medium mb-4 leading-relaxed">
                                                    {selectedIssueDetail.explanation.fix_suggestion || "Recalculate the cell using the source formula or verify underlying transaction data."}
                                                </p>
                                                <button
                                                    onClick={() => { handleResolve(selectedIssueDetail.issue_id); setSelectedIssueId(null); }}
                                                    className="w-full py-4 rounded-2xl bg-indigo-600 text-white text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
                                                >
                                                    <CheckCircle size={16} />
                                                    Apply Resolution
                                                </button>
                                            </div>

                                            <div className="space-y-4">
                                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] px-2">Data Context</p>
                                                <div className="p-4 rounded-2xl bg-[#2d2d2d] border border-[#4b4b4b] flex items-center justify-between text-[11px] font-bold text-gray-400">
                                                    <span>Variance (Abs)</span>
                                                    <span className="text-white">${selectedIssueDetail.computed.diff_abs.toLocaleString()}</span>
                                                </div>
                                                <div className="p-4 rounded-2xl bg-[#2d2d2d] border border-[#4b4b4b] flex items-center justify-between text-[11px] font-bold text-gray-400">
                                                    <span>Variance (%)</span>
                                                    <span className="text-white">{(selectedIssueDetail.computed.diff_pct * 100).toFixed(2)}%</span>
                                                </div>
                                                <div className="p-4 rounded-2xl bg-[#2d2d2d] border border-[#4b4b4b] flex items-center justify-between text-[11px] font-bold text-gray-400">
                                                    <span>Tolerance Threshold</span>
                                                    <span className="text-white">{(selectedIssueDetail.computed.threshold_pct * 100).toFixed(2)}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </main>

            {/* Global Slide-In Animation */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #4b4b4b; border-radius: 20px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #6366f1; }
      `}} />
        </div>
    );
}
