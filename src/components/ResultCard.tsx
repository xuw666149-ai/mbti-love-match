import {
  AlertTriangle,
  CheckCircle2,
  Download,
  HeartHandshake,
  Lightbulb,
  MessageCircleHeart,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import type { Dimension, Personality, RelationshipAnalysis, ScoreResult } from '../types';
import { dimensionLabels } from '../utils/scoring';
import ScoreRadar from './ScoreRadar';

interface Props {
  personality: Personality;
  result: ScoreResult;
  analysis: RelationshipAnalysis;
  onShare: () => void;
  onRestart: () => void;
}

export default function ResultCard({ personality, result, analysis, onShare, onRestart }: Props) {
  const dimensionOrder: Dimension[] = ['emotion', 'communication', 'lifestyle', 'values', 'conflict'];

  return (
    <div className="space-y-6">
      <section className="glass-panel overflow-hidden rounded-lg shadow-glow">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 md:p-9">
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm font-black text-rose shadow-sm">
              <HeartHandshake size={18} />
              MBTI Love Match Report
            </div>
            <h1 className="text-4xl font-black leading-tight text-ink md:text-6xl">{personality.type} + 你</h1>
            <div className="mt-4 text-2xl font-black text-brand md:text-3xl">{analysis.relationshipType}</div>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              这份结果衡量的不是你属于哪种人格，而是你的关系模式与 {personality.type}
              在恋爱中的核心需求是否匹配。
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {personality.loveNeeds.map((need) => (
                <div key={need} className="rounded-lg bg-white/78 p-4 shadow-sm">
                  <div className="text-xs font-bold uppercase text-slate-400">Love Need</div>
                  <div className="mt-1 font-black text-ink">{need}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-violet-600 to-pink-500 p-6 text-white md:p-9">
            <div className="text-sm font-bold uppercase tracking-[0.26em] text-white/78">匹配指数</div>
            <div className="mt-4 text-7xl font-black md:text-8xl">{result.totalScore}%</div>
            <div className="mt-3 inline-flex rounded-lg bg-white/18 px-4 py-2 text-lg font-black">{result.title}</div>
            <p className="mt-6 text-sm leading-6 text-white/84">
              适合分享到社交平台的核心结论：你和 {personality.type} 更接近
              <span className="font-black text-white"> {analysis.relationshipType}</span>。
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="glass-panel rounded-lg p-6 shadow-sm md:p-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.24em] text-rose">Compatibility Radar</div>
              <h2 className="mt-2 text-2xl font-black text-ink">五维匹配轮廓</h2>
            </div>
            <Sparkles className="text-brand" size={28} />
          </div>
          <ScoreRadar scores={result.dimensionScores} />
        </section>

        <section className="glass-panel rounded-lg p-6 shadow-sm md:p-8">
          <h2 className="mb-5 flex items-center gap-2 text-2xl font-black text-ink">
            <MessageCircleHeart className="text-rose" /> 五维文字分析
          </h2>
          <div className="space-y-3">
            {dimensionOrder.map((dimension) => (
              <div key={dimension} className="rounded-lg bg-white/78 p-4 shadow-sm">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-black text-ink">{dimensionLabels[dimension]}</span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-black text-brand">
                    {result.dimensionScores[dimension]}%
                  </span>
                </div>
                <p className="text-sm leading-6 text-slate-600">{analysis.dimensionInsights[dimension]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="glass-panel rounded-lg p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-ink">
            <CheckCircle2 className="text-emerald-500" /> 优势分析
          </h2>
          <ul className="space-y-3">
            {analysis.strengths.map((item) => (
              <li key={item} className="rounded-lg bg-white/74 p-4 text-sm leading-6 text-slate-700">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-lg p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-ink">
            <AlertTriangle className="text-amber-500" /> 潜在挑战
          </h2>
          <ul className="space-y-3">
            {analysis.weaknesses.map((item) => (
              <li key={item} className="rounded-lg bg-white/74 p-4 text-sm leading-6 text-slate-700">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-lg p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-ink">
            <Lightbulb className="text-brand" /> 相处建议
          </h2>
          <ul className="space-y-3">
            {analysis.advice.map((item) => (
              <li key={item} className="rounded-lg bg-white/74 p-4 text-sm leading-6 text-slate-700">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div
          id="share-card"
          className="relative overflow-hidden rounded-lg bg-[#fbf8ff] p-6 shadow-glow"
          style={{ width: '420px', maxWidth: '100%' }}
        >
          <div className="absolute right-0 top-0 h-28 w-28 bg-pink-200/70 blur-2xl" />
          <div className="absolute bottom-0 left-0 h-28 w-28 bg-violet-200/80 blur-2xl" />
          <div className="relative rounded-lg border border-white/80 bg-white/82 p-6">
            <div className="text-sm font-black uppercase tracking-[0.26em] text-rose">MBTI Love Match</div>
            <div className="mt-6 text-sm font-bold text-slate-500">用户目标人格</div>
            <div className="mt-1 text-5xl font-black text-ink">{personality.type}</div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-violet-50 p-4">
                <div className="text-xs font-bold text-violet-500">匹配度</div>
                <div className="mt-1 text-4xl font-black text-brand">{result.totalScore}%</div>
              </div>
              <div className="rounded-lg bg-pink-50 p-4">
                <div className="text-xs font-bold text-pink-500">关系类型</div>
                <div className="mt-2 text-lg font-black leading-tight text-ink">{analysis.relationshipType}</div>
              </div>
            </div>
            <div className="mt-6 rounded-lg bg-gradient-to-r from-violet-600 to-pink-500 p-4 text-white">
              <div className="text-xs font-semibold text-white/75">{personality.name}</div>
              <div className="mt-1 text-sm font-bold leading-6">{personality.description}</div>
            </div>
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-center rounded-lg p-6 shadow-sm md:p-8">
          <div className="text-sm font-bold uppercase tracking-[0.24em] text-rose">Share Moment</div>
          <h2 className="mt-3 text-3xl font-black text-ink">生成你的 MBTI 恋爱卡片</h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            卡片会生成 PNG，包含目标人格、匹配度和关系类型，适合保存或分享到社交平台。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onShare}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-4 font-bold text-white transition hover:bg-brand"
            >
              <Download size={19} />
              生成我的MBTI恋爱卡片
            </button>
            <button
              onClick={onRestart}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-5 py-4 font-bold text-ink shadow-sm transition hover:text-brand"
            >
              <RotateCcw size={19} />
              重新测试
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
