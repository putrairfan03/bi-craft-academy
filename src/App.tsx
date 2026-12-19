import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, CheckCircle2 } from 'lucide-react';
import { MODULES } from './data/curriculum';
import { BentoHero } from './components/BentoHero';
import { ModuleOneIntro } from './components/ModuleOneIntro';
import { PowerQuerySimulator } from './components/PowerQuerySimulator';
import { StarSchemaCard } from './components/StarSchemaCard';
import { DaxCheatSheet } from './components/DaxCheatSheet';
import { DashboardSandbox } from './components/DashboardSandbox';
import { DesktopChecklist } from './components/DesktopChecklist';
import { DatasetHub } from './components/DatasetHub';
import { QuizCard } from './components/QuizCard';

const STORAGE_KEY = 'bi-craft-academy-progress-v1';

interface SavedProgress {
  completedModules: string[];
  checkedSteps: string[];
  quizBestScore: number | null;
  glossaryEnabled: boolean;
}

const DEFAULT_PROGRESS: SavedProgress = {
  completedModules: [],
  checkedSteps: [],
  quizBestScore: null,
  glossaryEnabled: true,
};

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      checkedSteps: Array.isArray(parsed.checkedSteps) ? parsed.checkedSteps : [],
      quizBestScore: typeof parsed.quizBestScore === 'number' ? parsed.quizBestScore : null,
      glossaryEnabled:
        typeof parsed.glossaryEnabled === 'boolean' ? parsed.glossaryEnabled : true,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(loadProgress);
  const [activeNav, setActiveNav] = useState<string>('module-1');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const toggleModule = (moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      };
    });
  };

  const toggleChecklistStep = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedSteps.includes(stepId);
      return {
        ...prev,
        checkedSteps: exists
          ? prev.checkedSteps.filter((id) => id !== stepId)
          : [...prev.checkedSteps, stepId],
      };
    });
  };

  const saveQuizScore = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      quizBestScore:
        prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score),
    }));
  };

  const toggleGlossary = () => {
    setProgress((prev) => ({ ...prev, glossaryEnabled: !prev.glossaryEnabled }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  return (
    <div className="min-h-screen bg-canvas text-navy">
      {/* Top Minimal Sticky Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-amberbi shadow-sm">
              <BarChart3 className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-extrabold text-navy">
                BI Craft Academy
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Power BI · 0 to Dashboard
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1 md:flex">
            {MODULES.map((m) => {
              const isDone = progress.completedModules.includes(m.id);
              const isActive = activeNav === m.id;
              return (
                <a
                  key={m.id}
                  href={`#${m.id}`}
                  onClick={() => setActiveNav(m.id)}
                  className={`relative flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive ? 'text-navy' : 'text-slate-500 hover:text-navy'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="top-nav-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-xl bg-slate-100"
                    />
                  )}
                  <span className="relative z-10 font-mono text-[10px] text-amberbi-dark">
                    {m.number}
                  </span>
                  <span className="relative z-10 hidden xl:inline">{m.title.split(' ')[0]}</span>
                  {isDone && (
                    <CheckCircle2 className="relative z-10 h-3.5 w-3.5 text-tealbi" />
                  )}
                </a>
              );
            })}
          </nav>

          <a
            href="#dataset-hub"
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            Practice CSVs
          </a>
        </div>
      </header>

      {/* Main Bento Container */}
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <BentoHero
          completedModules={progress.completedModules}
          glossaryEnabled={progress.glossaryEnabled}
          onToggleGlossary={toggleGlossary}
          onResetProgress={resetProgress}
          quizScore={progress.quizBestScore}
        />

        {/* Quick Module Jump Grid (12-col asymmetric bento) */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {MODULES.map((m) => {
            const isDone = progress.completedModules.includes(m.id);
            return (
              <a
                key={m.id}
                href={`#${m.id}`}
                onClick={() => setActiveNav(m.id)}
                className={`bento-card-interactive flex flex-col justify-between p-4 ${
                  isDone ? 'border-tealbi/40 bg-tealbi-soft/20' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-amberbi-dark">
                    {m.number}
                  </span>
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-tealbi" />
                  ) : (
                    <span className="text-[10px] font-medium text-slate-400">{m.duration}</span>
                  )}
                </div>
                <div className="mt-3">
                  <p className="font-display text-xs font-bold leading-snug text-navy sm:text-sm">
                    {m.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    {m.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </section>

        <ModuleOneIntro
          completed={progress.completedModules.includes('module-1')}
          onToggleComplete={() => toggleModule('module-1')}
          glossaryEnabled={progress.glossaryEnabled}
        />

        <PowerQuerySimulator
          completed={progress.completedModules.includes('module-2')}
          onToggleComplete={() => toggleModule('module-2')}
          glossaryEnabled={progress.glossaryEnabled}
        />

        <StarSchemaCard
          completed={progress.completedModules.includes('module-3')}
          onToggleComplete={() => toggleModule('module-3')}
          glossaryEnabled={progress.glossaryEnabled}
        />

        <DaxCheatSheet
          completed={progress.completedModules.includes('module-4')}
          onToggleComplete={() => toggleModule('module-4')}
          glossaryEnabled={progress.glossaryEnabled}
        />

        <DashboardSandbox
          completed={progress.completedModules.includes('module-5')}
          onToggleComplete={() => toggleModule('module-5')}
          glossaryEnabled={progress.glossaryEnabled}
        />

        <DatasetHub />

        <DesktopChecklist
          completed={progress.completedModules.includes('module-6')}
          onToggleComplete={() => toggleModule('module-6')}
          checkedSteps={progress.checkedSteps}
          onToggleStep={toggleChecklistStep}
        />

        <QuizCard bestScore={progress.quizBestScore} onSaveScore={saveQuizScore} />
      </main>

      {/* Creator Footer */}
      <footer className="mt-8 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-slate-600">
            Built by <span className="font-semibold text-navy">Putra Irfan</span> • Learn Data
            Analytics from Zero
          </p>
          <p>
            Static frontend ready for GitHub Pages · No backend or paid APIs required
          </p>
        </div>
      </footer>
    </div>
  );
}
