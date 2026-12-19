import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trash2,
  Calendar,
  MapPin,
  Type,
  Wand2,
} from 'lucide-react';
import { INITIAL_SIMULATOR_ROWS, type SimulatorRow } from '../data/datasets';
import { GlossaryTooltip } from './GlossaryTerm';

interface PowerQuerySimulatorProps {
  completed: boolean;
  onToggleComplete: () => void;
  glossaryEnabled: boolean;
}

type StepKey = 'trimCase' | 'dedupe' | 'fillRegion' | 'fixDates';

const STEP_META: Array<{
  key: StepKey;
  label: string;
  appliedName: string;
  icon: typeof Type;
}> = [
  {
    key: 'trimCase',
    label: 'Trim & Proper Case',
    appliedName: 'Trimmed Text & Proper Case',
    icon: Type,
  },
  {
    key: 'dedupe',
    label: 'Remove Duplicates',
    appliedName: 'Removed Duplicate Order_ID',
    icon: Trash2,
  },
  {
    key: 'fillRegion',
    label: 'Fill Missing Region',
    appliedName: 'Replaced Blank Region ("Unknown")',
    icon: MapPin,
  },
  {
    key: 'fixDates',
    label: 'Standardize Dates',
    appliedName: 'Changed Date Type (ISO YYYY-MM-DD)',
    icon: Calendar,
  },
];

function toProperCase(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function normalizeDate(dateStr: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
    const [d, m, y] = dateStr.split('/');
    return `${y}-${m}-${d}`;
  }
  if (/^\d{4}\/\d{2}\/\d{2}$/.test(dateStr)) {
    return dateStr.replace(/\//g, '-');
  }
  if (dateStr.includes('Jan')) {
    const [d, , y] = dateStr.split('-');
    return `${y}-01-${d.padStart(2, '0')}`;
  }
  return dateStr;
}

export function PowerQuerySimulator({
  completed,
  onToggleComplete,
  glossaryEnabled,
}: PowerQuerySimulatorProps) {
  const [activeSteps, setActiveSteps] = useState<StepKey[]>([]);

  const applyStep = (step: StepKey) => {
    setActiveSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
  };

  const resetSteps = () => setActiveSteps([]);

  const transformedRows: SimulatorRow[] = useMemo(() => {
    let rows = INITIAL_SIMULATOR_ROWS.map((r) => ({ ...r }));

    if (activeSteps.includes('trimCase')) {
      rows = rows.map((r) => {
        const trimmedRegion = r.region.trim();
        const standardizedRegion =
          trimmedRegion.toUpperCase() === 'JB'
            ? 'Johor Bahru'
            : trimmedRegion
            ? toProperCase(trimmedRegion)
            : '';
        return {
          ...r,
          region: standardizedRegion,
          category: toProperCase(r.category),
        };
      });
    }

    if (activeSteps.includes('dedupe')) {
      const seen = new Set<string>();
      rows = rows.filter((r) => {
        if (seen.has(r.orderId)) return false;
        seen.add(r.orderId);
        return true;
      });
    }

    if (activeSteps.includes('fillRegion')) {
      rows = rows.map((r) => ({
        ...r,
        region: r.region.trim() === '' ? 'Johor Bahru (HQ)' : r.region,
      }));
    }

    if (activeSteps.includes('fixDates')) {
      rows = rows.map((r) => ({
        ...r,
        orderDate: normalizeDate(r.orderDate),
      }));
    }

    return rows;
  }, [activeSteps]);

  const allClean = activeSteps.length === STEP_META.length;

  return (
    <motion.section
      id="module-2"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="pill-badge bg-amberbi-soft text-amberbi-dark">Module 02</span>
            <span className="text-xs font-medium text-slate-500">5 min · Interactive Lab</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Connecting &amp; Cleaning Data ({glossaryEnabled ? <GlossaryTooltip term="Power Query" /> : 'Power Query'})
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Around <strong className="font-semibold text-navy">60–80%</strong> of real analytics
            work is cleaning messy raw data ({glossaryEnabled ? <GlossaryTooltip term="ETL" /> : 'ETL'}).
            Click each transformation button below and watch the table clean itself live.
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

      {/* Action Toolbar */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        {STEP_META.map((step) => {
          const Icon = step.icon;
          const isApplied = activeSteps.includes(step.key);
          return (
            <button
              key={step.key}
              type="button"
              onClick={() => applyStep(step.key)}
              disabled={isApplied}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                isApplied
                  ? 'border-tealbi/30 bg-tealbi-soft/60 text-tealbi-dark cursor-default'
                  : 'border-slate-200 bg-white text-navy hover:-translate-y-0.5 hover:border-amberbi hover:bg-amberbi-soft/40'
              }`}
            >
              {isApplied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
              {step.label}
            </button>
          );
        })}

        {activeSteps.length > 0 && (
          <button
            type="button"
            onClick={resetSteps}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Simulator Grid: Table + Applied Steps */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-navy">
              <Wand2 className="h-3.5 w-3.5 text-amberbi-dark" />
              {allClean ? 'Clean Output Ready' : 'Preview: Raw Sales Extract'}
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {transformedRows.length} rows
            </span>
          </div>

          <div className="overflow-x-auto custom-scroll">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-2.5">Order_ID</th>
                  <th className="px-4 py-2.5">Order_Date</th>
                  <th className="px-4 py-2.5">Region</th>
                  <th className="px-4 py-2.5">Category</th>
                  <th className="px-4 py-2.5 text-right">Net_Revenue (RM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {transformedRows.map((row) => {
                  const isBlankRegion = row.region.trim() === '';
                  const isWeirdRegion =
                    row.region !== row.region.trim() ||
                    row.region === 'JB' ||
                    row.region === 'SKUDAI  ' ||
                    row.region === 'kota tinggi';
                  const isDuplicate =
                    row.id === 'r3' && !activeSteps.includes('dedupe');
                  const isBadDate = !/^\d{4}-\d{2}-\d{2}$/.test(row.orderDate);

                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors ${
                        isDuplicate ? 'bg-rose-50/60' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="px-4 py-2.5 font-medium text-navy">
                        {row.orderId}
                        {isDuplicate && (
                          <span className="ml-2 rounded bg-rose-100 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-rose-700">
                            DUP
                          </span>
                        )}
                      </td>
                      <td
                        className={`px-4 py-2.5 ${
                          isBadDate ? 'text-amberbi-dark font-medium' : 'text-tealbi-dark'
                        }`}
                      >
                        {row.orderDate}
                      </td>
                      <td
                        className={`px-4 py-2.5 ${
                          isBlankRegion
                            ? 'bg-rose-50/70 italic text-rose-600'
                            : isWeirdRegion
                            ? 'text-amberbi-dark'
                            : 'text-slate-700'
                        }`}
                      >
                        {isBlankRegion ? '(null)' : `"${row.region}"`}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600">{row.category}</td>
                      <td className="px-4 py-2.5 text-right font-semibold text-navy">
                        {row.revenue}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Applied Steps Panel (Power Query Style) */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-navy p-4 text-white lg:col-span-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amberbi">
            Query Settings
          </p>
          <h3 className="mt-0.5 font-display text-sm font-bold text-white">Applied Steps</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            Power Query records every click so next month’s file cleans itself on refresh.
          </p>

          <ol className="mt-4 flex-1 space-y-2 text-xs">
            <li className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 font-mono text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              Source (Raw_CSV)
            </li>
            {activeSteps.map((key) => {
              const meta = STEP_META.find((m) => m.key === key);
              if (!meta) return null;
              return (
                <motion.li
                  key={key}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 rounded-xl border border-teal-400/30 bg-teal-500/15 px-3 py-2 font-mono text-teal-100"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-300" />
                  <span className="truncate">{meta.appliedName}</span>
                </motion.li>
              );
            })}
          </ol>

          <div className="mt-4 border-t border-white/10 pt-3">
            {allClean ? (
              <div className="flex items-center gap-2 rounded-xl bg-tealbi/25 px-3 py-2 text-xs font-semibold text-teal-200">
                <Sparkles className="h-4 w-4 text-amberbi" />
                Data is spotless &amp; model-ready!
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">
                {STEP_META.length - activeSteps.length} cleanup step
                {STEP_META.length - activeSteps.length === 1 ? '' : 's'} remaining.
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
