import { AlertTriangle, CheckCircle2, Download, Lightbulb, RotateCcw } from 'lucide-react';
import type { Personality, RelationshipAnalysis, ScoreResult } from '../types';
import ScoreRadar from './ScoreRadar';

interface Props {
  personality: Personality;
  result: ScoreResult;
  analysis: RelationshipAnalysis;
  onShare: () => void;
  onRestart: () => void;
}

export default function ResultCard({ personality, result, analysis, onShare, onRestart }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section id="share-card" className="glass-panel rounded-lg p-6 shadow-glow md:p-8">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-bold uppercase tracking-[0.28em] text-rose">MBTI Love Match</div>
            <h1 className="mt-3 text-3xl font-black text-ink md:text-5xl">
              {personality.type} + 你
            </h1>
            <p className="mt-3 text-slate-600">{analysis.relationshipType}</p>
          </div>
          <div className="rounded-lg bg-white px-4 py-3 text-right shadow-sm">
            <div className="text-4xl font-black text-brand">{result.totalScore}%</div>
            <div className="text-xs font-bold text-slate-500">{result.title}</div>
          </div>
        </div>
        <ScoreRadar scores={result.dimensionScores} />
        <div className="mt-6 rounded-lg bg-gradient-to-r from-violet-600 to-pink-500 p-5 text-white">
          <div className="text-sm font-semibold opacity-85">关系类型</div>
          <div className="mt-1 text-2xl font-black">{analysis.relationshipType}</div>
          <p className="mt-2 text-sm leading-6 text-white/86">
            这份报告衡量的是你自身关系模式与 {personality.type} 在亲密关系中的核心需求是否相互适配。
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="glass-panel rounded-lg p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-ink">
            <CheckCircle2 className="text-emerald-500" /> 优势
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

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onShare}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-4 font-bold text-white transition hover:bg-brand"
          >
            <Download size={19} />
            下载分享卡片
          </button>
          <button
            onClick={onRestart}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-5 py-4 font-bold text-ink shadow-sm transition hover:text-brand"
          >
            <RotateCcw size={19} />
            重新测试
          </button>
        </div>
      </section>
    </div>
  );
}

