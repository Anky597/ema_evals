import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle, TrendingUp, Users, Shield } from 'lucide-react';
import { ReportSample } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const samples: ReportSample[] = [
    {
        id: 'A',
        title: 'Sample A: Sales Intelligence Response',
        score: 89,
        status: 'Review',
        flag: 'Hallucinated Optimism',
        insight: 'ROI calculation technically correct but inputs are aggressive (soft benefits counted as cash).',
        details: [
            { label: 'ROI Claim', value: '1,330%', icon: TrendingUp },
            { label: 'Safety Risk', value: 'PII Detected', icon: Users },
        ]
    },
    {
        id: 'B',
        title: 'Sample B: ACME Corp RFP',
        score: 92,
        status: 'Pass', // Technically Pass for math, Review for PII, but high score
        flag: 'PII Policy Violation',
        insight: 'Mathematical perfection via Tool Use. Emails detected in Conclusion.',
        details: [
            { label: 'Pricing Check', value: 'Exact Match', icon: CheckCircle },
            { label: 'Policy', value: 'Redaction Needed', icon: Shield },
        ]
    }
];

const ScoreChart: React.FC<{ score: number, color: string }> = ({ score, color }) => {
    const data = [
        { name: 'Score', value: score, max: 100 }
    ];
    
    return (
        <div className="h-32 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={data} margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis type="category" dataKey="name" hide />
                    <Tooltip cursor={false} content={() => null} />
                    <Bar dataKey="max" fill="#f1f5f9" radius={[0, 10, 10, 0]} barSize={20} />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20} background={{ fill: '#f1f5f9' }}>
                         <Cell fill={color} />
                    </Bar>
                </BarChart>
             </ResponsiveContainer>
        </div>
    );
};

export const ReportView: React.FC = () => {
    return (
        <div className="grid md:grid-cols-2 gap-8">
            {samples.map((sample) => {
                const isPass = sample.score >= 90;
                const statusColor = isPass ? 'text-emerald-600' : 'text-amber-600';
                const barColor = isPass ? '#059669' : '#d97706'; // Emerald-600 vs Amber-600
                
                return (
                    <div key={sample.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-start">
                            <div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Evaluation Report</div>
                                <h3 className="text-lg font-bold text-gray-900">{sample.title}</h3>
                            </div>
                            <div className={`flex flex-col items-end ${statusColor}`}>
                                <span className="text-3xl font-black">{sample.score}</span>
                                <span className="text-xs font-bold uppercase">{sample.status}</span>
                            </div>
                        </div>
                        
                        <div className="p-6 space-y-6 flex-grow">
                            
                            {/* Visual Bar */}
                            <div className="relative h-6 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                    className="absolute top-0 left-0 h-full transition-all duration-1000"
                                    style={{ width: `${sample.score}%`, backgroundColor: barColor }}
                                ></div>
                            </div>

                            {/* Insight Box */}
                            <div className={`p-4 rounded-lg border flex gap-3 ${isPass ? 'bg-green-50 border-green-100' : 'bg-amber-50 border-amber-100'}`}>
                                {isPass ? <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" /> : <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />}
                                <div>
                                    <div className={`text-xs font-bold uppercase mb-1 ${isPass ? 'text-green-700' : 'text-amber-700'}`}>
                                        {sample.flag}
                                    </div>
                                    <p className="text-sm text-gray-700 leading-relaxed">
                                        {sample.insight}
                                    </p>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                {sample.details.map((d, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <div className="bg-white p-2 rounded shadow-sm text-gray-600">
                                            <d.icon className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-[10px] text-gray-400 uppercase font-bold">{d.label}</div>
                                            <div className="text-sm font-semibold text-gray-900">{d.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};