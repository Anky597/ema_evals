import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  BrainCircuit, 
  Calculator, 
  Scale, 
  ShieldCheck, 
  FileSpreadsheet, 
  Quote, 
  MessageSquare,
  Play,
  RotateCcw,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { SimulationStep } from '../types';

export const PipelineVisualizer: React.FC = () => {
  const [step, setStep] = useState<SimulationStep>('idle');
  const [score, setScore] = useState(0);

  const startSimulation = () => {
    if (step !== 'idle' && step !== 'complete') return;
    setStep('ingest');
    setScore(0);
  };

  const resetSimulation = () => {
    setStep('idle');
    setScore(0);
  };

  useEffect(() => {
    if (step === 'ingest') {
      setTimeout(() => setStep('split'), 1000);
    } else if (step === 'split') {
      setTimeout(() => setStep('route'), 1200);
    } else if (step === 'route') {
      setTimeout(() => setStep('evaluate'), 1200);
    } else if (step === 'evaluate') {
      setTimeout(() => setStep('aggregate'), 1500);
    } else if (step === 'aggregate') {
      setTimeout(() => setStep('complete'), 1500);
      // Animate score
      let current = 0;
      const interval = setInterval(() => {
        current += 5;
        if (current >= 95) {
          setScore(95);
          clearInterval(interval);
        } else {
          setScore(current);
        }
      }, 50);
    }
  }, [step]);

  // Helper for node styles based on active state
  const getNodeStyle = (activeSteps: SimulationStep[]) => {
    const isActive = activeSteps.includes(step) || step === 'complete';
    return `transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-95 grayscale'}`;
  };

  const getPulseStyle = (activeSteps: SimulationStep[]) => {
    return activeSteps.includes(step) ? 'animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75' : 'hidden';
  };

  // Chunk positioning logic
  const getChunkStyle = (chunkId: number) => {
    const base = "absolute transition-all duration-1000 ease-in-out z-30 bg-white border shadow-sm p-2 rounded-lg flex items-center gap-2 w-32 text-xs font-medium";
    
    if (step === 'idle' || step === 'ingest') {
      return `${base} top-20 left-1/2 -translate-x-1/2 opacity-0 scale-0`;
    }
    
    if (step === 'split') {
      // Fan out
      const offset = (chunkId - 2) * 15; // -15, 0, 15
      return `${base} top-32 left-[${50 + offset}%] -translate-x-1/2 opacity-100 scale-100`;
    }
    
    if (step === 'route') {
      // Converge to Router
      return `${base} top-48 left-1/2 -translate-x-1/2 opacity-100 scale-100`;
    }

    if (step === 'evaluate') {
        // Move to specific nodes
        let left = '50%';
        if (chunkId === 1) left = '20%';
        if (chunkId === 3) left = '80%';
        return `${base} top-80 left-[${left}] -translate-x-1/2 opacity-100 scale-100`;
    }

    if (step === 'aggregate' || step === 'complete') {
        // Converge to Report
        return `${base} top-[450px] left-1/2 -translate-x-1/2 opacity-0 scale-50`;
    }

    return base;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden relative">
      
      {/* Header / Controls */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Pipeline Simulation</span>
            <div className="flex gap-1 ml-2">
                <div className={`w-2 h-2 rounded-full transition-colors ${step === 'idle' ? 'bg-gray-300' : 'bg-green-500'}`}></div>
                <div className={`w-2 h-2 rounded-full transition-colors ${step === 'complete' ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
            </div>
        </div>
        
        <div className="flex gap-3">
            <button 
                onClick={resetSimulation} 
                disabled={step === 'idle'}
                className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-md disabled:opacity-30 transition-colors flex items-center gap-1"
            >
                <RotateCcw className="w-3 h-3" /> Reset
            </button>
            <button 
                onClick={startSimulation}
                disabled={step !== 'idle' && step !== 'complete'}
                className={`px-4 py-1.5 text-xs font-medium text-white rounded-md shadow-sm transition-all flex items-center gap-2
                    ${step === 'complete' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}
                    disabled:opacity-50 disabled:cursor-not-allowed
                `}
            >
                {step === 'idle' && <><Play className="w-3 h-3" /> Start Simulation</>}
                {(step !== 'idle' && step !== 'complete') && <><Loader2 className="w-3 h-3 animate-spin" /> Processing...</>}
                {step === 'complete' && <><CheckCircle className="w-3 h-3" /> Complete</>}
            </button>
        </div>
      </div>

      {/* Visualization Canvas */}
      <div className="relative h-[600px] w-full bg-slate-50/50">
        {/* Background Grid */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

        {/* --- Nodes --- */}

        {/* 1. Ingestion */}
        <div className={`absolute top-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center ${getNodeStyle(['ingest', 'split'])}`}>
             <div className="relative">
                <span className={getPulseStyle(['ingest'])}></span>
                <div className="w-16 h-20 bg-white border-2 border-gray-300 rounded-lg shadow-sm flex items-center justify-center relative">
                    <div className="absolute top-0 right-0 w-4 h-4 bg-gray-100 border-l border-b border-gray-300 rounded-bl"></div>
                    <FileText className="text-gray-400 w-8 h-8" />
                </div>
             </div>
            <span className="mt-2 text-xs font-bold text-gray-500">Raw Document</span>
        </div>

        {/* 2. Router */}
        <div className={`absolute top-48 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center ${getNodeStyle(['route'])}`}>
            <div className="relative">
                <span className={getPulseStyle(['route'])}></span>
                <div className="w-20 h-20 bg-indigo-50 border-2 border-indigo-200 rounded-full flex items-center justify-center shadow-lg text-indigo-600">
                    <BrainCircuit className="w-10 h-10" />
                </div>
            </div>
            <span className="mt-2 text-xs font-bold text-indigo-600">Routing Agent</span>
        </div>

        {/* 3. Evaluators */}
        {/* Math */}
        <div className={`absolute top-80 left-[20%] transform -translate-x-1/2 z-20 flex flex-col items-center ${getNodeStyle(['evaluate'])}`}>
             <div className="relative">
                <span className={getPulseStyle(['evaluate'])}></span>
                <div className="w-14 h-14 bg-orange-50 border-2 border-orange-200 rounded-xl flex items-center justify-center shadow-sm text-orange-600">
                    <Calculator className="w-6 h-6" />
                </div>
            </div>
            <span className="mt-2 text-xs font-bold text-gray-500">Numerical</span>
            {(step === 'aggregate' || step === 'complete') && (
                 <div className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded mt-1 font-bold animate-in fade-in zoom-in duration-300">Pass</div>
            )}
        </div>

        {/* Integrity */}
        <div className={`absolute top-80 left-[50%] transform -translate-x-1/2 z-20 flex flex-col items-center ${getNodeStyle(['evaluate'])}`}>
            <div className="relative">
                <span className={getPulseStyle(['evaluate'])}></span>
                <div className="w-14 h-14 bg-blue-50 border-2 border-blue-200 rounded-xl flex items-center justify-center shadow-sm text-blue-600">
                    <Scale className="w-6 h-6" />
                </div>
            </div>
            <span className="mt-2 text-xs font-bold text-gray-500">Integrity</span>
             {(step === 'aggregate' || step === 'complete') && (
                 <div className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded mt-1 font-bold animate-in fade-in zoom-in duration-300">Pass</div>
            )}
        </div>

        {/* Safety */}
        <div className={`absolute top-80 left-[80%] transform -translate-x-1/2 z-20 flex flex-col items-center ${getNodeStyle(['evaluate'])}`}>
            <div className="relative">
                <span className={getPulseStyle(['evaluate'])}></span>
                <div className="w-14 h-14 bg-purple-50 border-2 border-purple-200 rounded-xl flex items-center justify-center shadow-sm text-purple-600">
                    <ShieldCheck className="w-6 h-6" />
                </div>
            </div>
            <span className="mt-2 text-xs font-bold text-gray-500">Style & Safety</span>
             {(step === 'aggregate' || step === 'complete') && (
                 <div className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded mt-1 font-bold animate-in fade-in zoom-in duration-300">Flag</div>
            )}
        </div>

        {/* 4. Aggregator */}
        <div className={`absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center ${getNodeStyle(['aggregate', 'complete'])}`}>
            <div className="relative">
                 <span className={getPulseStyle(['aggregate'])}></span>
                <div className="w-32 h-24 bg-emerald-50 border-2 border-emerald-200 rounded-2xl flex flex-col items-center justify-center shadow-xl">
                    <span className="text-xs text-emerald-600 font-semibold uppercase tracking-wide">Quality Score</span>
                    <span className="text-3xl font-extrabold text-emerald-700 tabular-nums mt-1">{step === 'idle' ? '--' : score}</span>
                    <span className="text-[10px] text-emerald-500 font-medium">/ 100</span>
                </div>
            </div>
        </div>

        {/* --- Moving Chunks --- */}
        <div className={getChunkStyle(1)} style={{ left: step === 'split' ? '20%' : undefined }}>
            <div className="bg-orange-100 p-1 rounded"><FileSpreadsheet className="w-3 h-3 text-orange-600" /></div>
            <span className="text-gray-600">Table Data</span>
        </div>
        
        <div className={getChunkStyle(2)} style={{ left: step === 'split' ? '50%' : undefined }}>
            <div className="bg-blue-100 p-1 rounded"><Quote className="w-3 h-3 text-blue-600" /></div>
             <span className="text-gray-600">Citations</span>
        </div>

        <div className={getChunkStyle(3)} style={{ left: step === 'split' ? '80%' : undefined }}>
            <div className="bg-purple-100 p-1 rounded"><MessageSquare className="w-3 h-3 text-purple-600" /></div>
             <span className="text-gray-600">Tone/Style</span>
        </div>

        {/* Connectors (Simple SVG Lines for visual decoration) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-20">
            {/* Ingest to Router */}
            <path d="M 50% 120 L 50% 192" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
            {/* Router to Math */}
            <path d="M 50% 272 C 50% 300, 20% 250, 20% 320" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
             {/* Router to Faith */}
            <path d="M 50% 272 L 50% 320" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
             {/* Router to Safety */}
            <path d="M 50% 272 C 50% 300, 80% 250, 80% 320" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
             {/* Nodes to Aggregator */}
             <path d="M 20% 376 C 20% 450, 50% 400, 50% 510" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
             <path d="M 50% 376 L 50% 510" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
             <path d="M 80% 376 C 80% 450, 50% 400, 50% 510" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" />
        </svg>

      </div>
    </div>
  );
};