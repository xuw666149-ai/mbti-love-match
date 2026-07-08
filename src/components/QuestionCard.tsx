import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Question } from '../types';

interface Props {
  question: Question;
  onAnswer: (score: number) => void;
}

export default function QuestionCard({ question, onAnswer }: Props) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -28 }}
      transition={{ duration: 0.28 }}
      className="glass-panel rounded-lg p-6 shadow-glow md:p-9"
    >
      <div className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-rose">{question.dimension}</div>
      <h1 className="text-2xl font-black leading-snug text-ink md:text-4xl">{question.question}</h1>
      <div className="mt-8 grid gap-3">
        {question.options.map((option, index) => (
          <motion.button
            key={option.text}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onAnswer(option.score)}
            className="group flex min-h-16 items-center justify-between rounded-lg border border-violet-100 bg-white/78 px-4 py-4 text-left text-base font-semibold text-slate-700 shadow-sm transition hover:border-brand hover:bg-white"
          >
            <span className="flex items-center gap-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-violet-50 text-sm font-black text-brand">
                {String.fromCharCode(65 + index)}
              </span>
              {option.text}
            </span>
            <ArrowRight className="shrink-0 text-slate-300 transition group-hover:text-brand" size={20} />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

