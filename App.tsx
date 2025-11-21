import React, { useState } from 'react';
import { Activity, Info, Download, ExternalLink } from 'lucide-react';
import { PipelineVisualizer } from './components/PipelineVisualizer';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { MetricsMatrix } from './components/MetricsMatrix';
import { ReportView } from './components/ReportView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visual' | 'metrics' | 'reports'>('visual');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      
      {/* Sticky Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg shadow-blue-200">
              <Activity className="w-5 h-5" />
            </div>
            <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">Ema Evaluation</h1>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">Architecture Overview</p>
            </div>
          </div>
          
          <nav className="hidden md:flex gap-1 bg-slate-100 p-1 rounded-lg">
            {['visual', 'metrics', 'reports'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                        activeTab === tab 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
             <div className="hidden sm:flex flex-col items-end">
                 <span className="text-xs font-semibold text-slate-900">Aniket Nikam</span>
                 <span className="text-[10px] text-slate-500">Evaluator</span>
             </div>
             <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md">
                 AN
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                The "Divide, Route, & Conquer" <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Evaluation Pipeline</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Evaluating 200-page documents requires surgical precision. We split complex files, route chunks to specialized agents, and aggregate rigorous 15-point metrics into actionable insights.
            </p>
        </section>

        {/* Interactive Pipeline Visualizer */}
        <section id="visual" className={`${activeTab === 'visual' ? 'block' : 'hidden md:block'}`}>
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h3 className="text-xl font-bold text-slate-900">Live Simulation</h3>
                    <p className="text-slate-500 text-sm">Watch the document flow through the Routing Agent to specialized evaluators.</p>
                </div>
            </div>
            <PipelineVisualizer />
        </section>
        
        {/* Strategy & Architecture - Split Layout */}
        <section className="grid lg:grid-cols-2 gap-8 items-start">
             {/* Textual Strategy */}
             <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 h-full">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold mb-6">
                    <Info className="w-3 h-3" /> Core Strategy
                </div>
                <h3 className="text-2xl font-bold mb-6">Solving the Context Window Problem</h3>
                
                <div className="space-y-8">
                    <div className="relative pl-6 border-l-2 border-blue-100">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">1. Context-Aware Segmentation</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            We don't just chop text. <strong className="text-slate-800">RFPs</strong> are parsed by "Q&A Pairs" to preserve intent. <strong className="text-slate-800">Sales Reports</strong> are parsed by time horizon (History vs. Forecast) to apply different fact-checking rigors.
                        </p>
                    </div>

                    <div className="relative pl-6 border-l-2 border-indigo-100">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-indigo-500 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">2. The Master Routing Agent</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Not every paragraph needs an expensive check. The Router detects tables ($/%) and sends them to a <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">Python Sandbox</code>. Citations go to Vector Search. This optimizes cost and latency.
                        </p>
                    </div>

                    <div className="relative pl-6 border-l-2 border-emerald-100">
                         <div className="absolute -left-[9px] top-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-white shadow-sm"></div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">3. Global Skeleton Check</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            To prevent "Context Drift" (Page 5 contradicting Page 150), we extract a lightweight skeleton of headers and summaries to check coherence without reloading the full 100k tokens.
                        </p>
                    </div>
                </div>
             </div>

             {/* Visual Architecture Flow */}
             <ArchitectureDiagram />
        </section>

        {/* Metrics Matrix */}
        <section id="metrics" className={`${activeTab === 'metrics' || activeTab === 'visual' ? 'block' : 'hidden'}`}>
             <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold text-slate-900">The 15-Point Metric Framework</h3>
                <p className="text-slate-500 max-w-2xl mx-auto mt-2">We define quality across four pillars. "Integrity" is a gatekeeper; failure there stops the release.</p>
            </div>
            <MetricsMatrix />
        </section>

        {/* Sample Reports */}
        <section id="reports" className={`pb-20 ${activeTab === 'reports' || activeTab === 'visual' ? 'block' : 'hidden'}`}>
             <div className="mb-8 flex items-center justify-between">
                <div>
                    <h3 className="text-2xl font-bold text-slate-900">Evaluation Outcomes</h3>
                    <p className="text-slate-500 mt-1">Real-world samples showing how metrics translate to engineering tickets.</p>
                </div>
                <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition text-sm font-medium">
                    <Download className="w-4 h-4" /> Export Full PDF
                </button>
            </div>
            <ReportView />
        </section>

      </main>
    </div>
  );
};

export default App;