import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import personalities from '../data/personalities.json';
import questions from '../data/questions.json';
import type { Answers, Personality, Question } from '../types';

const answerKey = (type: string) => `mbti-love-match:${type}:answers`;
const indexKey = (type: string) => `mbti-love-match:${type}:index`;

export default function Test() {
  const params = useParams();
  const navigate = useNavigate();
  const type = String(params.type || '').toUpperCase();
  const personality = (personalities as Personality[]).find((item) => item.type === type);
  const typeQuestions = useMemo(
    () => (questions as Question[]).filter((question) => question.type === type),
    [type]
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  useEffect(() => {
    if (!type) return;
    const savedAnswers = localStorage.getItem(answerKey(type));
    const savedIndex = localStorage.getItem(indexKey(type));
    if (savedAnswers) setAnswers(JSON.parse(savedAnswers) as Answers);
    if (savedIndex) setCurrentIndex(Number(savedIndex));
  }, [type]);

  useEffect(() => {
    if (!type) return;
    localStorage.setItem(answerKey(type), JSON.stringify(answers));
    localStorage.setItem(indexKey(type), String(currentIndex));
  }, [answers, currentIndex, type]);

  if (!personality || typeQuestions.length === 0) {
    return <Navigate to="/types" replace />;
  }

  const current = typeQuestions[currentIndex];

  const handleAnswer = (score: number) => {
    const nextAnswers = { ...answers, [current.id]: score };
    setAnswers(nextAnswers);

    if (currentIndex < typeQuestions.length - 1) {
      setCurrentIndex((value) => value + 1);
      return;
    }

    localStorage.setItem(answerKey(type), JSON.stringify(nextAnswers));
    localStorage.setItem(indexKey(type), String(typeQuestions.length - 1));
    navigate(`/result/${type}`);
  };

  return (
    <main className="soft-page min-h-screen px-5 py-8">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
        className="mx-auto max-w-3xl"
      >
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link to="/types" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand">
            <ChevronLeft size={18} />
            重选类型
          </Link>
          <div className="rounded-full bg-white/76 px-4 py-2 text-sm font-black text-brand shadow-sm">
            目标人格：{personality.type}
          </div>
        </div>
        <ProgressBar current={currentIndex + 1} total={typeQuestions.length} />
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <QuestionCard key={current.id} question={current} onAnswer={handleAnswer} />
          </AnimatePresence>
        </div>
      </motion.section>
    </main>
  );
}

