import { StageStep } from '../types/audit';
import svgPaths from '../imports/svg-122u5olvjj';
import { AlertCircle } from 'lucide-react';

interface AuditProcessingStateProps {
  progress: number; // 0-1
  currentStep: string;
  steps: StageStep[];
  logs?: string[];
  lastUpdated?: number;
  onRetry?: () => void;
  onRestart?: () => void;
}

function NoniconsLoading() {
  return (
    <div className="relative shrink-0 size-[16px] animate-spin" data-name="nonicons:loading-16">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_12_3249)" id="nonicons:loading-16">
          <path clipRule="evenodd" d={svgPaths.p196b4d72} fill="black" fillRule="evenodd" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_12_3249">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconParkSolidCheckOne() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <div className="absolute inset-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d="M0 0H20V20H0V0Z" fill="#50B305" />
          <g className="absolute inset-[8.33%]">
            <path d={svgPaths.p3cf89380} fill="white" stroke="white" strokeLinejoin="round" strokeWidth="1.66667" />
            <path d={svgPaths.p522c750} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function AuditProcessingState({ progress, currentStep, steps, logs = [], lastUpdated, onRetry, onRestart }: AuditProcessingStateProps) {
  const displayProgress = Math.round(progress * 100);
  const secondsSinceLastUpdate = lastUpdated ? Math.floor((Date.now() - lastUpdated) / 1000) : 0;
  const isStuck = secondsSinceLastUpdate > 15;

  return (
    <div className="absolute inset-0 bg-white/95 backdrop-blur-md flex items-center justify-center z-[100] p-8">
      <div className="flex flex-col gap-8 items-center w-full max-w-4xl">

        {/* Main Status Card */}
        <div className="w-full bg-white rounded-[40px] border border-gray-100 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.1)] p-12 flex flex-col items-center">

          {/* Progress Circle or Bar */}
          <div className="relative mb-8">
            <div className="flex flex-col items-center">
              <span className="text-6xl font-black text-black tracking-tighter">{displayProgress}%</span>
              <div className="flex items-center gap-2 mt-2 px-3 py-1 bg-indigo-50 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{currentStep}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md bg-gray-100 h-3 rounded-full overflow-hidden relative mb-4">
            <div
              className="absolute h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${displayProgress}%` }}
            />
          </div>

          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span>Last update: {secondsSinceLastUpdate}s ago</span>
            {isStuck && (
              <div className="flex items-center gap-2">
                <span className="text-red-500 flex items-center gap-1">
                  <AlertCircle size={10} />
                  Taking longer than usual
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Audit Console: Two Column Logs + Steps */}
        <div className="grid grid-cols-5 gap-8 w-full">
          {/* Steps Column */}
          <div className="col-span-2 space-y-3">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Pipeline Stages</h3>
            {steps.map((step, index) => {
              const isProcessing = !step.done && (index === 0 || steps[index - 1].done);
              return (
                <div key={index} className={`flex items-center gap-3 p-4 rounded-3xl border transition-all ${step.done ? 'bg-green-50/50 border-green-100 opacity-80' :
                    isProcessing ? 'bg-white border-indigo-200 shadow-xl scale-[1.02] z-10' :
                      'bg-gray-50/50 border-transparent opacity-40'
                  }`}>
                  {step.done ? <IconParkSolidCheckOne /> :
                    isProcessing ? <NoniconsLoading /> :
                      <div className="size-2 rounded-full bg-gray-300 ml-1.5" />}
                  <span className={`text-xs font-black ${step.done ? 'text-green-700' : isProcessing ? 'text-black' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Live Logs Column */}
          <div className="col-span-3">
            <div className="bg-black rounded-[32px] p-8 h-[240px] flex flex-col font-mono shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Live Audit Console</span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide">
                {logs.length === 0 ? (
                  <p className="text-gray-600 text-[11px]">Waiting for engine logs...</p>
                ) : (
                  logs.slice(-10).map((log, i) => (
                    <div key={i} className="flex gap-3 text-[11px]">
                      <span className="text-gray-600 shrink-0">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                      <span className="text-gray-300 leading-relaxed font-medium">{log}</span>
                    </div>
                  ))
                )}
                <div className="flex gap-3 text-[11px] animate-pulse">
                  <span className="text-indigo-500 shrink-0">&gt;</span>
                  <span className="text-indigo-400">Processing...</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar for Stuck/Fail */}
        {(isStuck || displayProgress === 0) && (
          <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button onClick={onRetry} className="px-6 py-3 rounded-2xl bg-white border border-gray-200 text-[11px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all shadow-lg text-black">
              Retry Status
            </button>
            <button onClick={onRestart} className="px-6 py-3 rounded-2xl bg-black text-white text-[11px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl">
              Restart Audit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
