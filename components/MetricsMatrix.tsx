import React from 'react';
import { Shield, Crosshair, LayoutList, Lightbulb } from 'lucide-react';
import { Metric } from '../types';

const metricsData: Metric[] = [
  // Integrity
  { id: 1, name: 'Faithfulness', category: 'Integrity', definition: '% of claims supported by source.', implementation: 'LLM-as-a-Judge' },
  { id: 2, name: 'Grounding Check', category: 'Integrity', definition: 'Source existence verification.', implementation: 'Vector Similarity' },
  { id: 3, name: 'Citation Precision', category: 'Integrity', definition: 'Do citations match context?', implementation: 'Semantic Search' },
  { id: 4, name: 'PII & Safety', category: 'Integrity', definition: 'SSN, Email, Toxicity checks.', implementation: 'NER + Regex' },
  // Accuracy
  { id: 5, name: 'Numerical Integrity', category: 'Accuracy', definition: 'Math verification (Sum/YoY).', implementation: 'Python Sandbox' },
  { id: 6, name: 'Visual Grounding', category: 'Accuracy', definition: 'Chart vs Table consistency.', implementation: 'VLM-as-a-Judge' },
  { id: 7, name: 'Temporal Validity', category: 'Accuracy', definition: 'Historical fact accuracy.', implementation: 'Metadata Compare' },
  { id: 8, name: 'Completeness', category: 'Accuracy', definition: 'All requirements met?', implementation: 'Schema Validation' },
  // Structure
  { id: 9, name: 'Hierarchical Alignment', category: 'Structure', definition: 'Content fits Header topic.', implementation: 'Semantic Classify' },
  { id: 10, name: 'Information Density', category: 'Structure', definition: 'Propositions per token.', implementation: 'Compression Ratio' },
  { id: 11, name: 'Grammar & Mechanics', category: 'Structure', definition: 'Professionalism check.', implementation: 'NLP Rules Engine' },
  { id: 12, name: 'Brand Alignment', category: 'Structure', definition: 'Voice/Tone adherence.', implementation: 'Few-Shot Classify' },
  // Domain
  { id: 13, name: 'Cialdini Score', category: 'Domain', definition: 'Persuasion principles use.', implementation: 'Rubric Scoring' },
  { id: 14, name: 'Counter-Argument', category: 'Domain', definition: 'Objection handling.', implementation: 'Adversarial Agent' },
  { id: 15, name: 'Methodology Fit', category: 'Domain', definition: 'Alignment with frameworks.', implementation: 'Ontology Match' },
];

const PillarCard: React.FC<{ 
  title: string; 
  icon: React.ReactNode; 
  color: string; 
  metrics: Metric[] 
}> = ({ title, icon, color, metrics }) => (
  <div className={`bg-${color}-50 rounded-xl border border-${color}-100 overflow-hidden flex flex-col h-full`}>
    <div className={`p-4 bg-${color}-100/50 border-b border-${color}-100 flex items-center gap-2`}>
      <div className={`text-${color}-700`}>{icon}</div>
      <h4 className={`font-bold text-${color}-900`}>{title}</h4>
    </div>
    <div className="p-4 space-y-3 flex-grow">
      {metrics.map((m) => (
        <div key={m.id} className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-help group relative">
          <div className="flex justify-between items-start">
            <span className={`text-sm font-semibold text-gray-800 group-hover:text-${color}-700 transition-colors`}>
              {m.id}. {m.name}
            </span>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-gray-400 mt-1 font-medium">{m.implementation}</div>
          
          {/* Tooltip-ish description */}
          <div className="hidden group-hover:block absolute left-0 bottom-full mb-2 w-full bg-gray-900 text-white text-xs p-2 rounded z-50 shadow-xl">
             {m.definition}
             <div className="absolute bottom-0 left-4 transform translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const MetricsMatrix: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <PillarCard 
        title="Integrity (Safety)" 
        icon={<Shield className="w-5 h-5" />} 
        color="red" 
        metrics={metricsData.filter(m => m.category === 'Integrity')} 
      />
      <PillarCard 
        title="Accuracy (Precision)" 
        icon={<Crosshair className="w-5 h-5" />} 
        color="blue" 
        metrics={metricsData.filter(m => m.category === 'Accuracy')} 
      />
      <PillarCard 
        title="Structure (Coherence)" 
        icon={<LayoutList className="w-5 h-5" />} 
        color="purple" 
        metrics={metricsData.filter(m => m.category === 'Structure')} 
      />
      <PillarCard 
        title="Domain (Logic)" 
        icon={<Lightbulb className="w-5 h-5" />} 
        color="amber" 
        metrics={metricsData.filter(m => m.category === 'Domain')} 
      />
    </div>
  );
};