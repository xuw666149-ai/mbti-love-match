import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import type { Personality } from '../types';

interface Props {
  personality: Personality;
  onSelect: (type: string) => void;
}

export default function MBTICard({ personality, onSelect }: Props) {
  return (
    <motion.button
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(personality.type)}
      className="glass-panel group flex h-full flex-col items-start rounded-lg p-5 text-left shadow-sm transition hover:shadow-glow"
    >
      <div className="mb-5 flex w-full items-center justify-between">
        <div>
          <div className="text-3xl font-black tracking-normal text-ink">{personality.type}</div>
          <div className="mt-1 text-sm font-semibold text-brand">{personality.name}</div>
        </div>
        <span className="rounded-full bg-white/80 p-3 text-rose transition group-hover:bg-rose group-hover:text-white">
          <Heart size={20} />
        </span>
      </div>
      <p className="mb-5 min-h-12 text-sm leading-6 text-slate-600">{personality.description}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {personality.keywords.map((keyword) => (
          <span
            key={keyword}
            className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700"
          >
            <Sparkles size={12} />
            {keyword}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

