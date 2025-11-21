export type SimulationStep = 
  | 'idle' 
  | 'ingest' 
  | 'split' 
  | 'route' 
  | 'evaluate' 
  | 'aggregate' 
  | 'complete';

export interface Metric {
  id: number;
  name: string;
  category: 'Integrity' | 'Accuracy' | 'Structure' | 'Domain';
  definition: string;
  implementation: string;
}

export interface ReportSample {
  id: string;
  title: string;
  score: number;
  status: 'Pass' | 'Review' | 'Fail';
  flag: string;
  insight: string;
  details: {
    label: string;
    value: string;
    icon?: any;
  }[];
}