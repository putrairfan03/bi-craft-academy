import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Code2 } from 'lucide-react';
import { DAX_FORMULAS } from '../data/curriculum';
import { GlossaryTooltip } from './GlossaryTerm';

interface DaxCheatSheetProps {
  completed: boolean;
  onToggleComplete: () => void;
  glossaryEnabled: boolean;
}

export function DaxCheatSheet({
  completed,
  onToggleComplete,
  glossaryEnabled,
}: DaxCheatSheetProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, formula: string) => {
    try {
      await navigator.clipboard.writeText(formula);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formula;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  return (
    <motion.section
      id="module-4"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="pill-badge bg-amberbi-soft text-amberbi-dark">Module 04</span>
            <span className="text-xs font-medium text-slate-500">4 min · Copy-Paste Ready</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Essential {glossaryEnabled ? <GlossaryTooltip term="DAX" /> : 'DAX'} Formulas
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            These 5 measures cover 80% of real corporate dashboards. Click{' '}
            <strong className="font-semibold text-navy">Copy</strong> to paste straight into
            Power BI Desktop’s formula bar.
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

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DAX_FORMULAS.map((item, idx) => {
          const isCopied = copiedId === item.id;
          return (
            <div
              key={item.id}
              className={`bento-card-interactive flex flex-col justify-between p-5 ${
                idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-navy">
                      <Code2 className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-bold text-navy">{item.name}</h3>
                  </div>
                  <span className="pill-badge bg-slate-100 text-slate-600">{item.tag}</span>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-2xl bg-navy p-4">
                  <pre className="overflow-x-auto custom-scroll font-mono text-xs leading-relaxed text-amber-200">
                    <code>{item.formula}</code>
                  </pre>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {item.plainEnglish}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <p className="text-[11px] font-medium text-slate-500">{item.whenToUse}</p>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.formula)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    isCopied
                      ? 'bg-tealbi text-white'
                      : 'border border-slate-200 bg-white text-navy hover:border-navy hover:bg-navy hover:text-white'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
