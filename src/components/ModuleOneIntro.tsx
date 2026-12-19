import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Database,
  FileSpreadsheet,
  Layers,
  LayoutDashboard,
  RefreshCw,
  Wand2,
} from 'lucide-react';
import { GlossaryTooltip } from './GlossaryTerm';

interface ModuleOneIntroProps {
  completed: boolean;
  onToggleComplete: () => void;
  glossaryEnabled: boolean;
}

const WORKFLOW_STEPS = [
  { label: 'Connect', sub: 'CSV / Excel / SQL', icon: Database, color: 'bg-slate-100 text-navy' },
  { label: 'Clean', sub: 'Power Query', icon: Wand2, color: 'bg-amberbi-soft text-amberbi-dark' },
  { label: 'Model', sub: 'DAX & Schema', icon: Layers, color: 'bg-tealbi-soft text-tealbi-dark' },
  { label: 'Visualize', sub: 'Interactive Canvas', icon: LayoutDashboard, color: 'bg-navy text-white' },
  { label: 'Refresh', sub: 'One-Click Update', icon: RefreshCw, color: 'bg-slate-100 text-tealbi-dark' },
];

export function ModuleOneIntro({
  completed,
  onToggleComplete,
  glossaryEnabled,
}: ModuleOneIntroProps) {
  return (
    <motion.section
      id="module-1"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="pill-badge bg-amberbi-soft text-amberbi-dark">Module 01</span>
            <span className="text-xs font-medium text-slate-500">3 min read</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            What is Power BI?
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Think of Power BI as{' '}
            <strong className="font-semibold text-navy">
              “Excel’s supercharged storytelling sibling.”
            </strong>{' '}
            Instead of emailing static screenshots every Monday, you build one connected report
            that updates itself and lets managers click to explore answers.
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

      {/* Comparison Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-600 ring-1 ring-slate-200">
                <FileSpreadsheet className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-navy">Microsoft Excel</h3>
                <p className="text-xs text-slate-500">Static Grid &amp; Manual Edits</p>
              </div>
            </div>
            <span className="pill-badge bg-slate-200/70 text-slate-600">Great for input</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
              Best for data entry, quick lists, and small ad-hoc calculations.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
              Files slow down when rows grow past tens of thousands.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
              Weekly reports often mean copy-pasting charts into slides again.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-tealbi/30 bg-tealbi-soft/35 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-amberbi">
                <LayoutDashboard className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-navy">Microsoft Power BI</h3>
                <p className="text-xs text-tealbi-dark">Interactive Self-Updating Story</p>
              </div>
            </div>
            <span className="pill-badge bg-amberbi-soft text-amberbi-dark">Best for dashboards</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tealbi" />
              Handles millions of rows smoothly with{' '}
              {glossaryEnabled ? (
                <GlossaryTooltip term="Star Schema" />
              ) : (
                <strong>Star Schema</strong>
              )}{' '}
              modeling.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tealbi" />
              Every click on a bar or{' '}
              {glossaryEnabled ? <GlossaryTooltip term="Slicer" /> : <strong>Slicer</strong>}{' '}
              cross-filters the entire page instantly.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tealbi" />
              Cleaning steps in{' '}
              {glossaryEnabled ? (
                <GlossaryTooltip term="Power Query" />
              ) : (
                <strong>Power Query</strong>
              )}{' '}
              replay automatically on every refresh.
            </li>
          </ul>
        </div>
      </div>

      {/* Workflow Strip */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          The 5-Step Power BI Workflow
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="relative flex items-center gap-2.5">
                <div className="flex w-full items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${step.color}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-navy">
                      {step.label}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">{step.sub}</p>
                  </div>
                </div>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-300 sm:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
