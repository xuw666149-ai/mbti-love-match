import type { Dimension, Personality, RelationshipAnalysis, ScoreResult } from '../types';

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

const dimensionNames: Record<Dimension, string> = {
  emotion: '情绪回应',
  communication: '沟通方式',
  lifestyle: '生活节奏',
  values: '价值观',
  conflict: '冲突处理'
};

const scoreTone = (score: number) => {
  if (score >= 85) return '高度契合';
  if (score >= 70) return '稳定适配';
  if (score >= 55) return '需要磨合';
  return '明显挑战';
};

const dimensionAction: Record<Dimension, string> = {
  emotion: '建议多用具体语言回应TA的感受，让对方知道自己被看见。',
  communication: '建议把期待说清楚，少用冷处理或反复试探。',
  lifestyle: '建议提前协商计划变化、社交频率和个人空间。',
  values: '建议定期讨论长期选择，确认你们对关系方向的理解一致。',
  conflict: '建议争执后主动复盘，把问题从情绪对抗拉回共同解决。'
};

const dimensionContext: Record<Dimension, (personality: Personality) => string> = {
  emotion: (personality) => `${personality.type}在亲密关系里需要${personality.loveNeeds[0]}，这决定了TA是否愿意持续敞开自己。`,
  communication: (personality) => `${personality.name}更适合清楚、真诚、不过度拉扯的沟通方式。`,
  lifestyle: (personality) => `生活节奏上，${personality.type}会在${personality.loveNeeds[1]}被尊重时更稳定地投入关系。`,
  values: (personality) => `价值层面，TA会观察你是否愿意理解${personality.loveNeeds[2]}，而不是只停留在短期吸引。`,
  conflict: (personality) => `冲突中，${personality.conflicts[0]}容易触发TA的防御，需要更温和的修复方式。`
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
    dimensionInsights: Object.entries(scores).reduce(
      (acc, [dimension, score]) => {
        const key = dimension as Dimension;
        acc[key] = `${dimensionNames[key]}：${scoreTone(score)}。${dimensionContext[key](personality)}${dimensionAction[key]}`;
        return acc;
      },
      {} as Record<Dimension, string>
    ),
    strengths,
    weaknesses,
    advice
  };
}
