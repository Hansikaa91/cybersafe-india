import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { quizQuestions } from '../data/quizData';
import { useApp } from '../context/AppContext';
import type { Difficulty, QuizCategory } from '../types';

const CATEGORIES: QuizCategory[] = [
  'All',
  'Phishing & Links',
  'Digital Arrest',
  'UPI & Banking',
  'Malicious Apps',
  'Passwords & 2FA',
];

const DIFFICULTIES: ('All' | Difficulty)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const QuizPage: React.FC = () => {
  const { addQuizAttempt } = useApp();

  const [category, setCategory] = useState<QuizCategory>('All');
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  const pool = useMemo(() => {
    const filtered = quizQuestions.filter((q) => {
      const catMatch = category === 'All' || q.category === category;
      const diffMatch = difficulty === 'All' || q.difficulty === difficulty;
      return catMatch && diffMatch;
    });
    return filtered.length > 0 ? filtered : quizQuestions;
  }, [category, difficulty]);

  const currentQuestion = pool[currentIndex] ?? pool[0];

  const resetRound = (nextCat: QuizCategory, nextDiff: 'All' | Difficulty) => {
    setCategory(nextCat);
    setDifficulty(nextDiff);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelect = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!currentQuestion) return;
    if (currentIndex + 1 < pool.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      addQuizAttempt({
        category,
        difficulty,
        score,
        total: pool.length,
      });
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
          <HelpCircle className="h-4 w-4" />
          <span>Interactive Cyber Readiness Quiz</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Test Your Cyber Fraud Reflexes
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Filter by scam topic or difficulty and see clear explanations after every answer. Completed scores save automatically to your Dashboard.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => resetRound(cat, difficulty)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Difficulty:</span>
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => resetRound(category, diff)}
              className={`rounded-xl px-3 py-1 text-xs font-bold transition ${
                difficulty === diff
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {!finished && currentQuestion ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              Question {currentIndex + 1} of {pool.length} • {currentQuestion.category}
            </span>
            <span>
              {currentQuestion.difficulty} • Score: {score}
            </span>
          </div>

          <h2 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-5 space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isPicked = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let style =
                'border-slate-200 bg-white text-slate-800 hover:border-teal-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200';
              if (selectedOption !== null) {
                if (isCorrect) {
                  style =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100';
                } else if (isPicked) {
                  style =
                    'border-red-500 bg-red-50 text-red-950 dark:border-red-500 dark:bg-red-950/40 dark:text-red-100';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-xs font-semibold transition sm:text-sm ${style}`}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {selectedOption !== null && isPicked && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 sm:text-sm">
              <p className="font-bold text-slate-900 dark:text-white">Explanation:</p>
              <p className="mt-1">{currentQuestion.explanation}</p>
              <button
                type="button"
                onClick={handleNext}
                className="mt-4 rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white hover:bg-teal-700"
              >
                {currentIndex + 1 < pool.length ? 'Next Question →' : 'Finish Quiz'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <Award className="mx-auto h-12 w-12 text-amber-500" />
          <h2 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
            Round Complete!
          </h2>
          <p className="mt-2 text-base font-bold text-teal-700 dark:text-teal-400">
            You scored {score} out of {pool.length} ({Math.round((score / pool.length) * 100)}%)
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            This attempt has been recorded on your Dashboard.
          </p>
          <button
            type="button"
            onClick={() => resetRound(category, difficulty)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-teal-700 sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );
};
