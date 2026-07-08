export type Dimension = 'emotion' | 'communication' | 'lifestyle' | 'values' | 'conflict';

export interface Personality {
  type: string;
  name: string;
  description: string;
  loveNeeds: string[];
  conflicts: string[];
  keywords: string[];
}

export interface QuestionOption {
  text: string;
  score: number;
}

export interface Question {
  id: string;
  type: string;
  dimension: Dimension;
  question: string;
  options: QuestionOption[];
}

export type Answers = Record<string, number>;

export interface DimensionScores {
  emotion: number;
  communication: number;
  lifestyle: number;
  values: number;
  conflict: number;
}

export interface ScoreResult {
  totalScore: number;
  level: 'perfect' | 'good' | 'medium' | 'challenge';
  title: string;
  dimensionScores: DimensionScores;
}

export interface RelationshipAnalysis {
  relationshipType: string;
  dimensionInsights: Record<Dimension, string>;
  strengths: string[];
  weaknesses: string[];
  advice: string[];
}
