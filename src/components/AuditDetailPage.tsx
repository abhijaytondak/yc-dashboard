import { useState, useEffect } from 'react';
import { ChevronRight, Upload, Clock, AlertCircle } from 'lucide-react';
import { FileCard } from './FileCard';
import { AuditProcessingState } from './AuditProcessingState';
import { AuditResultsView } from './AuditResultsView';
import { auditApi } from '../api/audit';
import { StageStep } from '../types/audit';

interface AuditDetailPageProps {
  onBack: () => void;
}

export function AuditDetailPage({ onBack }: AuditDetailPageProps) {
  const [yourFile, setYourFile] = useState<File | null>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [instruction, setInstruction] = useState('');

  const [isRunning, setIsRunning] = useState(false);
  const [auditId, setAuditId] = useState<string | null>(null);
  const [error, setError] = useState<string>('');

  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState('');
  const [stageSteps, setStageSteps] = useState<StageStep[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [lastUpdated, setLastUpdated] = useState<number>(Date.now());
  const [isComplete, setIsComplete] = useState(false);
  const [recentAudits, setRecentAudits] = useState<any[]>([]);

  // Load recent audits from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recent_excel_audits');
    if (saved) setRecentAudits(JSON.parse(saved));
  }, []);

  const saveAuditToHistory = (id: string, yourFileName: string, sourceFileName: string) => {
    const newAudit = {
      id,
      time: new Date().toISOString(),
      files: { user: yourFileName, source: sourceFileName },
      status: 'COMPLETED'
    };
    const updated = [newAudit, ...recentAudits].slice(0, 5);
    setRecentAudits(updated);
    localStorage.setItem('recent_excel_audits', JSON.stringify(updated));
  };

  // Status Polling
  useEffect(() => {
    let pollInterval: any;

    if (isRunning && auditId && !isComplete) {
      pollInterval = setInterval(async () => {
        try {
          const statusData = await auditApi.getStatus(auditId);

          if (JSON.stringify(statusData) !== JSON.stringify({
            progress, stage: currentStage, stage_steps: stageSteps, logs
          })) {
            setLastUpdated(Date.now());
          }

          setProgress(statusData.progress);
          setCurrentStage(statusData.stage);
          setStageSteps(statusData.stage_steps);
          setLogs(statusData.logs || []);

          if (statusData.status === 'COMPLETED') {
            setIsComplete(true);
            setIsRunning(false);
            saveAuditToHistory(auditId, yourFile?.name || 'User File', sourceFile?.name || 'Source File');
            clearInterval(pollInterval);
          } else if (statusData.status === 'FAILED') {
            setError(statusData.error || 'Audit failed');
            setIsRunning(false);
            clearInterval(pollInterval);
          }
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, 1000);
    }

    return () => clearInterval(pollInterval);
  }, [isRunning, auditId, isComplete]);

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

  const handleRunAudit = async () => {
    if (!yourFile || !sourceFile) {
      setError('Please provide both files to compare');
      return;
    }

    setIsRunning(true);
    setError('');
    setIsComplete(false);
    setProgress(0);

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
      console.error('Audit initialization error:', err);
      setError(err.message || 'Failed to initialize audit');
      setIsRunning(false);
    }
  };

  if (isComplete && auditId) {
    return (
      <AuditResultsView
        auditId={auditId}
        onRunAgain={() => {
          setIsComplete(false);
          setAuditId(null);
        }}
        onClose={onBack}
        onSelectAudit={setAuditId}
      />
    );
  }

  return (
    <div className="flex h-full relative bg-gray-50/50">
      {/* Processing State Overlay */}
      {isRunning && (
        <AuditProcessingState
          progress={progress}
          currentStep={currentStage}
          steps={stageSteps}
          logs={logs}
          lastUpdated={lastUpdated}
          onRetry={() => setAuditId(auditId)} // Triggers re-effect
          onRestart={() => {
            setIsRunning(false);
            setAuditId(null);
            handleRunAudit();
          }}
        />
      )}

      {/* Sidebar (Useful Recent Audits) */}
      <div className="w-[300px] border-r border-[#e5e5e5] bg-white p-6 shadow-sm flex flex-col">
        <h3 className="mb-6 text-xs font-black text-gray-400 uppercase tracking-widest">Excel Auditor</h3>

        <div className="flex-1 overflow-y-auto space-y-4">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Recent Audits</p>
          {recentAudits.length === 0 ? (
            <div className="p-4 rounded-2xl bg-gray-50 border border-dashed border-gray-200 text-center">
              <p className="text-[11px] text-gray-400 font-medium">No recent audits found</p>
            </div>
          ) : (
            recentAudits.map(audit => (
              <button
                key={audit.id}
                onClick={() => setAuditId(audit.id)}
                className="w-full p-4 rounded-2xl border border-gray-100 bg-white hover:border-indigo-400 hover:shadow-lg transition-all text-left group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded tracking-tighter uppercase">{audit.id.slice(0, 8)}</span>
                  <span className="text-[9px] text-gray-400 font-bold">{new Date(audit.time).toLocaleDateString()}</span>
                </div>
                <p className="text-xs font-bold text-gray-900 truncate mb-1">{audit.files.user}</p>
                <p className="text-[10px] text-gray-400 font-medium truncate">vs {audit.files.source}</p>
              </button>
            ))
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4">
          <h4 className="text-sm font-bold text-indigo-700 mb-1">Deterministic Engine</h4>
          <p className="text-[11px] text-indigo-600 leading-relaxed">
            Using local compute to compare cells, formulas, and formats with 100% accuracy.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <div className="px-8 py-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <button onClick={onBack} className="hover:text-black">Agents</button>
            <ChevronRight size={12} />
            <span className="text-black">Automated Excel Auditor</span>
          </div>

          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-black tracking-tight">Financial Diff Engine</h1>
            <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all">
              <Clock size={14} />
              Recent Audits
            </button>
          </div>
        </div>

        {/* Upload Form */}
        <div className="flex-1 overflow-y-auto px-8 pb-12">
          <div className="mx-auto max-w-[720px] bg-white rounded-[32px] border border-gray-100 p-10 shadow-xl shadow-gray-200/50">
            {error && (
              <div className="mb-8 flex items-start gap-4 rounded-2xl border border-red-100 bg-red-50 p-5">
                <AlertCircle size={20} className="shrink-0 text-red-500" />
                <div>
                  <p className="text-sm font-bold text-red-700">Error</p>
                  <p className="mt-1 text-xs text-red-600 leading-relaxed font-medium">{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-10">
              {/* 1. Target File */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-black text-white text-[10px] font-black">1</span>
                  <h2 className="text-sm font-black text-black uppercase tracking-widest">User File to Audit</h2>
                </div>
                {yourFile ? (
                  <FileCard file={yourFile} onRemove={() => setYourFile(null)} />
                ) : (
                  <label className="group cursor-pointer block">
                    <input type="file" accept=".xlsx,.xls" onChange={(e) => setYourFile(e.target.files?.[0] || null)} className="hidden" />
                    <div className="rounded-[24px] border-2 border-dashed border-gray-200 bg-gray-50/50 p-10 text-center transition-all group-hover:border-indigo-400 group-hover:bg-white group-hover:shadow-2xl group-hover:shadow-indigo-500/10">
                      <div className="flex flex-col items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-600/30 group-hover:scale-110 transition-transform">
                          <Upload size={24} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">Upload your target Excel</p>
                          <p className="text-[11px] text-gray-400 mt-1 font-medium">Supporting .xlsx and .xls formats</p>
                        </div>
                      </div>
                    </div>
                  </label>
                )}
              </section>

              {/* 2. Source File */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-[10px] font-black">2</span>
                  <h2 className="text-sm font-black text-black uppercase tracking-widest">Source of Truth</h2>
                </div>
                {sourceFile ? (
                  <FileCard file={sourceFile} onRemove={() => setSourceFile(null)} />
                ) : (
                  <label className="group cursor-pointer block">
                    <input type="file" accept=".xlsx,.xls" onChange={(e) => setSourceFile(e.target.files?.[0] || null)} className="hidden" />
                    <div className="rounded-[24px] border-2 border-dashed border-gray-200 bg-gray-50/50 p-10 text-center transition-all group-hover:border-indigo-400 group-hover:bg-white group-hover:shadow-2xl group-hover:shadow-indigo-500/10">
                      <div className="flex flex-col items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black shadow-xl shadow-black/10 group-hover:scale-110 transition-transform">
                          <Upload size={24} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">Upload source file</p>
                          <p className="text-[11px] text-gray-400 mt-1 font-medium">Master file to compare against</p>
                        </div>
                      </div>
                    </div>
                  </label>
                )}
              </section>

              {/* 3. Instructions */}
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-200 text-gray-600 text-[10px] font-black">3</span>
                  <h2 className="text-sm font-black text-black uppercase tracking-widest">Instructions</h2>
                </div>
                <textarea
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  placeholder="Define custom thresholds or focus areas..."
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-5 py-4 text-sm text-black placeholder:text-gray-400 focus:border-indigo-600 focus:bg-white focus:outline-none transition-all shadow-inner"
                  rows={3}
                />
              </section>

              <button
                onClick={handleRunAudit}
                disabled={!yourFile || !sourceFile || isRunning}
                className="w-full h-16 rounded-2xl bg-indigo-600 text-white font-black text-lg tracking-tight hover:bg-black active:scale-[0.98] transition-all disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed shadow-2xl shadow-indigo-600/20"
              >
                {isRunning ? 'Auditing...' : 'Start Comparison'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}