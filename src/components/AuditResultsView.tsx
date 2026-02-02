import { useState, useEffect, useMemo } from 'react';
import { X, RefreshCw, ChevronDown, LayoutGrid, List, AlertCircle, HelpCircle } from 'lucide-react';
import { AuditResponse, IssueListItem, IssueDetail, Severity, SheetStat } from '../types/audit';
import { ExcelGridViewer } from './ExcelGridViewer';
import { IssueDetailPanel } from './IssueDetailPanel';
import { auditApi } from '../api/audit';

interface AuditResultsViewProps {
  auditId: string;
  onRunAgain: () => void;
  onClose: () => void;
  onSelectAudit?: (auditId: string) => void;
}

export function AuditResultsView({ auditId, onRunAgain, onClose, onSelectAudit }: AuditResultsViewProps) {
  const [auditData, setAuditData] = useState<AuditResponse | null>(null);
  const [selectedSheet, setSelectedSheet] = useState<string | null>(null);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [selectedIssueDetail, setSelectedIssueDetail] = useState<IssueDetail | null>(null);
  const [loadingIssueDetail, setLoadingIssueDetail] = useState(false);
  const [severityFilter, setSeverityFilter] = useState<Severity | 'all'>('all');
  const [showCompletionToast, setShowCompletionToast] = useState(true);

  // ... (Initial fetch and other effects same as before)
  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await auditApi.getIssues(auditId);
        setAuditData(data);
        if (data.sheets.length > 0) {
          const firstWithIssues = data.sheets.find(s => s.issue_count > 0) || data.sheets[0];
          setSelectedSheet(firstWithIssues.sheet_name);
        }
      } catch (err) {
        console.error('Failed to fetch audit results:', err);
      }
    };
    fetchResults();
  }, [auditId]);

  useEffect(() => {
    if (selectedIssueId) {
      setLoadingIssueDetail(true);
      auditApi.getIssueDetail(auditId, selectedIssueId)
        .then(detail => setSelectedIssueDetail(detail))
        .catch(err => console.error(err))
        .finally(() => setLoadingIssueDetail(false));
    } else {
      setSelectedIssueDetail(null);
    }
  }, [selectedIssueId, auditId]);

  const handleResolve = async (issueId: string) => {
    try {
      await auditApi.resolve(auditId, issueId);
      setAuditData(prev => {
        if (!prev) return null;
        return {
          ...prev,
          issues: prev.issues.map(i => i.issue_id === issueId ? { ...i, severity: 'resolved' } : i)
        };
      });
      if (selectedIssueDetail?.issue_id === issueId) {
        setSelectedIssueDetail({ ...selectedIssueDetail, severity: 'resolved' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleIgnore = async (issueId: string) => {
    try {
      await auditApi.ignore(auditId, issueId);
      setAuditData(prev => {
        if (!prev) return null;
        return {
          ...prev,
          issues: prev.issues.filter(i => i.issue_id !== issueId)
        };
      });
      setSelectedIssueId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredIssues = useMemo(() => {
    if (!auditData) return [];
    return auditData.issues.filter(i => {
      const sheetMatch = i.sheet_name === selectedSheet;
      const severityMatch = severityFilter === 'all' || i.severity === severityFilter || (severityFilter === 'resolved' && i.severity === 'resolved');
      return sheetMatch && severityMatch;
    });
  }, [auditData, selectedSheet, severityFilter]);

  if (!auditData || !selectedSheet) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-xl">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 animate-pulse" />
            <div className="animate-spin rounded-full h-16 w-16 border-[3px] border-indigo-100 border-t-indigo-600 relative z-10" />
          </div>
          <div className="text-center">
            <p className="text-lg font-black text-black">Compiling Audit Intelligence</p>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Refining discrepancies...</p>
          </div>
        </div>
      </div>
    );
  }

  const { total, critical, warning, success, resolved } = auditData.summary;

  return (
    <div className="fixed inset-0 z-50 flex bg-[#fafbfc] text-gray-900 font-sans overflow-hidden">

      {/* Dynamic Completion Toast */}
      {showCompletionToast && (
        <div className="absolute right-12 top-12 z-[100] w-[380px] animate-[slideInRight_0.5s_cubic-bezier(0.16,1,0.3,1)]">
          <div className="relative p-6 rounded-[32px] bg-black text-white shadow-[0_32px_64px_rgba(0,0,0,0.3)] border border-white/10 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl -mr-16 -mt-16" />

            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/40">
                  <AlertCircle size={20} className="text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white">Audit Insights Ready</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{total} points analyzed</p>
                </div>
              </div>
              <button onClick={() => setShowCompletionToast(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                <X size={16} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 relative z-10">
              <div className="group relative bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-help">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black text-red-400 uppercase tracking-tighter">Critical</span>
                  <HelpCircle size={10} className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-2xl font-black text-white">{critical}</p>
                {/* Tooltip */}
                <div className="absolute bottom-full left-0 mb-2 w-48 p-3 bg-white text-black rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 translate-y-2 group-hover:translate-y-0">
                  <p className="text-[10px] text-gray-500 leading-relaxed font-bold">Variances exceeding 5% or structural formula mismatches.</p>
                </div>
              </div>
              <div className="group relative bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-help">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black text-orange-400 uppercase tracking-tighter">Warning</span>
                  <HelpCircle size={10} className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-2xl font-black text-white">{warning}</p>
                <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-white text-black rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 translate-y-2 group-hover:translate-y-0 text-right">
                  <p className="text-[10px] text-gray-500 leading-relaxed font-bold">Minor variances (1-5%) or formatting inconsistencies.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowCompletionToast(false)}
              className="w-full mt-4 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98] transition-all relative z-10"
            >
              Start Data Review
            </button>
          </div>
        </div>
      )}

      {/* LEFT PANEL: Sidebar */}
      <div className="w-[340px] border-r border-gray-100 bg-white flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10">
        {/* Audit Summary (Top) */}
        <div className="p-6 border-b border-gray-50 bg-[#fafbfc]/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-black text-black text-[10px] uppercase tracking-[0.2em]">Audit Summary</h3>
            <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded text-[9px] font-black uppercase">COMPLETED</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Critical</p>
              <p className="text-xl font-black text-red-600 leading-none">{critical}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Warning</p>
              <p className="text-xl font-black text-orange-500 leading-none">{warning}</p>
            </div>
          </div>
        </div>

        {/* Issue Filters (Middle) */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Filters</p>
              <div className="relative group">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 transition-all shadow-sm">
                  <span className="text-[10px] font-black text-gray-600 capitalize tracking-tighter">{severityFilter}</span>
                  <ChevronDown size={10} className="text-gray-400" />
                </button>
                <div className="absolute left-0 top-full mt-2 bg-white border border-gray-100 rounded-[20px] shadow-2xl w-40 hidden group-hover:block z-50 p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {['all', 'critical', 'warning', 'success', 'resolved'].map(f => (
                    <button
                      key={f}
                      onClick={() => setSeverityFilter(f as any)}
                      className="w-full text-left px-4 py-2.5 text-[11px] font-bold capitalize hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all"
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sheet Selection */}
            <div className="space-y-1 mb-6">
              {auditData.sheets.map(sheet => (
                <button
                  key={sheet.sheet_name}
                  onClick={() => setSelectedSheet(sheet.sheet_name)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all ${selectedSheet === sheet.sheet_name
                    ? 'bg-black text-white shadow-xl scale-[1.02]'
                    : 'hover:bg-gray-50 text-gray-600'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <LayoutGrid size={14} className={selectedSheet === sheet.sheet_name ? 'text-indigo-400' : 'text-gray-400'} />
                    <span className="text-xs font-black truncate">{sheet.sheet_name}</span>
                  </div>
                  {sheet.issue_count > 0 && (
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${selectedSheet === sheet.sheet_name ? 'bg-indigo-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                      {sheet.issue_count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* List of Issues on Current Sheet */}
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Issues on Sheet</p>
            <div className="space-y-3">
              {filteredIssues.length === 0 ? (
                <div className="py-12 text-center bg-gray-50 rounded-[32px] border border-dashed border-gray-200">
                  <p className="text-[10px] font-black text-gray-300 uppercase">Clear Sky</p>
                  <p className="text-[10px] font-medium text-gray-400 mt-1">No issues detected</p>
                </div>
              ) : (
                filteredIssues.map(issue => (
                  <button
                    key={issue.issue_id}
                    onClick={() => setSelectedIssueId(issue.issue_id)}
                    className={`w-full text-left p-4 rounded-[24px] border transition-all ${selectedIssueId === issue.issue_id
                      ? 'bg-white border-indigo-500 shadow-2xl scale-[1.05] z-10'
                      : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm'
                      }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter ${issue.severity === 'critical' ? 'bg-red-50 text-red-600' :
                        issue.severity === 'warning' ? 'bg-orange-50 text-orange-600' :
                          issue.severity === 'resolved' ? 'bg-purple-50 text-purple-600' :
                            'bg-green-50 text-green-600'
                        }`}>
                        {issue.severity}
                      </div>
                      <span className="text-[10px] font-black text-gray-300">{issue.cell_ref}</span>
                    </div>
                    <h4 className="text-[11px] font-black text-black leading-tight mb-1">{issue.title}</h4>
                    <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed font-medium">
                      {issue.hover_summary}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Audit History / Recents (Bottom) */}
        <div className="p-6 border-t border-gray-50 bg-[#fafbfc]/50">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Recent Audits</p>
            <button onClick={onRunAgain} className="text-[10px] font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-tighter flex items-center gap-1">
              <RefreshCw size={10} />
              NEW
            </button>
          </div>

          <div className="space-y-2 max-h-[200px] overflow-y-auto scrollbar-hide">
            {JSON.parse(localStorage.getItem('recent_excel_audits') || '[]').map((audit: any) => (
              <div
                key={audit.id}
                onClick={() => onSelectAudit?.(audit.id)}
                className="p-3 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-all cursor-pointer active:scale-[0.98]"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-black tracking-tighter truncate w-32 uppercase">{audit.files.user}</span>
                  <span className="text-[9px] font-medium text-gray-400">{new Date(audit.time).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                  <ChevronDown size={12} className="text-gray-300 -rotate-90 group-hover:text-indigo-400 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN PANEL: Grid Viewer */}
      <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] overflow-hidden">
        {/* Top bar with breadcrumb-like context */}
        <div className="p-4 bg-white border-b border-[#e5e5e5] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400">
              <X size={18} />
            </button>
            <div className="flex flex-col">
              <h2 className="text-sm font-bold text-black flex items-center gap-2">
                {selectedSheet}
                <span className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px] text-gray-500">Excel Grid</span>
              </h2>
              <p className="text-[10px] text-gray-400">Viewing discrepancies between User File and Source</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[#ef4444]" />
              <span className="text-[11px] font-bold text-gray-600">Critical: <span className="text-black">{critical}</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[#f59e0b]" />
              <span className="text-[11px] font-bold text-gray-600">Warning: <span className="text-black">{warning}</span></span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[#22c55e]" />
              <span className="text-[11px] font-bold text-gray-600">Success: <span className="text-black">{success}</span></span>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-hidden">
          <div className="h-full shadow-2xl rounded-2xl overflow-hidden border border-[#e5e5e5]">
            <ExcelGridViewer
              sheetName={selectedSheet}
              issues={auditData.issues.filter(i => i.sheet_name === selectedSheet)}
              selectedCell={selectedIssueId ? auditData.issues.find(i => i.issue_id === selectedIssueId)?.cell_ref : undefined}
              onCellClick={(cell) => {
                const issue = auditData.issues.find(i => i.sheet_name === selectedSheet && i.cell_ref === cell);
                if (issue) setSelectedIssueId(issue.issue_id);
              }}
            />
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="p-4 bg-white border-t border-[#e5e5e5] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-600">U</div>
              <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">S</div>
            </div>
            <span className="text-[11px] text-gray-500 font-medium">Comparing 2 files</span>
          </div>
          <button
            onClick={onRunAgain}
            className="flex items-center gap-2 rounded-xl bg-black px-6 py-3 text-xs font-bold text-white transition-all hover:bg-gray-800 active:scale-95 shadow-lg"
          >
            <RefreshCw size={14} />
            Run Audit Again
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Issue Detail */}
      <IssueDetailPanel
        issue={selectedIssueDetail}
        onClose={() => setSelectedIssueId(null)}
        onResolve={handleResolve}
        onIgnore={handleIgnore}
        loading={loadingIssueDetail}
      />
    </div>
  );
}
