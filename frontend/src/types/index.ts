export type BiasSeverity = 'low' | 'medium' | 'high';

export type BiasType =
  | 'framing'
  | 'cherry_picking'
  | 'anchoring'
  | 'emotional_appeal'
  | 'confirmation_bias'
  | 'exaggeration';

export interface BiasItem {
  type: BiasType;
  label: string;
  severity: BiasSeverity;
  quote: string;
  explanation: string;
}

export interface AnalyzeResponse {
  overall_score: number;
  summary: string;
  biases: BiasItem[];
}

export interface AnalyzeRequest {
  text: string;
}
