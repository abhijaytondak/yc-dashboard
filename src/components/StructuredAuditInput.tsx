import { useState } from 'react';
import { FileJson, Plus, Trash2, Code } from 'lucide-react';

interface ComparisonUnit {
  unit_id: string;
  metric_name: string;
  target_data: {
    value: number;
    sheet_name: string;
    cell_reference: string;
    context_text: string;
  };
  source_data: {
    value: number;
    file_name: string;
    sheet_name: string;
    cell_reference: string;
  };
  tolerance: number;
}

interface StructuredAuditInputProps {
  onSubmit: (auditRequest: { comparison_units: ComparisonUnit[] }) => void;
  isRunning: boolean;
}

export function StructuredAuditInput({ onSubmit, isRunning }: StructuredAuditInputProps) {
  const [mode, setMode] = useState<'json' | 'visual'>('json');
  const [jsonInput, setJsonInput] = useState(`{
  "audit_request": {
    "comparison_units": [
      {
        "unit_id": "CU_001",
        "metric_name": "Net Revenue Q4",
        "target_data": {
          "value": 1250000,
          "sheet_name": "Revenue_Summary",
          "cell_reference": "F12",
          "context_text": "Our Net Revenue for Q4 reached $1.25M."
        },
        "source_data": {
          "value": 1150000,
          "file_name": "Financial_Model_v2.xlsx",
          "sheet_name": "P&L_Actuals",
          "cell_reference": "G42"
        },
        "tolerance": 0.01
      }
    ]
  }
}`);
  const [comparisonUnits, setComparisonUnits] = useState<ComparisonUnit[]>([]);
  const [error, setError] = useState('');

  const handleJsonSubmit = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!parsed.audit_request || !parsed.audit_request.comparison_units) {
        throw new Error('Invalid JSON structure. Must contain audit_request.comparison_units');
      }
      setError('');
      onSubmit(parsed.audit_request);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const addComparisonUnit = () => {
    const newUnit: ComparisonUnit = {
      unit_id: `CU_${String(comparisonUnits.length + 1).padStart(3, '0')}`,
      metric_name: '',
      target_data: {
        value: 0,
        sheet_name: '',
        cell_reference: '',
        context_text: '',
      },
      source_data: {
        value: 0,
        file_name: '',
        sheet_name: '',
        cell_reference: '',
      },
      tolerance: 0.01,
    };
    setComparisonUnits([...comparisonUnits, newUnit]);
  };

  const removeComparisonUnit = (index: number) => {
    setComparisonUnits(comparisonUnits.filter((_, i) => i !== index));
  };

  const updateComparisonUnit = (index: number, field: string, value: any) => {
    const updated = [...comparisonUnits];
    const keys = field.split('.');
    let obj: any = updated[index];
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (key === 'deck_data') { // Legacy mapping support
        obj = obj['target_data'];
      } else {
        obj = obj[key];
      }
    }
    const lastKey = keys[keys.length - 1];
    obj[lastKey] = value;
    setComparisonUnits(updated);
  };

  const handleVisualSubmit = () => {
    if (comparisonUnits.length === 0) {
      setError('Please add at least one comparison unit');
      return;
    }
    setError('');
    onSubmit({ comparison_units: comparisonUnits });
  };

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-gray-200/40">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-xl">
            <FileJson size={20} className="text-indigo-600" />
          </div>
          <h3 className="text-base font-black text-black tracking-tight">Structured Audit Data</h3>
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-gray-100 p-1">
          <button
            onClick={() => setMode('json')}
            className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${mode === 'json'
                ? 'bg-white text-indigo-600 shadow-lg'
                : 'text-gray-500 hover:text-black'
              }`}
          >
            JSON
          </button>
          <button
            onClick={() => setMode('visual')}
            className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${mode === 'visual'
                ? 'bg-white text-indigo-600 shadow-lg'
                : 'text-gray-500 hover:text-black'
              }`}
          >
            Visual Builder
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4">
          <p className="text-xs font-bold text-red-600 leading-relaxed">{error}</p>
        </div>
      )}

      {mode === 'json' ? (
        <div className="space-y-4">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Input Schema</p>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="w-full rounded-2xl border border-gray-100 bg-gray-50/50 p-6 font-mono text-[11px] text-gray-700 focus:border-indigo-600 focus:bg-white focus:outline-none transition-all shadow-inner"
            rows={12}
            placeholder="Paste comparison units JSON..."
          />
          <button
            onClick={handleJsonSubmit}
            disabled={isRunning}
            className="w-full h-14 rounded-2xl bg-indigo-600 text-white font-bold text-sm tracking-tight hover:bg-black transition-all shadow-xl shadow-indigo-600/10 disabled:bg-gray-100"
          >
            {isRunning ? 'Auditing...' : 'Run Structured Audit'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4">
            {comparisonUnits.map((unit, index) => (
              <div key={index} className="rounded-2xl border border-gray-100 bg-gray-50/30 p-6 relative group">
                <button
                  onClick={() => removeComparisonUnit(index)}
                  className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 size={16} />
                </button>

                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="mb-1.5 block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Metric Name</label>
                    <input
                      type="text"
                      value={unit.metric_name}
                      onChange={(e) => updateComparisonUnit(index, 'metric_name', e.target.value)}
                      className="w-full rounded-xl border border-gray-100 bg-white px-4 py-2.5 text-sm font-bold text-black focus:border-indigo-600 focus:outline-none shadow-sm"
                      placeholder="e.g., EBITDA Margin"
                    />
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-gray-100">
                    <p className="mb-3 text-[10px] font-black text-indigo-600 uppercase tracking-widest">Target Data</p>
                    <div className="space-y-3">
                      <input
                        type="number"
                        value={unit.target_data.value}
                        onChange={(e) => updateComparisonUnit(index, 'target_data.value', parseFloat(e.target.value) || 0)}
                        className="w-full rounded-lg border border-gray-50 bg-gray-50/50 px-3 py-2 text-xs font-bold"
                        placeholder="Value"
                      />
                      <input
                        type="text"
                        value={unit.target_data.sheet_name}
                        onChange={(e) => updateComparisonUnit(index, 'target_data.sheet_name', e.target.value)}
                        className="w-full rounded-lg border border-gray-50 bg-gray-50/50 px-3 py-2 text-xs font-bold"
                        placeholder="Sheet"
                      />
                      <input
                        type="text"
                        value={unit.target_data.cell_reference}
                        onChange={(e) => updateComparisonUnit(index, 'target_data.cell_reference', e.target.value)}
                        className="w-full rounded-lg border border-gray-50 bg-gray-50/50 px-3 py-2 text-xs font-bold"
                        placeholder="Cell Ref (e.g. A1)"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-gray-100">
                    <p className="mb-3 text-[10px] font-black text-black uppercase tracking-widest">Source Data</p>
                    <div className="space-y-3">
                      <input
                        type="number"
                        value={unit.source_data.value}
                        onChange={(e) => updateComparisonUnit(index, 'source_data.value', parseFloat(e.target.value) || 0)}
                        className="w-full rounded-lg border border-gray-50 bg-gray-50/50 px-3 py-2 text-xs font-bold"
                        placeholder="Value"
                      />
                      <input
                        type="text"
                        value={unit.source_data.sheet_name}
                        onChange={(e) => updateComparisonUnit(index, 'source_data.sheet_name', e.target.value)}
                        className="w-full rounded-lg border border-gray-50 bg-gray-50/50 px-3 py-2 text-xs font-bold"
                        placeholder="Sheet"
                      />
                      <input
                        type="text"
                        value={unit.source_data.cell_reference}
                        onChange={(e) => updateComparisonUnit(index, 'source_data.cell_reference', e.target.value)}
                        className="w-full rounded-lg border border-gray-50 bg-gray-50/50 px-3 py-2 text-xs font-bold"
                        placeholder="Cell Ref (e.g. B12)"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addComparisonUnit}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 px-6 py-4 text-sm font-bold text-indigo-600 hover:border-indigo-400 hover:bg-white transition-all group"
          >
            <Plus size={18} className="group-hover:rotate-90 transition-transform" />
            Add Row
          </button>

          <button
            onClick={handleVisualSubmit}
            disabled={isRunning || comparisonUnits.length === 0}
            className="w-full h-14 rounded-2xl bg-indigo-600 text-white font-bold text-sm tracking-tight hover:bg-black transition-all shadow-xl shadow-indigo-600/10"
          >
            {isRunning ? 'Auditing...' : 'Run Audit'}
          </button>
        </div>
      )}
    </div>
  );
}
