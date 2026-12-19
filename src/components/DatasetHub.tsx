import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Eye,
  FileSpreadsheet,
  Sparkles,
  AlertCircle,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  CLEAN_SALES_DATA,
  DIRTY_SALES_DATA,
  CSV_HEADERS,
  downloadCsvFile,
  type SalesRecord,
} from '../data/datasets';

interface PreviewState {
  title: string;
  filename: string;
  rows: SalesRecord[];
}

export function DatasetHub() {
  const [preview, setPreview] = useState<PreviewState | null>(null);

  return (
    <motion.section
      id="dataset-hub"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="pill-badge bg-slate-100 text-navy">Practice Dataset Hub</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Download Real Practice CSV Files
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Generated right in your browser—no login required. Open directly in Microsoft Power
            BI Desktop or Excel to practice cleaning, modeling, and building your first dashboard.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Dataset A: Clean */}
        <div className="flex flex-col justify-between rounded-2xl border border-tealbi/30 bg-tealbi-soft/25 p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tealbi text-white">
                  <FileSpreadsheet className="h-5 w-5" />
                </span>
                <div>
                  <span className="pill-badge bg-white text-tealbi-dark">Dataset A · Clean</span>
                  <h3 className="mt-1 font-mono text-sm font-bold text-navy sm:text-base">
                    Jualan_Runcit_2026_Clean.csv
                  </h3>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-tealbi-dark">
                {CLEAN_SALES_DATA.length} rows
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              Ready-to-visualize Johor retail sales across 5 regions (Johor Bahru, Kota Tinggi,
              Senai, Skudai, Pasir Gudang) and 4 product categories. Ideal for jumping straight
              into DAX measures and charts.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Order_ID', 'Order_Date', 'Region', 'Branch', 'Net_Revenue_RM', 'Status'].map(
                (col) => (
                  <span
                    key={col}
                    className="rounded-lg border border-tealbi/20 bg-white/80 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                  >
                    {col}
                  </span>
                )
              )}
              <span className="rounded-lg px-2 py-0.5 font-mono text-[11px] text-slate-500">
                +6 more cols
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => downloadCsvFile('Jualan_Runcit_2026_Clean.csv', CLEAN_SALES_DATA)}
              className="inline-flex items-center gap-2 rounded-2xl bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-light"
            >
              <Download className="h-4 w-4 text-amberbi" />
              Download Clean CSV
            </button>
            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: 'Preview First 8 Rows — Clean Dataset',
                  filename: 'Jualan_Runcit_2026_Clean.csv',
                  rows: CLEAN_SALES_DATA.slice(0, 8),
                })
              }
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              <Eye className="h-4 w-4 text-tealbi" />
              Preview First 8 Rows
            </button>
          </div>
        </div>

        {/* Dataset B: Dirty */}
        <div className="flex flex-col justify-between rounded-2xl border border-amberbi/40 bg-amberbi-soft/30 p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amberbi text-navy">
                  <AlertCircle className="h-5 w-5" />
                </span>
                <div>
                  <span className="pill-badge bg-white text-amberbi-dark">Dataset B · Dirty</span>
                  <h3 className="mt-1 font-mono text-sm font-bold text-navy sm:text-base">
                    Jualan_Runcit_2026_Dirty.csv
                  </h3>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-amberbi-dark">
                {DIRTY_SALES_DATA.length} rows
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              Same business scenario, intentionally loaded with realistic beginner-friendly data
              issues so you can practice Power Query like a real junior analyst.
            </p>

            {/* What to Fix mini-checklist */}
            <div className="mt-4 rounded-xl border border-amberbi/30 bg-white/85 p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-bold text-navy">
                <Sparkles className="h-3.5 w-3.5 text-amberbi-dark" />
                What to Fix in Power Query:
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-slate-600 sm:grid-cols-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amberbi-dark" />
                  Trim spaces &amp; fix casing (&quot;JB&quot;)
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amberbi-dark" />
                  Remove 10 duplicate Order_IDs
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amberbi-dark" />
                  Standardize mixed date formats
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amberbi-dark" />
                  Fill blank Region &amp; Discount cells
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => downloadCsvFile('Jualan_Runcit_2026_Dirty.csv', DIRTY_SALES_DATA)}
              className="inline-flex items-center gap-2 rounded-2xl bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-light"
            >
              <Download className="h-4 w-4 text-amberbi" />
              Download Dirty CSV
            </button>
            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: 'Preview First 8 Rows — Dirty Dataset',
                  filename: 'Jualan_Runcit_2026_Dirty.csv',
                  rows: DIRTY_SALES_DATA.slice(0, 8),
                })
              }
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              <Eye className="h-4 w-4 text-amberbi-dark" />
              Preview First 8 Rows
            </button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">{preview.title}</h3>
                  <p className="font-mono text-xs text-slate-500">{preview.filename}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-auto custom-scroll p-4">
                <table className="w-full min-w-[900px] border-collapse text-left text-xs">
                  <thead className="bg-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                    <tr>
                      {CSV_HEADERS.map((h) => (
                        <th key={h} className="whitespace-nowrap px-3 py-2.5 font-mono">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                    {preview.rows.map((row, idx) => (
                      <tr key={`${row.Order_ID}-${idx}`} className="hover:bg-slate-50">
                        {CSV_HEADERS.map((key) => {
                          const val = String(row[key]);
                          const isBlank = val === '';
                          return (
                            <td
                              key={key}
                              className={`whitespace-nowrap px-3 py-2 ${
                                isBlank ? 'bg-rose-50 italic text-rose-600' : ''
                              }`}
                            >
                              {isBlank ? '(blank)' : val}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
