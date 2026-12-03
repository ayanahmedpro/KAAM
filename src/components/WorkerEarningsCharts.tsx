import { BarChart3, TrendingDown, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTheme } from '../context/ThemeContext';
import type { ServiceJob } from '../types/kaam';
import {
  computeWeeklyPerformanceSeries,
  computeWeeklyWorkerEarnings,
  formatCompactRupeeTick,
  formatCurrencyRs,
} from '../utils/kaamLogic';

export type EarningsTimeframeMode = 'daily-7' | 'daily-14' | 'weekly-8';
export type EarningsMetricMode = 'earnings' | 'jobs';

interface ChartRow {
  key: string;
  axisLabel: string;
  titleLabel: string;
  paidEarnings: number;
  pendingAmount: number;
  totalValue: number;
  completedJobsCount: number;
  avgPerJob: number;
}

interface WorkerEarningsChartsProps {
  assignedJobs: ServiceJob[];
  timeframe?: EarningsTimeframeMode;
  onTimeframeChange?: (next: EarningsTimeframeMode) => void;
}

const KAAM_GREEN = '#045a3e';
const KAAM_GREEN_SOFT = '#0d7a55';
const KAAM_AMBER = '#f59e0b';
const SLATE_TEXT = '#475569';
const GRID_STROKE = '#e2e8f0';

interface CustomTooltipPayloadItem {
  payload?: ChartRow;
}

function BreakdownTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }
  const row = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-3.5 py-2.5 text-xs space-y-1.5 min-w-[185px]">
      <p className="font-bold text-slate-900 border-b border-slate-100 pb-1">
        {row.titleLabel}
      </p>
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-slate-600">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#045a3e] inline-block" />
          Paid
        </span>
        <span className="font-mono-tabular font-bold text-slate-900">
          {formatCurrencyRs(row.paidEarnings)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-slate-600">
          <span className="w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" />
          Pending
        </span>
        <span className="font-mono-tabular font-semibold text-amber-800">
          {formatCurrencyRs(row.pendingAmount)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-1">
        <span className="text-slate-600">Completed Jobs</span>
        <span className="font-mono-tabular font-bold text-slate-900">
          {row.completedJobsCount}
        </span>
      </div>
      {row.completedJobsCount > 0 && (
        <div className="flex items-center justify-between gap-4 text-[11px] text-slate-500">
          <span>Avg / Job</span>
          <span className="font-mono-tabular font-semibold text-slate-700">
            {formatCurrencyRs(row.avgPerJob)}
          </span>
        </div>
      )}
    </div>
  );
}

function WeeklyTrendTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }
  const row = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-3 py-2 text-xs space-y-1">
      <p className="font-bold text-slate-900">{row.titleLabel}</p>
      <p className="font-mono-tabular text-[#045a3e] font-bold">
        Paid: {formatCurrencyRs(row.paidEarnings)}
      </p>
      <p className="font-mono-tabular text-slate-600">
        {row.completedJobsCount} completed {row.completedJobsCount === 1 ? 'job' : 'jobs'}
      </p>
    </div>
  );
}

function PaidBarShape(props: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fill?: string;
  payload?: ChartRow;
}) {
  const { x = 0, y = 0, width = 0, height = 0, fill = KAAM_GREEN_SOFT, payload } = props;
  if (width <= 0 || height <= 0) return null;
  const hasPending = (payload?.pendingAmount ?? 0) > 0;
  if (hasPending) {
    return <rect x={x} y={y} width={width} height={height} fill={fill} />;
  }
  const r = Math.min(6, width / 2, height);
  const d = `M${x},${y + height} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + width - r},${y} Q${x + width},${y} ${x + width},${y + r} L${x + width},${y + height} Z`;
  return <path d={d} fill={fill} />;
}

export function WorkerEarningsCharts({
  assignedJobs,
  timeframe: controlledTimeframe,
  onTimeframeChange,
}: WorkerEarningsChartsProps) {
  const { occasionTheme, themeDef } = useTheme();
  const activeBarPrimary = occasionTheme === 'simple' ? KAAM_GREEN : themeDef.primaryHex;
  const activeBarSoft =
    occasionTheme === 'simple' ? KAAM_GREEN_SOFT : themeDef.primaryHex;

  const [internalTimeframe, setInternalTimeframe] = useState<EarningsTimeframeMode>('daily-7');
  const timeframe = controlledTimeframe ?? internalTimeframe;
  const handleTimeframeSelect = (next: EarningsTimeframeMode) => {
    setInternalTimeframe(next);
    onTimeframeChange?.(next);
    setSelectedKey('');
  };
  const [metric, setMetric] = useState<EarningsMetricMode>('earnings');
  const [selectedKey, setSelectedKey] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const daily7 = computeWeeklyWorkerEarnings(assignedJobs, Date.now(), 7);
  const daily14 = computeWeeklyWorkerEarnings(assignedJobs, Date.now(), 14);
  const weekly8 = computeWeeklyPerformanceSeries(assignedJobs, Date.now(), 8);

  const dailySource = timeframe === 'daily-14' ? daily14 : daily7;

  const chartRows: ChartRow[] =
    timeframe === 'weekly-8'
      ? weekly8.weeklyBuckets.map((w) => ({
          key: w.weekKey,
          axisLabel: w.weekLabel,
          titleLabel: w.rangeLabel,
          paidEarnings: w.paidEarnings,
          pendingAmount: w.pendingAmount,
          totalValue: w.totalValue,
          completedJobsCount: w.completedJobsCount,
          avgPerJob: w.avgPerJob,
        }))
      : dailySource.dailyBuckets.map((d) => ({
          key: d.dateKey,
          axisLabel: timeframe === 'daily-14' ? d.fullDateLabel : d.dayLabel,
          titleLabel: `${d.dayLabel}, ${d.fullDateLabel}`,
          paidEarnings: d.paidEarnings,
          pendingAmount: d.pendingAmount,
          totalValue: d.totalValue,
          completedJobsCount: d.completedJobsCount,
          avgPerJob:
            d.completedJobsCount > 0 ? Math.round(d.totalValue / d.completedJobsCount) : 0,
        }));

  const weeklyTrendRows: ChartRow[] = weekly8.weeklyBuckets.map((w) => ({
    key: w.weekKey,
    axisLabel: w.weekLabel,
    titleLabel: w.rangeLabel,
    paidEarnings: w.paidEarnings,
    pendingAmount: w.pendingAmount,
    totalValue: w.totalValue,
    completedJobsCount: w.completedJobsCount,
    avgPerJob: w.avgPerJob,
  }));

  const selectedRow =
    chartRows.find((r) => r.key === selectedKey) || chartRows[chartRows.length - 1];

  const activeWindowJobsCount = chartRows.reduce((sum, r) => sum + r.completedJobsCount, 0);
  const activeWindowTotalValue = chartRows.reduce((sum, r) => sum + r.totalValue, 0);
  const activeWindowPaid = chartRows.reduce((sum, r) => sum + r.paidEarnings, 0);

  const avgPerJob =
    weekly8.totalPeriodJobs > 0
      ? Math.round((weekly8.totalPeriodPaid + weekly8.totalPeriodPending) / weekly8.totalPeriodJobs)
      : daily14.allTimeCompletedJobsCount > 0
        ? Math.round(
            (daily14.allTimePaidEarnings + daily14.allTimePendingPayments) /
              daily14.allTimeCompletedJobsCount
          )
        : 0;

  const totalEarnedAndPending =
    daily14.allTimePaidEarnings + daily14.allTimePendingPayments;
  const collectionRatePct =
    totalEarnedAndPending > 0
      ? Math.round((daily14.allTimePaidEarnings / totalEarnedAndPending) * 100)
      : 100;

  return (
    <div className="space-y-6">
      {/* Primary Interactive Daily & Weekly Breakdown Card */}
      <section
        aria-label="Daily and weekly earnings breakdown chart"
        data-testid="weekly-earnings-bar-chart"
        className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-teal-700 shrink-0" />
              <h3 className="text-base font-bold text-slate-900">
                Daily &amp; Weekly Performance Breakdown
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              Switch between daily bars (7 or 14 days) and 8-week totals, or select a bar to inspect
              exact Rupee payouts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Granularity Tabs */}
            <div
              role="tablist"
              aria-label="Earnings breakdown timeframe"
              className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1"
            >
              <button
                type="button"
                role="tab"
                data-testid="earnings-timeframe-daily-7"
                aria-selected={timeframe === 'daily-7'}
                onClick={() => handleTimeframeSelect('daily-7')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  timeframe === 'daily-7'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Daily · 7D
              </button>
              <button
                type="button"
                role="tab"
                data-testid="earnings-timeframe-daily-14"
                aria-selected={timeframe === 'daily-14'}
                onClick={() => handleTimeframeSelect('daily-14')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  timeframe === 'daily-14'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Daily · 14D
              </button>
              <button
                type="button"
                role="tab"
                data-testid="earnings-timeframe-weekly-8"
                aria-selected={timeframe === 'weekly-8'}
                onClick={() => handleTimeframeSelect('weekly-8')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  timeframe === 'weekly-8'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Weekly · 8W
              </button>
            </div>

            {/* Metric Switcher */}
            <div
              role="tablist"
              aria-label="Chart metric view"
              className="inline-flex p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={metric === 'earnings'}
                onClick={() => setMetric('earnings')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  metric === 'earnings'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Earnings (Rs.)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={metric === 'jobs'}
                onClick={() => setMetric('jobs')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  metric === 'jobs'
                    ? 'bg-white text-teal-800 border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Jobs Count
              </button>
            </div>
          </div>
        </div>

        {/* Selected Period Readout */}
        {selectedRow && (
          <div
            data-testid="earnings-chart-day-detail"
            className="bg-[#FAFAF9] border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-slate-900">{selectedRow.titleLabel}</span>
              <span className="text-slate-400">·</span>
              <span className="font-mono-tabular text-slate-700">
                {selectedRow.completedJobsCount} completed{' '}
                {selectedRow.completedJobsCount === 1 ? 'job' : 'jobs'}
              </span>
              {selectedRow.completedJobsCount > 0 && (
                <>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono-tabular text-slate-600">
                    Avg {formatCurrencyRs(selectedRow.avgPerJob)}/job
                  </span>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono-tabular">
              <span className="text-teal-800 font-semibold">
                Paid: {formatCurrencyRs(selectedRow.paidEarnings)}
              </span>
              <span className="text-amber-800 font-semibold">
                Pending: {formatCurrencyRs(selectedRow.pendingAmount)}
              </span>
            </div>
          </div>
        )}

        {/* Recharts Visualization */}
        <div className="relative bg-[#FAFAF9] border border-slate-200 rounded-xl p-3 sm:p-4">
          {mounted ? (
            <div className="w-full h-72" data-testid="recharts-breakdown-container">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  key={`${timeframe}-${metric}`}
                  data={chartRows}
                  margin={{ top: 10, right: 12, left: -6, bottom: 4 }}
                  onClick={(state) => {
                    const activeLabel = state?.activeLabel;
                    if (!activeLabel) return;
                    const hit = chartRows.find((r) => r.axisLabel === String(activeLabel));
                    if (hit) setSelectedKey(hit.key);
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={GRID_STROKE}
                  />
                  <XAxis
                    dataKey="axisLabel"
                    tick={{ fontSize: 11, fill: SLATE_TEXT }}
                    tickLine={false}
                    axisLine={{ stroke: GRID_STROKE }}
                    interval={timeframe === 'daily-14' ? 'preserveStartEnd' : 0}
                    minTickGap={16}
                  />
                  <YAxis
                    tickFormatter={(val: number) =>
                      metric === 'earnings' ? formatCompactRupeeTick(val) : String(val)
                    }
                    allowDecimals={metric === 'earnings'}
                    tick={{ fontSize: 11, fill: SLATE_TEXT }}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <Tooltip
                    content={<BreakdownTooltip />}
                    cursor={{ fill: 'rgba(4, 90, 62, 0.06)' }}
                  />

                  {metric === 'earnings' ? (
                    <>
                      <Bar
                        dataKey="paidEarnings"
                        stackId="rupees"
                        name="Paid Earnings"
                        shape={<PaidBarShape />}
                        maxBarSize={42}
                        cursor="pointer"
                        isAnimationActive={false}
                        onClick={(_barData, index) => {
                          const hit = chartRows[index];
                          if (hit) setSelectedKey(hit.key);
                        }}
                      >
                        {chartRows.map((entry) => (
                          <Cell
                            key={`paid-${entry.key}`}
                            fill={
                              selectedRow?.key === entry.key ? activeBarPrimary : activeBarSoft
                            }
                          />
                        ))}
                      </Bar>
                      <Bar
                        dataKey="pendingAmount"
                        stackId="rupees"
                        name="Pending Payment"
                        fill={KAAM_AMBER}
                        radius={[6, 6, 0, 0]}
                        maxBarSize={42}
                        cursor="pointer"
                        isAnimationActive={false}
                        onClick={(_barData, index) => {
                          const hit = chartRows[index];
                          if (hit) setSelectedKey(hit.key);
                        }}
                      />
                      {timeframe === 'weekly-8' && (
                        <Line
                          type="monotone"
                          dataKey="totalValue"
                          name="Total Week Value"
                          stroke="#0f172a"
                          strokeWidth={2}
                          dot={{ r: 3, fill: '#0f172a' }}
                          activeDot={{ r: 5 }}
                          isAnimationActive={false}
                        />
                      )}
                    </>
                  ) : (
                    <Bar
                      dataKey="completedJobsCount"
                      name="Completed Jobs"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={42}
                      cursor="pointer"
                      isAnimationActive={false}
                      onClick={(_barData, index) => {
                        const hit = chartRows[index];
                        if (hit) setSelectedKey(hit.key);
                      }}
                    >
                      {chartRows.map((entry) => (
                        <Cell
                          key={`jobs-${entry.key}`}
                          fill={
                            selectedRow?.key === entry.key ? activeBarPrimary : activeBarSoft
                          }
                        />
                      ))}
                    </Bar>
                  )}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="w-full h-72 rounded-lg bg-slate-100 animate-pulse" />
          )}

          {activeWindowJobsCount === 0 && (
            <div className="mt-2 px-3 py-2 rounded-lg bg-white border border-dashed border-slate-300 text-center text-xs text-slate-600">
              No completed jobs recorded in this{' '}
              {timeframe === 'weekly-8'
                ? '8-week'
                : timeframe === 'daily-14'
                  ? '14-day'
                  : '7-day'}{' '}
              window yet. Complete a job in Worker Mode to populate daily &amp; weekly bars.
            </div>
          )}
        </div>

        {/* Chart Legend & Window Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 px-1">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-xs inline-block"
                style={{ backgroundColor: activeBarPrimary }}
              />
              {metric === 'earnings' ? 'Confirmed Paid Earnings' : 'Completed Jobs'}
            </span>
            {metric === 'earnings' && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-amber-500 inline-block" />
                Pending Payment
              </span>
            )}
            {metric === 'earnings' && timeframe === 'weekly-8' && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-0.5 bg-slate-900 inline-block" />
                Weekly Total Trend
              </span>
            )}
          </div>
          <span className="font-mono-tabular text-slate-600" data-testid="earnings-window-summary">
            {metric === 'jobs' ? (
              <>
                Window Jobs:{' '}
                <strong className="text-slate-900">
                  {activeWindowJobsCount} completed
                </strong>{' '}
                (Paid: <strong className="text-slate-900">{formatCurrencyRs(activeWindowPaid)}</strong>)
              </>
            ) : (
              <>
                Window Paid:{' '}
                <strong className="text-slate-900">{formatCurrencyRs(activeWindowPaid)}</strong>
                {activeWindowTotalValue > activeWindowPaid && (
                  <>
                    {' '}
                    · Total:{' '}
                    <strong className="text-slate-900">
                      {formatCurrencyRs(activeWindowTotalValue)}
                    </strong>
                  </>
                )}
              </>
            )}
          </span>
        </div>
      </section>

      {/* Companion 8-Week Earnings Trajectory & Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section
          aria-label="8-week earnings performance over time"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                8-Week Paid Earnings Trend
              </h3>
              <p className="text-xs text-slate-600">
                Track week-over-week momentum across your last 8 calendar weeks.
              </p>
            </div>
            {weekly8.weekOverWeekDeltaPct !== null && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold font-mono-tabular border ${
                  weekly8.weekOverWeekDeltaPct >= 0
                    ? 'bg-teal-50 border-teal-200 text-teal-800'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {weekly8.weekOverWeekDeltaPct >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {weekly8.weekOverWeekDeltaPct >= 0 ? '+' : ''}
                {weekly8.weekOverWeekDeltaPct}% vs last week
              </span>
            )}
          </div>

          <div className="h-52 w-full" data-testid="recharts-weekly-trend-container">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={weeklyTrendRows}
                  margin={{ top: 8, right: 10, left: -6, bottom: 2 }}
                >
                  <defs>
                    <linearGradient id="kaamWeeklyPaidGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={activeBarPrimary} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={activeBarPrimary} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID_STROKE} />
                  <XAxis
                    dataKey="axisLabel"
                    tick={{ fontSize: 11, fill: SLATE_TEXT }}
                    tickLine={false}
                    axisLine={{ stroke: GRID_STROKE }}
                    minTickGap={14}
                  />
                  <YAxis
                    tickFormatter={(v: number) => formatCompactRupeeTick(v)}
                    tick={{ fontSize: 11, fill: SLATE_TEXT }}
                    tickLine={false}
                    axisLine={false}
                    width={44}
                  />
                  <Tooltip content={<WeeklyTrendTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="paidEarnings"
                    stroke={activeBarPrimary}
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#kaamWeeklyPaidGrad)"
                    dot={{ r: 3, fill: activeBarPrimary }}
                    activeDot={{ r: 5 }}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-52 rounded-lg bg-slate-100 animate-pulse" />
            )}
          </div>
        </section>

        <section
          aria-label="Performance highlights"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4"
        >
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900">Performance Highlights</h3>
            <p className="text-xs text-slate-600">
              Averages and peak periods computed from your completed jobs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 flex-1">
            <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">
                Avg. Value / Job
              </span>
              <span className="block text-lg font-bold font-mono-tabular text-slate-900">
                {formatCurrencyRs(avgPerJob)}
              </span>
              <span className="block text-[11px] text-slate-500">
                Across {weekly8.totalPeriodJobs || daily14.allTimeCompletedJobsCount} jobs
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">
                Collection Rate
              </span>
              <span className="block text-lg font-bold font-mono-tabular text-teal-800">
                {collectionRatePct}%
              </span>
              <span className="block text-[11px] text-slate-500">
                Confirmed vs pending
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">
                Best Day (14D)
              </span>
              <span className="block text-lg font-bold font-mono-tabular text-slate-900">
                {formatCurrencyRs(daily14.maxDailyEarnings)}
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                Peak daily total
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAFAF9] border border-slate-200 space-y-1">
              <span className="block text-[11px] font-medium text-slate-600">
                Best Week (8W)
              </span>
              <span className="block text-lg font-bold font-mono-tabular text-teal-800">
                {formatCurrencyRs(weekly8.bestWeekTotal)}
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                {weekly8.bestWeekTotal > 0 ? weekly8.bestWeekLabel : 'No completed weeks yet'}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
