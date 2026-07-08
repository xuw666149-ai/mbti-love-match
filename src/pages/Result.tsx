import html2canvas from 'html2canvas';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import personalities from '../data/personalities.json';
import questions from '../data/questions.json';
import type { Answers, Personality, Question } from '../types';
import { buildRelationshipAnalysis } from '../utils/analysis';
import { calculateScores } from '../utils/scoring';

const answerKey = (type: string) => `mbti-love-match:${type}:answers`;
const indexKey = (type: string) => `mbti-love-match:${type}:index`;

export default function Result() {
  const params = useParams();
  const navigate = useNavigate();
  const type = String(params.type || '').toUpperCase();
  const personality = (personalities as Personality[]).find((item) => item.type === type);
  const typeQuestions = useMemo(
    () => (questions as Question[]).filter((question) => question.type === type),
    [type]
  );
  const [answers] = useState<Answers | null>(() => {
    const savedAnswers = localStorage.getItem(answerKey(type));
    return savedAnswers ? (JSON.parse(savedAnswers) as Answers) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, [type]);

  if (!personality || typeQuestions.length === 0) {
    return <Navigate to="/types" replace />;
  }

  if (!answers || Object.keys(answers).length < typeQuestions.length) {
    return <Navigate to={`/test/${type}`} replace />;
  }

  const result = calculateScores(typeQuestions, answers);
  const analysis = buildRelationshipAnalysis(personality, result);

  const handleShare = async () => {
    const node = document.getElementById('share-card');
    if (!node) return;
    const canvas = await html2canvas(node, {
      backgroundColor: '#fbf8ff',
      scale: 2
    });
    const link = document.createElement('a');
    link.download = `MBTI-Love-Match-${type}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleRestart = () => {
    localStorage.removeItem(answerKey(type));
    localStorage.removeItem(indexKey(type));
    navigate(`/test/${type}`);
  };

  return (
    <main className="soft-page min-h-screen px-5 py-8">
      {loading ? (
        <div className="flex min-h-[80vh] items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel rounded-lg p-8 text-center shadow-glow"
          >
            <Loader2 className="mx-auto animate-spin text-brand" size={42} />
            <p className="mt-5 text-lg font-bold text-ink">正在分析你和{type}的关系模式...</p>
          </motion.div>
        </div>
      ) : (
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          className="mx-auto max-w-6xl"
        >
          <ResultCard
            personality={personality}
            result={result}
            analysis={analysis}
            onShare={handleShare}
            onRestart={handleRestart}
          />
        </motion.section>
      )}
    </main>
  );
}

