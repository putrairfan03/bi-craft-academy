import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  Check,
  FilterX,
  TrendingUp,
  ShoppingBag,
  Receipt,
  RotateCcw,
} from 'lucide-react';
import {
  CLEAN_SALES_DATA,
  REGIONS,
  CATEGORIES,
  QUARTERS,
  getQuarterFromDate,
  getMonthLabel,
} from '../data/datasets';
import { GlossaryTooltip } from './GlossaryTerm';

interface DashboardSandboxProps {
  completed: boolean;
  onToggleComplete: () => void;
  glossaryEnabled: boolean;
}

function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const end = value;
    const diff = end - start;
    if (Math.abs(diff) < 0.01) {
      setDisplay(end);
      return;
    }

    const duration = 360;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(start + diff * eased);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(end);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const formatted = display.toLocaleString('en-MY', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

const MONTH_ORDER = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function DashboardSandbox({
  completed,
  onToggleComplete,
  glossaryEnabled,
}: DashboardSandboxProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedQuarter, setSelectedQuarter] = useState<string>('All');

  const hasFilter =
    selectedRegion !== 'All' || selectedCategory !== 'All' || selectedQuarter !== 'All';

  const resetFilters = () => {
    setSelectedRegion('All');
    setSelectedCategory('All');
    setSelectedQuarter('All');
  };

  const filteredRows = useMemo(() => {
    return CLEAN_SALES_DATA.filter((row) => {
      if (selectedRegion !== 'All' && row.Region !== selectedRegion) return false;
      if (selectedCategory !== 'All' && row.Product_Category !== selectedCategory) return false;
      if (selectedQuarter !== 'All' && getQuarterFromDate(row.Order_Date) !== selectedQuarter)
        return false;
      return true;
    });
  }, [selectedRegion, selectedCategory, selectedQuarter]);

  // For category bar chart, allow cross-filtering highlight while still showing all categories filtered by Region & Quarter
  const barSourceRows = useMemo(() => {
    return CLEAN_SALES_DATA.filter((row) => {
      if (selectedRegion !== 'All' && row.Region !== selectedRegion) return false;
      if (selectedQuarter !== 'All' && getQuarterFromDate(row.Order_Date) !== selectedQuarter)
        return false;
      return true;
    });
  }, [selectedRegion, selectedQuarter]);

  const kpis = useMemo(() => {
    const totalRevenue = filteredRows.reduce((sum, r) => sum + r.Net_Revenue_RM, 0);
    const totalOrders = new Set(filteredRows.map((r) => r.Order_ID)).size;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const returnedCount = filteredRows.filter((r) => r.Status === 'Returned').length;
    const returnRate = filteredRows.length > 0 ? (returnedCount / filteredRows.length) * 100 : 0;
    return { totalRevenue, totalOrders, avgOrderValue, returnRate };
  }, [filteredRows]);

  const categoryData = useMemo(() => {
    const totals = new Map<string, number>();
    CATEGORIES.forEach((cat) => totals.set(cat, 0));
    barSourceRows.forEach((row) => {
      totals.set(row.Product_Category, (totals.get(row.Product_Category) ?? 0) + row.Net_Revenue_RM);
    });
    return CATEGORIES.map((cat) => ({
      category: cat,
      revenue: Number((totals.get(cat) ?? 0).toFixed(2)),
    }));
  }, [barSourceRows]);

  const monthlyData = useMemo(() => {
    const map = new Map<string, number>();
    MONTH_ORDER.forEach((m) => map.set(m, 0));
    filteredRows.forEach((row) => {
      const m = getMonthLabel(row.Order_Date);
      map.set(m, (map.get(m) ?? 0) + row.Net_Revenue_RM);
    });
    return MONTH_ORDER.map((m) => ({
      month: m,
      revenue: Number((map.get(m) ?? 0).toFixed(2)),
    })).filter((d) => selectedQuarter === 'All' || d.revenue > 0);
  }, [filteredRows, selectedQuarter]);

  return (
    <motion.section
      id="module-5"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4 }}
      className="bento-card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="pill-badge bg-amberbi-soft text-amberbi-dark">Module 05</span>
            <span className="pill-badge bg-tealbi-soft text-tealbi-dark">Live Sandbox</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
            Interactive Dashboard Sandbox (“Feel Power BI Now”)
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Click any {glossaryEnabled ? <GlossaryTooltip term="Slicer" /> : 'slicer'} pill or
            click a bar inside the Category chart—every{' '}
            {glossaryEnabled ? <GlossaryTooltip term="KPI" /> : 'KPI'} and trend chart
            cross-filters live using the 160-row{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-navy">
              Jualan_Runcit_2026_Clean
            </code>{' '}
            dataset.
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

      {/* Slicer Panel */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Region
            </span>
            {(['All', ...REGIONS] as const).map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                    active
                      ? 'border-navy bg-navy text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Quarter
            </span>
            {(['All', ...QUARTERS] as const).map((q) => {
              const active = selectedQuarter === q;
              return (
                <button
                  key={q}
                  type="button"
                  onClick={() => setSelectedQuarter(q)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                    active
                      ? 'border-amberbi bg-amberbi text-navy shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy'
                  }`}
                >
                  {q}
                </button>
              );
            })}

            {hasFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
              >
                <FilterX className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Slicer Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3">
          <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Category
          </span>
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                  active
                    ? 'border-tealbi bg-tealbi text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto text-[11px] font-medium text-slate-500">
            Showing <strong className="text-navy">{filteredRows.length}</strong> of{' '}
            {CLEAN_SALES_DATA.length} orders
          </span>
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Revenue</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amberbi-soft text-amberbi-dark">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-navy">
            <AnimatedNumber value={kpis.totalRevenue} prefix="RM " decimals={0} />
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Net sales after discounts</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Orders</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-tealbi-soft text-tealbi-dark">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-navy">
            <AnimatedNumber value={kpis.totalOrders} decimals={0} />
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Distinct Order_ID count</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Avg Order Value</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-navy">
              <Receipt className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-navy">
            <AnimatedNumber value={kpis.avgOrderValue} prefix="RM " decimals={2} />
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Revenue ÷ Total Orders</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Return Rate</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <RotateCcw className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl font-bold text-navy">
            <AnimatedNumber value={kpis.returnRate} suffix="%" decimals={1} />
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Share of Returned orders</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Bar Chart: Revenue by Category */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-navy">
                Revenue by Category
              </h3>
              <p className="text-xs text-slate-500">Click any bar to cross-filter</p>
            </div>
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-xs font-semibold text-tealbi-dark underline underline-offset-4"
              >
                Show All
              </button>
            )}
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `RM ${Math.round(v / 1000)}k`}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={84}
                  tick={{ fill: '#0F172A', fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#F1F5F9' }}
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#FDE68A' }}
                  formatter={(value: number) => [
                    `RM ${value.toLocaleString('en-MY', { minimumFractionDigits: 2 })}`,
                    'Revenue',
                  ]}
                />
                <Bar
                  dataKey="revenue"
                  radius={[0, 10, 10, 0]}
                  barSize={28}
                  className="cursor-pointer"
                  onClick={(data) => {
                    if (data && data.category) {
                      setSelectedCategory((prev) =>
                        prev === data.category ? 'All' : String(data.category)
                      );
                    }
                  }}
                >
                  {categoryData.map((entry) => {
                    const isSelected =
                      selectedCategory === 'All' || selectedCategory === entry.category;
                    return (
                      <Cell
                        key={entry.category}
                        fill={
                          selectedCategory === entry.category
                            ? '#F59E0B'
                            : isSelected
                            ? '#0F172A'
                            : '#CBD5E1'
                        }
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area / Line Chart: Monthly Trend */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-navy">
                Monthly Revenue Trend (2026)
              </h3>
              <p className="text-xs text-slate-500">
                Filtered by: {selectedRegion} · {selectedCategory} · {selectedQuarter}
              </p>
            </div>
            <span className="pill-badge bg-slate-100 text-slate-600">RM</span>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyData}
                margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
              >
                <defs>
                  <linearGradient id="tealRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0D9488" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#0D9488" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#475569', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '14px',
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#5EEAD4' }}
                  formatter={(value: number) => [
                    `RM ${value.toLocaleString('en-MY', { minimumFractionDigits: 2 })}`,
                    'Net Revenue',
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0D9488"
                  strokeWidth={2.5}
                  fill="url(#tealRevenueGrad)"
                  activeDot={{ r: 5, fill: '#F59E0B', stroke: '#0F172A', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
