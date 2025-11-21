import React from 'react';
import { 
  FileText, 
  Search, 
  CalendarClock, 
  Layers, 
  Split, 
  ShieldAlert, 
  CheckCircle2,
  AlertTriangle,
  ArrowDown,
  ArrowRight
} from 'lucide-react';

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full p-6 md:p-10 bg-white rounded-2xl shadow-lg border border-gray-200">
        <div className="text-center mb-10">
            <h3 className="text-xl font-bold text-gray-900">Phase-Based Evaluation Flow</h3>
            <p className="text-gray-500 text-sm mt-2">High-level logic flow from ingestion to client delivery.</p>
        </div>

        <div className="flex flex-col items-center gap-8 relative">
            
            {/* Phase 1: Start */}
            <div className="flex flex-col items-center z-10">
                <div className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg shadow-sm flex items-center gap-2 text-gray-700 font-semibold">
                    <FileText className="w-5 h-5 text-blue-500" />
                    Raw Document
                </div>
                <ArrowDown className="w-5 h-5 text-gray-300 mt-2" />
            </div>

            {/* Phase 2: Segmentation */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                 <div className="md:col-span-3 flex justify-center">
                     <div className="px-6 py-3 bg-purple-50 border border-purple-200 text-purple-800 rounded-lg font-medium shadow-sm flex items-center gap-2">
                        <Split className="w-5 h-5" />
                        Structure & Time Parsing
                     </div>
                 </div>
                 
                 {/* Connecting Line Logic would go here in complex d3, doing simple grid layout */}
            </div>

            <ArrowDown className="w-5 h-5 text-gray-300" />

            {/* Phase 3: The Router */}
            <div className="relative z-10 group cursor-default">
                <div className="w-64 p-4 bg-indigo-600 text-white rounded-xl shadow-lg text-center transform transition hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <Layers className="w-6 h-6" />
                        <span className="font-bold text-lg">Master Routing Agent</span>
                    </div>
                    <p className="text-indigo-100 text-xs">Classifies chunks & delegates to specialized sub-agents</p>
                </div>
            </div>

            {/* Phase 4: Parallel Evaluation */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-4 z-10">
                {[
                    { icon: <CalendarClock />, label: 'Math Integrity', color: 'orange' },
                    { icon: <Search />, label: 'Faithfulness', color: 'blue' },
                    { icon: <ShieldAlert />, label: 'Safety Scan', color: 'red' },
                    { icon: <CheckCircle2 />, label: 'Logic Check', color: 'emerald' },
                ].map((item, idx) => (
                    <div key={idx} className={`flex flex-col items-center p-3 bg-${item.color}-50 border border-${item.color}-200 rounded-lg`}>
                        <div className={`text-${item.color}-600 mb-2`}>{item.icon}</div>
                        <span className={`text-xs font-bold text-${item.color}-900`}>{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="h-8 border-l-2 border-dashed border-gray-300"></div>

            {/* Phase 5: Decision */}
            <div className="flex gap-8 z-10">
                <div className="flex items-center gap-3 px-5 py-3 bg-green-50 border border-green-200 rounded-lg text-green-800">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-bold text-sm">Release (Go)</span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3 bg-red-50 border border-red-200 rounded-lg text-red-800">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-bold text-sm">Flag (No-Go)</span>
                </div>
            </div>

            {/* Background Connectors */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {/* Router to Evaluators */}
                <line x1="50%" y1="280" x2="15%" y2="380" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                <line x1="50%" y1="280" x2="40%" y2="380" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                <line x1="50%" y1="280" x2="60%" y2="380" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
                <line x1="50%" y1="280" x2="85%" y2="380" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />
            </svg>

        </div>
    </div>
  );
};