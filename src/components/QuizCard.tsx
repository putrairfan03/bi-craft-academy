import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/curriculum';

interface QuizCardProps {
  bestScore: number | null;
  onSaveScore: (score: number) => void;
}

export function QuizCard({ bestScore, onSaveScore }: QuizCardProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const score = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onSaveScore(score);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <motion.section
      id="quiz"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="pill-badge bg-amberbi-soft text-amberbi-dark">Quick Check</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            5-Question Power BI Confidence Quiz
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Test what you learned with instant plain-English feedback.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-navy">
          <Award className="h-4 w-4 text-amberbi-dark" />
          {bestScore !== null ? `Best Score: ${bestScore}/${QUIZ_QUESTIONS.length}` : 'No attempt yet'}
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {QUIZ_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
            >
              <p className="font-display text-sm font-bold text-navy sm:text-base">
                <span className="mr-2 font-mono text-amberbi-dark">0{qIdx + 1}.</span>
                {q.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const showCorrect = submitted && oIdx === q.correctIndex;
                  const showWrong = submitted && isPicked && !isCorrect;

                  let style =
                    'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50';
                  if (!submitted && isPicked) {
                    style = 'border-navy bg-navy text-white';
                  } else if (showCorrect) {
                    style = 'border-tealbi bg-tealbi-soft/60 text-tealbi-dark font-semibold';
                  } else if (showWrong) {
                    style = 'border-rose-300 bg-rose-50 text-rose-700 font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(q.id, oIdx)}
                      disabled={submitted}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all sm:text-sm ${style}`}
                    >
                      <span>{opt}</span>
                      {showCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-tealbi" />}
                      {showWrong && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p
                  className={`mt-3 rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-tealbi-soft/50 text-tealbi-dark'
                      : 'bg-amberbi-soft/60 text-amberbi-dark'
                  }`}
                >
                  <strong>{isCorrect ? 'Spot on!' : 'Good try!'}</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
        {submitted ? (
          <>
            <div>
              <p className="font-display text-lg font-bold text-navy">
                You scored {score} / {QUIZ_QUESTIONS.length}
              </p>
              <p className="text-xs text-slate-500">
                {score === 5
                  ? 'Perfect score! You’re ready to build your first corporate dashboard.'
                  : score >= 3
                  ? 'Solid foundation! Review the highlighted explanations and retry anytime.'
                  : 'Great start—try Module 2 and Module 5 once more, then retake.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-slate-500">
              {answeredCount} of {QUIZ_QUESTIONS.length} answered
            </p>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!allAnswered}
              className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-semibold transition-all ${
                allAnswered
                  ? 'bg-navy text-white hover:-translate-y-0.5 hover:bg-navy-light'
                  : 'cursor-not-allowed bg-slate-200 text-slate-500'
              }`}
            >
              Check My Answers
            </button>
          </>
        )}
      </div>
    </motion.section>
  );
}
