import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  CalendarCheck,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { dashboardMetrics } from '../data/mockData';

const funnelColors = ['#3b91f6', '#60b0fa', '#93ccfd', '#1d5dd8', '#1e4baf'];
const channelColors = { fax: '#8b5cf6', phone: '#0ea5e9', online: '#14b8a6' };

export default function Dashboard() {
  const m = dashboardMetrics;

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Referral Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Performance metrics and pipeline overview
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Referrals This Month"
          value={m.totalReferralsThisMonth}
          subtitle={`${m.totalReferralsThisWeek} this week`}
          icon={FileText}
          trend={12}
          color="arch"
        />
        <MetricCard
          label="Avg Days to Schedule"
          value={m.avgDaysToSchedule}
          subtitle="Target: < 3 days"
          icon={Clock}
          trend={-8}
          color="emerald"
        />
        <MetricCard
          label="Conversion Rate"
          value={`${m.conversionRate}%`}
          subtitle="Referral → Completed"
          icon={CalendarCheck}
          trend={5}
          color="indigo"
        />
        <MetricCard
          label="Self-Scheduling"
          value={`${m.selfSchedulingRate}%`}
          subtitle="Online bookings"
          icon={Users}
          trend={22}
          color="teal"
        />
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Referral Volume by Channel (Weekly)">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={m.volumeOverTime} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                }}
              />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="fax" name="Fax" fill={channelColors.fax} radius={[4, 4, 0, 0]} />
              <Bar dataKey="phone" name="Phone" fill={channelColors.phone} radius={[4, 4, 0, 0]} />
              <Bar dataKey="online" name="Online" fill={channelColors.online} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Conversion Funnel">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={m.conversionFunnel} layout="vertical" barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis
                type="category"
                dataKey="stage"
                tick={{ fontSize: 12, fill: '#64748b' }}
                width={110}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                }}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                {m.conversionFunnel.map((_, i) => (
                  <Cell key={i} fill={funnelColors[i % funnelColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Avg Days to Schedule (Trend)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={m.avgDaysToScheduleTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 4]} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                }}
              />
              <Line
                type="monotone"
                dataKey="days"
                stroke="#3b91f6"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#3b91f6', strokeWidth: 2, stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 flex items-center justify-center gap-2 text-xs text-slate-400">
            <div className="h-px w-8 bg-red-300" />
            <span>Target: 3 days</span>
          </div>
        </ChartCard>

        <ChartCard title="Pipeline Snapshot">
          <div className="space-y-3">
            {m.statusDistribution.map((item) => {
              const maxCount = Math.max(...m.statusDistribution.map((d) => d.count));
              const pct = maxCount > 0 ? (item.count / maxCount) * 100 : 0;
              return (
                <div key={item.status} className="flex items-center gap-3">
                  <span className="w-32 text-right text-sm text-slate-600">{item.status}</span>
                  <div className="flex-1">
                    <div className="h-6 overflow-hidden rounded-md bg-slate-100">
                      <div
                        className="flex h-full items-center rounded-md bg-arch-500 px-2 text-xs font-semibold text-white transition-all"
                        style={{ width: `${Math.max(pct, 8)}%` }}
                      >
                        {item.count}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ChartCard>
      </div>

      <div className="mb-6">
        <ChartCard title="Top Referring Providers">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Rank
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Provider
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Practice
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Referrals
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Conversion Rate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {m.topReferrers.map((ref, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-arch-50 text-xs font-bold text-arch-700">
                        {i + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">{ref.provider}</td>
                    <td className="px-4 py-3 text-slate-500">{ref.practice}</td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{ref.volume}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${ref.conversionRate}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-emerald-600">
                          {ref.conversionRate}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            By Channel
          </h3>
          <div className="mt-4 space-y-3">
            {m.referralsByChannel.map((ch) => (
              <div key={ch.channel} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{ch.channel}</span>
                <span className="text-lg font-bold text-slate-900">{ch.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            By Service
          </h3>
          <div className="mt-4 space-y-3">
            {m.referralsByService.map((svc) => (
              <div key={svc.service} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{svc.service}</span>
                <span className="text-lg font-bold text-slate-900">{svc.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Quality Metrics
          </h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Duplicate Rate</span>
              <span className="text-lg font-bold text-emerald-600">{m.duplicateRate}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Self-Scheduling</span>
              <span className="text-lg font-bold text-arch-600">{m.selfSchedulingRate}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Conversion</span>
              <span className="text-lg font-bold text-indigo-600">{m.conversionRate}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  subtitle,
  icon: Icon,
  trend,
  color,
}: {
  label: string;
  value: string | number;
  subtitle: string;
  icon: typeof TrendingUp;
  trend: number;
  color: string;
}) {
  const colorMap: Record<string, { bg: string; iconBg: string; icon: string }> = {
    arch: { bg: 'bg-arch-50', iconBg: 'bg-arch-100', icon: 'text-arch-600' },
    emerald: { bg: 'bg-emerald-50', iconBg: 'bg-emerald-100', icon: 'text-emerald-600' },
    indigo: { bg: 'bg-indigo-50', iconBg: 'bg-indigo-100', icon: 'text-indigo-600' },
    teal: { bg: 'bg-teal-50', iconBg: 'bg-teal-100', icon: 'text-teal-600' },
  };
  const c = colorMap[color] || colorMap.arch;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.iconBg}`}>
          <Icon className={`h-5 w-5 ${c.icon}`} />
        </div>
        <div
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${
            trend > 0
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {trend > 0 ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {Math.abs(trend)}%
        </div>
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-0.5 text-[11px] text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 text-sm font-semibold text-slate-700">{title}</h3>
      {children}
    </div>
  );
}
