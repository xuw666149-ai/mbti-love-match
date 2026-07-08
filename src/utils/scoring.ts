import type { Answers, Dimension, DimensionScores, Question, ScoreResult } from '../types';

const dimensions: Dimension[] = ['emotion', 'communication', 'lifestyle', 'values', 'conflict'];

const weights: Record<Exclude<Dimension, 'conflict'>, number> = {
  emotion: 0.3,
  communication: 0.25,
  lifestyle: 0.25,
  values: 0.2
};

const clampScore = (score: number) => Math.max(0, Math.min(100, Math.round(score)));

export function calculateScores(questions: Question[], answers: Answers): ScoreResult {
  const grouped = dimensions.reduce<Record<Dimension, number[]>>(
    (acc, dimension) => ({ ...acc, [dimension]: [] }),
    {} as Record<Dimension, number[]>
  );

  questions.forEach((question) => {
    const score = answers[question.id];
    if (typeof score === 'number') {
      grouped[question.dimension].push(score * 10);
    }
  });

  const dimensionScores = dimensions.reduce((acc, dimension) => {
    const items = grouped[dimension];
    acc[dimension] = clampScore(items.length ? items.reduce((sum, item) => sum + item, 0) / items.length : 0);
    return acc;
  }, {} as DimensionScores);

  const totalScore = clampScore(
    dimensionScores.emotion * weights.emotion +
      dimensionScores.communication * weights.communication +
      dimensionScores.lifestyle * weights.lifestyle +
      dimensionScores.values * weights.values
  );

  if (totalScore >= 90) {
    return { totalScore, level: 'perfect', title: '灵魂契合型', dimensionScores };
  }

  if (totalScore >= 70) {
    return { totalScore, level: 'good', title: '高度适配型', dimensionScores };
  }

  if (totalScore >= 50) {
    return { totalScore, level: 'medium', title: '磨合成长型', dimensionScores };
  }

  return { totalScore, level: 'challenge', title: '挑战关系', dimensionScores };
}

export const dimensionLabels: Record<Dimension, string> = {
  emotion: 'Emotion',
  communication: 'Communication',
  lifestyle: 'Lifestyle',
  values: 'Values',
  conflict: 'Conflict'
};
