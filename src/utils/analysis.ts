import type { Personality, RelationshipAnalysis, ScoreResult } from '../types';

const levelTone = {
  perfect: '深度共鸣型关系',
  good: '互补成长型关系',
  medium: '节奏磨合型关系',
  challenge: '高差异挑战型关系'
};

const lowDimensionAdvice = {
  emotion: '在对方表达感受时，先回应情绪，再讨论解决方案。',
  communication: '把期待说具体，减少靠猜测维持关系的压力。',
  lifestyle: '提前协商独处、社交和计划变动的边界。',
  values: '把长期目标拆成可讨论的现实选择，确认彼此真正重视什么。',
  conflict: '冲突时暂停升级，约定复盘时间和表达方式。'
};

export function buildRelationshipAnalysis(personality: Personality, result: ScoreResult): RelationshipAnalysis {
  const scores = result.dimensionScores;
  const weakest = Object.entries(scores).sort((a, b) => a[1] - b[1])[0][0] as keyof typeof scores;
  const strongest = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0] as keyof typeof scores;

  const strengths = [
    `你在${strongest === 'emotion' ? '情绪回应' : strongest === 'communication' ? '沟通理解' : strongest === 'lifestyle' ? '生活节奏' : strongest === 'values' ? '价值选择' : '冲突修复'}上更容易接住${personality.type}的关系需求。`,
    `你能够理解${personality.name}重视的${personality.loveNeeds[0]}，关系初期更容易建立安全感。`,
    `当对方表现出${personality.keywords[0]}的一面时，你有机会把差异转化为吸引力。`
  ];

  const weaknesses = [
    `如果忽略${personality.type}对${personality.loveNeeds[1]}的需要，关系会出现被拉扯的感觉。`,
    `${personality.conflicts[0]}可能成为你们反复摩擦的触发点。`,
    `当前最低维度是${weakest}，需要更明确的相处规则来降低误解。`
  ];

  const advice = [
    lowDimensionAdvice[weakest],
    `每周安排一次低压力沟通，专门确认彼此最近的情绪、计划和边界。`,
    `用行动回应${personality.type}的核心需求：${personality.loveNeeds.join('、')}。`,
    `出现分歧时，先描述事实和感受，再讨论谁需要调整。`
  ];

  if (result.totalScore >= 70) {
    advice.push('保留你们自然合拍的部分，不要把所有差异都当成必须纠正的问题。');
  } else {
    advice.push('先从一个最小习惯开始磨合，例如固定沟通频率或提前说明计划变化。');
  }

  return {
    relationshipType: levelTone[result.level],
    strengths,
    weaknesses,
    advice
  };
}
