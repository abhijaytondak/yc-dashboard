import React, { useEffect, useRef } from 'react';
import { Severity } from '../types/audit';

interface ExcelGridViewerProps {
    sheetName: string;
    issues: Array<{
        cell_ref: string;
        severity: Severity;
        issue_id: string;
    }>;
    selectedCell?: string;
    onCellClick?: (cellRef: string) => void;
}

export function ExcelGridViewer({ sheetName, issues, selectedCell, onCellClick }: ExcelGridViewerProps) {
    const rows = Array.from({ length: 50 }, (_, i) => i + 1);
    const cols = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)); // A-Z

    const cellRefsWithIssues = issues.reduce((acc, issue) => {
        acc[issue.cell_ref] = issue;
        return acc;
    }, {} as Record<string, any>);

    const gridRef = useRef<HTMLDivElement>(null);
    const [hoveredCell, setHoveredCell] = React.useState<string | null>(null);

    useEffect(() => {
        if (selectedCell && gridRef.current) {
            const cellElement = gridRef.current.querySelector(`[data-cell="${selectedCell}"]`);
            if (cellElement) {
                cellElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
                cellElement.classList.add('pulse-highlight');
                setTimeout(() => {
                    cellElement.classList.remove('pulse-highlight');
                }, 2000);
            }
        }
    }, [selectedCell]);

    const getCellStyles = (cellRef: string) => {
        const issue = cellRefsWithIssues[cellRef];
        const isSelected = selectedCell === cellRef;

        let baseStyles = "border-[0.5px] border-[#2d2d2d] h-8 min-w-[120px] flex items-center px-2 text-[10px] font-mono transition-all cursor-pointer relative group ";

        if (issue) {
            if (issue.severity === 'critical') baseStyles += "bg-red-500/10 border-red-500 border-2 z-10 shadow-[0_0_15px_rgba(239,68,68,0.2)] ";
            if (issue.severity === 'warning') baseStyles += "bg-orange-500/10 border-orange-400 border-2 z-10 ";
            if (issue.severity === 'success') baseStyles += "bg-green-500/10 border-green-500 border-2 z-10 ";
            if (issue.severity === 'resolved') baseStyles += "bg-purple-500/10 border-purple-400 border-2 z-10 ";
        } else {
            baseStyles += "hover:bg-indigo-500/10 bg-[#1a1a1a] text-gray-600 ";
        }

        if (isSelected) baseStyles += "ring-4 ring-indigo-500/20 border-indigo-500 border-2 z-20 shadow-2xl ";

        return baseStyles;
    };

    return (
        <div className="flex flex-col h-full bg-[#1a1a1a] overflow-hidden border border-[#2d2d2d] rounded-3xl shadow-2xl">
            <div className="bg-[#2d2d2d] border-b border-[#4b4b4b] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                        <span className="text-white font-black text-[10px]">XLS</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black text-white">{sheetName}</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mt-1">Active Workbook Preview</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Critical</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Warning</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-purple-400" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Resolved</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#1a1a1a] custom-scrollbar" ref={gridRef}>
                <div className="inline-block min-w-full">
                    {/* Header Row */}
                    <div className="flex sticky top-0 bg-[#2d2d2d] z-30 shadow-xl">
                        <div className="w-12 h-10 border-r border-b border-[#4b4b4b] bg-black/20 flex items-center justify-center text-[10px] font-black text-gray-500 sticky left-0 z-40">ITEM</div>
                        {cols.map(col => (
                            <div key={col} className="min-w-[120px] h-10 border-r border-b border-[#4b4b4b] bg-black/20 flex items-center justify-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                {col}
                            </div>
                        ))}
                    </div>

                    {/* Data Rows */}
                    {rows.map(row => (
                        <div key={row} className="flex">
                            <div className="w-12 h-8 border-r border-b border-[#2d2d2d] bg-black/10 flex items-center justify-center text-[10px] font-black text-gray-500 sticky left-0 z-20">
                                {row}
                            </div>
                            {cols.map(col => {
                                const cellRef = `${col}${row}`;
                                const issue = cellRefsWithIssues[cellRef];
                                return (
                                    <div
                                        key={cellRef}
                                        data-cell={cellRef}
                                        className={getCellStyles(cellRef)}
                                        onClick={() => onCellClick?.(cellRef)}
                                        onMouseEnter={() => setHoveredCell(cellRef)}
                                        onMouseLeave={() => setHoveredCell(null)}
                                    >
                                        <span className={issue ? 'text-white' : ''}>{issue ? `VAL_${row}${col}` : `DATA_${row}${col}`}</span>
                                        {issue && (
                                            <>
                                                <div className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${issue.severity === 'critical' ? 'bg-red-500 animate-pulse' :
                                                        issue.severity === 'warning' ? 'bg-orange-400' :
                                                            issue.severity === 'resolved' ? 'bg-purple-500' :
                                                                'bg-green-500'
                                                    }`} />

                                                {/* Tooltip */}
                                                {hoveredCell === cellRef && (
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-4 bg-[#1a1a1a] border border-[#4b4b4b] text-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[100] pointer-events-none animate-in fade-in zoom-in-95 duration-200">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <div className={`w-2 h-2 rounded-full ${issue.severity === 'critical' ? 'bg-red-500' : 'bg-orange-500'
                                                                }`} />
                                                            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">{issue.severity} DISCREPANCY</p>
                                                        </div>
                                                        <p className="text-[11px] font-medium leading-relaxed text-gray-300">{issue.hover_summary || issue.title}</p>
                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#4b4b4b]" />
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .pulse-highlight {
                    animation: cell-pulse 1s ease-in-out infinite;
                }
                @keyframes cell-pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.02); opacity: 0.8; }
                }
            `}</style>
        </div>
    );
}

