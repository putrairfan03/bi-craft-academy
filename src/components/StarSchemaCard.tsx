import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Layers, Table2, Zap, AlertTriangle } from 'lucide-react';
import { GlossaryTooltip } from './GlossaryTerm';

interface StarSchemaCardProps {
  completed: boolean;
  onToggleComplete: () => void;
  glossaryEnabled: boolean;
}

export function StarSchemaCard({
  completed,
  onToggleComplete,
  glossaryEnabled,
}: StarSchemaCardProps) {
  const [viewMode, setViewMode] = useState<'star' | 'flat'>('star');

  return (
    <motion.section
      id="module-3"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="pill-badge bg-tealbi-soft text-tealbi-dark">Module 03</span>
            <span className="text-xs font-medium text-slate-500">4 min · Data Modeling</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Data Modeling: Star Schema Made Simple
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Instead of stuffing everything into one giant sheet, link a central{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-navy">
              Sales_Fact
            </code>{' '}
            table to smaller lookup tables using{' '}
            {glossaryEnabled ? (
              <GlossaryTooltip term="Cardinality">1-to-Many relationships</GlossaryTooltip>
            ) : (
              <strong>1-to-Many relationships</strong>
            )}
            .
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

      {/* Sliding Pill Toggle */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-100 p-1">
          {[
            { id: 'star' as const, label: 'Star Schema (Fast)', icon: Layers },
            { id: 'flat' as const, label: 'Flat Giant Table (Slow)', icon: Table2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id)}
                className={`relative flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  active ? 'text-navy' : 'text-slate-600 hover:text-navy'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="schema-toggle-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    className="absolute inset-0 rounded-xl bg-white shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <span
          className={`pill-badge ${
            viewMode === 'star'
              ? 'bg-tealbi-soft text-tealbi-dark'
              : 'bg-amberbi-soft text-amberbi-dark'
          }`}
        >
          {viewMode === 'star' ? (
            <>
              <Zap className="h-3.5 w-3.5" /> Recommended for Power BI
            </>
          ) : (
            <>
              <AlertTriangle className="h-3.5 w-3.5" /> High memory &amp; repeated text
            </>
          )}
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {viewMode === 'star' ? (
            <motion.div
              key="star"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 items-center gap-4 lg:grid-cols-11"
            >
              {/* Customers_Dim */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-mono text-xs font-bold text-tealbi-dark">
                    Customers_Dim
                  </span>
                  <span className="rounded bg-tealbi-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-tealbi-dark">
                    DIM (1)
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-slate-600">
                  <li className="font-semibold text-navy">PK Customer_ID</li>
                  <li>Region</li>
                  <li>Branch</li>
                  <li>Payment_Method</li>
                </ul>
              </div>

              {/* 1-to-Many Arrow */}
              <div className="flex flex-col items-center justify-center lg:col-span-1">
                <div className="flex items-center gap-1 rounded-full border border-tealbi/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-tealbi-dark shadow-sm">
                  1 : *
                </div>
                <div className="mt-1 hidden h-0.5 w-full bg-tealbi/40 lg:block" />
              </div>

              {/* Sales_Fact */}
              <div className="rounded-2xl border-2 border-navy bg-navy p-4 text-white shadow-md lg:col-span-3">
                <div className="flex items-center justify-between border-b border-white/15 pb-2">
                  <span className="font-mono text-xs font-bold text-amberbi">Sales_Fact</span>
                  <span className="rounded bg-amberbi/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amberbi">
                    FACT (*)
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-slate-200">
                  <li className="font-semibold text-white">Order_ID</li>
                  <li>Order_Date</li>
                  <li className="text-teal-300">FK Customer_ID</li>
                  <li className="text-teal-300">FK Product_ID</li>
                  <li>Units_Sold</li>
                  <li>Net_Revenue_RM</li>
                </ul>
              </div>

              {/* 1-to-Many Arrow */}
              <div className="flex flex-col items-center justify-center lg:col-span-1">
                <div className="flex items-center gap-1 rounded-full border border-tealbi/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-tealbi-dark shadow-sm">
                  * : 1
                </div>
                <div className="mt-1 hidden h-0.5 w-full bg-tealbi/40 lg:block" />
              </div>

              {/* Products_Dim */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-mono text-xs font-bold text-tealbi-dark">
                    Products_Dim
                  </span>
                  <span className="rounded bg-tealbi-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-tealbi-dark">
                    DIM (1)
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-slate-600">
                  <li className="font-semibold text-navy">PK Product_ID</li>
                  <li>Product_Name</li>
                  <li>Product_Category</li>
                  <li>Unit_Price_RM</li>
                </ul>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="flat"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="overflow-x-auto custom-scroll"
            >
              <table className="w-full min-w-[680px] border-collapse overflow-hidden rounded-xl bg-white text-left text-xs">
                <thead className="bg-amberbi-soft/60 text-amberbi-dark">
                  <tr>
                    <th className="px-3 py-2 font-mono">Order_ID</th>
                    <th className="px-3 py-2 font-mono">Region (repeated)</th>
                    <th className="px-3 py-2 font-mono">Branch (repeated)</th>
                    <th className="px-3 py-2 font-mono">Category (repeated)</th>
                    <th className="px-3 py-2 font-mono">Product_Name (repeated)</th>
                    <th className="px-3 py-2 font-mono">Net_Revenue_RM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-slate-600">
                  <tr>
                    <td className="px-3 py-2">JR-2026-1001</td>
                    <td className="bg-amber-50/60 px-3 py-2">Johor Bahru</td>
                    <td className="bg-amber-50/60 px-3 py-2">City Square</td>
                    <td className="bg-amber-50/60 px-3 py-2">Beverages</td>
                    <td className="bg-amber-50/60 px-3 py-2">Kopi O Reserve 12-Pack</td>
                    <td className="px-3 py-2 font-semibold text-navy">147.00</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2">JR-2026-1002</td>
                    <td className="bg-amber-50/60 px-3 py-2">Johor Bahru</td>
                    <td className="bg-amber-50/60 px-3 py-2">City Square</td>
                    <td className="bg-amber-50/60 px-3 py-2">Beverages</td>
                    <td className="bg-amber-50/60 px-3 py-2">Kopi O Reserve 12-Pack</td>
                    <td className="px-3 py-2 font-semibold text-navy">98.00</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2">JR-2026-1003</td>
                    <td className="bg-amber-50/60 px-3 py-2">Johor Bahru</td>
                    <td className="bg-amber-50/60 px-3 py-2">City Square</td>
                    <td className="bg-amber-50/60 px-3 py-2">Beverages</td>
                    <td className="bg-amber-50/60 px-3 py-2">Kopi O Reserve 12-Pack</td>
                    <td className="px-3 py-2 font-semibold text-navy">73.50</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-3 text-xs text-slate-600">
                Notice how the same region, branch, and product text repeats on every single row.
                Over 1 million rows, a flat table wastes memory and slows down filters.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
