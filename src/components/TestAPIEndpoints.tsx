import { useState } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface TestAPIEndpointsProps {
  onBack: () => void;
}

export function TestAPIEndpoints({ onBack }: TestAPIEndpointsProps) {
  const [auditId, setAuditId] = useState('');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-7e7b7057`;
  const baseUrl = 'http://localhost:8000';

  const testEndpoint = async (endpoint: string, method: string = 'GET', body?: any) => {
    setLoading(true);
    setResponse(null);

    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      };

      if (body) {
        options.body = JSON.stringify(body);
      }

      const res = await fetch(`${baseUrl}${endpoint}`, options);
      const data = await res.json();

      setResponse({
        status: res.status,
        data: data
      });

      // If creating audit, save the ID
      if (data.audit_id) {
        setAuditId(data.audit_id);
      }
    } catch (error: any) {
      setResponse({
        error: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🧪 API Endpoint Tester</h1>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm font-mono text-blue-900">
          <strong>Base URL:</strong> {baseUrl}
        </p>
        {auditId && (
          <p className="text-sm font-mono text-green-900 mt-2">
            <strong>Current Audit ID:</strong> {auditId}
          </p>
        )}
      </div>

      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-semibold">Test Endpoints:</h2>

        {/* Create Audit */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">1️⃣ POST /audits - Create Audit</h3>
          <button
            onClick={() => testEndpoint('/audits', 'POST', {
              user_file_url: 'https://example.com/deck.pptx',
              source_file_url: 'https://example.com/model.xlsx',
              instructions: 'Test audit'
            })}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Create Test Audit'}
          </button>
        </div>

        {/* Get Status */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">2️⃣ GET /audits/{'{audit_id}'}/status</h3>
          <input
            type="text"
            value={auditId}
            onChange={(e) => setAuditId(e.target.value)}
            placeholder="Enter audit ID"
            className="border px-3 py-2 rounded mr-2 w-64"
          />
          <button
            onClick={() => testEndpoint(`/audits/${auditId}/status`)}
            disabled={loading || !auditId}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Get Status'}
          </button>
        </div>

        {/* List Issues */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">3️⃣ GET /audits/{'{audit_id}'}/issues</h3>
          <button
            onClick={() => testEndpoint(`/audits/${auditId}/issues`)}
            disabled={loading || !auditId}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'List Issues'}
          </button>
        </div>

        {/* Resolve Issue */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">4️⃣ PATCH /audits/{'{audit_id}'}/issues/{'{issue_id}'}/resolve</h3>
          <input
            type="text"
            placeholder="Issue ID (e.g., issue_0)"
            className="border px-3 py-2 rounded mr-2 w-64"
            id="issue-id"
          />
          <button
            onClick={() => {
              const issueId = (document.getElementById('issue-id') as HTMLInputElement)?.value;
              testEndpoint(`/audits/${auditId}/issues/${issueId}/resolve`, 'PATCH', {
                resolved_by: 'Test User'
              });
            }}
            disabled={loading || !auditId}
            className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Resolve Issue'}
          </button>
        </div>

        {/* Ignore Issue */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">5️⃣ PATCH /audits/{'{audit_id}'}/issues/{'{issue_id}'}/ignore</h3>
          <input
            type="text"
            placeholder="Issue ID (e.g., issue_0)"
            className="border px-3 py-2 rounded mr-2 w-64"
            id="ignore-issue-id"
          />
          <button
            onClick={() => {
              const issueId = (document.getElementById('ignore-issue-id') as HTMLInputElement)?.value;
              testEndpoint(`/audits/${auditId}/issues/${issueId}/ignore`, 'PATCH');
            }}
            disabled={loading || !auditId}
            className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Ignore Issue'}
          </button>
        </div>

        {/* Rerun Audit */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">6️⃣ POST /audits/{'{audit_id}'}/rerun</h3>
          <button
            onClick={() => testEndpoint(`/audits/${auditId}/rerun`, 'POST', {
              instructions: 'Rerun with updated instructions'
            })}
            disabled={loading || !auditId}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? 'Testing...' : 'Rerun Audit'}
          </button>
        </div>
      </div>

      {/* Response Display */}
      {response && (
        <div className="border rounded-lg p-4 bg-gray-50">
          <h3 className="font-semibold mb-2">📋 Response:</h3>
          <pre className="bg-white p-4 rounded border overflow-auto max-h-96 text-xs">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}

      {loading && (
        <div className="text-center py-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Testing endpoint...</p>
        </div>
      )}

      <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
        <h3 className="font-semibold text-green-900 mb-2">✅ Python Backend Configured</h3>
        <p className="text-sm text-green-800">
          The frontend is now configured to use the local Python backend at: <code className="bg-green-100 px-2 py-1 rounded">{baseUrl}</code>
        </p>
        <p className="text-sm text-green-800 mt-2">
          Make sure your FastAPI server is running: <code>cd src/python-backend && uvicorn main:app --reload</code>
        </p>
      </div>

      <button
        onClick={onBack}
        className="mt-8 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
      >
        Back
      </button>
    </div>
  );
}