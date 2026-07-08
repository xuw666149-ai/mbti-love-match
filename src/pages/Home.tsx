import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="soft-page flex min-h-screen items-center px-5 py-10">
      <motion.section
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        transition={{ duration: 0.55 }}
        className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]"
      >
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/72 px-4 py-2 text-sm font-bold text-brand shadow-sm">
            <Sparkles size={16} />
            Find your compatibility with 16 personality types
          </div>
          <h1 className="text-5xl font-black leading-tight text-ink md:text-7xl">MBTI Love Match</h1>
          <p className="mt-6 text-2xl font-bold text-slate-700 md:text-3xl">测试你和TA在爱情中的匹配程度</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            这不是测你是什么人格，而是探索你是否适合和某种人格建立长期关系。系统会从沟通方式、情绪需求、生活节奏、价值观和冲突处理方式分析你与目标 MBTI 的恋爱适配度。
          </p>
          <Link
            to="/types"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-brand to-rose px-7 py-4 text-lg font-black text-white shadow-glow transition hover:-translate-y-1 hover:shadow-2xl"
          >
            开始测试
            <ArrowRight size={22} />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.55 }}
          className="glass-panel rounded-lg p-6 shadow-glow md:p-8"
        >
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.25em] text-rose">Relationship Mode</div>
                <div className="mt-2 text-3xl font-black text-ink">ENFP Match</div>
              </div>
              <div className="rounded-lg bg-violet-50 p-4 text-brand">
                <HeartHandshake size={34} />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {[
                ['Emotion', 88],
                ['Communication', 82],
                ['Lifestyle', 76],
                ['Values', 91],
                ['Conflict', 68]
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="mb-2 flex justify-between text-sm font-bold text-slate-600">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-violet-50">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ delay: 0.25, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-brand to-rose"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.section>
    </main>
  );
}

