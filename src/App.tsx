import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { AgentCard } from './components/AgentCard';
import { SearchBar } from './components/SearchBar';
import { FinancialAuditDashboard } from './components/FinancialAuditDashboard';
import { TestAPIEndpoints } from './components/TestAPIEndpoints';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<'dashboard' | 'audit' | 'test-api'>('dashboard');

  const agents = [
    {
      id: 1,
      title: 'Automated Auditor',
      description: 'Compare your audit reports with ease',
      variant: 'purple' as const,
    },
    {
      id: 2,
      title: 'Report Summarizer',
      description: 'Summarize key findings from reports',
      variant: 'purple' as const,
    },
    {
      id: 3,
      title: 'Report Generator',
      description: 'Generate custom reports with AI',
      variant: 'blue' as const,
    },
    {
      id: 4,
      title: 'Agent 4',
      description: 'Compare your audit reports with ease',
      variant: 'purple' as const,
    },
    {
      id: 5,
      title: 'Agent 5',
      description: 'Summarize key findings from reports',
      variant: 'purple' as const,
    },
    {
      id: 6,
      title: 'Agent 6',
      description: 'Generate custom reports with AI',
      variant: 'blue' as const,
    },
  ];

  const filteredAgents = agents.filter(
    (agent) =>
      agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAgentClick = (agentTitle: string) => {
    console.log(`Opening ${agentTitle}...`);
    if (agentTitle === 'Automated Auditor') {
      setCurrentView('audit');
    }
    // You can add navigation or modal logic here
  };

  if (currentView === 'audit') {
    return <FinancialAuditDashboard onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'test-api') {
    return (
      <div className="flex h-screen w-screen overflow-hidden bg-white">
        <Sidebar onNavigate={setCurrentView} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-4 border-b border-[#e5e5e5] bg-white px-6 py-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <svg className="h-6 w-6 text-[#7c3aed]" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                </svg>
                <span className="text-lg font-semibold text-[#171717]">VectorShift</span>
              </div>
              <SearchBar onSearch={setSearchQuery} />
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-[#e5e5e5] bg-white px-4 py-2 text-sm font-medium text-[#171717] hover:bg-[#f5f5f5]">Publish</button>
              <button className="rounded-lg bg-[#7c3aed] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d28d9]">Share</button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <TestAPIEndpoints onBack={() => setCurrentView('dashboard')} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white">
      {/* Sidebar */}
      <Sidebar onNavigate={setCurrentView} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#e5e5e5] bg-white px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6 text-[#7c3aed]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
              </svg>
              <span className="text-lg font-semibold text-[#171717]">VectorShift</span>
            </div>
            <SearchBar onSearch={setSearchQuery} />
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-[#e5e5e5] bg-white px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#f5f5f5]">
              Publish
            </button>
            <button className="rounded-lg bg-[#7c3aed] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#6d28d9]">
              Share
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-white p-6">
          <div className="mx-auto max-w-[1200px]">
            {/* Page Title */}
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-black">Finance Agents</h1>
              <p className="mt-1 text-sm text-[#737373]">
                Select an agent to automate your financial workflows
              </p>
            </div>

            {/* Agent Cards Grid */}
            {filteredAgents.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredAgents.map((agent) => (
                  <AgentCard
                    key={agent.id}
                    title={agent.title}
                    description={agent.description}
                    variant={agent.variant}
                    onClick={() => handleAgentClick(agent.title)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f5f5f5]">
                  <svg
                    className="h-8 w-8 text-[#a3a3a3]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-medium text-black">No agents found</h3>
                <p className="text-sm text-[#737373]">
                  Try adjusting your search to find what you're looking for
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}