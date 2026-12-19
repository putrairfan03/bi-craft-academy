import { motion } from 'framer-motion';
import { Check, CheckSquare, Square, Rocket } from 'lucide-react';
import { DESKTOP_CHECKLIST } from '../data/curriculum';

interface DesktopChecklistProps {
  completed: boolean;
  onToggleComplete: () => void;
  checkedSteps: string[];
  onToggleStep: (stepId: string) => void;
}

export function DesktopChecklist({
  completed,
  onToggleComplete,
  checkedSteps,
  onToggleStep,
}: DesktopChecklistProps) {
  const doneCount = checkedSteps.length;
  const total = DESKTOP_CHECKLIST.length;
  const progressPct = Math.round((doneCount / total) * 100);

  return (
    <motion.section
      id="module-6"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="pill-badge bg-tealbi-soft text-tealbi-dark">Module 06</span>
            <span className="text-xs font-medium text-slate-500">
              {doneCount}/{total} steps checked
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Build Your First Real Dashboard (Desktop Checklist)
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Follow this practical sequence in Microsoft Power BI Desktop to turn the practice CSV
            into a portfolio-ready corporate report.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all ${
            completed
              ? 'border-tealbi bg-tealbi text-white shadow-sm'
              : 'border-slate-200 bg-white text-navy hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          <span
            className={`flex h-4 w-4 items-center justify-center rounded-md border ${
              completed ? 'border-white/40 bg-white/20' : 'border-slate-300'
            }`}
          >
            {completed && <Check className="h-3 w-3" />}
          </span>
          {completed ? 'Module Completed' : 'Mark Complete'}
        </button>
      </div>

      {/* Progress bar */}
      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className="h-full rounded-full bg-tealbi"
          initial={{ width: 0 }}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {DESKTOP_CHECKLIST.map((step) => {
          const isChecked = checkedSteps.includes(step.id);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onToggleStep(step.id)}
              className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                isChecked
                  ? 'border-tealbi/40 bg-tealbi-soft/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
              }`}
            >
              <span className="mt-0.5 shrink-0 text-tealbi">
                {isChecked ? (
                  <CheckSquare className="h-5 w-5" />
                ) : (
                  <Square className="h-5 w-5 text-slate-300 group-hover:text-slate-400" />
                )}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                    {step.phase}
                  </span>
                  <h3
                    className={`font-display text-sm font-bold ${
                      isChecked ? 'text-tealbi-dark line-through decoration-tealbi/50' : 'text-navy'
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            </button>
          );
        })}
      </div>

      {doneCount === total && (
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amberbi/30 bg-amberbi-soft/50 px-4 py-3 text-sm font-medium text-navy">
          <Rocket className="h-5 w-5 shrink-0 text-amberbi-dark" />
          All 6 steps complete! Share your dashboard screenshot on LinkedIn and tag your learning journey.
        </div>
      )}
    </motion.section>
  );
}
