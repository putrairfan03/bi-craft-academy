import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Database,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { MODULES } from '../data/curriculum';

interface BentoHeroProps {
  completedModules: string[];
  glossaryEnabled: boolean;
  onToggleGlossary: () => void;
  onResetProgress: () => void;
  quizScore: number | null;
}

export function BentoHero({
  completedModules,
  glossaryEnabled,
  onToggleGlossary,
  onResetProgress,
  quizScore,
}: BentoHeroProps) {
  const total = MODULES.length;
  const doneCount = completedModules.length;
  const pct = Math.round((doneCount / total) * 100);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
      {/* Main Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="bento-card relative overflow-hidden p-6 sm:p-8 lg:col-span-8 lg:p-10"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amberbi/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-tealbi/10 blur-3xl" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-navy">
            <span className="flex h-2 w-2 rounded-full bg-amberbi" />
            BI Craft Academy · Zero to Dashboard
          </div>

          <button
            type="button"
            onClick={onToggleGlossary}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              glossaryEnabled
                ? 'border-tealbi/40 bg-tealbi-soft/60 text-tealbi-dark'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Glossary Tips: {glossaryEnabled ? 'On' : 'Off'}
          </button>
        </div>

        <h1 className="relative z-10 mt-6 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
          Learn Microsoft Power BI
          <br />
          <span className="text-slate-500">from messy CSV to </span>
          <span className="relative inline-block text-navy">
            interactive dashboard
            <span className="absolute bottom-1 left-0 -z-10 h-3 w-full rounded bg-amberbi/35" />
          </span>
        </h1>

        <p className="relative z-10 mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[1.05rem]">
          A calm, hands-on curriculum for complete beginners. Clean real retail data in our
          Power Query simulator, copy production-ready DAX formulas, and explore a live
          cross-filtering dashboard before opening Power BI Desktop.
        </p>

        <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#module-5"
            className="inline-flex items-center gap-2 rounded-2xl bg-navy px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-amberbi"
          >
            <BarChart3 className="h-4 w-4 text-amberbi" />
            Try Live Dashboard Sandbox
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#dataset-hub"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
          >
            <Database className="h-4 w-4 text-tealbi" />
            Download Practice CSVs
          </a>
        </div>

        <div className="relative z-10 mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-slate-500">Curriculum</p>
            <p className="mt-0.5 font-display text-lg font-bold text-navy">6 Bento Modules</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Practice Data</p>
            <p className="mt-0.5 font-display text-lg font-bold text-navy">2 Real CSV Files</p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-medium text-slate-500">Prerequisites</p>
            <p className="mt-0.5 font-display text-lg font-bold text-navy">Absolute Zero</p>
          </div>
        </div>
      </motion.div>

      {/* Mastery Progress Ring Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="bento-card flex flex-col justify-between bg-navy p-6 text-white sm:p-8 lg:col-span-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amberbi">
              Your Progress
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              Mastery Tracker
            </h2>
          </div>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-amberbi">
            <Trophy className="h-5 w-5" />
          </span>
        </div>

        <div className="my-6 flex items-center gap-5">
          <div className="relative h-32 w-32 shrink-0">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="10"
                fill="none"
              />
              <motion.circle
                cx="64"
                cy="64"
                r={radius}
                stroke={pct === 100 ? '#0D9488' : '#F59E0B'}
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-2xl font-bold text-white">{pct}%</span>
              <span className="text-[11px] font-medium text-slate-300">
                {doneCount}/{total} done
              </span>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-medium leading-snug text-slate-200">
              {pct === 0 && 'Tick off each module as you learn. Progress saves automatically.'}
              {pct > 0 && pct < 100 && 'Nice momentum! Keep working through the Bento cards.'}
              {pct === 100 && 'All 6 modules mastered! You’re ready to ship in Power BI Desktop.'}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-teal-200">
              <Sparkles className="h-3.5 w-3.5" />
              {quizScore !== null ? `Quiz Best: ${quizScore}/5` : 'Quiz not taken yet'}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" />
            Saved in localStorage
          </span>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="font-medium text-slate-300 underline decoration-slate-500 underline-offset-4 transition-colors hover:text-white"
            >
              Reset
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
