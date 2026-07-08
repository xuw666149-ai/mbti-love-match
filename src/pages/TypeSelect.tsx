import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MBTICard from '../components/MBTICard';
import personalities from '../data/personalities.json';
import type { Personality } from '../types';

export default function TypeSelect() {
  const navigate = useNavigate();
  const items = personalities as Personality[];

  return (
    <main className="soft-page min-h-screen px-5 py-10">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        className="mx-auto max-w-6xl"
      >
        <div className="mb-8 max-w-3xl">
          <div className="text-sm font-bold uppercase tracking-[0.28em] text-rose">Choose a target type</div>
          <h1 className="mt-3 text-4xl font-black text-ink md:text-6xl">你想测试和哪种人格谈恋爱？</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            选择一个目标 MBTI，人格卡片会进入专属的 12 道恋爱情境题。
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((personality) => (
            <MBTICard
              key={personality.type}
              personality={personality}
              onSelect={(type) => navigate(`/test/${type}`)}
            />
          ))}
        </div>
      </motion.section>
    </main>
  );
}

